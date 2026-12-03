import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Fruityvice does not send CORS headers, so in development we proxy
// /api/* to it. For production, set VITE_API_BASE (see README).
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://www.fruityvice.com",
        changeOrigin: true,
      },
    },
  },
});
