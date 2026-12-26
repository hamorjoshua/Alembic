import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Alchemist’s Garden',
      shortName: 'Alembic',
      description: 'Make two exact mixtures with six drops and a spark between vessels.',
      bar: '#092d26',
      paper: '#f6f2dd',
    }),
  ],
})
