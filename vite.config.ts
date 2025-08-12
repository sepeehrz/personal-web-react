import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 8005,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@modules": fileURLToPath(new URL("./src/modules", import.meta.url)),
      "@app": fileURLToPath(new URL("./src/app", import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@use "@app/ui/assets/style/settings/index" as *;',
      },
    },
  },
});
