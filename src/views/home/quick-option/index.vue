<script setup lang="ts">
import { ElMessage, ElNotification } from 'element-plus';
import { throttle } from 'lodash';
import { reactive } from 'vue';
import { useI18n } from 'vue-i18n';

import { ALARM_API } from '@/api';

defineOptions({ name: 'HomeQuickOption' });

const { t } = useI18n();

// 加载
const showLoading = reactive({
  length: false,
  clean: false,
  next: false,
});

// 获取播报队列长度
const getPlayQueue = throttle(async () => {
  showLoading.length = true;
  try {
    const response = await ALARM_API.getPlayQueueSize();
    ElNotification.success(`${t('home.theNumberOfCurrentBroadcasts')}：${response.data?.data}`);
  } catch (e) {
    console.error(e);
    ElMessage.error(t('home.anErrorOccurredPleaseTryAgain'));
  } finally {
    showLoading.length = false;
  }
}, 1000);

// 删除所有告警
const cleanAllQueue = throttle(async () => {
  showLoading.clean = true;
  try {
    await ALARM_API.clearSpecifiedAlarms({ clear_opt: JSON.stringify([1, 2, 3]) });
    ElNotification.success(t('home.allAlarmsHaveBeenDeleted'));
  } catch (e) {
    console.error(e);
    ElMessage.error(t('home.anErrorOccurredPleaseTryAgain'));
  } finally {
    showLoading.clean = false;
  }
}, 1000);

// 播报下条
const playNext = throttle(async () => {
  showLoading.next = true;
  try {
    await ALARM_API.playNext();
    ElNotification.success(t('home.theNextArticleHasBeenBroadcast'));
  } catch (e) {
    console.error(e);
    ElMessage.error(t('home.anErrorOccurredPleaseTryAgain'));
  } finally {
    showLoading.next = false;
  }
}, 1000);
</script>

<template>
  <div class="box">
    <h3 class="title-h3">{{ $t('home.quickOperation') }}</h3>

    <div class="box-button">
      <!-- 查看待播报数量 -->
      <el-button type="primary" :loading="showLoading.length" @click="getPlayQueue">
        {{ $t('home.checkTheNumberOfPendingBroadcasts') }}
      </el-button>

      <!-- 删除所有告警 -->
      <el-button type="success" :loading="showLoading.clean" @click="cleanAllQueue">
        {{ $t('home.deleteAllAlarms') }}
      </el-button>

      <!-- 跳过当前播报 -->
      <el-button type="warning" :loading="showLoading.next" @click="playNext">
        {{ $t('home.skipTheCurrentBroadcast') }}
      </el-button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.box {
  margin: 10px 0;
}
</style>
