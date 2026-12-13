import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — сайт работает на GitHub Pages в любой папке репозитория.
export default defineConfig({
    base: './',
    plugins: [react()],
});
