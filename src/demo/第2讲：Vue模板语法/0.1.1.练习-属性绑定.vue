<script setup>
import { ref } from 'vue'

const titleClass = ref('title')
</script>

<template>
    <!-- 1. 为此 <h1> 的 class 属性添加一个动态绑定为 titleClass -->
    <h1>Make me red</h1>
</template>

<style>
.title {
    color: red;
}
</style>
