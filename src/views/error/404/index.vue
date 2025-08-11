<script setup lang="ts">
import { useRouter } from 'vue-router';

import { useGlobalStore } from '@/store';

defineOptions({ name: 'NotFound' });

const { preferencesInfo } = useGlobalStore();

const $router = useRouter();

// 返回首页
const backHomepage = () => {
  $router.push({ path: '/' });
};
</script>

<template>
  <div class="container">
    <span class="title">404</span>
    <span class="title-second">UH OH! You're lost.</span>
    <span class="text">The page you are looking for does not exist. How you got here is a mystery. </span>
    <span class="text">
      But you can <el-text type="warning">click the icon below</el-text> to return to the home page.
    </span>
    <el-button link @click="backHomepage">
      <img :src="preferencesInfo.logo" alt="logo" />
    </el-button>
  </div>
</template>

<style scoped lang="scss">
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title {
  margin-top: 60px;
  font-size: 60px;
}

.title-second {
  margin-top: 40px;
  margin-bottom: 40px;
  font-size: 30px;
}

.text {
  margin-top: 10px;
  font-size: 15px;
}

img {
  width: 50px;
  height: 50px;
  margin-top: 60px;
}
</style>
