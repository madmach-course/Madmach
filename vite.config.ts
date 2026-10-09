import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { progressPlugin } from './server/progress';

export default defineConfig({
  plugins: [react(), progressPlugin('progress.json')],
});
