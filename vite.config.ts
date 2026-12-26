import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Alchemist’s Garden',
      shortName: 'Alembic',
      description: 'Make two exact mixtures with six drops and a spark between vessels.',
      bar: '#72517d',
      paper: '#faf9f5',
    }),
  ],
})
