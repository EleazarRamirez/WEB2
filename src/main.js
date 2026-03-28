import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { useAuth } from '@/composables/useAuth'

async function startApp() {
  const app = createApp(App)

  app.use(createPinia())
  app.use(router)

  try {
    const { init } = useAuth()
    await init()
  } catch (error) {
    console.error('Error inicializando auth:', error)
  }

  // 🔥 SIEMPRE monta la app aunque falle
  app.mount('#app')
}

startApp()