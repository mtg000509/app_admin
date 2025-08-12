import type { ClearSpecifiedAlarms, DelAlarm, DelRepeatAlarm, PlayNext, SetAlarmState } from '@/types';
import { httpGet, httpPost } from '@/utils';

const API_PATH = {
  GET_PLAY_QUEUE_SIZE: '/api/get_play_queue_size',
  CLEAR_SPECIFIED_ALARMS: '/api/clear_specified_alarms',
  PLAY_NEXT: '/api/play_next',
  DEL_REPEAT_ALARM: '/home/del_repeat_alarm',
  DEL_ALARM: '/home/del_alarm',
  SET_ALARM_STATE: '/home/set_alarm_state',
};

const ALARM_API = {
  // 获取播放队列数量
  getPlayQueueSize: () => httpGet<any>(API_PATH.GET_PLAY_QUEUE_SIZE),

  // 删除指定告警
  clearSpecifiedAlarms: (params: ClearSpecifiedAlarms) => httpGet(API_PATH.CLEAR_SPECIFIED_ALARMS, params),

  // 跳过当前播报
  playNext: (params?: PlayNext) => httpGet(API_PATH.PLAY_NEXT, params),

  // 删除重复告警
  delRepeatAlarm: (data: DelRepeatAlarm) => httpPost(API_PATH.DEL_REPEAT_ALARM, data),

  // 删除告警
  delAlarm: (data: DelAlarm) => httpPost(API_PATH.DEL_ALARM, data),

  // 设置告警状态
  setAlarmState: (data: SetAlarmState) => httpPost(API_PATH.SET_ALARM_STATE, data),
};

export { ALARM_API };
