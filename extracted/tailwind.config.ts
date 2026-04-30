import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar))",
          foreground: "hsl(var(--sidebar-foreground))",
          ring: "hsl(var(--sidebar-ring))",
          border: "hsl(var(--sidebar-border))",
          accent: "hsl(var(--sidebar-accent))",
          accentForeground: "hsl(var(--sidebar-accent-foreground))",
        },
        // Logo-matching primary brand blue/orange
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6", // Vibrant blue
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a", // Darker primary #1a3a7a -> better contrast
          950: "#0e1f4d",
        },
        highlight: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316", // Vibrant orange accent
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
          950: "#431105",
        },
        heading: {
          DEFAULT: "#1a2f5e",
          light: "#2d4a7c",
        },
        success: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        warning: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        danger: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
          900: "#7f1d1d",
        },
        info: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        // Legacy aliases
        "gege-blue": {
          500: "#3b82f6",
          900: "#1e3a8a",
        },
        "gege-orange": {
          500: "#f97316",
        },
      },
    },
  },
  fontFamily: {
    sans: ["Inter", "Noto Sans Bengali", "sans-serif"],
    bengali: ["Noto Sans Bengali", "sans-serif"],
  },
  borderRadius: {
    lg: "var(--radius)",
    md: "calc(var(--radius) - 2px)",
    sm: "calc(var(--radius) - 4px)",
  },
  boxShadow: {
    card: "0 2px 12px rgba(26, 58, 122, 0.08)",
    "card-hover": "0 4px 24px rgba(26, 58, 122, 0.15)",
    "card-lg": "0 8px 32px rgba(26, 58, 122, 0.12)",
    orange: "0 4px 20px rgba(249, 115, 22, 0.3)",
    "orange-lg": "0 8px 32px rgba(249, 115, 22, 0.25)",
    success: "0 4px 12px rgba(5, 150, 105, 0.15)",
    danger: "0 4px 12px rgba(220, 38, 38, 0.15)",
    "inner-card": "inset 0 1px 2px rgba(0, 0, 0, 0.05)",
  },
  spacing: {
    13: "3.25rem",
    15: "3.75rem",
    17: "4.25rem",
  },
  keyframes: {
    "accordion-down": {
      from: { height: "0" },
      to: { height: "var(--radix-accordion-content-height)" },
    },
    "accordion-up": {
      from: { height: "var(--radix-accordion-content-height)" },
      to: { height: "0" },
    },
    "pulse-ring": {
      "0%, 100%": { opacity: "1" },
      "50%": { opacity: "0.5" },
    },
    "fade-in": {
      from: { opacity: "0" },
      to: { opacity: "1" },
    },
    "slide-in-up": {
      from: {
        transform: "translateY(10px)",
        opacity: "0",
      },
      to: {
        transform: "translateY(0)",
        opacity: "1",
      },
    },
  },
  animation: {
    "accordion-down": "accordion-down 0.2s ease-out",
    "accordion-up": "accordion-up 0.2s ease-out",
    "pulse-ring": "pulse-ring 2s ease-in-out infinite",
    "fade-in": "fade-in 0.3s ease-in-out",
    "slide-in-up": "slide-in-up 0.3s ease-out",
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
