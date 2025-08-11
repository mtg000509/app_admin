<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';

import { USER_ROUTES } from '@/router';
import { useGlobalStore } from '@/store';
import { registerEvent, removeEvent } from '@/utils';

defineOptions({ name: 'AccountMenuList' });

const globalStore = useGlobalStore();

// 默认选中菜单项
const defaultActive = ref('');

// 菜单选择
const selectMenu = (key: string) => {
  defaultActive.value = key;
};

// 默认选中菜单项
onMounted(() => {
  defaultActive.value = USER_ROUTES[0]?.path;
});

// 监听菜单项选择
watch(
  () => defaultActive.value,
  () => {
    registerEvent('user:menu:activate', { defaultActive: defaultActive.value });
  },
);

// 销毁事件
onUnmounted(() => {
  removeEvent('user:menu:activate', () => {});
});
</script>

<template>
  <div class="box">
    <!-- 滚动菜单 -->
    <el-scrollbar>
      <el-menu :default-active="defaultActive" :collapse="globalStore.menuFold" @select="selectMenu">
        <template v-for="item in USER_ROUTES" :key="item.path">
          <el-menu-item v-if="!item.meta?.hidden" :index="item.path">
            <el-icon v-if="item.meta?.icon" :size="20">
              <component :is="item.meta?.icon" />
            </el-icon>
            <span v-if="item.meta?.title">{{ $t(item.meta?.title) }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<style scoped lang="scss">
.box {
  margin-top: 20px;
}

:deep(.el-scrollbar__thumb) {
  background-color: transparent;
}

.el-menu {
  border: none;
}
</style>
