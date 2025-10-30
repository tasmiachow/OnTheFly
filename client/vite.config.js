import { defineConfig } from 'vite'


// https://vite.dev/config/
export default defineConfig({
    build: {
        outDir: '../server/public',
        emptyOutDir: true
    },
    server: {
        proxy: {
            '/api': {
                target: 'http://localhost:3001'
            }
        }
    }
})