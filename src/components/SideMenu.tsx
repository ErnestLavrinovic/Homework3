import { View, Text, Switch, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { useTheme } from '../contexts/ThemeContext';
import { styles } from '../styles/styles';
import { useAuth } from '../contexts/AuthContext';

export default function SideMenu(props: DrawerContentComponentProps) {
    const { theme, toggleTheme, colors } = useTheme();
    const { user, profile, profileError } = useAuth();
    const [isSigningOut, setIsSigningOut] = useState(false);

    async function handleLogout() {
        if (isSigningOut) return;

        setIsSigningOut(true);

        try {
            await signOut(auth);
            props.navigation.navigate('Listings');
            props.navigation.closeDrawer();
        } catch {
            Alert.alert('Klaida', 'Nepavyko atsijungti. Bandyk dar kartą.');
        } finally {
            setIsSigningOut(false);
        }
    }

    return (
        <DrawerContentScrollView {...props} style={{ backgroundColor: colors.surface }}>
            {user && (
                <View style={styles.menuUser}>
                    <Text style={{ color: colors.secondaryText }}>
                        Labas,
                    </Text>
                    <Text style={{ color: colors.text }}>
                        {profile?.name ?? 'Vartotojas'}
                    </Text>
                    {profileError !== '' && (
                        <Text style={{ color: colors.secondaryText }}>
                            {profileError}
                        </Text>
                    )}
                </View>
            )}
            <DrawerItemList {...props} />

            <View style={styles.themeRow}>
                <Text style={{ color: colors.text }}>Tamsi tema</Text>
                <Switch
                    accessibilityLabel="Tamsi tema"
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor={theme === 'dark' ? colors.surface : '#FFFFFF'}
                    value={theme === 'dark'}
                    onValueChange={() => toggleTheme()}
                />
            </View>
            {user && (
                <Pressable
                    onPress={handleLogout}
                    disabled={isSigningOut}
                    style={styles.logoutButton}
                >
                    <Text style={{ color: colors.primary }}>
                        {isSigningOut ? 'Atsijungiama…' : 'Atsijungti'}
                    </Text>
                </Pressable>
            )}
        </DrawerContentScrollView>
    );
}
