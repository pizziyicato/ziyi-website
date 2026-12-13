// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  devToolbar: { enabled: false },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Libre Caslon Display",
      cssVariable: "--font-display",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Palatino", "Times New Roman", "serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Google Sans Flex",
      cssVariable: "--font-sans",
      weights: [300, 400, 500, 600],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
    },
  ],
});
