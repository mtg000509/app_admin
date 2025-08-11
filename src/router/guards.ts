import { ElMessage } from 'element-plus';
import nprogress from 'nprogress';

import { useAuthStore } from '@/store';

import type { Router } from 'vue-router';

// 引入进度条样式
import 'nprogress/nprogress.css';

/**
 * 注册全局路由守卫
 * @param router - 路由实例
 */
export default function setupRouterGuards(router: Router) {
  // 全局前置守卫
  router.beforeEach(async (to, _, next) => {
    // 开启进度条
    nprogress.start();

    const { tokenInfo, licenseInfo, getLicense } = useAuthStore();

    const isLoggedIn = !!tokenInfo.token;
    const isLoginRoute = to.path === '/login';

    // 已登录
    try {
      if (isLoggedIn) {
        // 访问登录页 → 跳转首页
        if (isLoginRoute) return next({ path: '/' });

        // 检查 token 是否过期
        const now = new Date();
        const expireTime = new Date(tokenInfo.token_expire_time as string);
        if (now >= expireTime) {
          ElMessage.error('The token has expired. Log in again');
          // 跳转至登录页
          return next({ path: '/login', query: { redirect: to.path } });
        }

        // 如果没有 license 信息，则获取
        if (!licenseInfo) await getLicense();

        return next();
      }
    } catch {
      // 跳转至登录页
      return next({ path: '/login', query: { redirect: to.path } });
    }

    // 未登录
    if (isLoginRoute) return next();

    // 未登录访问其他页面 → 跳转登录
    return next({ path: '/login', query: { redirect: to.fullPath } });
  });

  // 全局后置守卫
  router.afterEach(() => {
    // 关闭进度条
    nprogress.done();
  });
}
