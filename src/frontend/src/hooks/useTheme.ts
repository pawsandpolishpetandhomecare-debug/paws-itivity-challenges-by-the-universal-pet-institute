import { useEffect, useState } from "react";

export type Theme = "pink" | "black";

const THEME_KEY = "pawsitivity-theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "pink";
    const stored = localStorage.getItem(THEME_KEY) as Theme | null;
    return stored === "black" ? "black" : "pink";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "black") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "pink" ? "black" : "pink"));
  };

  return {
    theme,
    toggleTheme,
    isPink: theme === "pink",
    isBlack: theme === "black",
  };
}
