import { copyFileSync, readdirSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";

// Copies your images from the main folder into the published site.
const copyImages = {
  name: "copy-images",
  writeBundle() {
    for (const f of readdirSync(".")) if (/\.(jpe?g|png|webp|gif|svg)$/i.test(f)) copyFileSync(f, `dist/${f}`);
  },
};
export default defineConfig({ base: "./", plugins: [react(), tailwind(), copyImages] });
