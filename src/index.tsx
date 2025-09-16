import React from "react";
import ReactDOM from "react-dom/client";
// Cambia aquí para probar distintos hooks (reto o solucion)
import App from "./hooks/07-custom-hooks/solucion/App";

const rootElement = document.getElementById("root");
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<App />);
}
