import { Pressable, Text } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { styles } from '../styles/styles';
import { useTheme } from '../contexts/ThemeContext';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdsScreen from '../screens/AdsScreen';
import AdDetailsScreen from '../screens/AdDetailsScreen';
import { DrawerToggleButton } from '@react-navigation/drawer';
import ListingFormScreen from '../screens/ListingFormScreen';

import type { RootStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AdsNavigator() {
    const { colors } = useTheme();
    const { user } = useAuth();
    return (
        <Stack.Navigator
            initialRouteName="Ads"
            screenOptions={{
                headerStyle: { backgroundColor: colors.surface },
                headerTintColor: colors.text,
                contentStyle: { backgroundColor: colors.background },
            }}
        >
            <Stack.Screen
                name="Ads"
                component={AdsScreen}
                options={({ navigation }) => ({
                    title: 'Baldų turgelis',
                    headerLeft: () => <DrawerToggleButton tintColor={colors.primary} />,
                    headerRight: () => user ? (
                        <Pressable
                            onPress={() => navigation.navigate('ListingForm')}
                            accessibilityRole="button"
                            accessibilityLabel="Naujas skelbimas"
                            style={({ pressed }) => [
                                styles.createAdButton,
                                { backgroundColor: colors.badge, opacity: pressed ? 0.6 : 1 },
                            ]}
                        >
                            <Text style={[styles.createAdIcon, { color: colors.primary }]}>+</Text>
                        </Pressable>
                    ) : null,
                })}
            />
            <Stack.Screen
                name="AdDetails"
                component={AdDetailsScreen}
                options={{ title: 'Skelbimas' }}
            />
            <Stack.Screen
                name="ListingForm"
                component={ListingFormScreen}
                options={{ title: 'Skelbimo forma' }}
            />
        </Stack.Navigator>
    );
}

