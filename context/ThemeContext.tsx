import { THEMES } from "@/constants/xolors";
import React, { createContext, useContext, useState, ReactNode } from "react";

type ThemeName = keyof typeof THEMES;
type ThemeType = (typeof THEMES)[ThemeName];

interface ThemeContextType {
  theme: ThemeType;
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeName, setThemeName] = useState<ThemeName>("coffee");
  const theme = THEMES[themeName];

  const setTheme = (name: ThemeName) => setThemeName(name);

  return (
    <ThemeContext.Provider value={{ theme, themeName, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
};
