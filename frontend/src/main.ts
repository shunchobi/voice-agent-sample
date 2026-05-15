import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createPinia } from 'pinia';
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

const app = createApp(App);

const pinia = createPinia()
const vuetify = createVuetify()

app.use(pinia)
app.use(vuetify)

app.mount('#app')
