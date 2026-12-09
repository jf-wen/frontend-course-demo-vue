<script setup>
import { ref } from 'vue'

const message = ref('指令语法！')
const color = ref('red')

function reverseMessage() {
    // 通过其 .value 属性，访问/修改一个 ref 的值。
    message.value = message.value.split('').reverse().join('')
}

function notify() {
    alert('navigation was prevented.')
}
</script>

<template>
    <!-- 注意我们不需要在模板中写 message.value，因为在模板中 ref 会自动“解包” -->
    <h1 v-bind:class="color">{{ message }}</h1>

    <!-- 绑定到一个方法/函数。 -->
    <button v-on:click="reverseMessage">Reverse Message</button>

    <!-- 也可以写成一个内联表达式语句，这个 @click 语法是 v-on:click 的简写 -->
    <button @click="message += '！'">Append "!"</button>

    <!-- Vue 也为一些像 e.preventDefault() 和 e.stopPropagation() 这样的常见任务提供了修饰符 -->
    <a href="https://vuejs.org" @click.prevent="notify">
        A link with e.preventDefault()
    </a>
</template>

<style>
button,
a {
    display: block;
    margin-bottom: 1em;
}

.red {
    color: red;
}
.blue {
    color: blue;
}
</style>
