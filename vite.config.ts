import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import viteCompression from "vite-plugin-compression";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    viteCompression({
      algorithm: "gzip",
      ext: ".gz",
      threshold: 10240, // only compress files > 10KB
      deleteOriginFile: false,
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          // Core React
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
            return 'react';
          }
          // Framer Motion
          if (id.includes('node_modules/framer-motion')) {
            return 'framer-motion';
          }
          // Lucide icons
          if (id.includes('node_modules/lucide-react')) {
            return 'lucide';
          }
          // Radix UI
          if (id.includes('node_modules/@radix-ui')) {
            return 'radix';
          }
          // Recharts
          if (id.includes('node_modules/recharts')) {
            return 'recharts';
          }
          // ApexCharts
          if (id.includes('node_modules/apexcharts') || id.includes('node_modules/react-apexcharts')) {
            return 'apexcharts';
          }
          // Highcharts
          if (id.includes('node_modules/highcharts')) {
            return 'highcharts';
          }
          // D3
          if (id.includes('node_modules/d3-')) {
            return 'd3';
          }
          // Three.js / React Three
          if (id.includes('node_modules/three') || id.includes('node_modules/@react-three')) {
            return 'three';
          }
          // Leaflet
          if (id.includes('node_modules/leaflet') || id.includes('node_modules/react-leaflet')) {
            return 'leaflet';
          }
          // TanStack Query
          if (id.includes('node_modules/@tanstack')) {
            return 'tanstack';
          }
          // Lodash
          if (id.includes('node_modules/lodash')) {
            return 'lodash';
          }
          // date-fns
          if (id.includes('node_modules/date-fns')) {
            return 'datefns';
          }
          // Redux
          if (id.includes('node_modules/@reduxjs') || id.includes('node_modules/react-redux') || id.includes('node_modules/zustand')) {
            return 'state';
          }
          // Supabase
          if (id.includes('node_modules/@supabase')) {
            return 'supabase';
          }
          // Stripe
          if (id.includes('node_modules/@stripe')) {
            return 'stripe';
          }
          // Google AI
          if (id.includes('node_modules/@google')) {
            return 'google-ai';
          }
          // Axios
          if (id.includes('node_modules/axios')) {
            return 'axios';
          }
          // xlsx / jspdf
          if (id.includes('node_modules/xlsx') || id.includes('node_modules/jspdf')) {
            return 'office';
          }
        },
      },
    },
    chunkSizeWarningLimit: 700,
  },
});