"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { siteConfig } from "@/config/siteConfig";

type ThemeProviderProps = {
  children: React.ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
    return (
        <NextThemesProvider
            attribute="class"
            themes={siteConfig.themes}
            defaultTheme={siteConfig.defaultTheme || "light"}
            enableSystem={false}
            disableTransitionOnChange
            value={{
                light: "light",
                dark: "dark",
                forest: "forest",
                ocean: "ocean",
                sunset: "sunset",
                purple: "purple",
                coffee: "coffee",
                cyan: "cyan",
                midnight: "midnight",
                cyberpunk: "cyberpunk",
                "deep-ocean": "deep-ocean",
                "dark-rosewood": "dark-rosewood",
                "arctic-night": "arctic-night",
                "obsidian-glow": "obsidian-glow",
                "titanium-steel": "titanium-steel",
                "deep-forest": "deep-forest",
                "nocrurnal-gold": "nocrurnal-gold",
                "urban-slate": "urban-slate",
            }}
        >
            {children}
        </NextThemesProvider>
    );
}
