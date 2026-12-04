import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdsScreen from '../screens/AdsScreen';
import AdDetailsScreen from '../screens/AdDetailsScreen';
import { DrawerToggleButton } from '@react-navigation/drawer';

import type { RootStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AdsNavigator() {
    return (
        <Stack.Navigator initialRouteName="Ads">
            <Stack.Screen
                name="Ads"
                component={AdsScreen}
                options={{ 
                    title: 'Baldų turgelis' ,
                    headerLeft: () => <DrawerToggleButton />,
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