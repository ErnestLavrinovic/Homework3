import { View, FlatList, Pressable, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { styles } from '../styles/styles';
import { sampleAds } from '../data/ads';
import AdCard from '../components/AdCard';
import { useState } from 'react';
import type { AdCategory } from '../types/Ad';

type Props = NativeStackScreenProps<RootStackParamList, 'Ads'>;

export default function AdsScreen({ navigation }: Props) {
    const [selectedCategory, setSelectedCategory] =
        useState<AdCategory | 'all'>('all');
    const filteredAds =
        selectedCategory === 'all'
            ? sampleAds
            : sampleAds.filter(ad => ad.category === selectedCategory);
    const categoryFilters: {
        value: AdCategory | 'all';
        label: string;
    }[] = [
            { value: 'all', label: 'Visi' },
            { value: 'tables', label: 'Stalai' },
            { value: 'chairs', label: 'Kėdės' },
            { value: 'cabinets', label: 'Spintos' },
        ];
    return (
        <View style={styles.container}>
            <View style={styles.filterRow}>
                {categoryFilters.map(category => (
                    <Pressable
                        key={category.value}
                        onPress={() => setSelectedCategory(category.value)}
                        style={[
                            styles.filterButton,
                            selectedCategory === category.value &&
                            styles.filterButtonActive,
                        ]}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                selectedCategory === category.value &&
                                styles.filterTextActive,
                            ]}
                        >
                            {category.label}
                        </Text>
                    </Pressable>
                ))}
            </View>
            <FlatList
                data={filteredAds}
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