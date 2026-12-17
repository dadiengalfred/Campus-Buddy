import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
// How the frontend talks to the backend:
//   The React code calls relative URLs like "/api/auth/login" (see src/lib/api.js).
//   In development, Vite (this dev server on port 5173) forwards every "/api/..." request
//   to the Express server at API_PROXY_TARGET (default http://localhost:5000).
//   So the browser only ever talks to localhost:5173 and there are no CORS problems.
export default defineConfig(({ mode }) => {
  // Reads client/.env. The '' prefix lets us read API_PROXY_TARGET too; only VITE_* values reach the browser.
  const env = loadEnv(mode, process.cwd(), '');
  const apiTarget = env.API_PROXY_TARGET || 'http://localhost:5000';
  const port = Number(env.CLIENT_PORT) || 5173;

  return {
    plugins: [react(), tailwindcss()],
    server: {
      port,
      strictPort: true,
      proxy: {
        '/api': { target: apiTarget, changeOrigin: true },
      },
    },
  };
});
