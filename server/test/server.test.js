import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import sharp from 'sharp';
import { createApp } from '../src/app.js';
import { createTokenVerifier } from '../src/auth.js';

test('nuotraukų API', async t => {
    const directory = await mkdtemp(path.join(tmpdir(), 'baldu-storage-test-'));
    const app = await createApp({
        uploadDir: directory, publicBaseUrl: 'https://photos.example.com', maxFileBytes: 2048,
        // Testuose imituojamas tik žetono tikrinimas; produkcijoje šio apėjimo nėra.
        verifyToken: async token => {
            if (!['alice', 'bob'].includes(token)) throw new Error('Invalid');
            return { uid: token };
        },
    });
    const server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const base = `http://127.0.0.1:${server.address().port}`;
    t.after(async () => {
        await new Promise(resolve => server.close(resolve));
        const resolved = path.resolve(directory);
        assert.equal(path.dirname(resolved), path.resolve(tmpdir()));
        assert.ok(path.basename(resolved).startsWith('baldu-storage-test-'));
        await rm(resolved, { recursive: true, force: true });
    });
    const png = await sharp({ create: { width: 20, height: 20, channels: 3, background: '#344e41' } }).png().toBuffer();
    function form(buffer = png, name = 'photo.png') {
        const data = new FormData();
        data.append('image', new Blob([buffer], { type: 'image/png' }), name);
        return data;
    }
    let saved;
    await t.test('health pasiekiamas be prisijungimo', async () => {
        const response = await fetch(`${base}/health`);
        assert.deepEqual(await response.json(), { status: 'ok' });
    });
    await t.test('įkėlimas be žetono ir su blogu žetonu atmetamas', async () => {
        assert.equal((await fetch(`${base}/images`, { method: 'POST', body: form() })).status, 401);
        assert.equal((await fetch(`${base}/images`, { method: 'POST', headers: { Authorization: 'Bearer invalid' }, body: form() })).status, 401);
    });
    await t.test('įkeliama, normalizuojama į JPEG ir grąžinamas viešas URL', async () => {
        const response = await fetch(`${base}/images`, { method: 'POST', headers: { Authorization: 'Bearer alice' }, body: form(png, '../../evil.png') });
        assert.equal(response.status, 201);
        saved = await response.json();
        assert.equal(saved.url, `https://photos.example.com${saved.path}`);
        const image = await fetch(`${base}${saved.path}`);
        assert.equal(image.status, 200);
        assert.match(image.headers.get('content-type'), /image\/jpeg/);
        const metadata = await sharp(Buffer.from(await image.arrayBuffer())).metadata();
        assert.equal(metadata.format, 'jpeg');
        assert.equal(metadata.exif, undefined);
    });
    await t.test('failo turinys tikrinamas, nepasitikima MIME', async () => {
        const response = await fetch(`${base}/images`, { method: 'POST', headers: { Authorization: 'Bearer alice' }, body: form(Buffer.from('<script>test</script>')) });
        assert.equal(response.status, 415);
    });
    await t.test('per didelis failas atmetamas', async () => {
        const response = await fetch(`${base}/images`, { method: 'POST', headers: { Authorization: 'Bearer alice' }, body: form(Buffer.alloc(3000)) });
        assert.equal(response.status, 413);
    });
    await t.test('negalima trinti svetimos nuotraukos', async () => {
        const response = await fetch(`${base}${saved.path}`, { method: 'DELETE', headers: { Authorization: 'Bearer bob' } });
        assert.equal(response.status, 403);
        assert.equal((await fetch(`${base}${saved.path}`)).status, 200);
    });
    await t.test('savininkas gali ištrinti; failas tikrai pašalintas', async () => {
        assert.equal((await fetch(`${base}${saved.path}`, { method: 'DELETE', headers: { Authorization: 'Bearer alice' } })).status, 204);
        assert.equal((await fetch(`${base}${saved.path}`)).status, 404);
        const ownerDir = path.join(directory, saved.path.split('/')[2]);
        assert.deepEqual(await readdir(ownerDir), []);
    });
    await t.test('be failo gaunama aiški klaida', async () => {
        assert.equal((await fetch(`${base}/images`, { method: 'POST', headers: { Authorization: 'Bearer alice' } })).status, 400);
    });
});

test('autentifikavimas reikalauja projekto ir atmeta netikrą JWT', async () => {
    assert.throws(() => createTokenVerifier(''));
    await assert.rejects(createTokenVerifier('baldu-turgelis')('not-a-jwt'));
});
