import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
const previewHost = '3000-idpne1mgkkwfa9c9l797r-6d289ffc.sg2.manus.computer';
export default defineConfig({
    plugins: [react()],
    server: { host: '0.0.0.0', port: 3000, allowedHosts: [previewHost] },
    preview: { host: '0.0.0.0', port: 3000, allowedHosts: [previewHost] }
});
