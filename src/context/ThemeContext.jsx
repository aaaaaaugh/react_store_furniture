import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const THEME_KEY = 'lenidub-theme';
const ThemeContext = createContext(null);

function getInitialTheme() {
    try {
        const saved = JSON.parse(localStorage.getItem(THEME_KEY));
        if (saved === 'dark' || saved === 'light') {
            return saved;
        }
    } catch {
        // Игнорируем — возьмём системную тему.
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(getInitialTheme);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    // Тему сохраняем только когда пользователь сам её переключил.
    const toggleTheme = useCallback(() => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        try {
            localStorage.setItem(THEME_KEY, JSON.stringify(next));
        } catch {
            // Хранилище недоступно.
        }
    }, [theme]);

    const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    return useContext(ThemeContext);
}
