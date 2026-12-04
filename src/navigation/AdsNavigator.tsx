import { useTheme } from '../contexts/ThemeContext';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdsScreen from '../screens/AdsScreen';
import AdDetailsScreen from '../screens/AdDetailsScreen';
import { DrawerToggleButton } from '@react-navigation/drawer';

import type { RootStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AdsNavigator() {
    const { colors } = useTheme();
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
                options={{ 
                    title: 'Baldų turgelis' ,
                    headerLeft: () => <DrawerToggleButton tintColor={colors.primary} />,
                }}
            />
            <Stack.Screen
                name="AdDetails"
                component={AdDetailsScreen}
                options={{ title: 'Skelbimas' }}
            />
        </Stack.Navigator>
    );
}
