/** Accent colours the 3D scenes need as values. Everything else follows the CSS tokens in globals.css. */
export const SCENE = {
  amber: { accent: "#ffb000", glow: "#ff8a00", light: "#ff9a1f", haloCore: "rgba(255,190,70,0.9)", haloMid: "rgba(255,121,0,0.28)", haloEdge: "rgba(255,121,0,0)" },
  matrix: { accent: "#00ff9c", glow: "#00d17f", light: "#1fffa8", haloCore: "rgba(70,255,170,0.9)", haloMid: "rgba(0,200,120,0.28)", haloEdge: "rgba(0,200,120,0)" },
} as const;

export type Theme = keyof typeof SCENE;
export const THEME_KEY = "aegis-theme";
