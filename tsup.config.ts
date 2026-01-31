import { defineConfig } from 'tsup'

export default defineConfig({
    entry: ['electron/main.ts', 'electron/preload.ts'],
    outDir: 'dist-electron',
    format: ['cjs'],
    target: 'node18',
    clean: true,
    external: ['electron'],
    sourcemap: true,
    bundle: true,
    splitting: false,
})
