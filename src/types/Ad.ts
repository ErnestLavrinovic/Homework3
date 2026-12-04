import type { ImageSourcePropType } from 'react-native';

export type AdCategory = 'tables' | 'chairs' | 'cabinets';

export interface Ad {
    id: string;
    title: string;
    description: string;
    price: number;
    category: AdCategory;
    images: ImageSourcePropType[];
    authorId: string;
}
