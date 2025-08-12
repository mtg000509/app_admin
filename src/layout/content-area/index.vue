<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';

import { useGlobalStore } from '@/store';

defineOptions({ name: 'LayoutContentArea' });

const globalStore = useGlobalStore();

// svg图标
const SVG_ICON = `
        <path class="path" d="
          M 30 15
          L 28 17
          M 25.61 25.61
          A 15 15, 0, 0, 1, 15 30
          A 15 15, 0, 1, 1, 27.99 7.5
          L 15 15
        " style="stroke-width: 4px; fill: rgba(0, 0, 0, 0)"/>`;

// 背景色
const backgroundColor = computed(() => (globalStore.darkMode ? 'black' : 'white'));

// 控制当前组件是否销毁重建
const flag = ref(true);

// 监听父组件传来的刷新值，如果为true，则销毁重建当前组件
watch(
  () => globalStore.contentShow,
  () => {
    // 点击刷新按钮:路由组件销毁
    flag.value = false;
    nextTick(() => {
      flag.value = true;
    });
  },
);
</script>

<template>
  <div
    v-loading="globalStore.pageLoading"
    class="box"
    element-loading-text="Loading..."
    :element-loading-spinner="SVG_ICON"
    element-loading-svg-view-box="-10, -10, 50, 50"
    :element-loading-background="backgroundColor"
  >
    <!-- 路由组件出口的位置 -->
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <!-- 渲染layout一级路由组件的子路由 -->
        <component :is="Component" v-if="flag" />
      </transition>
    </router-view>
  </div>
</template>

<style scoped lang="scss">
.box {
  width: 100%;
  height: 100%;

  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease-in-out;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }

  .fade-enter-to,
  .fade-leave-from {
    opacity: 1;
  }
}
</style>
