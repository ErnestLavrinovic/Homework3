import { View, Text, Switch } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { useTheme } from '../contexts/ThemeContext';
import { styles } from '../styles/styles';

export default function SideMenu(props: DrawerContentComponentProps) {
    const { theme, toggleTheme, colors } = useTheme();

    return (
        <DrawerContentScrollView {...props} style={{ backgroundColor: colors.surface }}>
            <DrawerItemList {...props} />

            <View style={styles.themeRow}>
                <Text style={{ color: colors.text }}>Tamsi tema</Text>
                <Switch
                    accessibilityLabel="Tamsi tema"
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor={theme === 'dark' ? colors.surface : '#FFFFFF'}
                    value={theme === 'dark'}
                    onValueChange={() => toggleTheme()}
                />
            </View>
        </DrawerContentScrollView>
    );
}
