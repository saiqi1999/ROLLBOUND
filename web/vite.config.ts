import { defineConfig } from 'vite';
export default defineConfig({
  base:'./',
  build:{
    chunkSizeWarningLimit:1500,
    rollupOptions:{
      input:['index.html','expedition.html','camp.html','studio.html','sample.html','table.html','mix.html'],
      output:{
        manualChunks(id){
          if(id.endsWith('/.generated/arena-sprites.ts'))return 'arena-sprites';
        },
      },
    },
  },
});
