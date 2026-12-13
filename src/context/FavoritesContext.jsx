import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useLocalStorage('lenidub-favorites', []);

    const toggleFavorite = useCallback(
        (id) => {
            setFavorites((prev) =>
                prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
            );
        },
        [setFavorites]
    );

    const value = useMemo(
        () => ({
            favorites,
            toggleFavorite,
            isFavorite: (id) => favorites.includes(id),
        }),
        [favorites, toggleFavorite]
    );

    return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
    return useContext(FavoritesContext);
}
