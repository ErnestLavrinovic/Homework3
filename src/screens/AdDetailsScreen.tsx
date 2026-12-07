import { Text, View, Image, ScrollView, useWindowDimensions, Pressable, Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { styles } from '../styles/styles';
import { subscribeToAuthorName } from '../services/profiles';
import { useEffect, useState } from 'react';
import { subscribeToListing, deleteListing } from '../services/listings';
import type { Listing } from '../types/Listing';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useImageServer } from '../contexts/ImageServerContext';

type Props = NativeStackScreenProps<RootStackParamList, 'AdDetails'>;

export default function AdDetailsScreen({ route, navigation }: Props) {
    const { colors } = useTheme();
    const { adId } = route.params;
    const [ad, setAd] = useState<Listing | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const { width } = useWindowDimensions();
    const imageWidth = width - 40;
    const [activeImage, setActiveImage] = useState(0);
    const [authorName, setAuthorName] = useState<string | null>(null);
    const [isAuthorLoading, setIsAuthorLoading] = useState(true);
    const [authorError, setAuthorError] = useState('');
    const { user } = useAuth();
    const [isDeleting, setIsDeleting] = useState(false);
    const { baseUrl } = useImageServer();

    useEffect(() => {
        setIsLoading(true);
        setError('');
        setAd(null);
        setActiveImage(0);

        const unsubscribe = subscribeToListing(
            adId,
            listing => {
                setAd(listing);
                setIsLoading(false);
                setError('');
            },
            message => {
                setError(message);
                setIsLoading(false);
            }
        );

        return unsubscribe;
    }, [adId]);


    const authorId = ad?.authorId;

    useEffect(() => {
        setAuthorName(null);
        setAuthorError('');
        setIsAuthorLoading(true);

        if (!authorId) return;

        return subscribeToAuthorName(
            authorId,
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
    }, [authorId]);

    if (isLoading || error || !ad) {
        return (
            <View
                style={[
                    styles.container,
                    { backgroundColor: colors.background },
                ]}
            >
                <Text style={{ color: colors.text }}>
                    {isLoading
                        ? 'Kraunamas skelbimas...'
                        : error
                            ? `Nepavyko gauti skelbimo: ${error}`
                            : 'Skelbimas nerastas.'}
                </Text>
            </View>
        );
    }

    function handleDelete() {
        if (!ad || isDeleting || user?.uid !== ad.authorId) return;

        const listingId = ad.id;

        Alert.alert(
            'Ištrinti skelbimą?',
            'Šio veiksmo atšaukti negalėsi.',
            [
                { text: 'Atšaukti', style: 'cancel' },
                {
                    text: 'Ištrinti',
                    style: 'destructive',
                    onPress: async () => {
                        setIsDeleting(true);

                        try {
                            await deleteListing(listingId);
                            navigation.goBack();
                        } catch (error) {
                            Alert.alert(
                                'Ištrinti nepavyko',
                                error instanceof Error
                                    ? error.message
                                    : 'Bandyk dar kartą.'
                            );
                        } finally {
                            setIsDeleting(false);
                        }
                    },
                },
            ]
        );
    }

    return (
        <ScrollView
            style={[styles.detailsScreen, { backgroundColor: colors.background }]}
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
                        source={baseUrl ? { uri: `${baseUrl}${image}` } : undefined}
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
                            { backgroundColor: index === activeImage ? colors.primary : colors.border },
                        ]}
                    />
                ))}
            </View>

            <Text style={[styles.galleryCounter, { color: colors.secondaryText }]}>
                {activeImage + 1} / {ad.images.length}
            </Text>
            <View style={styles.detailsContent}>
                <Text style={[styles.detailsTitle, { color: colors.text }]}>{ad.title}</Text>
                <Text style={[styles.detailsPrice, { color: colors.primary }]}>{ad.price} €</Text>
                <View style={[styles.categoryBadge, { backgroundColor: colors.badge }]}>
                    <Text style={[styles.categoryBadgeText, { color: colors.primary }]}>
                        {ad.category === 'tables' ? 'Stalai' : ad.category === 'chairs' ? 'Kėdės' : 'Spintos'}
                    </Text>
                </View>
                <View style={[styles.detailsDivider, { backgroundColor: colors.border }]} />
                <Text style={[styles.detailsSectionTitle, { color: colors.text }]}>Aprašymas</Text>
                <Text style={[styles.detailsDescription, { color: colors.secondaryText }]}>{ad.description}</Text>
                <View style={[styles.detailsDivider, { backgroundColor: colors.border }]} />
                <Text style={[styles.detailsSectionTitle, { color: colors.text }]}>Pardavėjas</Text>
                <Text
                    style={[
                        styles.detailsDescription,
                        { color: colors.secondaryText },
                    ]}
                >
                    {isAuthorLoading
                        ? 'Kraunama...'
                        : authorError
                            ? 'Vardo gauti nepavyko'
                            : authorName ?? 'Nežinomas pardavėjas'}
                </Text>
                {user?.uid === ad.authorId && (
                    <View style={styles.ownerActions}>
                        <Pressable
                            onPress={() => navigation.navigate('ListingForm', { adId: ad.id })}
                            disabled={isDeleting}
                            style={[
                                styles.authButton,
                                styles.ownerActionButton,
                                { backgroundColor: colors.primary },
                                isDeleting && styles.authButtonDisabled,
                            ]}
                        >
                            <Text style={[styles.authButtonText, styles.ownerActionText, { color: colors.background }]}>
                                Redaguoti
                            </Text>
                        </Pressable>
                        <Pressable
                            onPress={handleDelete}
                            disabled={isDeleting}
                            style={[
                                styles.authButton,
                                styles.ownerActionButton,
                                { backgroundColor: colors.badge },
                                isDeleting && styles.authButtonDisabled,
                            ]}
                        >
                            <Text style={[styles.authButtonText, styles.ownerActionText, { color: colors.text }]}>
                                {isDeleting ? 'Trinama...' : 'Ištrinti'}
                            </Text>
                        </Pressable>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}


