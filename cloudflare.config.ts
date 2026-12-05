import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'luis-mendez-photo',
    compatibilityDate: '2026-12-05',
    workersDev: true,
    observability: {
      enabled: true,
      traces: { enabled: true },
    },
  },
})
