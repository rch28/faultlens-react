import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react()
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Library build configuration (used by `npm run build:lib`)
  ...(mode === "lib"
    ? {
        build: {
          lib: {
            entry: path.resolve(__dirname, "src/lib-entry.ts"),
            name: "ReactErrorDetail",
            formats: ["es", "cjs"],
            fileName: (format) => `index.${format === "es" ? "mjs" : "cjs"}`,
          },
          copyPublicDir: false,
          rollupOptions: {
            external: ["react", "react-dom", "react/jsx-runtime", "lucide-react"],
            output: {
              globals: {
                react: "React",
                "react-dom": "ReactDOM",
                "react/jsx-runtime": "jsxRuntime",
                "lucide-react": "LucideReact",
              },
            },
          },
          outDir: "dist",
          sourcemap: true,
          emptyOutDir: true,
        },
      }
    : {}),
}));
