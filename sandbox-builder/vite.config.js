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
          if (id.includes("node_modules/pptxgenjs")) {
            return "vendor-pptx";
          }
          if (id.includes("node_modules/konva")) {
            return "vendor-konva";
          }
          if (id.includes("node_modules/@xterm")) {
            return "vendor-xterm";
          }
          if (id.includes("node_modules/@codemirror") || id.includes("node_modules/@lezer")) {
            return "vendor-codemirror";
          }
          if (id.includes("node_modules/jszip")) {
            return "vendor-jszip";
          }
          if (id.includes("node_modules/otpauth") || id.includes("node_modules/qrcode") || id.includes("node_modules/@zxcvbn-ts")) {
            return "vendor-security";
          }
          if (id.includes("node_modules/@logicflow")) {
            return "vendor-logicflow";
          }
          if (id.includes("node_modules/skulpt")) {
            return "vendor-skulpt";
          }
          if (id.includes("node_modules/driver.js")) {
            return "vendor-driver";
          }
        }
      }
    }
  }
});
