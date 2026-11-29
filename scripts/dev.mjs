import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = process.env.DOCS_DIR ?? path.join(ROOT, 'content/docs');
const outDir = path.join(ROOT, 'dist');
const port = Number(process.env.PORT ?? 4321);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain' };

const rebuild = async () => {
  try {
    const { pages } = await build({ docsDir, outDir });
    console.log(`Built ${pages} pages`);
  } catch (error) {
    console.error(error.message);
  }
};
await rebuild();

let timer;
for (const dir of ['src', 'scripts', 'content', 'data']) {
  watch(path.join(ROOT, dir), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(rebuild, 150);
  });
}

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  let file = path.join(outDir, decodeURIComponent(url.pathname));
  if (!file.startsWith(outDir)) return response.writeHead(403).end();
  try {
    if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
    response.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' }).end(await readFile(file));
  } catch {
    response.writeHead(404, { 'content-type': TYPES['.html'] }).end(await readFile(path.join(outDir, '404.html')));
  }
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`));
