<script>
import { counterMixin } from './3.counter.mixin.js'

export default {
    mixins: [counterMixin],
}
</script>

<template>
    <h1>Reuse Options API</h1>
    <div>{{ count }}</div>
    <button @click="add"> 递增</button>
    <button @click="reset">重置</button>
</template>
