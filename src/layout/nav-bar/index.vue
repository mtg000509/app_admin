<script setup lang="ts">
import { ElMessageBox } from 'element-plus';
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { LANGUAGE_OPTION } from '@/locales';
import { useAuthStore, useGlobalStore } from '@/store';

defineOptions({ name: 'LayoutNavBar' });

const { t } = useI18n();

const $route = useRoute();

const $router = useRouter();

const globalStore = useGlobalStore();

const { userLogout } = useAuthStore();

// 匹配路由
const matchRoute = computed(() => {
  return $route.matched.filter((item) => item.meta?.title);
});

// 全屏
const fullScreen = ref(false);

// 切换全屏
const switchFullScreen = () => {
  // DOM对象的一个属性:可以用来判断当前是不是全屏模式[全屏:true 不是全屏:false]
  const full = window.document.fullscreenElement;
  // 切换为全屏模式
  if (full) {
    // 变为不是全屏模式->退出全屏模式
    window.document.exitFullscreen();
    fullScreen.value = false;
  } else {
    // 文档根节点的方法requestFullscreen 实现全屏模式
    window.document.documentElement.requestFullscreen();
    fullScreen.value = true;
  }
};

// 指令类型
type INSTR_KEY = 'account' | 'logout';

// 触发指令
const userInstrEvent = (command: INSTR_KEY) => {
  switch (command) {
    case 'account':
      $router.push({ path: '/account', query: { redirect: $route.path } });
      break;
    case 'logout':
      userLogout();
      $router.push({ path: '/login' });
      break;
  }
};

// 设置抽屉显隐
const settingsDrawerVisible = ref(false);

// 语言
const currentLanguage = ref('');

// 暗黑模式
const darkMode = ref(false);

// 主题色
const primaryColor = ref('');

// 数据刷新间隔
const dataRefreshInterval = ref(10);

// 初始化加载配置
onMounted(() => {
  currentLanguage.value = globalStore.currentLanguage;
  darkMode.value = globalStore.darkMode;
  primaryColor.value = globalStore.primaryColor as string;
  dataRefreshInterval.value = globalStore.refreshInterval;
});

// 重置
const resetFactory = () => {
  ElMessageBox.confirm(t('layout.resetConfirm'), t('layout.warning'), {
    confirmButtonText: t('layout.sure'),
    cancelButtonText: t('layout.cancel'),
    type: 'warning',
    showClose: false,
  })
    .then(() => {
      window.sessionStorage.clear();
      window.location.reload();
    })
    .catch((e) => {
      console.error(e);
    });
};

// 更新
const updateFactory = () => {
  if (currentLanguage.value !== globalStore.currentLanguage)
    globalStore.setCurrentLanguage(currentLanguage.value as any);
  if (darkMode.value !== globalStore.darkMode) globalStore.darkMode = darkMode.value;
  if (primaryColor.value !== globalStore.primaryColor) globalStore.primaryColor = primaryColor.value;
  if (dataRefreshInterval.value !== globalStore.refreshInterval)
    globalStore.setRefreshInterval(dataRefreshInterval.value);
  window.location.reload();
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

      <!-- 面包屑 -->
      <el-breadcrumb separator=">">
        <el-breadcrumb-item v-for="(item, index) in matchRoute" :key="index" :to="item.path">
          <el-icon>
            <component :is="item.meta?.icon" />
          </el-icon>
          <span>{{ $t(item.meta?.title as string) }}</span>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="right">
      <!-- 刷新-->
      <el-button link @click="globalStore.refreshContentShow">
        <el-icon :size="18">
          <i-mdi-reload />
        </el-icon>
      </el-button>

      <!-- 全屏 -->
      <el-button link @click="switchFullScreen">
        <el-icon :size="22">
          <i-mdi-fullscreen-exit v-if="fullScreen" />
          <i-mdi-fullscreen v-else />
        </el-icon>
      </el-button>

      <!-- 用户信息 -->
      <el-dropdown @command="userInstrEvent">
        <el-button link>
          <el-icon :size="20">
            <i-mdi-account-circle-outline />
          </el-icon>
        </el-button>

        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="account">
              <el-icon>
                <i-mdi-account />
              </el-icon>
              <span>{{ $t('layout.accountInfo') }}</span>
            </el-dropdown-item>
            <el-dropdown-item command="logout">
              <el-icon>
                <i-mdi-logout />
              </el-icon>
              <span>{{ $t('layout.logout') }}</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <!-- 设置 -->
      <el-button link @click="settingsDrawerVisible = !settingsDrawerVisible">
        <el-icon :size="20">
          <i-mdi-cookie-settings />
        </el-icon>
      </el-button>
    </div>

    <!-- 设置抽屉 -->
    <el-drawer v-model="settingsDrawerVisible" :show-close="false" size="30%">
      <template #header="{ close, titleId, titleClass }">
        <h4 :id="titleId" :class="titleClass">
          {{ $t('layout.systemSetting') }}
        </h4>
        <el-button link type="danger" @click="close">
          <el-icon :size="25">
            <i-mdi-close />
          </el-icon>
        </el-button>
      </template>
      <template #default>
        <el-form label-position="left" label-width="120">
          <el-form-item :label="$t('layout.systemLanguage')">
            <el-select v-model="currentLanguage">
              <el-option
                v-for="(value, key) in LANGUAGE_OPTION"
                :key="key"
                :label="value"
                :value="key"
                :disabled="globalStore.currentLanguage === key"
              />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('layout.systemTheme')">
            <el-radio-group v-model="darkMode" size="small">
              <el-radio-button :value="false">
                <el-icon>
                  <i-mdi-white-balance-sunny />
                </el-icon>
                <span>{{ $t('layout.lightColor') }}</span>
              </el-radio-button>
              <el-radio-button :value="true">
                <el-icon>
                  <i-mdi-weather-night />
                </el-icon>
                <span>{{ $t('layout.darkColor') }}</span>
              </el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item :label="$t('layout.primaryColor')">
            <el-color-picker v-model="primaryColor" />
          </el-form-item>
          <el-form-item :label="$t('layout.dataRefreshInterval')">
            <el-input-number v-model="dataRefreshInterval" controls-position="right" :min="5">
              <template #suffix>
                <span>s</span>
              </template>
            </el-input-number>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <el-button type="danger" size="small" @click="resetFactory">{{ $t('layout.resetConfig') }}</el-button>
        <el-button type="primary" size="small" @click="updateFactory">{{ $t('layout.updateConfig') }}</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<style scoped lang="scss">
.box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: $header-height;
}

.left {
  display: flex;
  gap: 20px;
  align-items: center;

  :deep(.el-breadcrumb__inner) {
    display: flex;
    gap: 5px;
    align-items: center;
    white-space: nowrap;
  }
}

.right {
  display: flex;
  gap: 10px;

  .el-button {
    margin: 0;
  }

  // 去除 el-dropdown 中 el-button type 为 link 的鼠标悬浮样式
  .el-dropdown .el-button {
    &.is-link:not(.is-disabled) {
      &:hover {
        background-color: transparent;
      }

      &:focus-visible {
        outline: none;
      }
    }
  }
}

:deep(.el-drawer) {
  .el-form {
    .el-radio-button__inner {
      display: inline-flex;
      gap: 5px;
      align-items: center;
    }

    .el-color-picker__trigger {
      border: none;
    }

    .el-select {
      width: 80%;
    }

    .el-input-number {
      width: 60%;
    }
  }

  .el-drawer__footer {
    display: flex;
    gap: 20px;
    align-items: center;
    justify-content: center;
  }
}
</style>
