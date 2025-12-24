import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import react from "@vitejs/plugin-react";
import checker from "vite-plugin-checker";
import jsconfigPaths from "vite-jsconfig-paths";

export default defineConfig({
  server: {
    port: 3012,
    open: true,
  },

  //Agar build qilishda error bersa bu kod ochiladi

  // build: {
  //   rollupOptions: {
  //     external: [
  //       "/home/jurody/projects/front-kpi-agro/src",
  //     ],
  //   },
  // },
  resolve: {
    alias: {
      "@/": "/home/jurody/projects/front-kpi-agro/src",
    },
  },
  plugins: [
    jsconfigPaths(),
    svgr({
      exportAsDefault: true,
      include: "**/*.svg?react",
    }),
    react(),
    checker({
      javascript: true,
    }),
  ],
});
