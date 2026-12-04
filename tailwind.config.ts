import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { canvas: "#F7F1E7", surface: "#FFFCF7", deep: "#173D30", ink: "#161A18", muted: "#555C58", wine: "#772C35", gold: "#9A7B46", goldl: "#C6A46A" } } },
  plugins: [],
} satisfies Config;
