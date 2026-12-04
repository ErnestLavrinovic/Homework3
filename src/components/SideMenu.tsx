import { View, Text, Switch } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { useTheme } from '../contexts/ThemeContext';
import { styles } from '../styles/styles';

export default function SideMenu(props: DrawerContentComponentProps) {
    const { theme, toggleTheme } = useTheme();

    return (
        <DrawerContentScrollView {...props}>
            <DrawerItemList {...props} />

            <View style={styles.themeRow}>
                <Text>Tamsi tema</Text>
                <Switch
                    value={theme === 'dark'}
                    onValueChange={() => toggleTheme()}
                />
            </View>
        </DrawerContentScrollView>
    );
}