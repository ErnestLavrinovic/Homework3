import { createDrawerNavigator } from '@react-navigation/drawer';
import AdsNavigator from './AdsNavigator';
import type { DrawerParamList } from '../types/navigation';
import { useTheme } from '../contexts/ThemeContext';
import SideMenu from '../components/SideMenu';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import { useAuth } from '../contexts/AuthContext';

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function DrawerNavigator() {
    const { colors } = useTheme();
    const { user } = useAuth();
    return (
        <Drawer.Navigator
            drawerContent={props => <SideMenu {...props} />}
            screenOptions={{
                drawerStyle: { backgroundColor: colors.surface },
                drawerActiveTintColor: colors.primary,
                drawerActiveBackgroundColor: colors.badge,
                drawerInactiveTintColor: colors.secondaryText,
            }}
        >
            <Drawer.Screen
                name="Listings"
                component={AdsNavigator}
                options={{
                    title: 'Visi skelbimai',
                    headerShown: false,
                }}
            />
            <Drawer.Screen
                name="Login"
                component={LoginScreen}
                options={{
                    title: 'Prisijungti',
                    drawerItemStyle: user ? { display: 'none' } : undefined,
                }}
            />
            <Drawer.Screen
                name="Register"
                component={RegisterScreen}
                options={{
                    title: 'Registracija',
                    drawerItemStyle: { display: 'none' },
                }}
            />
        </Drawer.Navigator>
    );
}
