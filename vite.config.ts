// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    // ✅ ensure a single instance if you have linked workspaces or weird hoists
    dedupe: ['react', 'react-dom'],
    alias: {
      // ✅ leave empty; do NOT alias to preact/compat or anything else right now
    },
  },
  optimizeDeps: {
    // ✅ force a fresh prebundle so @supabase/auth-ui-react picks up the right React
    include: ['react', 'react-dom', '@supabase/auth-ui-react', '@supabase/auth-ui-shared'],
    force: true,
  },
  build: {
    rollupOptions: {
      // ✅ ensure react/react-dom are NOT externalized
      external: [],
    },
  },
})
