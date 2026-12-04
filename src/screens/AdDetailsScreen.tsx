import { Text, View, Image, ScrollView, useWindowDimensions } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { styles } from '../styles/styles';
import { sampleAds } from '../data/ads';
import { sampleAuthors } from '../data/authors';
import { useState } from 'react';

type Props = NativeStackScreenProps<RootStackParamList, 'AdDetails'>;

export default function AdDetailsScreen({ route }: Props) {
    const { adId } = route.params;
    const ad = sampleAds.find(item => item.id === adId);
    const { width } = useWindowDimensions();
    const imageWidth = width - 40;
    const [activeImage, setActiveImage] = useState(0);

    if (!ad) {
        return (
            <View style={styles.container}>
                <Text>Skelbimas nerastas.</Text>
            </View>
        );
    }

    return (
        <ScrollView
            style={styles.detailsScreen}
            contentContainerStyle={styles.detailsScreenContent}
        >
            <ScrollView
                horizontal
                style={[styles.gallery, { width: imageWidth }]}
                pagingEnabled
                snapToInterval={imageWidth}
                decelerationRate="fast"
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={({ nativeEvent }) => {
                    const index = Math.round(
                        nativeEvent.contentOffset.x / imageWidth
                    );
                    setActiveImage(index);
                }}
            >
                {ad.images.map((image, index) => (
                    <Image
                        key={index}
                        source={image}
                        style={[styles.galleryImage, { width: imageWidth }]}
                    />
                ))}
            </ScrollView>
            <View style={styles.galleryIndicators}>
                {ad.images.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.galleryDot,
                            index === activeImage && styles.galleryDotActive,
                        ]}
                    />
                ))}
            </View>

            <Text style={styles.galleryCounter}>
                {activeImage + 1} / {ad.images.length}
            </Text>
            <View style={styles.detailsContent}>
                <Text style={styles.detailsTitle}>{ad.title}</Text>
                <Text style={styles.detailsPrice}>{ad.price} €</Text>
                <View style={styles.categoryBadge}>
                    <Text style={styles.categoryBadgeText}>
                        {ad.category === 'tables' ? 'Stalai' : ad.category === 'chairs' ? 'Kėdės' : 'Spintos'}
                    </Text>
                </View>
                <View style={styles.detailsDivider} />
                <Text style={styles.detailsSectionTitle}>Aprašymas</Text>
                <Text style={styles.detailsDescription}>{ad.description}</Text>
                <View style={styles.detailsDivider} />
                <Text style={styles.detailsSectionTitle}>Pardavėjas</Text>
                <Text style={styles.detailsDescription}>
                    {sampleAuthors[ad.authorId]?.name ?? 'Nežinomas pardavėjas'}
                </Text>
            </View>
        </ScrollView>
    );
}


