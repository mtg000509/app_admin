<script setup lang="ts">
import { useRouter } from 'vue-router';

import { useGlobalStore } from '@/store';

defineOptions({ name: 'AccountNavBar' });

const globalStore = useGlobalStore();

const $router = useRouter();

// 返回首页
const goHome = () => {
  $router.push('/');
};
</script>

<template>
  <div class="box">
    <div class="left">
      <!-- 菜单折叠 -->
      <el-button link @click="globalStore.toggleMenuFold">
        <el-icon :size="22">
          <i-mdi-chevron-double-right v-if="globalStore.menuFold" />
          <i-mdi-chevron-double-left v-else />
        </el-icon>
      </el-button>
    </div>
    <div class="right">
      <el-button link @click="goHome">
        <el-icon :size="22">
          <i-mdi-home />
        </el-icon>
      </el-button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}
</style>
