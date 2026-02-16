import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: true,
    port: 5174,
    proxy: {
      "/api": {
        target: "http://localhost", // バックエンドのURL
        changeOrigin: true, // ホストヘッダーをターゲットURLに合わせる
        rewrite: (path) => path.replace(/^\/api/, ""), // 必要に応じて/apiを削除
      },
    },
  },
  plugins: [react()],
});
