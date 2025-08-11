import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

import { useAuthStore } from '@/store';
import { md5Hash } from '@/utils';

const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const { tokenInfo } = useAuthStore();

    if (tokenInfo.token) {
      config.params ||= {};
      config.params['time'] = new Date().valueOf();

      const signData = { ...config.params, token: tokenInfo.token };
      const keys = Object.keys(signData).sort();
      let signTemp = '';

      keys.forEach((key) => {
        if (key === 'sign') return;
        signTemp += `${key}${signData[key]}`;
      });

      config.params['sign'] = md5Hash(signTemp);
    }

    return config;
  },
  (error) => Promise.reject(error),
);

request.interceptors.response.use(
  (response) => {
    const { code, msg } = response.data;

    if (code !== 200) {
      return Promise.reject(new Error(msg || 'Unknown'));
    }

    return response.data;
  },
  (error) => Promise.reject(error),
);

// 响应接口统一格式
interface ApiResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}

// 封装常用方法
const httpGet = <T>(url: string, params?: Record<string, any>): Promise<ApiResponse<T>> =>
  request.get<any, ApiResponse<T>>(url, { params });

const httpPost = <T>(url: string, data?: Record<string, any>): Promise<ApiResponse<T>> =>
  request.post<any, ApiResponse<T>>(url, data);

const httpPut = <T>(url: string, data?: Record<string, any>): Promise<ApiResponse<T>> =>
  request.put<any, ApiResponse<T>>(url, data);

const httpPatch = <T>(url: string, data?: Record<string, any>): Promise<ApiResponse<T>> =>
  request.patch<any, ApiResponse<T>>(url, data);

const httpDelete = <T>(url: string, params?: Record<string, any>): Promise<ApiResponse<T>> =>
  request.delete<any, ApiResponse<T>>(url, { params });

// 可选：支持传入完整的 config（更灵活）
const httpRequest = <T>(config: InternalAxiosRequestConfig): Promise<ApiResponse<T>> => request(config);

export { httpGet, httpPost, httpPut, httpPatch, httpDelete, httpRequest };
