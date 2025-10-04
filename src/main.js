import './assets/main.css'
import '@fontsource/roboto'
import '@fontsource/yeseva-one'
import '@fontsource/merriweather'
import '@fontsource/pt-serif'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
