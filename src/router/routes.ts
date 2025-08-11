import UserInfo from '@/views/auth/user/info/index.vue';
import UserSafe from '@/views/auth/user/safe/index.vue';

import * as Icons from './icons';

import type { RouteRecordRaw } from 'vue-router';

const BASE_ROUTES: RouteRecordRaw[] = [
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
          title: 'route.home',
          icon: Icons.MdiHome,
          hidden: false,
        },
      },
    ],
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/login/index.vue'),
    meta: {
      hidden: true,
    },
  },
  {
    path: '/account',
    name: 'Account',
    component: () => import('@/views/auth/account/index.vue'),
    meta: {
      hidden: true,
    },
  },
  /* 匹配路由 */
  {
    path: '/:pathMatch(.*)*',
    name: 'Error',
    component: () => import('@/views/error/404/index.vue'),
    meta: {
      hidden: true,
    },
  },
];

// 账户路由
const USER_ROUTES: RouteRecordRaw[] = [
  {
    path: '/info',
    name: 'UserInfo',
    component: UserInfo,
    meta: {
      title: 'route.accountInfo',
      icon: Icons.MdiAccountDetails,
      hidden: false,
    },
  },
  {
    path: '/safe',
    name: 'UserSafe',
    component: UserSafe,
    meta: {
      title: 'route.accountSafe',
      icon: Icons.MdiShieldAccount,
      hidden: false,
    },
  },
];

const ROUTES: RouteRecordRaw[] = [...BASE_ROUTES];

export { ROUTES, BASE_ROUTES, USER_ROUTES };
