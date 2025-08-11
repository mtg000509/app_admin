/// <reference types="vite/client" />

interface ImportMetaEnv {
  // 服务端口
  readonly VITE_APP_PORT?: string;
  // API 地址
  readonly VITE_API_BASE_UR?: string;
  // 服务地址
  readonly VITE_SERVER?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// 声明图标
declare module '~icons/*' {
  import type { DefineComponent } from 'vue';

  const component: DefineComponent;
  export default component;
}
