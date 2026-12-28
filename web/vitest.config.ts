import path from 'node:path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    name: 'unit',
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}', 'messages/**/*.test.ts'],
    setupFiles: ['./test/setup.unit.ts'],
  },
  resolve: { alias: { '#': path.resolve(import.meta.dirname, 'src') } },
})
