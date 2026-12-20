import { prerender, previewRoutes } from './scripts/prerender';
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { cpSync, readdirSync, readFileSync } from "node:fs";
import { componentTagger } from "lovable-tagger";

// Older pages link to /assets/... directly, so Vite never sees an import for
// these images and the homepage video. Keep their original URLs on clean builds.
const legacyMedia: Plugin = {
  name: 'isa-legacy-media',
  generateBundle(_, bundle) {
    const folder = path.resolve(__dirname, 'assets');
    const chunks = Object.values(bundle).flatMap(file => file.type === 'chunk' ? [file.code] : []);
    for (const name of readdirSync(folder)) {
      if (!/\.(png|jpe?g|mp4|webp|svg)$/i.test(name)) continue;
      const fileName = 'assets/' + name;
      if (chunks.some(code => code.includes('/' + fileName))) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(path.join(folder, name)) });
      }
    }
    this.emitFile({ type: 'asset', fileName: 'assets/logo.png', source: readFileSync(path.join(folder, 'isalogo.png')) });
  },
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: '/',
  server: {
    host: "::",
    port: 8080,
  },
  build: { cssCodeSplit: false, copyPublicDir: mode !== 'staging' },
  plugins: [
    react(),
    legacyMedia,
    previewRoutes,
    prerender(mode),
    mode === 'staging' && {
      name: 'isa-staging',
      // A static preview cannot execute the mail handlers. Keep the entire API
      // directory, including any local mail configuration, out of this build.
      writeBundle({ dir }: { dir?: string }) {
        if (!dir) return;
        const source = path.resolve(__dirname, 'public');
        cpSync(source, dir, {
          recursive: true,
          filter: (file) => file !== path.join(source, 'api') && !file.endsWith('.DS_Store'),
        });
      },
    },
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
