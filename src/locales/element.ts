import enUs from 'element-plus/es/locale/lang/en';
import zhCn from 'element-plus/es/locale/lang/zh-cn';

import type { LanguageKey } from '@/types';

import type { Language } from 'element-plus/es/locale/';

//  Element Plus 语言包
const ELEMENT_PACKAGE: Record<LanguageKey, Language> = {
  enUs,
  zhCn,
};

export { ELEMENT_PACKAGE };
