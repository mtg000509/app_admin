import type { RouteRecordRaw } from 'vue-router';

// 静态路由
const staticRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/layout/index.vue'),
    meta: {
      hidden: false,
    },
    redirect: '/home',
    children: [
      {
        path: '/home',
        name: 'Home',
        component: () => import('@/views/home/index.vue'),
        meta: {
          hidden: false,
        },
      },
    ],
  },
];

// 动态路由
const dynamicRoutes: RouteRecordRaw[] = [];

export default [...staticRoutes, ...dynamicRoutes];

export { staticRoutes, dynamicRoutes };
