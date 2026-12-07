import { useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { styles } from '../styles/styles';
import { FirebaseError } from 'firebase/app';
import { createUserWithEmailAndPassword, deleteUser } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { doc, writeBatch } from 'firebase/firestore';
import type { DrawerScreenProps } from '@react-navigation/drawer';
import type { DrawerParamList } from '../types/navigation';
import { auth, db } from '../services/firebase';

type Props = DrawerScreenProps<DrawerParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
    const { colors } = useTheme();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    async function handleRegister() {
        if (isSubmitting) return;

        setError('');

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();

        if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
            setError('Užpildyk visus laukus.');
            return;
        }

        if (trimmedName.length > 100) {
            setError('Vardas gali būti iki 100 simbolių.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Slaptažodžiai nesutampa.');
            return;
        }

        if (password.length < 6) {
            setError('Slaptažodis turi būti bent 6 simbolių.');
            return;
        }

        setIsSubmitting(true);
        let createdUser: User | null = null;

        try {
            const credentials = await createUserWithEmailAndPassword(
                auth,
                trimmedEmail,
                password
            );

            createdUser = credentials.user;

            const batch = writeBatch(db);

            batch.set(doc(db, 'users', createdUser.uid), {
                name: trimmedName,
                email: trimmedEmail,
            });

            batch.set(doc(db, 'publicProfiles', createdUser.uid), {
                name: trimmedName,
            });

            await batch.commit();

            setPassword('');
            setConfirmPassword('');
            navigation.navigate('Listings');
        } catch (error) {
            if (createdUser) {
                try {
                    await deleteUser(createdUser);
                    setError('Profilio išsaugoti nepavyko. Bandyk registruotis dar kartą.');
                } catch {
                    setError(
                        'Paskyra sukurta, bet profilis neišsaugotas. ' +
                        'Nekurk paskyros pakartotinai — reikės sutvarkyti profilį.'
                    );
                }
            } else if (error instanceof FirebaseError) {
                switch (error.code) {
                    case 'auth/email-already-in-use':
                        setError('Šis el. paštas jau naudojamas.');
                        break;
                    case 'auth/invalid-email':
                        setError('Netinkamas el. pašto formatas.');
                        break;
                    case 'auth/weak-password':
                    case 'auth/password-does-not-meet-requirements':
                        setError('Slaptažodis neatitinka projekto reikalavimų.');
                        break;
                    case 'auth/network-request-failed':
                        setError('Patikrink interneto ryšį ir bandyk dar kartą.');
                        break;
                    case 'auth/too-many-requests':
                        setError('Per daug bandymų. Pabandyk vėliau.');
                        break;
                    default:
                        setError('Registracija nepavyko. Bandyk dar kartą.');
                }
            } else {
                setError('Įvyko netikėta klaida.');
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.screenTitle, { color: colors.text }]}>
                Sukurti paskyrą
            </Text>
            <TextInput
                style={[
                    styles.authInput,
                    {
                        color: colors.text,
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                    },
                ]}
                value={name}
                onChangeText={setName}
                placeholder="Vardas"
                placeholderTextColor={colors.secondaryText}
                autoCapitalize="words"
                autoCorrect={false}
                editable={!isSubmitting}
            />
            <TextInput
                style={[
                    styles.authInput,
                    {
                        color: colors.text,
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                    },
                ]}
                value={email}
                onChangeText={setEmail}
                placeholder="El. paštas"
                placeholderTextColor={colors.secondaryText}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isSubmitting}
            />
            <TextInput
                style={[
                    styles.authInput,
                    {
                        color: colors.text,
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                    },
                ]}
                value={password}
                onChangeText={setPassword}
                placeholder="Slaptažodis"
                placeholderTextColor={colors.secondaryText}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isSubmitting}
            />
            <TextInput
                style={[
                    styles.authInput,
                    {
                        color: colors.text,
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                    },
                ]}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Pakartoti slaptažodį"
                placeholderTextColor={colors.secondaryText}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isSubmitting}
            />
            {error !== '' && (
                <Text style={styles.authError}>{error}</Text>
            )}

            <Pressable
                onPress={handleRegister}
                disabled={isSubmitting}
                style={[
                    styles.authButton,
                    { backgroundColor: colors.primary },
                    isSubmitting && styles.authButtonDisabled,
                ]}
            >
                {isSubmitting ? (
                    <ActivityIndicator color={colors.background} />
                ) : (
                    <Text style={[styles.authButtonText, { color: colors.background }]}>
                        Sukurti paskyrą
                    </Text>
                )}
            </Pressable>
        </View>
    );
}
