<template>
  <div
    v-if="mounted"
    class="bg-gradient-to-br from-sky-500 to-fuchsia-500 h-screen flex flex-justify-center items-center min-w-960px min-h-480px"
  >
    <div class="text-black bg-white rounded-xl flex min-h-3/5 min-w-3/5">
      <div class="flex items-center justify-center w-2/3">
        <img class="w-2/3 h-auto" src="/img-01.png" alt="" />
      </div>
      <div class="flex flex-col items-center justify-center w-2/3">
        <span class="text-3xl m-b-10">欢迎</span>

        <div class="flex flex-col w-2/3">
          <el-input
            ref="usernameInput"
            v-model="formData.username"
            placeholder="username"
            class="my-10px"
            :prefix-icon="ELIUser"
            @keyup.enter="focusPassword"
          />
          <el-input
            ref="passwordInput"
            v-model="formData.password"
            placeholder="password"
            class="my-10px"
            type="password"
            :prefix-icon="ELILock"
            @keyup.enter="handleLogin"
          />
          <el-alert
            v-if="errormsgstate"
            :title="errormsg"
            type="error"
            show-icon
            :auto-close="3000"
            v-on:close="errorclosed"
          />
          <el-button
            class="w-full my-10px"
            :loading="loading"
            @click="handleLogin()"
          >
            登录</el-button
          >
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
definePageMeta({
  layout: false,
  allowanonymous: true,
});
import { Icon } from "#components";
import type { InputInstance } from "element-plus";
import type { LoginRequest } from "~/composables/useAuth/types";
const mounted = ref<boolean>(false);
const ELIUser = h(Icon, { name: "uil:user-square" });
const ELILock = h(Icon, { name: "uil:lock-alt" });
const router = useRouter();

const usernameInput = ref<InputInstance | null>(null);
const passwordInput = ref<InputInstance | null>(null);

const auth = useAuth(); // 自定义组合式函数
const errormsgstate = ref<boolean>(false);
const errormsg = ref<string>("");
const errorclosed = () => {
  errormsgstate.value = false;
};
const formData = ref<LoginRequest>({
  username: "",
  password: "",
});
const focusPassword = () => {
  passwordInput.value?.focus();
};
const loading = ref<boolean>(false);
// 登录处理
const handleLogin = async () => {
  try {
    loading.value = true;

    // 表单验证
    if (!formData.value.username || !formData.value.password) {
      errormsg.value = "请填写完整信息";
      errormsgstate.value = true;
      return;
    }

    // 调用登录接口
    const response = await auth.login({
      username: formData.value.username,
      password: formData.value.password,
    });
    if (response.error) {
      ElNotification({
        title: response.message,
        type: "error",
        duration: 1000,
      });
    } else {
      ElNotification({
        title: "登陆成功",
        type: "success",
        duration: 1000,
      });
      const redirect = router.currentRoute.value.query.redirect;
      const redirectUrl =
        (Array.isArray(redirect) ? redirect[0] : redirect) || "/";
      navigateTo(redirectUrl as string);
    }
  } catch (error: any) {
    ElNotification({
      title: error.message || "登录失败",
      type: "error",
      duration: 1000,
    });
  } finally {
    loading.value = false;
  }
};

// 路由守卫：已登录用户重定向到首页
onBeforeMount(async () => {
  await auth.ensureInitialized(); // 确保初始化完成
  if (auth.isAuthenticated.value) {
    navigateTo("/");
  } else {
    mounted.value = true;
  }
});
</script>
