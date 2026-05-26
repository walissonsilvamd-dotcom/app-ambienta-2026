import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 5000,
    allowedHosts: true,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.ico",
        "placeholder.svg",
        "robots.txt",
      ],
      manifest: {
        name: "Ambienta — Sua TV em qualquer lugar",
        short_name: "Ambienta",
        description:
          "Ambienta transforma sua TV em um santuário de paz: cenas em loop, rádios ao vivo e canais 24h sem propaganda.",
        theme_color: "#0B0B0B",
        background_color: "#0B0B0B",
        display: "standalone",
        display_override: ["window-controls-overlay"],
        orientation: "any",
        scope: "/",
        start_url: "/",
        lang: "pt-BR",
        dir: "ltr",
        categories: ["entertainment", "music", "lifestyle"],
        shortcuts: [
          {
            name: "Cenas",
            short_name: "Cenas",
            description: "Ambientes visuais relaxantes",
            url: "/cenas",
            icons: [{ src: "/images/icons/scenes-192.png", sizes: "192x192" }],
          },
          {
            name: "Canais",
            short_name: "Canais",
            description: "Música contínua 24h",
            url: "/canais",
            icons: [{ src: "/images/icons/channels-192.png", sizes: "192x192" }],
          },
          {
            name: "Rádios",
            short_name: "Rádios",
            description: "Rádios ao vivo do mundo todo",
            url: "/radios",
            icons: [{ src: "/images/icons/radios-192.png", sizes: "192x192" }],
          },
          {
            name: "Audiobooks",
            short_name: "Books",
            description: "Audiobooks clássicos",
            url: "/audiobooks",
            icons: [{ src: "/images/icons/audiobooks-192.png", sizes: "192x192" }],
          },
        ],
        screenshots: [
          {
            src: "/images/screenshots/home.png",
            sizes: "1280x720",
            type: "image/png",
            form_factor: "wide",
            label: "Tela inicial do Ambienta",
          },
          {
            src: "/images/screenshots/mobile.png",
            sizes: "720x1280",
            type: "image/png",
            form_factor: "narrow",
            label: "Tela inicial no celular",
          },
        ],
        icons: [
          { src: "/images/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/images/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
          { src: "/images/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "/images/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,jpg,jpeg,woff2}"],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5 MB
        globIgnores: [
          "**/videos/**",
          "**/screenshots/**",
        ],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-cache",
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "gstatic-fonts-cache",
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "images-cache",
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            urlPattern: /\.(?:mp4|webm|ogg)$/,
            handler: "CacheFirst",
            options: {
              cacheName: "videos-cache",
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 7 },
            },
          },
          {
            urlPattern: /^https:\/\/.*\.(?:mp3|aac|ogg|wav|m3u8)$/,
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "audio-streams-cache",
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
          {
            urlPattern: /\/api\/.*/i,
            handler: "NetworkFirst",
            options: {
              cacheName: "api-cache",
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 },
              networkTimeoutSeconds: 5,
            },
          },
        ],
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/^\/api\//],
      },
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
}));