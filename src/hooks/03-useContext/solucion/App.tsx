import React, { createContext, useContext, useState, ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const toggle = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedBox() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("ThemedBox must be used within a ThemeProvider");
  }
  const { theme, toggle } = context;
  return (
    <div
      style={{
        background: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        padding: 20,
      }}
    >
      <p>Tema actual: {theme}</p>
      <button onClick={toggle}>Cambiar tema</button>
    </div>
  );
}

export default function ThemeSolucion(): React.JSX.Element {
  return (
    <ThemeProvider>
      <ThemedBox />
    </ThemeProvider>
  );
}
