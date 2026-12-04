import { Image, Pressable, Text, View } from 'react-native';
import type { Ad } from '../types/Ad';
import { sampleAuthors } from '../data/authors';
import { styles } from '../styles/styles';

interface Props {
    ad: Ad;
    onPress: () => void;
}

export default function AdCard({ ad, onPress }: Props) {
    return (
        <Pressable style={styles.adCard} onPress={onPress}>
            {ad.images.length > 0 && (
                <Image source={ad.images[0]} style={styles.adImage} />
            )}

            <View style={styles.adContent}>
                <Text style={styles.adTitle} numberOfLines={2}>
                    {ad.title}
                </Text>
                <Text style={styles.adPrice}>{ad.price} €</Text>
                <Text style={styles.adAuthor}>
                    Pardavėjas: {sampleAuthors[ad.authorId]?.name ?? 'Nežinomas pardavėjas'}
                </Text>
            </View>
        </Pressable>
    );
}
