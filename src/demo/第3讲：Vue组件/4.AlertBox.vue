<template>
    <div class="alert-box">
        <strong>Error!</strong>
        <br />
        <!-- 此位置接收父组件传下来的模板内容 -->
        <slot />
    </div>
</template>

<style scoped>
.alert-box {
    color: #666;
    border: 1px solid red;
    border-radius: 4px;
    padding: 20px;
    background-color: #f8f8f8;
}

strong {
    color: red;
}
</style>