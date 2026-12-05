import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// На GitHub Pages проектная страница живёт в подпапке /<repo>/, поэтому base
// подставляется при сборке: `npm run build -- --base "/TwigssVPN/"`.
// Локально base остаётся "/".
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: false,
    allowedHosts: true,
  },
  preview: {
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
