// 首页数据
interface IndexData {
  active_host: string;
  active_item: string;
  total_alarm: string;
  uncheck_alarm: string;
  sys_status: {
    cpu_temp: string;
    cpu_use: string;
    disk_used: string;
    disk_total: string;
    ram_used: string;
    ram_total: string;
    disk_used_precent: string;
  };
  alarm_list: Array<{
    check_state: string;
    cur_index: string;
    extra_msg: string;
    host_name: string;
    id: string;
    insert_time: string;
    interval: string;
    mon_name: string;
    next_time: string;
    notify_desc: string;
    notify_id: string;
    repeat_time: string;
    tri_type: string;
  }>;
}

export type { IndexData };
