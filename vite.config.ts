import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

// Vite + TanStack Start + Tailwind + tsconfig path alias'ları manuel olarak
// burada kuruluyor.
export default defineConfig({
  plugins: [
    // tsconfig.json'daki "@/*": ["./src/*"] path alias'ını Vite'a tanıtır
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    // "target: cloudflare-module", src/server.ts dosyasındaki
    // fetch(request, env, ctx) imzasıyla uyumlu olacak şekilde seçildi.
    tanstackStart({
      target: "cloudflare-module",
    }),
    // react'in vite plugin'i, start'ın plugin'inden SONRA gelmeli
    viteReact(),
  ],
  server: {
    port: 8080,
    host: true,
  },
  resolve: {
    dedupe: ["react", "react-dom"],
  },
});
