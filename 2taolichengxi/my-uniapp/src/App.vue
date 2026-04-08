<script setup>
// 全局错误处理
uni.onError(function(err) {
  // 忽略微信小程序框架内部的 __subPageFrameEndTime__ 错误
  if (err.message && err.message.includes('__subPageFrameEndTime__')) {
    return
  }
  console.error('全局错误:', err)
})

// 全局未处理的 Promise 拒绝处理
uni.onUnhandledRejection(function(err) {
  console.error('未处理的 Promise 拒绝:', err)
})
</script>

<template>
  <view class="container">
    <slot></slot>
  </view>
</template>

<style>
.container {
  width: 100%;
  min-height: 100vh;
}

page {
  height: 100%;
  background-color: #F5F7FA;
}
</style>
