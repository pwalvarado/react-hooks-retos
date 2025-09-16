import React, { useRef } from 'react';

export default function App(): React.ReactElement {
    // Reto: 1. Crea una ref para el elemento de video.
    // Consejo: especifica el tipo de elemento, por ejemplo: useRef<HTMLVideoElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null);

    const handlePlay = () => {
        // Reto: 2. Llama al método `play()` del elemento de video.
        console.log("Hacer play en el video...");
    };

    const handlePause = () => {
        // Reto: 3. Llama al método `pause()` del elemento de video.
        console.log("Pausar el video...");
    };

    return (
        <div style={{ padding: 20 }}>
            <h3>Reto: Reproductor de Video con useRef</h3>
            {/* Reto: 4. Asigna la ref al elemento de video. */}
            <video width="400" controls>
                <source src="https://www.w3schools.com/tags/movie.mp4" type="video/mp4" />
                Tu navegador no soporta el tag de video.
            </video>
            <div>
                <button onClick={handlePlay}>Play</button>
                <button onClick={handlePause}>Pause</button>
            </div>
        </div>
    );
}
