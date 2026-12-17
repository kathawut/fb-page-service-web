import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    // Bind to loopback by default so the dev/preview server is not reachable from the network.
    // Opt in to LAN access with: VITE_DEV_HOST=true npm run dev
    host: process.env.VITE_DEV_HOST === 'true' ? true : '127.0.0.1',
    proxy: {
      '/api': {
        target: 'https://fb-page-service-azzre.ondigitalocean.app',
        changeOrigin: true,
        secure: true,
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.log('proxy error', err);
          });
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            console.log('Sending Request to the Target:', req.method, req.url);
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            console.log('Received Response from the Target:', proxyRes.statusCode, req.url);
          });
        },
      }
    }
  }
})
