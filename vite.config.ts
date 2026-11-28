import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project site: https://dereklau1019.github.io/personal_resume/
// Keep local dev/preview at "/" and only prefix the path in GitHub Actions.
const base = process.env.GITHUB_ACTIONS ? '/personal_resume/' : '/'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base,
})
