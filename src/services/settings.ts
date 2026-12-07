import { doc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';

export function subscribeToImageServer(
    onUpdate: (baseUrl: string) => void,
    onError: (message: string) => void
) {
    return onSnapshot(
        doc(db, 'settings', 'imageServer'),
        snapshot => {
            const baseUrl = snapshot.data()?.baseUrl;

            if (typeof baseUrl !== 'string' || !baseUrl.trim()) {
                onError('Nenustatytas nuotraukų serverio adresas.');
                return;
            }

            try {
                const url = new URL(baseUrl.trim());

                if (
                    url.protocol !== 'https:' ||
                    url.username ||
                    url.password ||
                    url.pathname !== '/' ||
                    url.search ||
                    url.hash
                ) {
                    throw new Error();
                }

                onUpdate(url.origin);
            } catch {
                onError('Netinkamas nuotraukų serverio adresas.');
            }
        },
        error => {
            onError(error.message);
        }
    );
}