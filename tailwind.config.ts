import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
    },
    extend: {
      colors: {
        primary: "#F55832",
        secondary: "#AA84FF",
        warning: "#F79009",
        error: "#F04438",
        info: "#36BFFA",
        success: "#00A005",

        "background-main": "#0D0D13",
        "background-secondary": "#131425",
        "background-input": "#141526",
        "container-main": "#18192C",
        "container-secondary": "#1E1F35",
        "container-v3": "#30314F",
        "container-v4": "#0B0B15",

        stroke: "#2C2E49",
        "stroke-active": "#3D3F5E",

        title: "#F5F5FF",
        "title-v2": "#F9F9FB",
        highlight: "#8585A1",
        subtext: "#525269",
        "highlight-subtext": "#5F5F85",
        tertiary: "#6C6C89",
        shaded: "#464659",

        "meteora-purple": "#6F61C0",
        "error-accent": "#FE3B1D",

        dark: "#170D2F",
        light: "#281A49",

        green: "#57D063",
        "green-v2": "#38A843",
        "green-v3": "#278D31",
        "green-v4": "#24C98D",
        red: "#FC5841",
        "red-v2": "#DF3535",
        yellow: "#EDDC42",
        blue: "#36BFFA",
        orange: "#F58032",

        "green-box": "rgba(56, 160, 66, 0.25)",
        "red-box": "rgba(252, 88, 65, 0.25)",
        "yellow-box": "rgba(208, 196, 87, 0.25)",
        "green-box-dark": "rgb(56, 160, 66)",
        "red-box-dark": "rgb(252, 88, 65)",
        "yellow-box-dark": "rgb(208, 196, 87)",

        // V2 Base / Background
        "v2-base--2": "#08080c",
        "v2-base--1": "#12121c",
        "v2-base-0": "#181825",
        "v2-base-1": "#202031",
        "v2-base-2": "#262636",
        "v2-base-3": "#0d0d13",
        "v2-base-4": "#0e0e15",
        "v2-base-5": "#111118",

        // V2 Text
        "v2-text-primary": "#f9f9fb",
        "v2-text-primary-alt": "#8585a1",
        "v2-text-secondary": "#9595b2",
        "v2-text-tertiary": "#6c6c89",
        "v2-text-disabled": "#565676",
        "v2-text-placeholder": "#565676",

        // V2 Danger
        "v2-danger-primary": "#f04438",
        "v2-danger-opacity1": "rgba(240, 68, 56, 0.08)",
        "v2-danger-opacity2": "rgba(240, 68, 56, 0.16)",
        "v2-danger-opacity3": "rgba(240, 68, 56, 0.24)",
        "v2-danger-primary-hover": "#b6342b",
        "v2-danger-alt": "#fc2f21",
        "v2-danger-alt-muted": "#937f7f",
        "v2-danger-alt-dark": "#332020",

        // V2 Warning
        "v2-warning-primary": "#f79009",
        "v2-warning-opacity1": "rgba(247, 144, 9, 0.08)",
        "v2-warning-opacity2": "rgba(247, 144, 9, 0.16)",
        "v2-warning-opacity3": "rgba(247, 144, 9, 0.24)",
        "v2-warning-opacity4": "rgba(247, 144, 9, 0.40)",
        "v2-warning-primary-hover": "#bc6d07",

        // V2 Success
        "v2-success-primary": "#24c98d",
        "v2-success-opacity1": "rgba(36, 201, 141, 0.08)",
        "v2-success-opacity2": "rgba(36, 201, 141, 0.16)",
        "v2-success-opacity3": "rgba(36, 201, 141, 0.24)",
        "v2-success-primary-hover": "#1b996b",
        "v2-success-alt": "#32df7b",
        "v2-success-alt-muted": "#7f9389",
        "v2-success-alt-dark": "#1b2b23",

        // V2 Blue
        "v2-blue-primary": "#36bffa",
        "v2-blue-primary-500": "#0BA5EC",
        "v2-blue-opacity1": "rgba(54, 191, 250, 0.08)",
        "v2-blue-opacity2": "rgba(54, 191, 250, 0.16)",
        "v2-blue-opacity3": "rgba(36, 201, 141, 0.24)",

        // V2 Primary (Purple shades)
        "v2-primary-25": "#150d30",
        "v2-primary-50": "#231650",
        "v2-primary-100": "#372380",
        "v2-primary-200": "#452ba1",
        "v2-primary-300": "#5c3ad4",
        "v2-primary-400-base": "#6e45ff",
        "v2-primary-500": "#8664ff",
        "v2-primary-550": "#654cbf",
        "v2-primary-600": "#9e83ff",
        "v2-primary-700": "#b6a2ff",
        "v2-primary-800": "#cfc1ff",
        "v2-primary-900": "#ebe5ff",
        "v2-primary-950": "#f7f5ff",

        // V2 Primary Tints
        "v2-primary-tint-25": "rgba(110, 69, 255, 0.02)",
        "v2-primary-tint-50": "rgba(110, 69, 255, 0.04)",
        "v2-primary-tint-100": "rgba(110, 69, 255, 0.08)",
        "v2-primary-tint-200": "rgba(110, 69, 255, 0.16)",
        "v2-primary-tint-300": "rgba(110, 69, 255, 0.35)",
        "v2-primary-tint-400": "rgba(110, 69, 255, 0.5)",
        "v2-primary-tint-500": "rgba(110, 69, 255, 0.56)",
        "v2-primary-tint-600": "rgba(110, 69, 255, 0.8)",
        "v2-primary-tint-700": "rgba(110, 69, 255, 0.92)",
        "v2-primary-tint-800": "rgba(110, 69, 255, 0.94)",
        "v2-primary-tint-900": "rgba(110, 69, 255, 0.96)",
        "v2-primary-tint-950": "rgba(110, 69, 255, 0.98)",

        // V2 Accent (Orange shades)
        "v2-accent-25": "#290c00",
        "v2-accent-50": "#521900",
        "v2-accent-100": "#7b2600",
        "v2-accent-200": "#a33200",
        "v2-accent-300": "#cc3f00",
        "v2-accent-400-base": "#f54b00",
        "v2-accent-500": "#f76727",
        "v2-accent-600": "#f8824e",
        "v2-accent-700": "#fa9e76",
        "v2-accent-800": "#fcc3aa",
        "v2-accent-900": "#fef1eb",
        "v2-accent-950": "#fff8f5",

        // V2 Accent Tints
        "v2-accent-tint-25": "rgba(245, 75, 0, 0.02)",
        "v2-accent-tint-50": "rgba(245, 75, 0, 0.04)",
        "v2-accent-tint-100": "rgba(245, 75, 0, 0.08)",
        "v2-accent-tint-200": "rgba(245, 75, 0, 0.16)",
        "v2-accent-tint-300": "rgba(245, 75, 0, 0.35)",
        "v2-accent-tint-400": "rgba(245, 75, 0, 0.5)",
        "v2-accent-tint-500": "rgba(245, 75, 0, 0.56)",
        "v2-accent-tint-600": "rgba(245, 75, 0, 0.8)",
        "v2-accent-tint-700": "rgba(245, 75, 0, 0.92)",
        "v2-accent-tint-800": "rgba(245, 75, 0, 0.94)",
        "v2-accent-tint-900": "rgba(245, 75, 0, 0.96)",
        "v2-accent-tint-950": "rgba(245, 75, 0, 0.98)",

        // V2 Gray shades
        "v2-gray-25": "#08080c",
        "v2-gray-50": "#12121c",
        "v2-gray-100": "#181825",
        "v2-gray-200": "#202031",
        "v2-gray-300": "#2a2a3c",
        "v2-gray-400": "#434360",
        "v2-gray-500": "#565676",
        "v2-gray-600": "#6c6c89",
        "v2-gray-700": "#9595b2",
        "v2-gray-800": "#d1d1e0",
        "v2-gray-900": "#e0e0eb",
        "v2-gray-950": "#f9f9fb",

        // V2 Blue shades
        "v2-blue-25": "#f5fbff",
        "v2-blue-50": "#f0f9ff",
        "v2-blue-100": "#e0f2fe",
        "v2-blue-200": "#b9e6fe",
        "v2-blue-300": "#b9e6fe",
        "v2-blue-400-base": "#36bffa",
        "v2-blue-500": "#0ba5ec",
        "v2-blue-600": "#0086c9",
        "v2-blue-700": "#026aa2",
        "v2-blue-800": "#065986",
        "v2-blue-900": "#0b4a6f",
        "v2-blue-950": "#062c41",

        // V2 Borders
        "v2-border-primary": "#434360",
        "v2-border-secondary": "#2a2a3c",
        "v2-border-tertiary": "#202031",

        // V2 Misc
        "v2-toaster-success": "#131f24",
        "v2-toaster-danger": "#21151e",
        "v2-metboy-shadow": "#c2242a",

        // Chart colors
        "v2-chart-primary": "#f76727",
        "v2-chart-secondary": "#efb366",
        "v2-chart-tertiary": "#008c8c",
        "v2-chart-quaternary": "#662e9b",
        "v2-chart-quinary": "#0086c9",
      },
      fontSize: {
        xsm: "0.813rem",
        "3xs": "0.6rem",
        xxs: "0.6875rem",
        "v2-xxs": "0.625rem",
        "v2-xsm": "0.813rem",
        "v2-sm": "0.875rem",
        "v2-1-5xl": "1.375rem",
        "v2-2-5xl": "1.65rem",
        "v2-3xl": "1.75rem",
        "v2-3-5xl": "1.875rem",
        "v2-4xl": "2.25rem",
        "v2-4-5xl": "2.5rem",
        "v2-5xl": "3rem",
        "v2-5-5xl": "3.5rem",
        "v2-6xl": "4rem",
      },
      boxShadow: {
        mer2: "0px 4px 12px 2px #0000000D",
        modal:
          "0px 20px 25px -5px rgba(0, 0, 0, 0.10), 0px 10px 10px -5px rgba(0, 0, 0, 0.04)",
        button: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
        hover:
          "0px 8px 32px -6px rgba(126, 111, 222, 0.24), 0px 18px 100px -4px rgba(126, 111, 222, 0.32)",
        xs: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
        "border-tertiary": "0px 4px 12px rgba(32, 32, 49, 0.3)",
      },
      backgroundImage: {
        "v2-point-text":
          "linear-gradient(259deg, #f7c10b -5.99%, #f84c00 60.17%, #5f33ff 134.34%)",
        "v2-point-bg":
          "linear-gradient(259deg, rgba(247, 193, 11, 0.12) -5.99%, rgba(248, 76, 0, 0.12) 60.17%, rgba(95, 51, 255, 0.12) 134.34%)",
        "starter-orange-gradient":
          "linear-gradient(180deg, #12121C 0%, rgba(18, 18, 28, 0.70) 15%, transparent 50%), radial-gradient(ellipse 100% 90% at 50% 100%, rgba(245, 75, 0, 0.60) 0%, rgba(245, 75, 0, 0.40) 25%, rgba(245, 75, 0, 0.20) 50%, rgba(245, 75, 0, 0.08) 75%, transparent 100%)",
        "starter-purple-gradient":
          "linear-gradient(180deg, #12121C 0%, rgba(18, 18, 28, 0.70) 15%, transparent 50%), radial-gradient(ellipse 100% 90% at 50% 100%, rgba(134, 100, 255, 0.60) 0%, rgba(134, 100, 255, 0.40) 25%, rgba(134, 100, 255, 0.20) 50%, rgba(134, 100, 255, 0.08) 75%, transparent 100%)",
        "starter-meteo-gradient":
          "linear-gradient(180deg, rgb(18, 18, 28) 0%, rgb(18, 18, 28) 60%, rgba(18, 18, 28, 0.6) 75%, rgba(18, 18, 28, 0.3) 100%), linear-gradient(to right, rgba(110, 69, 255, 0.3) 0%, rgba(229, 62, 189, 0.3) 35%, rgba(245, 75, 0, 0.3) 65%, rgba(245, 189, 0, 0.3) 100%)",
      },
      keyframes: {
        slideDown: {
          from: { height: "0" },
          to: { height: "var(--height)" },
        },
        slideUp: {
          from: { height: "var(--height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-in-slide-up": {
          from: { opacity: "0.3", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "shine-sweep": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        spin: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "slide-up": "slideUp 300ms",
        "slide-down": "slideDown 300ms",
        "fade-in": "fade-in 500ms linear",
        "fade-in-slide-up": "fade-in-slide-up 500ms ease-out forwards",
        "gradient-shift": "gradient-shift 3s ease-in-out infinite",
        "shine-sweep": "shine-sweep 800ms ease-out",
        spin: "spin 1s linear infinite",
      },
      borderRadius: {
        "v2-5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
