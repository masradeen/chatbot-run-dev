import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 3001,
    allowedHosts: ['sigap.bps7500.my.id'],
  proxy: {
    '/history': 'http://10.75.0.13:5001',
    '/export/excel': 'http://10.75.0.13:5001',
    '/stream': 'http://10.75.0.13:5001',
    '/api/feedback': 'http://10.75.0.13:5001',
  }
  },
 
  plugins: [react(), tailwindcss()],
});
