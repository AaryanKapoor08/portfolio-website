import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        // Keep the heavy 3D libraries in a dedicated chunk so they only
        // download alongside the lazy-loaded scenes, never the initial paint.
        manualChunks(id) {
          // Vite's own preload helper is used by the entry file, so keep it out of three-vendor too.
          if (id.includes("vite/preload-helper")) return "react-vendor";
          if (id.includes("node_modules")) {
            // React core must be matched first: if it lands in three-vendor, every
            // page has to download all of three.js before it can paint.
            if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom|@remix-run|framer-motion|motion-dom|motion-utils|use-sync-external-store)\//.test(id)) return "react-vendor";
            if (/three|@react-three/.test(id)) return "three-vendor";
          }
        },
      },
    },
  },
}));
