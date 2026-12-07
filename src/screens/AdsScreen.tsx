import { View, FlatList, Pressable, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { styles } from '../styles/styles';
import AdCard from '../components/AdCard';
import { useState, useEffect } from 'react';
import type { AdCategory } from '../types/Ad';
import { useTheme } from '../contexts/ThemeContext';
import { subscribeToListings } from '../services/listings';
import type { Listing } from '../types/Listing';


type Props = NativeStackScreenProps<RootStackParamList, 'Ads'>;

export default function AdsScreen({ navigation }: Props) {
    const [listings, setListings] = useState<Listing[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedCategory, setSelectedCategory] =
        useState<AdCategory | 'all'>('all');
    const filteredAds =
        selectedCategory === 'all'
            ? listings
            : listings.filter(ad => ad.category === selectedCategory);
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

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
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
            <FlatList
                data={filteredAds}
                ListEmptyComponent={
                    <Text style={{ color: colors.secondaryText }}>
                        {isLoading
                            ? 'Kraunami skelbimai...'
                            : error
                                ? `Nepavyko gauti skelbimų: ${error}`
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
        </View>
    )
}


