import { useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { styles } from '../styles/styles';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { auth } from '../services/firebase';
import type { DrawerScreenProps } from '@react-navigation/drawer';
import type { DrawerParamList } from '../types/navigation';

type Props = DrawerScreenProps<DrawerParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
    const { colors } = useTheme();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    async function handleLogin() {
        if (isSubmitting) return;

        setError('');

        const trimmedEmail = email.trim();

        if (!trimmedEmail || !password) {
            setError('Įvesk el. paštą ir slaptažodį.');
            return;
        }

        setIsSubmitting(true);

        try {
            await signInWithEmailAndPassword(auth, trimmedEmail, password);
            setPassword('');
            navigation.navigate('Listings');
        } catch (error) {
            if (error instanceof FirebaseError) {
                switch (error.code) {
                    case 'auth/invalid-email':
                        setError('Netinkamas el. pašto formatas.');
                        break;
                    case 'auth/invalid-credential':
                    case 'auth/user-not-found':
                    case 'auth/wrong-password':
                        setError('Neteisingas el. paštas arba slaptažodis.');
                        break;
                    case 'auth/network-request-failed':
                        setError('Nepavyko prisijungti prie tinklo. Bandykite dar kartą.');
                        break;
                    case 'auth/too-many-requests':
                        setError('Per daug bandymų. Pabandykite vėliau.');
                        break;
                    default:
                        setError('Prisijungti nepavyko. Bandykite dar kartą.');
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
                Prisijungti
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
            {error !== '' && (
                <Text style={styles.authError}>{error}</Text>
            )}
            <Pressable
                onPress={handleLogin}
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
                        Prisijungti
                    </Text>
                )}
            </Pressable>
            <Pressable
                onPress={() => navigation.navigate('Register')}
                disabled={isSubmitting}
                style={styles.authLink}
            >
                <Text style={{ color: colors.primary }}>
                    Neturi paskyros? Registruokis
                </Text>
            </Pressable>
        </View>
    );
}