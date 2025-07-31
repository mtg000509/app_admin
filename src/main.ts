import { createApp } from 'vue';

// 引入全局样式
import '@/styles/index.scss';
// 引入 element-plus 样式
import 'element-plus/dist/index.css';
// 引入 element-plus 暗黑模式样式
import 'element-plus/theme-chalk/dark/css-vars.css';

// 引入全局组件
import globalComponent from '@/components';
// 引入国际化
import i18n from '@/locales';
// 引入路由
import router from '@/router';
// 引入状态管理
import pinia from '@/store';

import App from './App.vue';

const app = createApp(App);

// 挂载全局组件
app.use(globalComponent);
// 挂载国际化
app.use(i18n);
// 挂载路由
app.use(router);
// 挂载状态管理
app.use(pinia);

app.mount('#app');
