import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdsScreen from './src/screens/AdsScreen';
import AdDetailsScreen from './src/screens/AdDetailsScreen';
import type { RootStackParamList } from './src/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Ads">
                <Stack.Screen
                    name="Ads"
                    component={AdsScreen}
                    options={{ title: 'Baldų turgelis' }}
                />
                <Stack.Screen
                    name="AdDetails"
                    component={AdDetailsScreen}
                    options={{ title: 'Skelbimas' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}