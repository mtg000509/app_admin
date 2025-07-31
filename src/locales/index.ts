import { createI18n } from 'vue-i18n';

import type { LangKey } from '@/types';

import enUs from './en-us/index';
import zhCn from './zh-cn/index';

// 语言选项
const LANG_OPT: Record<LangKey, string> = {
  enUs: 'English',
  zhCn: '简体中文',
};

// 语言包
const langPkg: Record<LangKey, any> = {
  enUs,
  zhCn,
};

// 创建 i18n 实例
const i18n = createI18n({
  // 组合 API
  legacy: false,
  // 默认语言为中文
  locale: 'zhCn',
  // 当语言文件中缺少翻译时，回退到英文
  fallbackLocale: 'enUs',
  // 启用全局注入，允许在组件中使用 `$t` 等方法
  globalInjection: true,
  // 语言包配置
  messages: langPkg,
});

export default i18n;

export { LANG_OPT };
