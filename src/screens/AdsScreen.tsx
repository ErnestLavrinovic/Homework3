import { View, FlatList, Pressable, Text, Animated } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { styles } from '../styles/styles';
import AdCard from '../components/AdCard';
import { useState, useEffect, useRef } from 'react';
import type { AdCategory } from '../types/Ad';
import { useTheme } from '../contexts/ThemeContext';
import { subscribeToListings } from '../services/listings';
import type { Listing } from '../types/Listing';
import { useAuth } from '../contexts/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Ads'>;

export default function AdsScreen({ navigation }: Props) {
    const listOpacity = useRef(new Animated.Value(1)).current;
    const [listings, setListings] = useState<Listing[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();
    const [onlyMine, setOnlyMine] = useState(false);
    const [selectedCategory, setSelectedCategory] =
        useState<AdCategory | 'all'>('all');
    const visibleListings =
        onlyMine && user
            ? listings.filter(ad => ad.authorId === user.uid)
            : listings;

    const filteredAds =
        selectedCategory === 'all'
            ? visibleListings
            : visibleListings.filter(
                ad => ad.category === selectedCategory
            );
    const categoryFilters: {
        value: AdCategory | 'all';
        label: string;
    }[] = [
        { value: 'all', label: 'Visi' },
        { value: 'tables', label: 'Stalai' },
        { value: 'chairs', label: 'Kėdės' },
        { value: 'cabinets', label: 'Spintos' },
    ];
    const { colors } = useTheme();

    useEffect(() => {
        setOnlyMine(false);
    }, [user?.uid]);

    useEffect(() => {
        const unsubscribe = subscribeToListings(
            receivedListings => {
                setListings(receivedListings);
                setIsLoading(false);
                setError('');
            },
            message => {
                setError(message);
                setIsLoading(false);
            }
        );

        return unsubscribe;
    }, []);

    useEffect(() => {
        listOpacity.setValue(0.25);

        const animation = Animated.timing(listOpacity, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
        });

        animation.start();

        return () => animation.stop();
    }, [selectedCategory, onlyMine, listOpacity]);

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {user && (
                <View style={styles.filterRow}>
                    {[
                        { label: 'Visi skelbimai', value: false },
                        { label: 'Mano skelbimai', value: true },
                    ].map(filter => (
                        <Pressable
                            key={filter.label}
                            onPress={() => setOnlyMine(filter.value)}
                            style={[
                                styles.filterButton,
                                {
                                    backgroundColor:
                                        onlyMine === filter.value
                                            ? colors.primary
                                            : colors.badge,
                                },
                            ]}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    {
                                        color:
                                            onlyMine === filter.value
                                                ? colors.background
                                                : colors.text,
                                    },
                                ]}
                            >
                                {filter.label}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            )}
            <View style={styles.filterRow}>
                {categoryFilters.map(category => (
                    <Pressable
                        key={category.value}
                        onPress={() => setSelectedCategory(category.value)}
                        style={[
                            styles.filterButton,
                            {
                                backgroundColor: selectedCategory === category.value
                                    ? colors.primary
                                    : colors.badge,
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                {
                                    color: selectedCategory === category.value
                                        ? colors.background
                                        : colors.text,
                                },
                            ]}
                        >
                            {category.label}
                        </Text>
                    </Pressable>
                ))}
            </View>
            <Animated.View
                style={[styles.animatedList, { opacity: listOpacity }]}
            >
                <FlatList
                    data={filteredAds}
                    ListEmptyComponent={
                        <Text style={{ color: colors.secondaryText }}>
                            {isLoading
                                ? 'Kraunami skelbimai...'
                                : error
                                    ? `Nepavyko gauti skelbimų: ${error}`
                                    : onlyMine
                                        ? 'Šioje kategorijoje savo skelbimų dar neturi.'
                                        : 'Šioje kategorijoje skelbimų nėra.'}
                        </Text>
                    }
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <AdCard
                            ad={item}
                            onPress={() => navigation.navigate('AdDetails', { adId: item.id })}
                        />
                    )}
                />
            </Animated.View>
        </View>
    );
}
