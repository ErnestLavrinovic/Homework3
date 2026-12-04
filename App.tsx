import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from './src/contexts/ThemeContext';
import DrawerNavigator from './src/navigation/DrawerNavigator';

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <ThemeProvider>
                <NavigationContainer>
                    <DrawerNavigator />
                </NavigationContainer>
            </ThemeProvider>
        </GestureHandlerRootView>
    );
}