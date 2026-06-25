import { useTheme } from "@/hooks/useTheme";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-ocid="theme.toggle_button"
      className="relative p-2 rounded-lg hover:bg-accent transition-smooth"
      aria-label={
        theme === "pink" ? "Switch to dark theme" : "Switch to light theme"
      }
    >
      {theme === "pink" ? (
        <Sun className="w-5 h-5 text-foreground" />
      ) : (
        <Moon className="w-5 h-5 text-foreground" />
      )}
    </button>
  );
}
