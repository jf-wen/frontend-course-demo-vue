export const counterMixin = {
    data() {
        return {
            count: 0 // 响应式状态变量
        }
    },
    methods: {
        add() {
            this.count++
        },
        reset() {
            this.count = 0
        }
    }
}
