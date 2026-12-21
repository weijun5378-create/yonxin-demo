import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.GITHUB_PAGES_BASE || "/",
  build: {
    outDir: "dist/client",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [react(), {
    name: 'static-page-entries',
    async writeBundle({dir}) {
      const {mkdir,copyFile}=await import('node:fs/promises');
      for(const route of ['products','applications','about','downloads','contact','news','news/bilingual-website']){
        await mkdir(dir+'/'+route,{recursive:true});
        await copyFile(dir+'/index.html',dir+'/'+route+'/index.html');
      }
    }
  }],
});
