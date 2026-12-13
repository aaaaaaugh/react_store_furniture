import { useEffect, useState } from 'react';

// Состояние, которое сохраняется в localStorage (с защитой от ошибок).
export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const raw = localStorage.getItem(key);
            return raw !== null ? JSON.parse(raw) : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Хранилище недоступно — работаем без сохранения.
        }
    }, [key, value]);

    return [value, setValue];
}
