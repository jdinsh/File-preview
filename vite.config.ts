import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import topLevelAwait from 'vite-plugin-top-level-await';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    topLevelAwait(),
    federation({
      name: 'filePreviewMFE',
      filename: 'remoteEntry.js',
      exposes: {
        './FilePreview': './src/components/FilePreview/index.ts',
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: '^18.3.1',
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^18.3.1',
        },
      },
      hostInitInjectLocation: 'entry',
    }),
  ],

  build: {
    target: 'esnext',
    modulePreload: false,
    cssCodeSplit: false,
    minify: mode === 'production' ? 'esbuild' : false,
    rollupOptions: {
      output: {
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },

  server: {
    port: 5001,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },

  preview: {
    port: 5001,
    strictPort: true,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
}));
