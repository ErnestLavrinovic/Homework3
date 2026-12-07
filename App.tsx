import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import DrawerNavigator from './src/navigation/DrawerNavigator';
import { ActivityIndicator, View } from 'react-native';
import { useAuth, AuthProvider } from './src/contexts/AuthContext';
import { ImageServerProvider } from './src/contexts/ImageServerContext';

function AppNavigation() {
    const { isLoading } = useAuth();
    const { theme, colors } = useTheme();
    const baseTheme = theme === 'dark' ? DarkTheme : DefaultTheme;
    const navigationTheme = {
        ...baseTheme,
        colors: {
            ...baseTheme.colors,
            primary: colors.primary,
            background: colors.background,
            card: colors.surface,
            text: colors.text,
            border: colors.border,
        },
    };

    if (isLoading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: colors.background,
                }}
            >
                <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.background }}>
            <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
            <NavigationContainer theme={navigationTheme}>
                <DrawerNavigator />
            </NavigationContainer>
        </GestureHandlerRootView>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <ImageServerProvider>
                    <AppNavigation />
                </ImageServerProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}
