import React from 'react';
import { useLocalStorage } from './useLocalStorage';

export default function App(): React.JSX.Element {
    // El objetivo es que este componente funcione correctamente
    // una vez que hayas implementado el hook `useLocalStorage`.
    const [name, setName] = useLocalStorage('username', 'Invitado');

    return (
        <div style={{ padding: 20 }}>
            <h3>Reto: Custom Hook `useLocalStorage`</h3>
            <input
                type="text"
                placeholder="Introduce tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <h4>Hola, {name}!</h4>
            <p>
                Si implementas el hook correctamente, el valor que escribas
                debería persistir después de refrescar la página.
            </p>
        </div>
    );
}
