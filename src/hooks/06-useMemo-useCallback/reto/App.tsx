import React, { useState, useMemo, CSSProperties } from 'react';

// Función costosa para calcular el factorial
function factorial(n: number): number | string {
    if (n < 0) return 'No definido';
    if (n === 0) return 1;

    let result = 1;
    for (let i = n; i > 0; i--) {
        result *= i;
    }
    console.log(`Calculando factorial de ${n}... (cálculo costoso)`);
    return result;
}

export default function App(): React.ReactElement {
    const [number, setNumber] = useState(1);
    const [theme, setTheme] = useState('light');

    // Reto: El cálculo del factorial se ejecuta en cada render (incluso al cambiar el tema).
    // Envuelve la llamada a `factorial(number)` con `useMemo` para asegurarte de que
    // solo se recalcula cuando la dependencia `number` cambia.
    const calculatedFactorial = factorial(number);

    const themeStyles: CSSProperties = {
        backgroundColor: theme === 'light' ? '#FFF' : '#333',
        color: theme === 'light' ? '#333' : '#FFF',
        padding: '2rem',
        borderRadius: '8px',
        transition: 'all 0.3s ease',
    };

    return (
        <div style={themeStyles}>
            <h3>Reto: `useMemo` para Cálculos Costosos</h3>
            <input
                type="number"
                value={number}
                onChange={(e) => setNumber(parseInt(e.target.value))}
                min="1"
                max="15"
            />
            <h4>Factorial de {number} es: {calculatedFactorial}</h4>
            <hr />
            <button onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}>
                Cambiar Tema
            </button>
            <p>
                Abre la consola. Deberías ver "Calculando factorial..." cada vez que cambias
                el tema. Tu objetivo es que solo aparezca cuando cambias el número del input.
            </p>
        </div>
    );
}
