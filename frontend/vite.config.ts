import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "prompt",
      manifest: {
        name: "Traça",
        short_name: "Traça",
        description:
          "Organiza y comparte fotografías de tatuajes con tu equipo.",
        theme_color: "#17191f",
        background_color: "#17191f",
        display: "standalone",
        start_url: "/app",
        icons: [
          {
            src: "/icons/traca-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icons/traca-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
