import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/**
 * Starts downloading Midas's code and model in parallel as soon as the entry
 * script has run, on the homepage only. The files are only downloaded here;
 * they run after the first paint, when About mounts the scene.
 */
const preloadMidas = (): Plugin => ({
  name: "preload-midas",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler(_html, { bundle }) {
      const files = Object.keys(bundle ?? {});
      const code = files.filter((f) => /(three-vendor|MidasScene|CompileFirst)-[^/]*\.js$/.test(f));
      const model = files.filter((f) => /midas-[^/]*\.glb$/.test(f));
      if (code.length < 2 || model.length !== 1) throw new Error("preload-midas: Midas files not found in the bundle");
      const links = [
        ...code.map((f) => ({ rel: "modulepreload", href: `/${f}`, crossOrigin: "anonymous" })),
        ...model.map((f) => ({ rel: "preload", as: "fetch", href: `/${f}`, crossOrigin: "anonymous" })),
      ];
      return [
        {
          tag: "script",
          attrs: { type: "module" },
          children: `if(location.pathname==="/")for(const l of ${JSON.stringify(links)})document.head.append(Object.assign(document.createElement("link"),l,{fetchPriority:"low"}))`,
          injectTo: "body",
        },
      ];
    },
  },
});

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), preloadMidas()],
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
