<script setup lang="ts">
import { useRouter, type RouteRecordRaw } from 'vue-router';

defineOptions({ name: 'LayoutMenuList' });

defineProps<{
  menuList: RouteRecordRaw[];
}>();

// 图标大小
const ICON_SIZE = 22;

const $router = useRouter();

// 跳转路由
const handleRouteChange = (value: any) => {
  $router.push(value.index);
};
</script>

<template>
  <template v-for="item in menuList" :key="item.path">
    <!-- 无子路由 -->
    <el-menu-item v-if="!item.children && !item.meta?.hidden" :index="item.path" @click="handleRouteChange">
      <el-icon v-if="item.meta?.icon" :size="ICON_SIZE">
        <component :is="item.meta.icon" />
      </el-icon>
      <template v-if="item.meta?.title" #title>
        {{ $t(item.meta.title) }}
      </template>
    </el-menu-item>

    <template v-else-if="item.children">
      <!-- 单个可见子路由 -->
      <el-menu-item
        v-if="item.children?.length === 1 && !item.children[0].meta?.hidden"
        :index="item.children[0].path"
        @click="handleRouteChange"
      >
        <el-icon v-if="item.children[0].meta?.icon" :size="ICON_SIZE">
          <component :is="item.children[0].meta.icon" />
        </el-icon>
        <template v-if="item.children[0].meta?.title" #title>
          {{ $t(item.children[0].meta.title) }}
        </template>
      </el-menu-item>

      <!-- 多个子路 -->
      <el-sub-menu v-else-if="!item.meta?.hidden && item.children?.length > 1" :index="item.path">
        <template #title>
          <el-icon v-if="item.meta?.icon" :size="ICON_SIZE">
            <component :is="item.meta.icon" />
          </el-icon>
          <span v-if="item.meta?.title">
            {{ $t(item.meta.title) }}
          </span>
        </template>

        <!-- 递归调用自身 -->
        <layout-menu-list :menu-list="item.children" />
      </el-sub-menu>
    </template>
  </template>
</template>
