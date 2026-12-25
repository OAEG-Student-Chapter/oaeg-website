import { IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";

export const fontDisplay = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const fontBody = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// Backwards-compatible aliases so existing imports resolve to the unified 2-font system
export const rubik = fontDisplay;
export const krub = fontBody;
export const inter = fontBody;
export const poppins = fontBody;
export const krubItalic = fontBody;

const textTheme = {
  title: fontDisplay,
  body: fontBody,
  inter: fontBody,
  accent: fontDisplay,
};

export default textTheme;
