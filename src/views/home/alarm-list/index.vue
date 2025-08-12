<script setup lang="ts">
import { ElMessage, ElNotification } from 'element-plus';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { ALARM_API } from '@/api';
import type { IndexData, SetAlarmState } from '@/types';

defineOptions({ name: 'HomeAlarmList' });

const emit = defineEmits<(e: 'update') => void>();

const { t } = useI18n();

const { data } = defineProps<{
  data: IndexData;
}>();

// 当前状态
const STATUS_TEXT: Record<string, string> = {
  0: t('home.unconfirmed'),
  1: t('home.confirmed'),
  2: t('home.cyclicalBroadcasting'),
  3: t('home.theCycleOfBroadcastingEnds'),
  4: t('home.infiniteLoopingBroadcasting'),
};

// 删除重复告警
const delRepeatAlarm = async (id: string) => {
  try {
    await ALARM_API.delRepeatAlarm({ id });
    ElNotification.success(t('home.theDeletionAlarmSucceeds'));
  } catch (e) {
    console.error(e);
    ElMessage.error(t('home.anErrorOccurredPleaseTryAgain'));
  }
};

// 当前操作选择
const currentSel = async (event: number, id: any) => {
  const MINUTE_MAP: Record<number, number> = {
    10: 10,
    11: 30,
    12: 60,
    13: 360,
    14: 1440,
  };

  const paramsData: SetAlarmState = { ids: JSON.stringify([id]) };
  if (event === 3) {
    try {
      await ALARM_API.delAlarm(paramsData);
      ElNotification.success(t('home.theDeletionAlarmSucceeds'));
    } catch (e) {
      console.error(e);
      ElMessage.error(t('home.anErrorOccurredPleaseTryAgain'));
    }
  } else if (event >= 10) {
    paramsData.state = 2;
    paramsData.min = MINUTE_MAP[event];
  } else {
    paramsData.state = event;
  }

  try {
    await ALARM_API.setAlarmState(paramsData);
    ElNotification.success(t('home.theAlarmStatusIsSetSuccessfully'));
  } catch (e) {
    console.error(e);
    ElMessage.error(t('home.anErrorOccurredPleaseTryAgain'));
  }

  // 更新数据
  emit('update');
};

// 循环操作选项
const OPTION_OPERATE = [
  { value: 10, label: t('home._10MinutesDelay') },
  { value: 11, label: t('home._30MinutesDelay') },
  { value: 12, label: t('home._1HourDelay') },
  { value: 13, label: t('home._6HoursDelay') },
  { value: 14, label: t('home.delayBy1Day') },
];

// 批量操作选择
const selectable = (row: any) => !['1'].includes(row.tri_type);

// 批量选择的行
const rowSelection = ref([]);

// 批量操作选择
const handleSelectionChange = (value: any) => {
  rowSelection.value = value;
};

// 批量确认
const batchConfirmation = async () => {
  try {
    const paramsData = {
      ids: JSON.stringify(rowSelection.value.map((item: any) => item.id)),
      state: 1,
    };
    await ALARM_API.setAlarmState(paramsData);
    rowSelection.value = [];
    // 更新数据
    emit('update');
    ElNotification.success(t('home.batchConfirmationIsSuccessful'));
  } catch (e) {
    console.error(e);
    ElMessage.error(t('home.anErrorOccurredPleaseTryAgain'));
  }
};

// 批量删除
const batchDeletion = async () => {
  try {
    const paramsData = {
      ids: JSON.stringify(rowSelection.value.map((item: any) => item.id)),
      state: 1,
    };
    await ALARM_API.delAlarm(paramsData);
    rowSelection.value = [];
    // 更新数据
    emit('update');
    ElNotification.success(t('home.deletedAlarms'));
  } catch (e) {
    console.error(e);
    ElMessage.error(t('home.anErrorOccurredPleaseTryAgain'));
  }
};
</script>

<template>
  <div class="box">
    <h3 class="title-h3">{{ $t('home.alarmList') }}</h3>

    <div class="quick-option">
      <el-button type="primary" size="small" :disabled="rowSelection.length === 0" @click="batchConfirmation">
        {{ $t('home.batchConfirmation') }}
      </el-button>
      <el-button type="danger" size="small" :disabled="rowSelection.length === 0" @click="batchDeletion">
        {{ $t('home.bulkDeletion') }}
      </el-button>
    </div>

    <el-table :data="data.alarm_list" stripe @selection-change="handleSelectionChange">
      <el-table-column type="selection" :selectable="selectable" width="55" />
      <el-table-column type="expand">
        <template #default="{ row: { id, notify_desc, cur_index, repeat_time, interval, next_time } }">
          <el-descriptions :column="1">
            <el-descriptions-item :label="$t('home.eventID')">
              {{ id }}
            </el-descriptions-item>
            <el-descriptions-item :label="$t('home.notifyGroupName')">
              {{ notify_desc }}
            </el-descriptions-item>
            <el-descriptions-item
              :label="`${$t('home.alreadyNumberOfRecurringNotifications')} / ${$t('home.maximumNumberOfRecurringNotifications')}`"
            >
              {{ cur_index }} / {{ repeat_time }}
            </el-descriptions-item>
            <el-descriptions-item :label="$t('home.broadcastInterval')">
              {{ interval }} {{ $t('home.minutes') }}
            </el-descriptions-item>
            <el-descriptions-item :label="$t('home.nextBroadcastTime')">
              {{
                parseInt(repeat_time, 10) > parseInt(cur_index, 10)
                  ? next_time
                  : $t('home.theMaximumNumberOfRepeatNotificationsHasBeenReached')
              }}
            </el-descriptions-item>
          </el-descriptions>
        </template>
      </el-table-column>
      <el-table-column show-overflow-tooltip prop="host_name" :label="$t('home.hostName')" />
      <el-table-column show-overflow-tooltip prop="mon_name" :label="$t('home.monitorName')" />
      <el-table-column show-overflow-tooltip prop="extra_msg" :label="$t('home.additionalMessages')" />
      <el-table-column show-overflow-tooltip prop="insert_time" :label="$t('home.timeOfOccurrence')" />
      <el-table-column prop="check_state" :label="$t('home.currentState')">
        <template #default="{ row: { check_state } }">
          {{ STATUS_TEXT[check_state] || '未知' }}
        </template>
      </el-table-column>
      <el-table-column :label="$t('home.operation')">
        <template #default="{ row: { tri_type, id, check_state } }">
          <!-- 当 tri_type 为 5 或 6 时显示删除按钮 -->
          <template v-if="[5, 6].includes(parseInt(tri_type))">
            <el-button size="small" type="danger" icon="el-icon-delete" @click="delRepeatAlarm(id)">
              {{ $t('home.delete') }}
            </el-button>
          </template>

          <!-- 其他情况显示下拉选择框 -->
          <template v-else>
            <el-select @change="currentSel($event, id)">
              <!-- 根据 check_state 动态显示确认/取消确认选项 -->
              <template v-if="parseInt(check_state) === 1">
                <el-option :label="$t('home.cancelTheConfirmationAlarm')" value="0" />
              </template>
              <template v-else-if="parseInt(check_state) === 0">
                <el-option :label="$t('home.confirmTheAlarm')" value="1" />
              </template>
              <!-- 循环渲染固定操作选项 -->
              <el-option v-for="item in OPTION_OPERATE" :key="item.value" :label="item.label" :value="item.value" />
              <!-- 当 tri_type 为 2 或 3 时显示删除告警选项 -->
              <template v-if="[2, 3].includes(parseInt(tri_type))">
                <el-option :key="3" :label="$t('home.deleteAlarm')" :value="3" />
              </template>
            </el-select>
          </template>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<style scoped lang="scss">
.box {
  margin: 20px 0;
}

.quick-option {
  margin-bottom: 20px;
}
</style>
