<script setup lang="ts">
import { useGlobalStore } from '@/store';
import AccountContentArea from '@/views/auth/account/content-area/index.vue';
import AccountMenuList from '@/views/auth/account/menu-list/index.vue';
import AccountNavBar from '@/views/auth/account/nav-bar/index.vue';
import AccountUserInfo from '@/views/auth/account/user-info/index.vue';

defineOptions({ name: 'Account' });

const globalStore = useGlobalStore();
</script>

<template>
  <div class="container">
    <el-container>
      <!-- 侧边栏 -->
      <el-aside :class="{ fold: globalStore.menuFold }">
        <!-- 用户信息 -->
        <account-user-info />
        <!-- 菜单列表 -->
        <account-menu-list />
      </el-aside>
      <el-container>
        <!-- 导航栏 -->
        <el-header :class="{ fold: globalStore.menuFold }">
          <account-nav-bar />
        </el-header>
        <!-- 内容区 -->
        <el-main :class="{ fold: globalStore.menuFold }">
          <account-content-area />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped lang="scss">
.el-aside {
  width: $aside-width;
  height: 100vh;
  transition: all 0.3s ease-in-out;

  &.fold {
    width: $aside-collapse-width;
  }
}

.el-header {
  width: calc(100vw - $aside-width);
  height: $header-height;
  transition: all 0.3s ease-in-out;

  &.fold {
    width: calc(100vw - $aside-collapse-width);
  }
}

.el-main {
  width: calc(100vw - $aside-width);
  height: calc(100vh - $header-height);
  transition: all 0.3s ease-in-out;

  &.fold {
    width: calc(100vw - $aside-collapse-width);
  }
}
</style>
