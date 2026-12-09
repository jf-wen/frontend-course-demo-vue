import { ref } from 'vue'

export function counter(initValue = 0) {
    const count = ref(initValue) // 响应式状态变量

    const add = () => {
        count.value++
    }
    const reset = () => {
        count.value = initValue
    }

    return { count, add, reset }
}
