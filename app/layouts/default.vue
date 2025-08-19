<template>
  <el-container class="h-full">
    <el-aside class="bg-green">
    </el-aside>
    <el-container>
      <el-header  class="flex items-center justify-between bg-pink">
      </el-header>
      <el-scrollbar class=" bg-red">
        <el-main>
        <slot></slot>
        </el-main>
      </el-scrollbar>
    </el-container>
  </el-container>
</template>
<script setup>
</script>