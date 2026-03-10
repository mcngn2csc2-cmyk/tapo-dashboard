import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // フロントから /api/* へのリクエストをバックエンド（8000番）に転送
      "/api": "http://localhost:8000",
    },
  },
});
