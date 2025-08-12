<script setup lang="ts">
import { computed } from 'vue';

import type { IndexData } from '@/types';

defineOptions({ name: 'HomeSystemPreview' });

const { data } = defineProps<{
  data: IndexData;
}>();

const cpu_temp_min = 30;
const cpu_temp_max = 100;

// CPU温度百分比
const cpu_temp_per = computed(() => {
  const temp = parseInt(data.sys_status.cpu_temp, 10);
  const percentage = Math.round(((temp - cpu_temp_min) / (cpu_temp_max - cpu_temp_min)) * 100);
  return Math.max(0, Math.min(100, percentage));
});

// CPU使用百分比
const cpu_used_rate = computed(() => parseInt(data.sys_status.cpu_use, 10));

// 颜色
const COLORS = [
  { color: '#f56c6c', percentage: 20 },
  { color: '#e6a23c', percentage: 40 },
  { color: '#5cb87a', percentage: 60 },
  { color: '#1989fa', percentage: 80 },
  { color: '#6f7ad3', percentage: 100 },
];

// 硬盘使用百分比
const disk_used_per = computed(() => parseInt(data.sys_status.disk_used_precent, 10));

// 内存使用百分比
const ram_use_per = computed(() => {
  const use = Number(data.sys_status.ram_used) || 0;
  const total = Number(data.sys_status.ram_total) || 1;
  if (total <= 0) return 0;
  const percentage = Math.round((use / total) * 100);
  return Math.max(0, Math.min(100, percentage));
});
</script>

<template>
  <div class="box">
    <h3 class="title-h3">{{ $t('home.systemPreview') }}</h3>

    <el-row :gutter="20">
      <el-col :xs="12" :sm="12" :md="6" :lg="6" :xl="6">
        <el-card shadow="hover" class="box-card">
          <div class="box-card-content">
            <el-icon :size="35" color="green">
              <i-ep-monitor />
            </el-icon>
            <div>
              <div>{{ $t('home.monitorHostNum') }}</div>
              <div class="box-card-content-value">{{ data.active_host }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="12" :md="6" :lg="6" :xl="6">
        <el-card shadow="hover" class="box-card">
          <div class="box-card-content">
            <el-icon :size="35" color="blue">
              <i-mdi-list-box-outline />
            </el-icon>
            <div>
              <div>{{ $t('home.monitorPointNum') }}</div>
              <div class="box-card-content-value">{{ data.active_item }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="12" :md="6" :lg="6" :xl="6">
        <el-card shadow="hover" class="box-card">
          <div class="box-card-content">
            <el-icon :size="35" color="red">
              <i-mdi-alarm-light-outline />
            </el-icon>
            <div>
              <div>{{ $t('home.currentAlarmNum') }}</div>
              <div class="box-card-content-value">{{ data.total_alarm }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="12" :md="6" :lg="6" :xl="6">
        <el-card shadow="hover" class="box-card">
          <div class="box-card-content">
            <el-icon :size="35" color="rgb(178, 151, 0)">
              <i-mdi-information-slab-circle-outline />
            </el-icon>
            <div>
              <div>{{ $t('home.unconfirmedAlarmNum') }}</div>
              <div class="box-card-content-value">{{ data.uncheck_alarm }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :xs="12" :sm="12" :md="6" :lg="6" :xl="6">
        <el-card class="box-card" shadow="hover">
          <template #header>
            <div class="box-card-header">
              <span>{{ $t('home.cpuTemperature') }}</span>
            </div>
          </template>
          <div class="box-card-content">
            <el-progress type="circle" :percentage="cpu_temp_per" :color="COLORS">
              <template #default="{ percentage }">
                <span class="box-card-content-percentage-value">{{ percentage }}℃</span>
              </template>
            </el-progress>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="12" :md="6" :lg="6" :xl="6">
        <el-card class="box-card" shadow="hover">
          <template #header>
            <div class="box-card-header">
              <span>{{ $t('home.cpuUsedRate') }}</span>
            </div>
          </template>
          <div class="box-card-content">
            <el-progress type="circle" :percentage="cpu_used_rate" :color="COLORS">
              <template #default="{ percentage }">
                <span class="box-card-content-percentage-value">{{ percentage }}%</span>
              </template>
            </el-progress>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="12" :md="6" :lg="6" :xl="6">
        <el-card class="box-card" shadow="hover">
          <template #header>
            <div class="box-card-header">
              <span>{{ $t('home.diskUsedRate') }}</span>
            </div>
          </template>
          <div class="box-card-content">
            <el-progress type="circle" :percentage="disk_used_per" :color="COLORS">
              <template #default="{ percentage }">
                <div>{{ percentage }}%</div>
                <div class="box-card-content-percentage">
                  {{ data.sys_status.disk_used }} /
                  {{ data.sys_status.disk_total }}
                </div>
              </template>
            </el-progress>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="12" :md="6" :lg="6" :xl="6">
        <el-card class="box-card" shadow="hover">
          <template #header>
            <div class="box-card-header">
              <span>{{ $t('home.ramUsedRate') }}</span>
            </div>
          </template>
          <div class="box-card-content">
            <el-progress type="circle" :percentage="ram_use_per" :color="COLORS">
              <template #default="{ percentage }">
                <div>{{ percentage }}%</div>
                <div class="box-card-content-percentage">
                  {{ data.sys_status.ram_used }}MB / {{ data.sys_status.ram_total }}MB
                </div>
              </template>
            </el-progress>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss">
.box {
  .box-card {
    margin-bottom: 10px;
    border-radius: 10px;
  }

  .box-card-content {
    display: flex;
    gap: 5px;
    align-items: center;
    justify-content: space-around;
    overflow: hidden;
    white-space: nowrap;
  }

  .box-card-content-value {
    margin-top: 10px;
    text-align: center;
  }

  .box-card-header {
    text-align: center;
  }

  .box-card-content-percentage {
    margin-top: 10px;
    font-size: 12px;
  }
}
</style>
