import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite 설정: React 플러그인을 등록하여 JSX를 처리합니다.
export default defineConfig({
  plugins: [react()],
})
