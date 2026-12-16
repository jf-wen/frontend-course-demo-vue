<script setup>
import { useTemplateRef, onMounted } from 'vue'

// 1. 用 useTemplateRef 创建一个模板引用并引用 <p> 元素


// 3. 添加一个 onMounted 钩子，在组件挂载后，访问 <p> 元素并修改它的 textContent。
onMounted(() => {

})
</script>

<template>
    <!-- 2. 为 <p> 元素设置模板引用属性 ref -->
    <p>Hello</p>
</template>
