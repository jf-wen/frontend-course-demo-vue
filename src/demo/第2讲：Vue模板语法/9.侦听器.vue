<script setup>
import { ref, watch } from 'vue'

const question = ref('')
const answer = ref('')
const image = ref('')
const loading = ref(false)

// watch works directly on a ref
watch(question, async (newQuestion, oldQuestion) => {
  if (newQuestion.includes('?') || newQuestion.includes('？')) {
    loading.value = true
    answer.value = 'Thinking...'
    try {
      // 该 api 随机返回 yes/no 的答案：{"answer": "yes/no", "forced": false, "image": "..."}
      const res = await fetch('https://yesno.wtf/api')
      const data = await res.json()
      answer.value = data.answer
      image.value = data.image
    } catch (error) {
      answer.value = '错误！无法访问 API。' + error
    } finally {
      loading.value = false
    }
  }
})
</script>

<template>
  <p>
    请输入一个带问号的问题：
    <input v-model="question" :disabled="loading" />
  </p>
  <p>回答：{{ answer }}</p>
  <img :src="image" />
</template>
