import { createApp } from 'vue'
import App from './App.vue'
import router from "@/router/index.js";
import i18n from "@/i18n/index.js";
import {createPinia} from "pinia";


createApp(App).use(i18n).use(router).use(createPinia()).mount('#app')
