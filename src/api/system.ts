import type { IndexData } from '@/types';
import { httpGet } from '@/utils';

const API_PATH = {
  GET_INDEX_DATA: '/home/get_index_data',
};

const SYSTEM_API = {
  // 获取首页数据
  getIndexData: () => httpGet<IndexData>(API_PATH.GET_INDEX_DATA),
};

export { SYSTEM_API };
