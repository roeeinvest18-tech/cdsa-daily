import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

function collectFiles(dir: string, baseDir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath, baseDir));
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, fullPath).replace(/\\/g, '/');
      if (rel !== 'service-worker.js') {
        results.push(`./${rel}`);
      }
    }
  }
  return results;
}

function precacheServiceWorkerPlugin(): Plugin {
  return {
    name: 'precache-service-worker',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const swPath = path.join(distDir, 'service-worker.js');
      if (!fs.existsSync(swPath)) return;

      const assets = collectFiles(distDir, distDir).sort();
      if (!assets.includes('./')) {
        assets.unshift('./');
      }

      const hash = crypto.createHash('sha256');
      for (const rel of assets) {
        if (rel === './') continue;
        const filePath = path.join(distDir, rel.slice(2));
        hash.update(rel);
        hash.update(fs.readFileSync(filePath));
      }
      const shortHash = hash.digest('hex').slice(0, 10);

      let swContent = fs.readFileSync(swPath, 'utf-8');
      swContent = swContent
        .replace(/__CACHE_VERSION__/g, shortHash)
        .replace(
          /__PRECACHE_ASSETS__/g,
          JSON.stringify(assets, null, 2)
        );
      fs.writeFileSync(swPath, swContent, 'utf-8');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), precacheServiceWorkerPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('src/data/')) {
            return 'card-data';
          }
        },
      },
    },
  },
});
