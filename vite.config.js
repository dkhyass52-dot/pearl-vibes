import { defineConfig } from "vite";
/* en développement, /bijou/… et /colliers… servent la même page */
export default defineConfig({ appType: "spa", build: { target: "es2020", assetsInlineLimit: 0 } });
