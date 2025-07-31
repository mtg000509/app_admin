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