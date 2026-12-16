<script setup>
import { useTemplateRef, onMounted } from 'vue'

// 第一个参数必须与模板中的 ref 值匹配
const input = useTemplateRef('my-input')

// 生命周期钩子 onMounted。组件挂载后，自动聚焦到 <input> 元素上
onMounted(() => {
    input.value.focus()
})
</script>

<template>
    <h1>Template Reference</h1>
    <input ref="my-input" />
</template>
