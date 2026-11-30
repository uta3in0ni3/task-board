import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pagesでは /task-board/ 配下で公開されるため、ビルドとプレビューのときだけ合わせる
  base: command === 'build' || isPreview ? '/task-board/' : '/',
  plugins: [react()],
}))
