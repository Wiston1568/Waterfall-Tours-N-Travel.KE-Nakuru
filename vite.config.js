import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/Waterfall-Tours-N-Travel.KE-Nakuru/",
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "attractions.html",
        "gallery.html",
        "contact.html",
      ],
    },
  },
});