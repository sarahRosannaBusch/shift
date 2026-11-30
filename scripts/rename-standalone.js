import { rename } from 'node:fs/promises';

const outputDirectory = new URL('../dist-standalone/', import.meta.url);
await rename(
  new URL('index.html', outputDirectory),
  new URL('Shift.html', outputDirectory),
);
