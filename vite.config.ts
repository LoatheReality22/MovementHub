import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    // Fix for ?noLayout.jsx query parameter issue
    {
      name: "fix-noLayout-query",
      enforce: "pre",
      resolveId(id) {
        // Normalize ?noLayout.jsx to ?noLayout
        if (id.includes("?noLayout.jsx")) {
          return id.replace("?noLayout.jsx", "?noLayout");
        }
        return null;
      },
    },
    reactRouter(),
    tsconfigPaths(),
  ],
  
  // Disable sourcemaps to avoid the sourcemap resolution errors
  build: {
    sourcemap: false,
    rollupOptions: {
      onwarn(warning, warn) {
        // Suppress "Module level directives cause errors when bundled" warnings
        if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
        warn(warning);
      },
    },
  },
  
  ssr: {
    sourcemap: false,
    noExternal: [
      // Add any packages that need to be processed by Vite for SSR
      "@chakra-ui/react",
      "@emotion/react",
      "@emotion/styled",
    ],
  },
  
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
    ],
  },
});
