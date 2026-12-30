import { Archivo, Atkinson_Hyperlegible_Next } from "next/font/google";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo",
});

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson",
  // Next has no fallback metrics for this font and warns when it looks for them.
  adjustFontFallback: false,
});

export const fontVariables = `${archivo.variable} ${atkinson.variable}`;
