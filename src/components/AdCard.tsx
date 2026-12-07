import { Image, Pressable, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import { subscribeToAuthorName } from '../services/profiles';
import { styles } from '../styles/styles';
import { useTheme } from '../contexts/ThemeContext';
import type { Listing } from '../types/Listing';
import { useImageServer } from '../contexts/ImageServerContext';

interface Props {
    ad: Listing;
    onPress: () => void;
}

export default function AdCard({ ad, onPress }: Props) {
    const { colors } = useTheme();
    const [authorName, setAuthorName] = useState<string | null>(null);
    const [isAuthorLoading, setIsAuthorLoading] = useState(true);
    const [authorError, setAuthorError] = useState('');
    const { baseUrl } = useImageServer();

    useEffect(() => {
        setAuthorName(null);
        setIsAuthorLoading(true);
        setAuthorError('');

        const unsubscribe = subscribeToAuthorName(
            ad.authorId,
            name => {
                setAuthorName(name);
                setIsAuthorLoading(false);
                setAuthorError('');
            },
            message => {
                setAuthorError(message);
                setIsAuthorLoading(false);
            }
        );

        return unsubscribe;
    }, [ad.authorId]);
    return (
        <Pressable style={[styles.adCard, { backgroundColor: colors.surface }]} onPress={onPress}>
            {ad.images.length > 0 && (
                <Image
                    source={baseUrl ? { uri: `${baseUrl}${ad.images[0]}` } : undefined}
                    style={styles.adImage}
                />
            )}

            <View style={styles.adContent}>
                <Text style={[styles.adTitle, { color: colors.text }]} numberOfLines={2}>
                    {ad.title}
                </Text>
                <Text style={[styles.adPrice, { color: colors.primary }]}>{ad.price} €</Text>
                <Text style={[styles.adAuthor, { color: colors.secondaryText }]}>
                    Pardavėjas: {isAuthorLoading
                        ? 'Kraunama...'
                        : authorError
                            ? 'Vardo gauti nepavyko'
                            : authorName ?? 'Nežinomas pardavėjas'}
                </Text>
            </View>
        </Pressable>
    );
}

