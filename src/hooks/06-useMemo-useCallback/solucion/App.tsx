import React, { useState, useMemo, CSSProperties } from 'react';

// Función costosa para calcular el factorial
function factorial(n: number): number | string {
  if (n < 0) return 'No definido';
  if (n === 0) return 1;

  // Hacemos el cálculo un poco más lento para notar la diferencia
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

  // Usamos useMemo para memorizar el resultado del cálculo costoso.
  // La función factorial solo se volverá a ejecutar si `number` cambia.
  const calculatedFactorial = useMemo(() => factorial(number), [number]);

  const themeStyles: CSSProperties = {
    backgroundColor: theme === 'light' ? '#FFF' : '#333',
    color: theme === 'light' ? '#333' : '#FFF',
    padding: '2rem',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
  };

  return (
    <div style={themeStyles}>
      <h3>Solución: `useMemo` para Cálculos Costosos</h3>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(parseInt(e.target.value))}
        min="1"
        max="15" // Factoriales más altos se vuelven números muy grandes
      />
      <h4>
        Factorial de {number} es: {calculatedFactorial}
      </h4>
      <hr />
      <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
        Cambiar Tema
      </button>
      <p>
        Abre la consola. Verás "Calculando factorial..." solo cuando el número
        cambia, no cuando cambias el tema, gracias a `useMemo`.
      </p>
    </div>
  );
}
