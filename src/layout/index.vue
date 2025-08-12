<script setup lang="ts">
import { throttle } from 'lodash';
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

import LayoutBrandLogo from '@/layout/brand-logo/index.vue';
import LayoutContentArea from '@/layout/content-area/index.vue';
import LayoutMenuList from '@/layout/menu-list/index.vue';
import LayoutNavBar from '@/layout/nav-bar/index.vue';
import { useGlobalStore, useAuthStore } from '@/store';

defineOptions({ name: 'Layout' });

const $route = useRoute();

const globalStore = useGlobalStore();

const { MENU_LIST } = useAuthStore();

// 默认菜单项
const defaultActive = ref('');

// 监听路由变化
watch(
  () => $route.path,
  (value) => {
    defaultActive.value = value;
  },
);

// 监听窗口大小
const handleResize = throttle(() => {
  globalStore.menuFold = window.innerWidth < 768;
}, 300);

onMounted(() => {
  // 默认选中为当前路由
  defaultActive.value = $route.path;

  // 监听窗口大小
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  // 销毁监听
  window.removeEventListener('resize', handleResize);
});
</script>

<template>
  <div class="container">
    <el-container>
      <!-- 侧边栏 -->
      <el-aside :class="{ fold: globalStore.menuFold }">
        <!-- 品牌标志 -->
        <layout-brand-logo />
        <!-- 滚动菜单 -->
        <el-scrollbar>
          <el-menu :default-active="defaultActive" :unique-opened="true" :collapse="globalStore.menuFold">
            <layout-menu-list :menu-list="MENU_LIST" />
          </el-menu>
        </el-scrollbar>
      </el-aside>
      <el-container>
        <!-- 导航栏 -->
        <el-header :class="{ fold: globalStore.menuFold }">
          <layout-nav-bar />
        </el-header>
        <!-- 内容区-->
        <el-main :class="{ fold: globalStore.menuFold }">
          <layout-content-area />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100vh;
}

.el-aside {
  width: $aside-width;
  transition: all 0.3s ease-in-out;

  &.fold {
    width: $aside-collapse-width;
  }

  .el-scrollbar {
    height: calc(100vh - $header-height);

    .el-menu {
      border: none;
    }
  }
}

.el-header {
  width: calc(100vw - $aside-width);
  height: $header-height;
  padding: 0 20px;
  transition: all 0.3s ease-in-out;

  &.fold {
    width: calc(100vw - $aside-collapse-width);
  }
}

.el-main {
  width: calc(100vw - $aside-width);

  /* 限制显示内容最小宽度 */
  min-width: 500px;
  height: calc(100vh - $header-height);
  padding: 20px;
  transition: all 0.3s ease-in-out;

  &.fold {
    width: calc(100vw - $aside-collapse-width);
  }
}
</style>
