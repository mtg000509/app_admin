import mitt from 'mitt';

import type { EventBus } from '@/types';

// 创建事件总线
const emitter = mitt();

// 注册事件
const registerEvent = <T extends keyof EventBus>(event: T, data: EventBus[T]) => emitter.emit(event, data);

// 触发事件
const triggerEvent = <T extends keyof EventBus>(event: T, handler: (data: EventBus[T]) => void) =>
  emitter.on(event, handler as any);

// 移除事件
const removeEvent = <T extends keyof EventBus>(event: T, handler: (data: EventBus[T]) => void) =>
  emitter.off(event, handler as any);

// 清空所有事件
const clearEvent = () => emitter.all.clear();

export { registerEvent, triggerEvent, removeEvent, clearEvent };
