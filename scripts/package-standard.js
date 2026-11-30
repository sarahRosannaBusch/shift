import { zipSync } from 'fflate';
import { access, readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDirectory = fileURLToPath(new URL('../', import.meta.url));
const distDirectory = resolve(rootDirectory, 'dist');
const packageInfo = JSON.parse(
  await readFile(resolve(rootDirectory, 'package.json'), 'utf8'),
);
const zipPath = resolve(rootDirectory, `Shift_v${packageInfo.version}.zip`);

await access(distDirectory);

const zipEntries = {};

async function addFiles(directory, archiveDirectory = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = resolve(directory, entry.name);
    const archivePath = [archiveDirectory, entry.name]
      .filter(Boolean)
      .join('/');
    if (entry.isDirectory()) {
      await addFiles(filePath, archivePath);
    } else if (entry.isFile()) {
      zipEntries[archivePath] = new Uint8Array(await readFile(filePath));
    }
  }
}

await addFiles(distDirectory);
await writeFile(zipPath, zipSync(zipEntries, { level: 9 }));
