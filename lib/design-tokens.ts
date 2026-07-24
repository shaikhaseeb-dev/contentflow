/**
 * Design tokens for ContentFlow.
 * Mirrors the CSS variables in app/globals.css.
 * Import this in TS/TSX contexts that can't use Tailwind classes directly —
 * e.g. Recharts `stroke`/`fill` props, inline SVG, Framer Motion values.
 */

export const colors = {
  background: "#FFFFFF",
  surface: "#F8F8F8",
  card: "#FFFFFF",
  border: "#ECECEC",
  foreground: "#111111",
  muted: "#6B7280",
  accent: "#000000",
  accentForeground: "#FFFFFF",
  success: "#16A34A",
  warning: "#F59E0B",
  danger: "#EF4444",
  sidebar: "#0F0F0F",
  sidebarForeground: "#FAFAFA",
  sidebarBorder: "#292929",
} as const;

export const chartPalette = [
  colors.accent,
  "#404040",
  "#737373",
  "#A3A3A3",
  colors.success,
  colors.warning,
] as const;

export const radius = {
  control: 10,
  button: 14,
  card: 18,
  panel: 22,
} as const;

export const shadow = {
  subtle: "0 1px 2px 0 rgb(0 0 0 / 0.04), 0 1px 1px 0 rgb(0 0 0 / 0.02)",
  elevated: "0 4px 12px -2px rgb(0 0 0 / 0.06), 0 2px 4px -2px rgb(0 0 0 / 0.04)",
  raised: "0 12px 24px -8px rgb(0 0 0 / 0.08), 0 4px 8px -4px rgb(0 0 0 / 0.04)",
} as const;

/** Shared Framer Motion easing + duration presets so motion feels consistent app-wide. */
export const motion = {
  ease: [0.16, 1, 0.3, 1] as const, // "premium" ease-out
  duration: {
    fast: 0.15,
    base: 0.3,
    slow: 0.5,
  },
  fadeIn: {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -4 },
  },
  stagger: (staggerChildren = 0.05, delayChildren = 0) => ({
    animate: {
      transition: { staggerChildren, delayChildren },
    },
  }),
  listItem: {
    initial: { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
  },
} as const;

export const layout = {
  sidebarWidth: 280,
  maxContentWidth: 1600,
} as const;

export type ColorToken = keyof typeof colors;
