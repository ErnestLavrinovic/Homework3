import { createDrawerNavigator } from '@react-navigation/drawer';
import AdsNavigator from './AdsNavigator';
import type { DrawerParamList } from '../types/navigation';
import { useTheme } from '../contexts/ThemeContext';
import SideMenu from '../components/SideMenu';

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function DrawerNavigator() {
    const { colors } = useTheme();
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
        </Drawer.Navigator>
    );
}
