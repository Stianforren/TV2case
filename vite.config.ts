import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://ai.play.tv2.no/v4/feeds/page_01jwxh2p1me02sbhyxmht24cbp", 
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
        secure:false
      },
      "/movieInfo": {
        target: "https://ai.play.tv2.no/v4/content/path",
        changeOrigin: true,
        secure: false,
        rewrite: (path : string) => {
          const dynamicPart = path.replace(/^\/movieInfo/, "");
          return `${dynamicPart}`
        }
      }
    },
  },
});