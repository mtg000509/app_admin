<script setup lang="ts">
import { ref, shallowRef, watch, type Component, onMounted } from 'vue';

import { USER_ROUTES } from '@/router';
import { triggerEvent } from '@/utils';

defineOptions({ name: 'AccountContentArea' });

// 动态组件
const dynamicComponent = shallowRef<Component | null>(null);

// 默认选中菜单项
const defaultActive = ref('');

// 监听父组件传来的默认选中菜单项
watch(
  () => defaultActive.value,
  (value) => {
    const component = USER_ROUTES.find((item) => item.path === value)?.component;
    dynamicComponent.value = component || null;
  },
  { immediate: true },
);

onMounted(() => {
  // 监听子组件传来的默认选中菜单项
  triggerEvent('user:menu:activate', (event) => {
    defaultActive.value = event.defaultActive;
  });
});
</script>

<template>
  <div class="box">
    <transition name="fade" mode="out-in">
      <component :is="dynamicComponent" />
    </transition>
  </div>
</template>
