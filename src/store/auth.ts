import { acceptHMRUpdate, defineStore } from 'pinia';
import { reactive, ref } from 'vue';

import { AUTH_API } from '@/api';
import { BASE_ROUTES } from '@/router';
import type { LicenseInfo, LoginForm, TokenInfo, UserInfo } from '@/types';
import { sha256Hash } from '@/utils';

import type { RouteRecordRaw } from 'vue-router';

// store id
const STORE_ID = 'AUTH';

// 加密存储 key
const SESSION_KEY = sha256Hash(STORE_ID);

const useAuthStore = defineStore(
  STORE_ID,
  () => {
    // 菜单列表
    const MENU_LIST: RouteRecordRaw[] = [...BASE_ROUTES];

    // token 信息
    const tokenInfo = reactive<TokenInfo>({
      token: null,
      token_expire_time: null,
    });

    // 用户信息
    const userInfo = reactive<UserInfo>({
      name: '',
      pwd: '',
    });

    // 用户登录
    const userLogin = async (data: LoginForm) => {
      const response = await AUTH_API.doLogin(data);
      Object.assign(tokenInfo, response?.data);
      Object.assign(userInfo, data);
    };

    // license 信息
    const licenseInfo = ref<LicenseInfo | null>(null);

    // 获取 license
    const getLicense = async () => {
      const response = await AUTH_API.getLicense();
      licenseInfo.value = (response?.data as LicenseInfo) || null;
    };

    // 退出登录
    const userLogout = () => {
      Object.assign(tokenInfo, { token: null, token_expire_time: null });
      licenseInfo.value = null;
      window.location.reload();
    };

    return { MENU_LIST, tokenInfo, userInfo, userLogin, licenseInfo, getLicense, userLogout };
  },
  {
    // 持久化配置
    persist: {
      key: SESSION_KEY,
      storage: sessionStorage,
      // 忽略字段
      omit: [],
    },
  },
);

// HMR（热模块替换）
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot));
}

export { useAuthStore };
