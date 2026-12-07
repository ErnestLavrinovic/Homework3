import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHeaderHeight } from '@react-navigation/elements';
import { createListing, getListing, updateListing } from '../services/listings';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { useRef, useState, useEffect } from 'react';
import { ScrollView, Text, TextInput, View, Pressable, Alert, Image, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import type { ListingFormValues } from '../types/Listing';
import type { AdCategory } from '../types/Ad';
import { useTheme } from '../contexts/ThemeContext';
import { styles } from '../styles/styles';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../contexts/AuthContext';
import { useImageServer } from '../contexts/ImageServerContext';

const categories: { value: AdCategory; label: string }[] = [
    { value: 'tables', label: 'Stalai' },
    { value: 'chairs', label: 'Kėdės' },
    { value: 'cabinets', label: 'Spintos' },
];

type Props = NativeStackScreenProps<RootStackParamList, 'ListingForm'>;

export default function ListingFormScreen({ navigation, route }: Props) {
    const adId = route.params?.adId;
    const isEditing = Boolean(adId);
    const { colors } = useTheme();
    const { baseUrl } = useImageServer();
    const insets = useSafeAreaInsets();
    const headerHeight = useHeaderHeight();
    const [photos, setPhotos] = useState<ImagePicker.ImagePickerAsset[]>([]);
    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState('');
    const savingRef = useRef(false);
    const { user } = useAuth();
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(isEditing);
    const [loadError, setLoadError] = useState('');

    const [values, setValues] = useState<ListingFormValues>({
        title: '',
        description: '',
        price: '',
        category: 'tables',
    });

    useEffect(() => {
        if (!adId) return;

        let cancelled = false;

        async function loadListing() {
            setIsLoading(true);
            setLoadError('');

            try {
                const listing = await getListing(adId!);

                if (cancelled) return;

                if (!listing) {
                    throw new Error('Skelbimas nerastas.');
                }

                if (listing.authorId !== user?.uid) {
                    throw new Error('Gali redaguoti tik savo skelbimus.');
                }

                setValues({
                    title: listing.title,
                    description: listing.description,
                    price: String(listing.price),
                    category: listing.category,
                });

                setExistingImages(listing.images);
            } catch (error) {
                if (!cancelled) {
                    setLoadError(
                        error instanceof Error
                            ? error.message
                            : 'Nepavyko užkrauti skelbimo.'
                    );
                }
            } finally {
                if (!cancelled) setIsLoading(false);
            }
        }

        loadListing();

        return () => {
            cancelled = true;
        };
    }, [adId, user?.uid]);

    const inputStyle = [
        styles.authInput,
        {
            color: colors.text,
            backgroundColor: colors.surface,
            borderColor: colors.border,
        },
    ];

    async function pickFromGallery() {
        if (savingRef.current) return;
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsMultipleSelection: true,
                quality: 0.8,
            });

            if (!result.canceled) {
                setPhotos(previous => [...previous, ...result.assets]);
                setSaveError('');
            }
        } catch {
            Alert.alert('Klaida', 'Nepavyko atidaryti galerijos.');
        }
    }

    async function takePhoto() {
        if (savingRef.current) return;
        try {
            const permission =
                await ImagePicker.requestCameraPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    'Reikalingas leidimas',
                    'Leisk programėlei naudoti kamerą telefono nustatymuose.'
                );
                return;
            }

            const result = await ImagePicker.launchCameraAsync({
                mediaTypes: ['images'],
                quality: 0.8,
            });

            if (!result.canceled) {
                setPhotos(previous => [...previous, ...result.assets]);
                setSaveError('');
            }
        } catch {
            Alert.alert('Klaida', 'Nepavyko atidaryti kameros.');
        }
    }

    async function handleSave() {
        if (savingRef.current) return;

        if (!baseUrl) {
            setSaveError('Nuotraukų serverio adresas nepasiekiamas.');
            return;
        }

        savingRef.current = true;
        setIsSaving(true);
        setSaveError('');

        try {
            if (adId) {
                await updateListing(
                    adId,
                    values,
                    [...existingImages],
                    [...photos],
                    baseUrl
                );
            } else {
                await createListing(values, [...photos], baseUrl);
            }

            Alert.alert(
                'Išsaugota',
                adId
                    ? 'Skelbimas atnaujintas.'
                    : 'Skelbimas sukurtas.'
            );

            navigation.goBack();
        } catch (error) {
            setSaveError(
                error instanceof Error
                    ? error.message
                    : 'Skelbimo išsaugoti nepavyko.'
            );
        } finally {
            savingRef.current = false;
            setIsSaving(false);
        }
    }

    if (isLoading || loadError) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <Text style={{ color: colors.text }}>
                    {isLoading ? 'Kraunamas skelbimas...' : loadError}
                </Text>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            style={[styles.listingFormScreen, { backgroundColor: colors.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : 0}
        >
            <ScrollView
                style={styles.listingFormScreen}
                contentContainerStyle={[
                    styles.listingFormContent,
                    { paddingBottom: insets.bottom + 32 },
                ]}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                showsVerticalScrollIndicator={false}
            >
                <Text style={[styles.screenTitle, { color: colors.text }]}>
                    {isEditing ? 'Redaguoti skelbimą' : 'Naujas skelbimas'}
                </Text>
                <TextInput
                    editable={!isSaving}
                    style={inputStyle}
                    value={values.title}
                    onChangeText={title =>
                        setValues(previous => ({ ...previous, title }))
                    }
                    placeholder="Skelbimo pavadinimas"
                    placeholderTextColor={colors.secondaryText}
                />
                <TextInput
                    editable={!isSaving}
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
                    editable={!isSaving}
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
                                disabled={isSaving}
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
                <View style={styles.photoSection}>
                    <Text style={[styles.detailsSectionTitle, { color: colors.text }]}>
                        Nuotraukos: {existingImages.length + photos.length}
                    </Text>

                    <View style={styles.filterRow}>
                        <Pressable //gallery button
                            disabled={isSaving}
                            onPress={pickFromGallery}
                            style={[styles.filterButton, { backgroundColor: colors.badge }]}
                        >
                            <Text style={{ color: colors.text }}>Pasirinkti iš galerijos</Text>
                        </Pressable>
                        <Pressable //camera button
                            disabled={isSaving}
                            onPress={takePhoto}
                            style={[styles.filterButton, { backgroundColor: colors.badge }]}
                        >
                            <Text style={{ color: colors.text }}>Fotografuoti</Text>
                        </Pressable>
                    </View>
                    <View style={styles.photoGrid}>
                        {existingImages.map((url, index) => (
                            <View key={`${url}-${index}`} style={styles.photoItem}>
                                <Image
                                    source={baseUrl ? { uri: `${baseUrl}${url}` } : undefined}
                                    style={styles.photoThumbnail}
                                />

                                <Pressable
                                    disabled={isSaving}
                                    onPress={() => {
                                        setExistingImages(previous =>
                                            previous.filter((_, position) => position !== index)
                                        );
                                        setSaveError('');
                                    }}
                                    style={[
                                        styles.photoRemove,
                                        { backgroundColor: colors.badge },
                                    ]}
                                >
                                    <Text style={{ color: colors.text }}>
                                        Pašalinti
                                    </Text>
                                </Pressable>
                            </View>
                        ))}
                        {photos.map((photo, index) => ( // miniatiuros
                            <View key={`${photo.uri}-${index}`} style={styles.photoItem}>
                                <Image
                                    source={{ uri: photo.uri }}
                                    style={styles.photoThumbnail}
                                />

                                <Pressable //delete photo button
                                    disabled={isSaving}
                                    onPress={() =>
                                        setPhotos(previous =>
                                            previous.filter((_, position) => position !== index)
                                        )
                                    }
                                    style={[
                                        styles.photoRemove,
                                        { backgroundColor: colors.badge },
                                    ]}
                                >
                                    <Text style={{ color: colors.text }}>Pašalinti</Text>
                                </Pressable>
                            </View>
                        ))}
                    </View>
                    {saveError !== '' && (
                        <Text style={styles.authError}>{saveError}</Text>
                    )}
                    <Pressable
                        onPress={handleSave}
                        disabled={isSaving}
                        style={[
                            styles.authButton,
                            { backgroundColor: colors.primary },
                            isSaving && styles.authButtonDisabled,
                        ]}
                    >
                        {isSaving ? (
                            <ActivityIndicator color={colors.background} />
                        ) : (
                            <Text style={[styles.authButtonText, { color: colors.background }]}>
                                Išsaugoti skelbimą
                            </Text>
                        )}
                    </Pressable>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}








