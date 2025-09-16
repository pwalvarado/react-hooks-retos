import { useState, useEffect } from 'react';

// Reto: Completa este custom hook para que sincronice el estado con localStorage.
export function useLocalStorage<T>(key: string, initialValue: T) {
    // Reto 1: Modifica `useState` para que su valor inicial se intente leer
    // desde localStorage. Si no hay nada, debe usar `initialValue`.
    // Pista: `useState` puede recibir una función para calcular el estado inicial.
    const [storedValue, setStoredValue] = useState<T>(initialValue);

    // Reto 2: Implementa un `useEffect` que se ejecute cada vez que
    // `storedValue` o `key` cambien. Este efecto debe guardar el
    // valor de `storedValue` en localStorage.
    // Pista: `window.localStorage.setItem(key, value)`. Recuerda que el valor
    // debe ser un string (usa JSON.stringify).

    // No es necesario modificar esta línea.
    return [storedValue, setStoredValue];
}
