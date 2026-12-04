import { Image, Pressable, Text, View } from 'react-native';
import type { Ad } from '../types/Ad';
import { sampleAuthors } from '../data/authors';
import { styles } from '../styles/styles';
import { useTheme } from '../contexts/ThemeContext';

interface Props {
    ad: Ad;
    onPress: () => void;
}

export default function AdCard({ ad, onPress }: Props) {
    const { colors } = useTheme();
    return (
        <Pressable style={[styles.adCard, { backgroundColor: colors.surface }]} onPress={onPress}>
            {ad.images.length > 0 && (
                <Image source={ad.images[0]} style={styles.adImage} />
            )}

            <View style={styles.adContent}>
                <Text style={[styles.adTitle, { color: colors.text }]} numberOfLines={2}>
                    {ad.title}
                </Text>
                <Text style={[styles.adPrice, { color: colors.primary }]}>{ad.price} €</Text>
                <Text style={[styles.adAuthor, { color: colors.secondaryText }]}>
                    Pardavėjas: {sampleAuthors[ad.authorId]?.name ?? 'Nežinomas pardavėjas'}
                </Text>
            </View>
        </Pressable>
    ); 
}

