import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(projectRoot, "index.html"),
        start: resolve(projectRoot, "start/index.html"),
        about: resolve(projectRoot, "about/index.html"),
        legal: resolve(projectRoot, "legal/index.html"),
      },
    },
  },
});
