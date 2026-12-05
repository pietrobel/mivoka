import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';
import {viteSingleFile} from 'vite-plugin-singlefile';

const rootDir = import.meta.dirname;

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'prompt',
        injectRegister: false,
        includeAssets: [
          'favicon.ico',
          'apple-touch-icon.png',
          'icon.svg',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'assets/aistudio/copilot_image_1796059878962_772415ac.png',
        ],
        manifest: {
          id: '/',
          name: 'Mivoka — Guida della Polonia',
          short_name: 'Mivoka',
          description:
            'Guida turistica interattiva e offline della Polonia in italiano: 16 voivodati, città, monumenti, parchi nazionali, UNESCO e itinerari.',
          lang: 'it',
          theme_color: '#8B1E2B',
          background_color: '#FAF8F4',
          display: 'standalone',
          orientation: 'any',
          start_url: '/',
          scope: '/',
          categories: ['travel', 'books', 'education', 'navigation'],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          maximumFileSizeToCacheInBytes: 35 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,woff,woff2}'],
          globIgnores: ['**/mivoka-guida-da-stampare.html'],
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [
            /^\/mivoka-guida-da-stampare\.html$/i,
            /^\/assets\//,
            /^\/src\/assets\//,
          ],
          manifestTransforms: [
            async (manifestEntries) => {
              const distDir = path.resolve(rootDir, 'dist');
              const buildFallbackRev = Date.now().toString(36);
              const deduped = new Map<
                string,
                (typeof manifestEntries)[number]
              >();
              for (const entry of manifestEntries) {
                let revision = entry.revision;
                const relPath = entry.url.replace(/^\//, '');
                const diskPath = path.join(distDir, relPath);
                if (
                  !revision &&
                  fs.existsSync(diskPath) &&
                  fs.statSync(diskPath).isFile()
                ) {
                  revision = crypto
                    .createHash('md5')
                    .update(fs.readFileSync(diskPath))
                    .digest('hex');
                }
                if (!revision && entry.url === 'index.html') {
                  revision = buildFallbackRev;
                }
                const prev = deduped.get(entry.url);
                if (!prev || (!prev.revision && revision)) {
                  deduped.set(entry.url, {...entry, revision});
                }
              }
              return {manifest: Array.from(deduped.values()), warnings: []};
            },
          ],
          runtimeCaching: [
            {
              urlPattern: /\/mivoka-guida-da-stampare\.html$/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'mivoka-printable-html',
                expiration: {
                  maxEntries: 1,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/(upload|thumb)\.wikimedia\.org\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'wikimedia-photos-cache',
                expiration: {
                  maxEntries: 350,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/(basemaps\.cartocdn\.com|tile\.openstreetmap\.org)\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'map-tiles-cache',
                expiration: {
                  maxEntries: 500,
                  maxAgeSeconds: 60 * 60 * 24 * 14,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      viteSingleFile({removeViteModuleLoader: true}),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      assetsInlineLimit: 100000000,
    },
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
