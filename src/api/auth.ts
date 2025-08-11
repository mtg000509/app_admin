import type { LoginForm } from '@/types';
import { httpGet, httpPost } from '@/utils';

const API_PATH = {
  DO_LOGIN: '/login/do_login',
  GET_LICENSE: '/system/get_license',
};

const AUTH_API = {
  // 登录
  doLogin: (data: LoginForm) => httpPost(API_PATH.DO_LOGIN, data),

  // 获取 license
  getLicense: () => httpGet(API_PATH.GET_LICENSE),
};

export { AUTH_API };
