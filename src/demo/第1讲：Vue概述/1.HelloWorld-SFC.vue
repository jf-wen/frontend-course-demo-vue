<script setup>
import { ref } from "vue"

const msg = ref("Hello Vue SFC.")
const count = ref(0)
</script>

<template>
    <h1>{{ msg }}</h1>
    <button @click="count++">Count: {{ count }}</button>
</template>

<style scoped>
button {
    font-size: 1.25rem
}

h1 {
    color: green;
}
</style>
