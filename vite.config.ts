import path from "path";
import vue from "@vitejs/plugin-vue";
import legacy from "@vitejs/plugin-legacy"
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [vue(), legacy()],
  resolve: {
    alias: {
      "@": path.resolve("src"),
    },
  },
  server: {
    proxy: {
      "^/api/datasink/*": {
        target: "http://localhost:3000",
        secure: false,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/datasink/, ""),
      },
    },
  },
  build: {
    outDir: "./dist",
    rollupOptions: {
      output: {
        manualChunks(module) {
          return "main";
        },
      },
    },
  },
});
