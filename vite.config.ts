import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            '@components': path.resolve(__dirname, 'src/components'),
            '@blocks': path.resolve(__dirname, 'src/blocks'),
            '@pages': path.resolve(__dirname, 'src/pages'),
            '@service': path.resolve(__dirname, 'src/service'),
        },
    },
});
