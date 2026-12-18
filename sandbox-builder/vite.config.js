import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",
  build: {
    outDir: resolve(__dirname, "../assets/sandboxes"),
    emptyOutDir: true,
    target: "es2020",
    minify: "esbuild",
    sourcemap: false,
    modulePreload: false,
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        shell: resolve(__dirname, "src/shell-entry.js")
      },
      output: {
        format: "es",
        entryFileNames: "[name].js",
        chunkFileNames: "chunks/[name]-[hash].js",
        assetFileNames: "chunks/[name]-[hash][extname]",
        manualChunks(id) {
          if (id.includes("node_modules/@univerjs")) {
            return "vendor-univer";
          }
          if (id.includes("node_modules/superdoc")) {
            return "vendor-superdoc";
          }
          if (id.includes("node_modules/xlsx")) {
            return "vendor-xlsx";
          }
          if (id.includes("node_modules/driver.js")) {
            return "vendor-driver";
          }
        }
      }
    }
  }
});
