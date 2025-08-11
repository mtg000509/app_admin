<script setup lang="ts">
import { LANGUAGE_OPTION } from '@/locales';
import { useGlobalStore } from '@/store';
import type { LanguageKey } from '@/types';

defineOptions({ name: 'LoginNavBar' });

const globalStore = useGlobalStore();

// 语言指令事件
const languageInstrEvent = (command: LanguageKey) => {
  globalStore.setCurrentLanguage(command);
};

// 帮助
const goHelp = () => {
  window.location.href = globalStore.preferencesInfo.help || '';
};
</script>

<template>
  <div class="box">
    <div class="left">
      <img :src="globalStore.preferencesInfo.logo" alt="Logo" />
      <span>{{ globalStore.preferencesInfo.title }}</span>
    </div>
    <div class="right">
      <!-- 暗色模式 -->
      <el-button link @click="globalStore.toggleDarkMode">
        <el-icon :size="22">
          <i-mdi-white-balance-sunny v-if="globalStore.darkMode" />
          <i-mdi-weather-night v-else />
        </el-icon>
      </el-button>
      <!-- 国际化 -->
      <el-dropdown @command="languageInstrEvent">
        <el-button link class="reset-button-style">
          <el-icon :size="22">
            <i-mdi-translate-variant />
          </el-icon>
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="(value, key) in LANGUAGE_OPTION"
              :key="key"
              :command="key"
              :disabled="globalStore.currentLanguage === key"
            >
              {{ value }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
      <!-- 帮助 -->
      <el-button link @click="goHelp">
        <el-icon :size="22">
          <i-mdi-help />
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
  height: $header-height;
  padding: 0 20px;
  user-select: none;
}

.left {
  display: flex;
  gap: 20px;
  align-items: center;

  img {
    width: 40px;
    height: 40px;
    pointer-events: none;
  }

  span {
    font-size: 18px;
  }
}

.right {
  display: flex;
  gap: 20px;
  align-items: center;
}
</style>
