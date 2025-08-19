<template>
  <div>
        <div class="w-full ">
               <el-button class="m-3 m-t8"   @click="router.back()">
        返回
      </el-button>
        <p>滚动到最下方</p>
        <p v-for="n in 40" :key="n">
            ↓
        </p>
    </div>
  </div>
</template>
<script setup>
// definePageMeta({
//   layout: false,
// })
const router = useRouter()
</script>
<style></style>