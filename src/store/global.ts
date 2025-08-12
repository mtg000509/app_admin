import { useCssVar, useDark } from '@vueuse/core';
import { throttle } from 'lodash';
import { acceptHMRUpdate, defineStore } from 'pinia';
import { reactive, ref, useTemplateRef, watch, watchEffect } from 'vue';

import i18n from '@/locales';
import type { LanguageKey, PreferencesInfo } from '@/types';
import { sha256Hash } from '@/utils';

// store id
const STORE_ID = 'GLOBAL';

// 加密存储 key
const SESSION_KEY = sha256Hash(STORE_ID);

const useGlobalStore = defineStore(
  STORE_ID,
  () => {
    // 当前语言
    const currentLanguage = ref<LanguageKey>(i18n.global.locale.value);

    // 监听当前语言，更新 i18n
    watch(
      () => currentLanguage.value,
      (value) => {
        i18n.global.locale.value = value;
      },
    );

    // 设置当前语言
    const setCurrentLanguage = (language: LanguageKey) => {
      currentLanguage.value = language;
    };

    // 偏好信息
    const preferencesInfo = reactive<PreferencesInfo>({
      help: '',
      logo: '',
      title: '',
    });

    // 黑暗模式
    const darkMode = ref(false);
    const darkTheme = useDark();

    // 监听黑暗模式，同步到 darkTheme
    watchEffect(() => {
      darkTheme.value = darkMode.value;
    });

    // 设置黑暗模式
    const setDarkMode = (value: boolean) => {
      darkMode.value = value;
    };

    // 切换黑暗模式
    const toggleDarkMode = () => {
      darkMode.value = !darkMode.value;
    };

    // 主题色
    const elDomElement = useTemplateRef<HTMLElement>('el');
    const primaryColor = useCssVar('--el-color-primary', elDomElement);

    // 设置主题色
    const setPrimaryColor = (value: string) => {
      primaryColor.value = value;
    };

    // 菜单折叠
    const menuFold = ref(false);

    // 切换菜单折叠
    const toggleMenuFold = () => {
      menuFold.value = !menuFold.value;
    };

    // 内容显示
    const contentShow = ref(true);

    // 刷新内容显示
    const refreshContentShow = throttle(() => {
      contentShow.value = !contentShow.value;
    }, 500);

    // 页面加载
    const pageLoading = ref(false);

    // 页面开始加载
    const startPageLoading = () => {
      pageLoading.value = true;
    };

    // 页面结束加载
    const endPageLoading = () => {
      pageLoading.value = false;
    };

    // 数据刷新间隔
    const refreshInterval = ref(10);

    // 设置数据刷新间隔
    const setRefreshInterval = (value: number) => {
      refreshInterval.value = value;
    };

    // 初始化
    const setupInitialize = () => {
      // 获取偏好信息
      fetch('/preferences.json')
        .then((response) => response.json())
        .then((data) => {
          Object.assign(preferencesInfo, data);
        })
        .catch((e) => console.error('获取偏好信息失败：', e));

      // 获取 sessionStorage 数据，恢复数据
      try {
        const sessionRaw = sessionStorage.getItem(SESSION_KEY);
        const sessionData = sessionRaw ? JSON.parse(sessionRaw) : {};
        if (sessionData) {
          if (Object.hasOwn(sessionData, 'currentLanguage')) setCurrentLanguage(sessionData.currentLanguage);
          if (Object.hasOwn(sessionData, 'darkMode')) setDarkMode(sessionData.darkMode);
        } else {
          setCurrentLanguage(currentLanguage.value);
          setDarkMode(darkMode.value);
        }
      } catch (e) {
        console.error('处理sessionStorage异常：', e);
      }
    };

    return {
      setupInitialize,
      currentLanguage,
      setCurrentLanguage,
      preferencesInfo,
      darkMode,
      toggleDarkMode,
      primaryColor,
      setPrimaryColor,
      menuFold,
      toggleMenuFold,
      contentShow,
      refreshContentShow,
      pageLoading,
      startPageLoading,
      endPageLoading,
      refreshInterval,
      setRefreshInterval,
    };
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
  import.meta.hot.accept(acceptHMRUpdate(useGlobalStore, import.meta.hot));
}

export { useGlobalStore };
