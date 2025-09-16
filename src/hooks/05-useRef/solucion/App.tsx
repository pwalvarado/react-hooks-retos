import React, { useRef } from 'react';

export default function App(): React.JSX.Element {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Reto: Reproductor de Video con useRef</h3>
      <video ref={videoRef} width="400" controls>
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
