"""Extract settings/credentials/providers JSON from Chrome leveldb .ldb files."""
import sys
import os

leveldb_dir = os.path.expandvars(r"%APPDATA%\ai.moeru.airi\Local Storage.bak2\leveldb")

# Read all .ldb and .log files
all_data = b""
for fname in sorted(os.listdir(leveldb_dir)):
    fpath = os.path.join(leveldb_dir, fname)
    if fname.endswith('.ldb') or fname.endswith('.log'):
        with open(fpath, 'rb') as f:
            all_data += f.read()

# Find the key "settings/credentials/providers"
target_key = b"settings/credentials/providers"
# In Chrome leveldb, keys are stored with _ prefix for localStorage
# The key in the file appears as _\x00\x01<keyname> or similar
key_patterns = [
    b"settings/credentials/providers",
]

# Search for all occurrences
for pattern in key_patterns:
    idx = all_data.find(pattern)
    while idx != -1:
        # Try to extract value after the key
        # In leveldb, the value follows the key with some binary framing
        # Look for JSON starting after the key
        remaining = all_data[idx:idx+8000]

        # Find the first { after the key
        brace_idx = remaining.find(b'{')
        if brace_idx != -1 and brace_idx < 200:
            # Try to find matching }
            depth = 0
            end_idx = brace_idx
            for i in range(brace_idx, min(len(remaining), 10000)):
                c = remaining[i:i+1]
                if c == b'{':
                    depth += 1
                elif c == b'}':
                    depth -= 1
                    if depth == 0:
                        end_idx = i + 1
                        break
            if depth == 0:
                json_bytes = remaining[brace_idx:end_idx]
                try:
                    json_str = json_bytes.decode('utf-8')
                    import json
                    parsed = json.loads(json_str)
                    print(f"Found valid JSON at offset {idx}, key context:")
                    print(f"  Before key: {all_data[max(0,idx-20):idx]!r}")
                    print(f"  JSON size: {len(json_bytes)} bytes")
                    print(f"  Providers: {list(parsed.keys())}")
                    print()
                    # Save to file
                    out_path = os.path.join(os.path.dirname(leveldb_dir), 'providers_backup.json')
                    with open(out_path, 'w', encoding='utf-8') as f:
                        json.dump(parsed, f, indent=2, ensure_ascii=False)
                    print(f"Saved to: {out_path}")
                    sys.exit(0)
                except Exception as e:
                    print(f"  Invalid JSON at offset {idx}: {e}")

        idx = all_data.find(pattern, idx + 1)

print("No valid provider JSON found")
