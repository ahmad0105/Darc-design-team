import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root: 'public',
  publicDir: resolve(__dirname, 'static'),
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://api.darc-design.bond',
        changeOrigin: true
      }
    }
  },
  preview: {
    port: 4173,
    proxy: {
      '/api': {
        target: 'https://api.darc-design.bond',
        changeOrigin: true
      }
    }
  },
  esbuild: {
    legalComments: 'none',
    treeShaking: true
  },
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    target: 'es2022',
    cssTarget: ['chrome94', 'safari15.4', 'firefox93'],
    sourcemap: false,
    cssMinify: true,
    minify: 'esbuild',
    reportCompressedSize: true,
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1200,
    modulePreload: {
      resolveDependencies(filename, deps) {
        // Exclude genuinely lazy dynamic-import chunks from render-blocking initial modulepreload in <head>
        return deps.filter(dep => 
          !dep.includes('core-events') &&
          !dep.includes('feature-settings') &&
          !dep.includes('feature-documents') &&
          !dep.includes('feature-doc-viewer') &&
          !dep.includes('feature-reports') &&
          !dep.includes('feature-project-exports') &&
          !dep.includes('feature-project-modals') &&
          !dep.includes('feature-task-modal') &&
          !dep.includes('dragdrop')
        );
      }
    },
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'public/index.html')
      },
      output: {
        manualChunks(id) {
          if (id.includes('/features/reports/')) return 'feature-reports';
          if (id.includes('/features/documents/doc-helpers')) return 'feature-workspace';
          if (id.includes('/features/documents/doc-viewer')) return 'feature-doc-viewer';
          if (id.includes('/features/documents/')) return 'feature-documents';
          if (id.includes('/features/settings/')) return 'feature-settings';
          if (id.includes('/core/dragdrop')) return undefined;
          if (id.includes('/core/events') || id.includes('/core/workspace-boot')) return 'core-events';
          if (
            id.includes('/core/boot-styles') ||
            id.includes('/styles-base.css') ||
            id.includes('/core/state') ||
            id.includes('/core/api') ||
            id.includes('/core/utils') ||
            id.includes('/core/telemetry') ||
            id.includes('/core/offline') ||
            id.includes('/shared/ui') ||
            id.includes('/features/auth/')
          ) return 'core-boot';
          if (id.includes('/core/realtime')) return 'core-events';
          if (id.includes('/features/projects/project-exports')) return 'feature-project-exports';
          if (id.includes('/features/projects/project-modals')) return 'feature-project-modals';
          if (id.includes('/features/tasks/task-modal')) return 'feature-task-modal';
          if (id.includes('/features/projects/') || id.includes('/features/tasks/')) return 'core-events';
        }
      }
    }
  }
});
