import { Platform } from "react-native";

export type AccentTheme = 'blue' | 'gold' | 'crimson' | 'emerald' | 'purple';

export const AccentColors: Record<AccentTheme, { accent: string; glow: string }> = {
  blue: { accent: '#3b82f6', glow: 'rgba(59, 130, 246, 0.5)' },
  gold: { accent: '#eab308', glow: 'rgba(234, 179, 8, 0.5)' },
  crimson: { accent: '#ef4444', glow: 'rgba(239, 68, 68, 0.5)' },
  emerald: { accent: '#10b981', glow: 'rgba(16, 185, 129, 0.5)' },
  purple: { accent: '#a855f7', glow: 'rgba(168, 85, 247, 0.5)' },
};

export const StatColors = {
  physical: { main: '#f87171', border: 'rgba(239, 68, 68, 0.3)' },
  work: { main: '#60a5fa', border: 'rgba(96, 165, 250, 0.3)' },
  focus: { main: '#4ade80', border: 'rgba(74, 222, 128, 0.3)' },
};

export const Colors = {
  light: {
    text: "#111827",
    textMuted: "#6b7280",
    buttonText: "#FFFFFF",
    tabIconDefault: "#6b7280",
    tabIconSelected: "#3b82f6",
    link: "#3b82f6",
    backgroundRoot: "#f3f4f6",
    backgroundDefault: "#ffffff",
    backgroundSecondary: "#e5e7eb",
    backgroundTertiary: "#d1d5db",
    border: "#e5e7eb",
  },
  dark: {
    text: "#f0f6fc",
    textMuted: "#9ca3af",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9ca3af",
    tabIconSelected: "#3b82f6",
    link: "#3b82f6",
    backgroundRoot: "#0f1115",
    backgroundDefault: "#181b21",
    backgroundSecondary: "#1f2328",
    backgroundTertiary: "#2d333b",
    border: "#2d333b",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  full: 9999,
};

export const Typography = {
  displayXl: {
    fontSize: 32,
    fontWeight: "700" as const,
    fontFamily: Platform.OS === 'ios' ? 'Orbitron-Bold' : 'Orbitron-Bold',
  },
  displayLg: {
    fontSize: 24,
    fontWeight: "700" as const,
    fontFamily: Platform.OS === 'ios' ? 'Orbitron-Bold' : 'Orbitron-Bold',
  },
  displayMd: {
    fontSize: 20,
    fontWeight: "500" as const,
    fontFamily: Platform.OS === 'ios' ? 'Orbitron-Medium' : 'Orbitron-Medium',
  },
  displaySm: {
    fontSize: 18,
    fontWeight: "500" as const,
    fontFamily: Platform.OS === 'ios' ? 'Orbitron-Medium' : 'Orbitron-Medium',
  },
  h1: {
    fontSize: 32,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  tiny: {
    fontSize: 10,
    fontWeight: "700" as const,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  link: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  button: {
    fontSize: 12,
    fontWeight: "700" as const,
    textTransform: "uppercase" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
    display: "Orbitron",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
    display: "Orbitron",
  },
  web: {
    sans: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    display: "Orbitron, sans-serif",
  },
});
