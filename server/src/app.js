import express from 'express';
import multer from 'multer';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import sharp from 'sharp';
import { createHash, randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ownerKey = uid => createHash('sha256').update(uid).digest('hex');
const ownerPattern = /^[a-f0-9]{64}$/;
const imagePattern = /^[a-f0-9-]{36}\.jpg$/;

export async function createApp({ uploadDir, publicBaseUrl, verifyToken, maxFileBytes = 10 * 1024 * 1024 }) {
    const base = new URL(publicBaseUrl);
    if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password
        || base.search || base.hash || base.pathname !== '/') throw new Error('PUBLIC_BASE_URL turi būti http(s) adresas be kelio.');
    const root = path.resolve(uploadDir);
    await mkdir(root, { recursive: true });
    const app = express();
    app.disable('x-powered-by');
    app.set('trust proxy', 'loopback');
    app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
    app.use(rateLimit({ windowMs: 60_000, limit: 180, standardHeaders: 'draft-8', legacyHeaders: false }));
    app.get('/health', (_req, res) => res.json({ status: 'ok' }));
    async function authenticate(req, res, next) {
        const match = /^Bearer (\S+)$/i.exec(req.get('authorization') || '');
        if (!match) return res.status(401).json({ error: 'Reikalingas Firebase ID token.' });
        try {
            const user = await verifyToken(match[1]);
            if (!user?.uid) throw new Error('Missing uid');
            req.owner = ownerKey(user.uid);
            next();
        } catch { res.status(401).json({ error: 'Prisijungimas negalioja. Prisijunk iš naujo.' }); }
    }
    const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: maxFileBytes, files: 1, fields: 0, parts: 1 } });
    let processing = 0;
    function reserve(req, res, next) {
        if (processing >= 2) return res.status(503).json({ error: 'Serveris užimtas. Bandyk dar kartą.' });
        processing++;
        let released = false;
        const release = () => { if (!released) { released = true; processing--; } };
        res.once('finish', release);
        res.once('close', release);
        next();
    }
    app.post('/images', authenticate,
        rateLimit({ windowMs: 60_000, limit: 20, legacyHeaders: false }),
        reserve, upload.single('image'), async (req, res, next) => {
        if (!req.file) return res.status(400).json({ error: 'Pridėk failą lauke image.' });
        let output;
        try {
            const image = sharp(req.file.buffer, { limitInputPixels: 40_000_000, animated: false });
            const metadata = await image.metadata();
            if (!['jpeg', 'png', 'webp'].includes(metadata.format)) return res.status(415).json({ error: 'Priimami JPEG, PNG ir WebP failai.' });
            // Perkodavimas pašalina EXIF, įskaitant GPS, ir ignoruoja kliento failo vardą.
            output = await image.rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
                .jpeg({ quality: 85 }).toBuffer();
        } catch { return res.status(415).json({ error: 'Failas nėra tinkama arba leistino dydžio nuotrauka.' }); }
        try {
            const directory = path.join(root, req.owner);
            await mkdir(directory, { recursive: true });
            const id = `${randomUUID()}.jpg`;
            await writeFile(path.join(directory, id), output, { flag: 'wx' });
            const imagePath = `/images/${req.owner}/${id}`;
            res.status(201).json({ id, path: imagePath, url: new URL(imagePath, base).href });
        } catch (error) { next(error); }
    });
    app.get('/images/:owner/:id', (req, res, next) => {
        if (!ownerPattern.test(req.params.owner) || !imagePattern.test(req.params.id)) return res.sendStatus(404);
        res.set('Cache-Control', 'public, max-age=3600');
        res.sendFile(path.join(root, req.params.owner, req.params.id), error => { if (error) next(error); });
    });
    app.delete('/images/:owner/:id', authenticate, async (req, res, next) => {
        const { owner, id } = req.params;
        if (!ownerPattern.test(owner) || !imagePattern.test(id)) return res.sendStatus(404);
        if (owner !== req.owner) return res.status(403).json({ error: 'Galima trinti tik savo nuotraukas.' });
        try { await unlink(path.join(root, owner, id)); res.sendStatus(204); }
        catch (error) { if (error.code === 'ENOENT') return res.sendStatus(404); next(error); }
    });
    app.use((_req, res) => res.status(404).json({ error: 'Adresas nerastas.' }));
    app.use((error, _req, res, _next) => {
        if (res.headersSent) return res.destroy();
        if (error instanceof multer.MulterError) return res.status(error.code === 'LIMIT_FILE_SIZE' ? 413 : 400)
            .json({ error: error.code === 'LIMIT_FILE_SIZE' ? 'Nuotrauka per didelė.' : 'Siųsk vieną failą lauke image, be papildomų laukų.' });
        if (error.status === 404) return res.status(404).json({ error: 'Nuotrauka nerasta.' });
        console.error('Storage error:', error.code || error.name);
        res.status(500).json({ error: 'Serverio klaida. Bandyk dar kartą.' });
    });
    return app;
}
