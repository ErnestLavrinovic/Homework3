import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { subscribeToImageServer } from '../services/settings';

interface ImageServerContextValue {
    baseUrl: string;
    isLoading: boolean;
    error: string;
}

const ImageServerContext =
    createContext<ImageServerContextValue | undefined>(undefined);

export function ImageServerProvider({ children }: { children: ReactNode }) {
    const [baseUrl, setBaseUrl] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        return subscribeToImageServer(
            url => {
                setBaseUrl(url);
                setError('');
                setIsLoading(false);
            },
            message => {
                setBaseUrl('');
                setError(message);
                setIsLoading(false);
            }
        );
    }, []);

    return (
        <ImageServerContext.Provider value={{ baseUrl, isLoading, error }}>
            {children}
        </ImageServerContext.Provider>
    );
}

export function useImageServer() {
    const context = useContext(ImageServerContext);

    if (context === undefined) {
        throw new Error(
            'useImageServer turi būti naudojamas ImageServerProvider viduje.'
        );
    }

    return context;
}