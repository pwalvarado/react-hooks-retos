import React, { createContext, useContext } from "react";

// Consejo: Define un tipo para los posibles valores del tema.
type Theme = "light" | "dark";

// Consejo: Tipa el contexto para que sepa qué tipo de valor va a manejar.
const ThemeContext = createContext<Theme | undefined>(undefined);

export default function ThemeReto(): React.ReactElement {
  // TODO: Crea un provider con valor 'light' o 'dark'
  // y un componente que use useContext para mostrarlo

  return <div>{/* TODO: Mostrar tema */}</div>;
}
