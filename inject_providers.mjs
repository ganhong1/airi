import { ClassicLevel } from 'classic-level';
import { join } from 'path';
import { homedir } from 'os';

const APPDATA = join(homedir(), 'AppData', 'Roaming', 'ai.moeru.airi');
const BACKUP_PATH = join(APPDATA, 'Local Storage.bak2', 'leveldb');
const FRESH_PATH = join(APPDATA, 'Local Storage', 'leveldb');

// Keys to copy from backup to fresh DB
const KEYS_TO_COPY = [
    '_file://\x00\x01settings/credentials/providers',
];

async function main() {
    console.log('=== Reading backup leveldb ===');
    const backupDb = new ClassicLevel(BACKUP_PATH, { keyEncoding: 'buffer', valueEncoding: 'buffer' });

    const toInject = [];
    try {
        for await (const [key, value] of backupDb.iterator()) {
            const keyStr = key.toString('utf-8');
            if (KEYS_TO_COPY.includes(keyStr)) {
                toInject.push({ key, value });
                console.log(`Found: ${keyStr} (${value.length} bytes)`);
                // Show first 200 chars of value
                const valStr = value.toString('utf-8');
                console.log(`  Value preview: ${valStr.slice(0, 200)}...`);
            }
        }
    } finally {
        await backupDb.close();
    }

    if (toInject.length === 0) {
        console.log('ERROR: No provider config found in backup!');
        process.exit(1);
    }

    console.log(`\n=== Injecting into fresh leveldb ===`);
    console.log(`Path: ${FRESH_PATH}`);

    const freshDb = new ClassicLevel(FRESH_PATH, { keyEncoding: 'buffer', valueEncoding: 'buffer' });

    try {
        for (const { key, value } of toInject) {
            await freshDb.put(key, value);
            const keyStr = key.toString('utf-8');
            console.log(`Written: ${keyStr} (${value.length} bytes)`);
        }

        // Verify
        console.log('\n=== Verification ===');
        for (const { key } of toInject) {
            const verify = await freshDb.get(key);
            const keyStr = key.toString('utf-8');
            console.log(`Verified: ${keyStr} (${verify.length} bytes)`);
        }
    } finally {
        await freshDb.close();
    }

    console.log('\n=== Done! Provider configs injected successfully. ===');
    console.log('You can now start Airi.');
}

main().catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
