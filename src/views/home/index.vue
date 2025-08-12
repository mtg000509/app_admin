<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { onBeforeUnmount, ref, reactive, onBeforeMount } from 'vue';
import { useI18n } from 'vue-i18n';

import { SYSTEM_API } from '@/api';
import { useGlobalStore } from '@/store';
import type { IndexData } from '@/types';
import HomeAlarmList from '@/views/home/alarm-list/index.vue';
import HomeQuickOption from '@/views/home/quick-option/index.vue';
import HomeSystemPreview from '@/views/home/system-preview/index.vue';

defineOptions({ name: 'Home' });

const { t } = useI18n();

const globalStore = useGlobalStore();

// 系统预览
const indexData = reactive<IndexData>({
  active_host: '0',
  active_item: '0',
  total_alarm: '0',
  uncheck_alarm: '0',
  alarm_list: [],
  sys_status: {
    cpu_temp: '0',
    cpu_use: '0',
    disk_used: '0',
    disk_total: '0',
    ram_used: '0',
    ram_total: '0',
    disk_used_precent: '0',
  },
});

// 获取首页数据
const getIndexData = async () => {
  try {
    const response = await SYSTEM_API.getIndexData();
    response.data.sys_status = (response.data.sys_status as any)?.data;
    Object.assign(indexData, response.data);
  } catch (e) {
    console.error(e);
    ElMessage.error(t('home.fetchDataFailPleaseRefresh'));
  }
};

// 定时获取首页数据
let getIndexDataTimer: any;

const show = ref(true);

onBeforeMount(async () => {
  show.value = false;
  globalStore.startPageLoading();

  await getIndexData();

  getIndexDataTimer = setInterval(getIndexData, globalStore.refreshInterval * 1000);
  show.value = true;
  globalStore.endPageLoading();
});

onBeforeUnmount(() => {
  if (getIndexDataTimer) clearInterval(getIndexDataTimer);
});
</script>

<template>
  <div v-show="show" class="container">
    <!-- 系统预览 -->
    <home-system-preview :data="indexData" />

    <!-- 快捷操作 -->
    <home-quick-option />

    <!-- 报警列表 -->
    <home-alarm-list :data="indexData" @update="getIndexData" />
  </div>
</template>
