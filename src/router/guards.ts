import nprogress from 'nprogress';

import type { Router } from 'vue-router';

// 引入进度条样式
import 'nprogress/nprogress.css';

/**
 * 注册全局路由守卫
 * @param router - 路由实例
 */
export default function setupRouterGuards(router: Router) {
  // 全局前置守卫
  router.beforeEach((_to, _, next) => {
    // 开启进度条
    nprogress.start();

    next();
  });

  // 全局后置守卫
  router.afterEach(() => {
    // 关闭进度条
    nprogress.done();
  });
}
