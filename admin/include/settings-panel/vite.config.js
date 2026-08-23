import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import copy from 'rollup-plugin-copy';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    copy({
      targets: [
        {
          src: './src/assets/css/*.css',
          dest: './assets/css',
        },
        {
          src: './src/assets/images/*',
          dest: './assets/images',
        },
        {
          src: './src/assets/fonts/*',
          dest: './assets/fonts',
        },
        // {
        //   src: './assets/js/main.css*',
        //   dest: './assets/css/',
        // },
      ],
    }),
  ],
  build: {
    target: 'esnext', // 
    outDir: './assets/',
    emptyOutDir: false,
    rollupOptions: {
      input: './src/admin/main.js',
      output: {
        entryFileNames: 'admin.js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]',
      },
    },
  },
  resolve: {
    alias: {
      vue: 'vue/dist/vue.esm-bundler.js',
      '@': '/src/',
      'admin': '/src/admin/',
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  optimizeDeps: {
    include: ['vue','element-plus'],
  },
});