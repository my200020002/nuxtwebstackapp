<script setup>
const router = useRouter()
</script>

<template>
  <main class="p-x4 p-y10 text-center text-hex-3498db dark:text-gray-200" >
    <div class="text-4xl">
      <div class="inline-block" >
        404  
      </div>
    </div>
    <slot />
    <div>
      <el-button class="m-3 m-t8"   @click="router.back()">
        返回
      </el-button>
    </div>
  </main>
</template>
