import { createRemoteJWKSet, jwtVerify } from 'jose';
const keys = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));
export function createTokenVerifier(projectId) {
    if (!projectId || !/^[a-z0-9-]+$/.test(projectId)) throw new Error('Nustatyk FIREBASE_PROJECT_ID serverio .env faile.');
    return async token => {
        const { payload } = await jwtVerify(token, keys, {
            algorithms: ['RS256'], issuer: `https://securetoken.google.com/${projectId}`,
            audience: projectId, requiredClaims: ['exp', 'iat', 'sub', 'auth_time'],
        });
        const now = Math.floor(Date.now() / 1000);
        if (typeof payload.sub !== 'string' || !payload.sub || payload.sub.length > 128
            || typeof payload.auth_time !== 'number' || payload.auth_time > now
            || typeof payload.iat !== 'number' || payload.iat > now) throw new Error('Invalid Firebase token');
        return { uid: payload.sub };
    };
}
