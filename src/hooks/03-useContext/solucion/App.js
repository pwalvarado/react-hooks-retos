import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggle = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedBox() {
  const { theme, toggle } = useContext(ThemeContext);
  return (
    <div style={{ background: theme === "light" ? "#fff" : "#333", color: theme === "light" ? "#000" : "#fff", padding: 20 }}>
      <p>Tema actual: {theme}</p>
      <button onClick={toggle}>Cambiar tema</button>
    </div>
  );
}

export default function ThemeSolucion() {
  return (
    <ThemeProvider>
      <ThemedBox />
    </ThemeProvider>
  );
}
