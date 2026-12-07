import type { AdCategory } from './Ad';

export interface Listing {
    id: string;
    title: string;
    description: string;
    price: number;
    category: AdCategory;
    images: string[];
    authorId: string;
}

export interface ListingFormValues {
    title: string;
    description: string;
    price: string;
    imageUrls: string[];
    category: AdCategory;
}

