import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import axios from 'axios'
import store from './store'

axios.defaults.baseURL = 'https://api.sandbox.kasheer.id/api/'

const app = createApp(App)
app.use(store)
app.mount('#app')