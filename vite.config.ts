import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Alchemist’s Garden',
      shortName: 'Alembic',
      description: 'Mix three ingredients in the right order.',
      bar: '#72517d',
      paper: '#faf9f5',
    }),
  ],
})
