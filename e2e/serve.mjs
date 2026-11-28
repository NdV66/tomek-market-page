// Minimal static server for e2e tests, resolving paths the same way as deploy/Caddyfile.
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const root = join(import.meta.dirname, '../dist/tomek-market-page/browser');
const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.webp': 'image/webp',
    '.jpg': 'image/jpeg',
    '.ico': 'image/x-icon',
    '.ttf': 'font/ttf',
};

const isFile = (path) =>
    stat(path).then(
        (s) => s.isFile(),
        () => false,
    );

createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    const candidates = [join(root, path), join(root, path, 'index.html'), join(root, 'index.html')];

    for (const file of candidates) {
        if (await isFile(file)) {
            res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
            return res.end(await readFile(file));
        }
    }
    res.writeHead(404).end();
}).listen(4321);
