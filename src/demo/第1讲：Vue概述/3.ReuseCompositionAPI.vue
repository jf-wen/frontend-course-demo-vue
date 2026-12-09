<script setup>
import { counter } from './3.counter.js'

const { count, add, reset } = counter() // 来源清楚，且响应式值不再与组件关联
</script>

<template>
    <h1>Reuse Composition API</h1>
    <div>{{ count }}</div>
    <button @click="add">递增</button>
    <button @click="reset">重置</button>
</template>
