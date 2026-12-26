import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Fifth Bottle',
      shortName: 'Alembic',
      description: 'Both distillers must pour from the same moving shelf. Nobody owns a hand of ingredients.',
      bar: '#72517d',
      paper: '#faf9f5',
    }),
  ],
})
