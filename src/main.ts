import {createApp} from 'vue'

// 引入全局样式
import "@/styles/index.scss";

import App from './App.vue'

const app = createApp(App)

app.mount('#app')
