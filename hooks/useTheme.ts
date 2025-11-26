import React, { useState, createContext, useContext, useMemo, ReactNode } from "react";
import { useColorScheme } from "react-native";
import { Colors, AccentColors, AccentTheme } from "@/constants/theme";

type Theme = typeof Colors.light | typeof Colors.dark;

interface ThemeContextType {
  theme: Theme & { accent: string; glow: string };
  isDark: boolean;
  accentTheme: AccentTheme;
  setAccentTheme: (theme: AccentTheme) => void;
  toggleColorScheme: () => void;
  colorSchemeOverride: 'light' | 'dark' | null;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }): React.ReactElement {
  const systemColorScheme = useColorScheme();
  const [colorSchemeOverride, setColorSchemeOverride] = useState<'light' | 'dark' | null>(null);
  const [accentTheme, setAccentTheme] = useState<AccentTheme>('blue');

  const isDark = colorSchemeOverride ? colorSchemeOverride === 'dark' : systemColorScheme === 'dark';

  const theme = useMemo(() => {
    const baseTheme = isDark ? Colors.dark : Colors.light;
    const accent = AccentColors[accentTheme];
    return {
      ...baseTheme,
      accent: accent.accent,
      glow: accent.glow,
      tabIconSelected: accent.accent,
    };
  }, [isDark, accentTheme]);

  const toggleColorScheme = () => {
    if (colorSchemeOverride === null) {
      setColorSchemeOverride(isDark ? 'light' : 'dark');
    } else {
      setColorSchemeOverride(colorSchemeOverride === 'dark' ? 'light' : 'dark');
    }
  };

  const contextValue: ThemeContextType = {
    theme,
    isDark,
    accentTheme,
    setAccentTheme,
    toggleColorScheme,
    colorSchemeOverride,
  };

  return React.createElement(
    ThemeContext.Provider,
    { value: contextValue },
    children
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    const systemColorScheme = useColorScheme();
    const isDark = systemColorScheme === 'dark';
    const baseTheme = isDark ? Colors.dark : Colors.light;
    const accent = AccentColors.blue;
    return {
      theme: {
        ...baseTheme,
        accent: accent.accent,
        glow: accent.glow,
        tabIconSelected: accent.accent,
      },
      isDark,
      accentTheme: 'blue' as AccentTheme,
      setAccentTheme: () => {},
      toggleColorScheme: () => {},
      colorSchemeOverride: null,
    };
  }
  return context;
}
