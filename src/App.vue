<script setup lang="ts">
import { computed, onMounted } from 'vue';

import { ELEMENT_PACKAGE } from '@/locales';
import { useGlobalStore } from '@/store';

defineOptions({ name: 'App' });

// 全局状态
const globalStore = useGlobalStore();

// Element Plus 当前加载的语言包
const locale = computed(() => ELEMENT_PACKAGE[globalStore.currentLanguage]);

onMounted(() => {
  // 初始化全局 store
  globalStore.setupInitialize();
});
</script>

<template>
  <el-config-provider :locale="locale">
    <router-view />
  </el-config-provider>
</template>
