import { createDrawerNavigator } from '@react-navigation/drawer';
import AdsNavigator from './AdsNavigator';
import type { DrawerParamList } from '../types/navigation';
import { DrawerToggleButton } from '@react-navigation/drawer';
import SideMenu from '../components/SideMenu';

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function DrawerNavigator() {
    return (
        <Drawer.Navigator drawerContent={props => <SideMenu {...props} />}>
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