import { ClassicLevel } from 'classic-level';
import { join } from 'path';
import { homedir } from 'os';

const APPDATA = join(homedir(), 'AppData', 'Roaming', 'ai.moeru.airi');

async function dumpKeys(dbPath) {
    const db = new ClassicLevel(dbPath, { keyEncoding: 'buffer', valueEncoding: 'buffer' });
    const entries = [];
    try {
        for await (const [key, value] of db.iterator()) {
            const keyStr = key.toString('utf-8');
            const valPreview = value.slice(0, 150);
            entries.push({ key: keyStr, keyHex: key.toString('hex'), valLen: value.length, valPreview: valPreview.toString('utf-8'), valHex: valPreview.toString('hex') });
            console.log(`KEY: ${keyStr}`);
            console.log(`  Key hex: ${key.toString('hex')}`);
            console.log(`  Value len: ${value.length}`);
            console.log(`  Value preview (UTF-8): ${valPreview.toString('utf-8')}`);
            console.log(`  Value preview (hex): ${valPreview.toString('hex')}`);
            console.log();
        }
    } finally {
        await db.close();
    }
    return entries;
}

// Dump backup database keys
const backupPath = join(APPDATA, 'Local Storage.bak2', 'leveldb');
console.log('=== Reading backup Local Storage ===');
console.log(`Path: ${backupPath}\n`);
await dumpKeys(backupPath);
