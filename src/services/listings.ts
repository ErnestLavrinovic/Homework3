import { collection, doc, setDoc, onSnapshot, deleteDoc, getDoc, updateDoc } from 'firebase/firestore';
import type { ImagePickerAsset } from 'expo-image-picker';
import type { ListingFormValues, Listing } from '../types/Listing';
import { auth, db } from './firebase';
import { uploadImage, deleteUploadedImage } from './imageStorage';
import type { UploadedImage } from './imageStorage';

function validateListing(
    values: ListingFormValues,
    imageCount: number
) {
    const title = values.title.trim();
    const description = values.description.trim();
    const priceText = values.price.trim().replace(',', '.');
    const price = Number(priceText);

    if (!title || title.length > 150) {
        throw new Error('Pavadinimas turi būti nuo 1 iki 150 simbolių.');
    }

    if (!description || description.length > 5000) {
        throw new Error('Aprašymas turi būti nuo 1 iki 5000 simbolių.');
    }

    if (
        !/^\d+(\.\d{1,2})?$/.test(priceText) ||
        !Number.isFinite(price)
    ) {
        throw new Error('Įvesk kainą nuo 0 €, iki dviejų skaitmenų po kablelio.');
    }

    if (imageCount < 2 || imageCount > 10) {
        throw new Error('Pridėk nuo 2 iki 10 nuotraukų.');
    }

    return {
        title,
        description,
        price,
        category: values.category,
    };
}

export async function createListing(
    values: ListingFormValues,
    photos: ImagePickerAsset[],
    serverUrl: string
): Promise<string> {
    const user = auth.currentUser;

    if (!user) {
        throw new Error('Prisijunk, kad galėtum sukurti skelbimą.');
    }

    const { title, description, price } =
        validateListing(values, photos.length);

    const listingRef = doc(collection(db, 'ads'));
    const uploadedImages: UploadedImage[] = [];

    try {
        for (const photo of photos) {
            if (auth.currentUser?.uid !== user.uid) {
                throw new Error('Prisijungimo sesija pasikeitė.');
            }

            const uploadedImage = await uploadImage(photo, serverUrl);
            uploadedImages.push(uploadedImage);
        }

        if (auth.currentUser?.uid !== user.uid) {
            throw new Error('Prisijungimo sesija pasikeitė.');
        }

        await setDoc(listingRef, {
            title,
            description,
            price,
            category: values.category,
            images: uploadedImages.map(image => image.path),
            authorId: user.uid,
        });
    } catch (error) {
        const cleanupResults = await Promise.allSettled(
            uploadedImages.map(image => deleteUploadedImage(image, serverUrl))
        );

        const cleanupFailed = cleanupResults.some(
            result => result.status === 'rejected'
        );

        if (cleanupFailed) {
            throw new Error(
                'Skelbimo išsaugoti nepavyko. Dalies įkeltų nuotraukų ' +
                'nepavyko pašalinti iš serverio.'
            );
        }

        throw error;
    }

    return listingRef.id;
}

export function subscribeToListings(
    onUpdate: (listings: Listing[]) => void,
    onError: (message: string) => void
) {
    return onSnapshot(
        collection(db, 'ads'),
        snapshot => {
            const listings = snapshot.docs.map(document => ({
                ...document.data(),
                id: document.id,
            } as Listing));

            onUpdate(listings);
        },
        error => {
            onError(error.message);
        }
    );
}

export function subscribeToListing(
    adId: string,
    onUpdate: (listing: Listing | null) => void,
    onError: (message: string) => void
) {
    return onSnapshot(
        doc(db, 'ads', adId),
        snapshot => {
            if (!snapshot.exists()) {
                onUpdate(null);
                return;
            }

            const listing = {
                ...snapshot.data(),
                id: snapshot.id,
            } as Listing;

            onUpdate(listing);
        },
        error => {
            onError(error.message);
        }
    );
}

export async function deleteListing(adId: string): Promise<void> {
    if (!auth.currentUser) {
        throw new Error('Prisijunk, kad galėtum ištrinti skelbimą.');
    }

    await deleteDoc(doc(db, 'ads', adId));
}

export async function getListing(adId: string): Promise<Listing | null> {
    const snapshot = await getDoc(doc(db, 'ads', adId));

    if (!snapshot.exists()) return null;

    return {
        ...snapshot.data(),
        id: snapshot.id,
    } as Listing;
}

export async function updateListing(
    adId: string,
    values: ListingFormValues,
    existingImages: string[],
    photos: ImagePickerAsset[],
    serverUrl: string
): Promise<void> {
    const user = auth.currentUser;

    if (!user) {
        throw new Error('Prisijunk, kad galėtum redaguoti skelbimą.');
    }

    const data = validateListing(
        values,
        existingImages.length + photos.length
    );

    const listing = await getListing(adId);

    if (!listing) {
        throw new Error('Skelbimas nerastas.');
    }

    if (listing.authorId !== user.uid) {
        throw new Error('Gali redaguoti tik savo skelbimus.');
    }

    const images = [...existingImages];

    for (const photo of photos) {
        if (auth.currentUser?.uid !== user.uid) {
            throw new Error('Prisijungimo sesija pasikeitė.');
        }

        const uploadedImage = await uploadImage(photo, serverUrl);
        images.push(uploadedImage.path);
    }

    if (auth.currentUser?.uid !== user.uid) {
        throw new Error('Prisijungimo sesija pasikeitė.');
    }

    await updateDoc(doc(db, 'ads', adId), {
        ...data,
        images,
    });
}
