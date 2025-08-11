<script setup lang="ts">
import { useGlobalStore } from '@/store';

defineOptions({ name: 'LayoutBrandLogo' });

const globalStore = useGlobalStore();
</script>

<template>
  <div class="box">
    <!-- logo-->
    <img :src="globalStore.preferencesInfo.logo" alt="Logo" />

    <!-- 标题-->
    <span v-show="!globalStore.menuFold">
      {{ globalStore.preferencesInfo.title }}
    </span>
  </div>
</template>

<style scoped lang="scss">
.box {
  display: flex;
  gap: 20px;
  align-items: center;
  height: $header-height;
  padding-left: 15px;
}

img {
  width: 35px;
  height: 35px;
}

span {
  font-size: 18px;
  white-space: nowrap;
  user-select: none;
}
</style>
