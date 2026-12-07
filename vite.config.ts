import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Site, aydinozden.com alan adının köküne (GitHub Pages) yayınlanır; bu yüzden base "/".
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2022",
    cssMinify: true,
  },
});
