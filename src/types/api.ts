// 删除指定告警
interface ClearSpecifiedAlarms {
  clear_opt: string;
}

// 跳过当前播报
interface PlayNext {
  is_delete: Array<number>;
}

// 删除重复告警
interface DelRepeatAlarm {
  id: string;
}

// 删除告警
interface DelAlarm {
  ids: string;
}

// 设置告警状态
interface SetAlarmState {
  ids: string;
  state?: number;
  min?: number;
}

export type { ClearSpecifiedAlarms, PlayNext, DelRepeatAlarm, DelAlarm, SetAlarmState };
