<template>
  <div>
    123456123456123456123456
    <el-button @click="goToIndex2"> 到 index2</el-button>
  </div>
</template>
<script setup>
// definePageMeta({
//   layout: false,
// })
const goToIndex2=()=>{
  navigateTo("/index2")
}
</script>
<style></style>