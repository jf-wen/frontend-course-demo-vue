<script setup>
import { ref } from 'vue'

const text = ref('')

</script>

<template>
    <!-- 1. 建立表单控件 <input> 和数据的双向绑定 -->
    <input placeholder="Type here">
    <p>{{ text }}</p>
</template>
