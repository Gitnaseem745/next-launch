"use client";

import { siteConfig } from "@/config/siteConfig";
import { cn } from "@/lib/utils";
import { Moon, Sun, Settings } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const ThemeToggle = ({ className }: { className?: string }) => {
  const { theme, setTheme } = useTheme();
  const themes = siteConfig.themes;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); 
  }, []);

  const toggleTheme = () => {
    const currentIndex = themes.indexOf(theme || "light");
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  if (!mounted) return null;

  const getThemeIcon = () => {
    switch (theme) {
      case "light":
        return <Moon size={18} />;
      case "dark":
        return <Sun size={18} />;
      default:
        return <Settings size={18} />;
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(`p-1 rounded-full bg-text-color text-background hover:bg-text/90 transition-colors`, className)}
      title={`Current theme: ${theme}`}
    >
      {getThemeIcon()}
    </button>
  );
};

export default ThemeToggle;
