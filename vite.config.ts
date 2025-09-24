import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import path from 'path'

export default defineConfig({
    plugins: [
        dts({
            outDir: 'dist',
            insertTypesEntry: true,
        })
    ],
    build: {
        lib: {
            entry: path.resolve(__dirname, 'src/index.ts'),
            name: 'CharismaUIResolver',
            fileName: 'index',
            formats: ['es', 'cjs'],
        },
        rollupOptions: {
            external: ['unplugin-vue-components'],
        }
    }
})
