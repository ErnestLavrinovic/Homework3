import type { ImagePickerAsset } from 'expo-image-picker';
import { auth } from './firebase';
import { File } from 'expo-file-system';
import { fetch } from 'expo/fetch';

export interface UploadedImage {
    id: string;
    path: string;
    url: string;
}

export async function uploadImage(
    photo: ImagePickerAsset
): Promise<UploadedImage> {
    const serverUrl =
        process.env.EXPO_PUBLIC_IMAGE_SERVER_URL?.replace(/\/+$/, '');

    if (!serverUrl) {
        throw new Error('Nenustatytas nuotraukų serverio adresas.');
    }

    const user = auth.currentUser;

    if (!user) {
        throw new Error('Prisijunk, kad galėtum įkelti nuotraukas.');
    }

    const token = await user.getIdToken();

    const file = new File(photo.uri);
    const formData = new FormData();

    formData.append('image', file);

    const response = await fetch(`${serverUrl}/images`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
        },
        body: formData,
    });

    let result: unknown;

    try {
        result = await response.json();
    } catch {
        throw new Error(
            `Serveris grąžino netinkamą atsakymą (HTTP ${response.status}). ` +
            'Patikrink, ar serveris ir tunelis veikia bei teisingas jų adresas.'
        );
    }

    if (typeof result !== 'object' || result === null) {
        throw new Error('Netinkamas serverio atsakymas.');
    }

    if (!response.ok) {
        const message = 'error' in result && typeof result.error === 'string'
            ? result.error
            : `Nepavyko įkelti nuotraukos (HTTP ${response.status}).`;
        throw new Error(message);
    }

    if (
        !('id' in result) || typeof result.id !== 'string' ||
        !('path' in result) || typeof result.path !== 'string' ||
        !('url' in result) || typeof result.url !== 'string'
    ) {
        throw new Error('Netinkamas serverio atsakymas.');
    }

    return {
        id: result.id,
        path: result.path,
        url: result.url,
    };
}

export async function deleteUploadedImage(
    image: UploadedImage
): Promise<void> {
    const serverUrl =
        process.env.EXPO_PUBLIC_IMAGE_SERVER_URL?.replace(/\/+$/, '');

    const user = auth.currentUser;

    if (!serverUrl || !user) {
        throw new Error('Nuotraukai pašalinti reikia serverio adreso ir prisijungimo.');
    }

    if (!/^\/images\/[a-f0-9]{64}\/[a-f0-9-]{36}\.jpg$/.test(image.path)) {
        throw new Error('Netinkamas nuotraukos kelias.');
    }

    const token = await user.getIdToken();

    const response = await fetch(`${serverUrl}${image.path}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok && response.status !== 404) {
        throw new Error(`Nepavyko pašalinti nuotraukos (HTTP ${response.status}).`);
    }
}