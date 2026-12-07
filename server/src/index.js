import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { createTokenVerifier } from './auth.js';
const serverRoot = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.env.PORT || 3001);
const maxFileMb = Number(process.env.MAX_FILE_MB || 10);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Netinkamas PORT.');
if (!Number.isFinite(maxFileMb) || maxFileMb <= 0 || maxFileMb > 20) throw new Error('MAX_FILE_MB turi būti nuo 1 iki 20.');
const app = await createApp({
    uploadDir: path.resolve(serverRoot, process.env.UPLOAD_DIR || 'uploads'),
    publicBaseUrl: process.env.PUBLIC_BASE_URL || `http://localhost:${port}`,
    maxFileBytes: Math.round(maxFileMb * 1024 * 1024),
    verifyToken: createTokenVerifier(process.env.FIREBASE_PROJECT_ID),
});
const server = app.listen(port, process.env.HOST || '127.0.0.1', () => {
    console.log(`Nuotraukų serveris: ${process.env.PUBLIC_BASE_URL || `http://localhost:${port}`}`);
});
server.requestTimeout = 60_000;
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => process.exit(0)));
