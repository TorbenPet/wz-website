import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/kundenportal/",
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "../dist/client",
    emptyOutDir: true,
  },
  server: {
    proxy: {
      "/kundenportal/api": {
        target: "http://localhost:3000", // Your NestJS API server
        changeOrigin: true, // Change the origin of the request to the target
        secure: false, // If you're using http instead of https in development
        rewrite: (requestPath) => requestPath.replace(/^\/kundenportal(?=\/|$)/, ""),
      },
    },
    host: true,
    port: 3007,
  },
});
