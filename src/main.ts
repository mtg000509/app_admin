import { createApp } from 'vue';

// 引入全局样式
import '@/styles/index.scss';

// 引入状态管理
import pinia from '@/store';

import App from './App.vue';

const app = createApp(App);

// 挂载状态管理
app.use(pinia);

app.mount('#app');
