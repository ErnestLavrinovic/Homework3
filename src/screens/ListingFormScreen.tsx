import { useState } from 'react';
import { ScrollView, Text, TextInput, View, Pressable } from 'react-native';
import type { ListingFormValues } from '../types/Listing';
import type { AdCategory } from '../types/Ad';
import { useTheme } from '../contexts/ThemeContext';
import { styles } from '../styles/styles';

const categories: { value: AdCategory; label: string }[] = [
    { value: 'tables', label: 'Stalai' },
    { value: 'chairs', label: 'Kėdės' },
    { value: 'cabinets', label: 'Spintos' },
];

export default function ListingFormScreen() {
    const { colors } = useTheme();

    const [values, setValues] = useState<ListingFormValues>({
        title: '',
        description: '',
        price: '',
        category: 'tables',
        imageUrls: ['', ''],
    });

    const inputStyle = [
        styles.authInput,
        {
            color: colors.text,
            backgroundColor: colors.surface,
            borderColor: colors.border,
        },
    ];

    return (
        <ScrollView
            style={[styles.container, { backgroundColor: colors.background }]}
            keyboardShouldPersistTaps="handled"
        >
            <Text style={[styles.screenTitle, { color: colors.text }]}>
                Naujas skelbimas
            </Text>
            <TextInput
                style={inputStyle}
                value={values.title}
                onChangeText={title =>
                    setValues(previous => ({ ...previous, title }))
                }
                placeholder="Skelbimo pavadinimas"
                placeholderTextColor={colors.secondaryText}
            />
            <TextInput
                style={[inputStyle, styles.listingDescriptionInput]}
                value={values.description}
                onChangeText={description =>
                    setValues(previous => ({ ...previous, description }))
                }
                placeholder="Aprašymas: būklė, matmenys, atsiėmimas..."
                placeholderTextColor={colors.secondaryText}
                multiline
            />
            <TextInput
                style={inputStyle}
                value={values.price}
                onChangeText={price =>
                    setValues(previous => ({ ...previous, price }))
                }
                placeholder="Kaina (€)"
                placeholderTextColor={colors.secondaryText}
                keyboardType="decimal-pad"
            />
            <Text style={[styles.detailsSectionTitle, { color: colors.text }]}>
                Kategorija
            </Text>
            <View style={styles.filterRow}>
                {categories.map(category => {
                    const selected = values.category === category.value;

                    return (
                        <Pressable
                            key={category.value}
                            onPress={() =>
                                setValues(previous => ({
                                    ...previous,
                                    category: category.value,
                                }))
                            }
                            style={[
                                styles.filterButton,
                                {
                                    backgroundColor: selected
                                        ? colors.primary
                                        : colors.badge,
                                },
                            ]}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    {
                                        color: selected
                                            ? colors.background
                                            : colors.text,
                                    },
                                ]}
                            >
                                {category.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </ScrollView>
    );
}


