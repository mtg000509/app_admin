<script setup lang="ts">
import { computed } from 'vue';

import { useAuthStore, useGlobalStore } from '@/store';

defineOptions({ name: 'AccountUserInfo' });

const globalStore = useGlobalStore();

const authStore = useAuthStore();

// 是否是超级管理员
const isSuper = computed(() => authStore.userInfo.name === 'super');
</script>

<template>
  <div class="box">
    <el-icon :size="40">
      <i-mdi-account-cog v-if="isSuper" />
      <i-mdi-account v-else />
    </el-icon>
    <span v-show="!globalStore.menuFold">{{ authStore.userInfo.name }}</span>
  </div>
</template>

<style scoped lang="scss">
.box {
  display: flex;
  flex-direction: column;
  place-items: center center;
  margin-top: 20px;
}
</style>
