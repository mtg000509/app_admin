<script setup lang="ts">
import { ElLoading, ElMessage, type FormInstance, type FormRules } from 'element-plus';
import { cloneDeep } from 'lodash';
import { reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useAuthStore } from '@/store';
import type { LoginForm } from '@/types';
import { md5Hash, REG_EXP } from '@/utils';

defineOptions({ name: 'LoginForm' });

const { t } = useI18n();

const $route = useRoute();

const $router = useRouter();

const { userLogin, getLicense } = useAuthStore();

// 登录表单实例
const loginFormRef = ref<FormInstance>();

// 登录表单
const loginFormModel = reactive<LoginForm>({
  name: '',
  pwd: '',
});

// 登录表单验证规则
const loginFormRules = reactive<FormRules<LoginForm>>({
  name: [
    { required: true, message: t('auth.pleaseCheckUsername'), trigger: 'blur' },
    {
      min: 5,
      max: 11,
      message: `${t('auth.requireAlphanumericUnderlined')}：5 ~ 11`,
      trigger: 'blur',
    },
  ],
  pwd: [
    { required: true, message: t('auth.pleaseCheckPassword'), trigger: 'blur' },
    {
      pattern: REG_EXP.password,
      message: `${t('auth.requireAlphanumericUnderlined')}：6 ~ 18`,
      trigger: 'blur',
    },
  ],
});

// 提交保存
const commitSave = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  const valid = await formEl.validate();
  if (!valid) return;
  const loading = ElLoading.service({
    lock: true,
    text: t('auth.loginLoading'),
    background: 'rgba(0, 0, 0, 0.7)',
  });
  try {
    const data = cloneDeep(loginFormModel);
    data.pwd = md5Hash(data.pwd);
    await userLogin(data);

    try {
      await getLicense();
      const redirectPath = $route.query.redirect?.toString() || '/';
      await $router.push({ path: redirectPath });
      ElMessage.success(t('auth.loginSuccess'));
    } catch (e) {
      console.error(e);
      ElMessage.error(t('auth.systemError'));
    }
  } catch (e) {
    console.error(e);
    ElMessage.error(t('auth.loginFailed'));
  } finally {
    loading.close();
  }
};
</script>

<template>
  <div class="box">
    <h2 class="title">{{ $t('auth.login') }}</h2>

    <el-form ref="loginFormRef" :model="loginFormModel" :rules="loginFormRules">
      <el-form-item prop="name">
        <el-input v-model="loginFormModel.name" type="text" autocomplete="off" :placeholder="$t('auth.pleaseUsername')">
          <template #prefix>
            <el-icon :size="22">
              <i-mdi-account />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="pwd">
        <el-input
          v-model="loginFormModel.pwd"
          type="password"
          show-password
          autocomplete="off"
          :placeholder="$t('auth.pleasePassword')"
        >
          <template #prefix>
            <el-icon :size="22">
              <i-mdi-lock />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>

      <el-button link @click="commitSave(loginFormRef)">
        <el-icon :size="30">
          <i-mdi-arrow-right-thin />
        </el-icon>
      </el-button>
    </el-form>
  </div>
</template>

<style scoped lang="scss">
.box {
  position: absolute;
  top: calc($header-height + 10vh);
  left: 50%;
  width: 400px;
  height: 520px;
  background-color: rgb(128 128 128 / 5%);
  border-radius: 20px;
  box-shadow: inset 1px 1px 2px rgb(128 128 128 / 10%);
  backdrop-filter: blur(4px);
  transform: translate(-50%);
  animation: fade-form ease-out 1s 0.2s backwards;

  @keyframes fade-form {
    0% {
      opacity: 0;
    }

    100% {
      opacity: 1;
    }
  }

  &:hover {
    cursor: pointer;
    box-shadow:
      inset 1px 1px 3px rgb(128 128 128 / 10%),
      4px 4px 10px rgb(0 0 0 / 10%);
  }
}

.title {
  margin: 40px 0 0 40px;
}

.el-form {
  position: absolute;
  left: 50%;
  width: 80%;
  margin-top: 80px;
  transform: translate(-50%);

  .el-form-item {
    margin-bottom: 50px;

    :deep(.el-input__wrapper) {
      background-color: transparent;
      border-bottom: 1px solid rgb(128 128 128);
      border-radius: unset;
      box-shadow: none;

      .el-input__inner {
        font-size: 22px;
      }
    }

    :deep(.el-input__prefix-inner) {
      margin-right: 10px;
    }
  }

  :deep(.el-form-item.is-error) {
    .el-input-tag__wrapper,
    .el-input__wrapper,
    .el-select__wrapper,
    .el-textarea__inner {
      box-shadow: none;
    }

    .el-input-tag__wrapper.is-focus,
    .el-input-tag__wrapper:focus,
    .el-input-tag__wrapper:hover,
    .el-input__wrapper.is-focus,
    .el-input__wrapper:focus,
    .el-input__wrapper:hover,
    .el-select__wrapper.is-focus,
    .el-select__wrapper:focus,
    .el-select__wrapper:hover,
    .el-textarea__inner.is-focus,
    .el-textarea__inner:focus,
    .el-textarea__inner:hover {
      box-shadow: none;
    }
  }
}

.el-button {
  position: absolute;
  left: 50%;
  width: 60px;
  height: 60px;
  margin-top: 40px;
  background: rgb(128 128 128 / 5%);
  border-radius: 50%;
  box-shadow: 0 2px 10px rgb(128 128 128 / 25%);
  transform: translate(-50%);
  transition: all 0.3s ease-in-out;

  &:hover {
    width: 120px;
    border-radius: 80px;
    box-shadow:
      0 0 10px rgb(128 128 128 / 10%),
      inset 0 0 5px rgb(128 128 128 / 10%);
  }
}
</style>
