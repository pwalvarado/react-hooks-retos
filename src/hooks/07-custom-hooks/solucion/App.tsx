import React from 'react';
import { useLocalStorage } from './useLocalStorage';

export default function App(): React.JSX.Element {
    // Usamos nuestro custom hook como si fuera useState
    const [name, setName] = useLocalStorage('username', 'Invitado');

    return (
        <div style={{ padding: 20 }}>
            <h3>Solución: Custom Hook `useLocalStorage`</h3>
            <input
                type="text"
                placeholder="Introduce tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <h4>Hola, {name}!</h4>
            <p>
                Refresca la página o abre esta demo en otra pestaña. El valor se
                mantendrá porque está guardado en localStorage.
            </p>
        </div>
    );
}
