import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Theme = 'light' | 'dark';

const palettes = {
    light: {
        background: '#F6F8F5',
        surface: '#FFFFFF',
        text: '#25332B',
        secondaryText: '#59665E',
        primary: '#344E41',
        border: '#DDE4DE',
        badge: '#E4ECE6',
    },
    dark: {
        background: '#151C18',
        surface: '#222E26',
        text: '#F1F5EF',
        secondaryText: '#B8C5BB',
        primary: '#A8D5B5',
        border: '#3B4B40',
        badge: '#304537',
    },
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeContextValue {
    theme: Theme;
    toggleTheme: () => void;
    colors: typeof palettes.light;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>('light');
    const colors = palettes[theme];

    function toggleTheme() {
        setTheme(current => current === 'light' ? 'dark' : 'light')
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (context === undefined)
        throw new Error('useTheme turi buti naudojamas ThemeProvider viduje')
    return context;
}