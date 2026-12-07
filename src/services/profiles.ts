import { doc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';

export function subscribeToAuthorName(
    authorId: string,
    onUpdate: (name: string | null) => void,
    onError: (message: string) => void
) {
    return onSnapshot(
        doc(db, 'publicProfiles', authorId),
        snapshot => {
            const name = snapshot.data()?.name;

            onUpdate(
                typeof name === 'string' ? name : null
            );
        },
        error => {
            onError(error.message);
        }
    );
}