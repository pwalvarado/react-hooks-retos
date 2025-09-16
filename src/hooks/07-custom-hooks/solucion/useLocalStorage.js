import { useState, useEffect } from 'react';

// Hook personalizado para sincronizar estado con localStorage
export function useLocalStorage(key, initialValue) {
    // Obtenemos el valor inicial desde localStorage o usamos el valor inicial proporcionado
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    });

    // useEffect para actualizar localStorage cuando el estado cambia
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.error(error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}
