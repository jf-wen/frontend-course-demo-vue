<script setup>
import { ref } from 'vue'

const count = ref(0)

// 1. 定义一个函数 increment 来增加 count 的值


</script>

<template>
    <!-- 2. 绑定此按钮的 click 事件的监听器为 increment 函数 -->
    <button>Count is: {{ count }}</button>
</template>
