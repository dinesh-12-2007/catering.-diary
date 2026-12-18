import { mkdir, copyFile } from 'node:fs/promises';

const files = ['index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'sw.js'];
await mkdir('www', { recursive: true });
await Promise.all(files.map(file => copyFile(file, `www/${file}`)));
console.log(`Prepared ${files.length} offline app files in www/`);
