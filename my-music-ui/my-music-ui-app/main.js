import { createSSRApp } from 'vue'
import App from './App.uvue'

// #ifdef WEB
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(error => {
    console.error('无法注册应用缓存', error)
  })
}
// #endif

export function createApp() {
  const app = createSSRApp(App)
  return { app }
}
