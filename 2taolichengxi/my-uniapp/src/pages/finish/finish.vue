<template>
  <view class="flex flex-col items-center justify-center min-h-screen" style="background-color: #F5F7FA; min-height: 100vh;">

    <view class="flex flex-col items-center p-8 bg-white rounded-3xl" style="width: 85%; box-shadow: 0 10px 30px rgba(0,0,0,0.06);">

      <view class="flex items-center justify-center rounded-full mb-6" style="width: 88px; height: 88px; background-color: rgba(0, 196, 140, 0.1);">
        <text style="font-size: 44px;">🌱</text>
      </view>

      <text class="text-2xl font-bold text-gray-800 mb-2">专注完成！</text>
      <text class="text-gray-500 text-sm mb-8">每一滴汗水，都是小树成长的养分</text>

      <view class="flex w-full justify-between items-center bg-gray-50 rounded-xl p-4 mb-8">
        <view class="flex flex-col items-center" style="width: 45%;">
          <text class="text-xs text-gray-500 mb-1">本次专注</text>
          <text class="text-lg font-bold text-gray-800">25 分钟</text>
        </view>
        <view class="h-8 bg-gray-200" style="width: 1px;"></view>
        <view class="flex flex-col items-center" style="width: 45%;">
          <text class="text-xs text-gray-500 mb-1">获得水滴</text>
          <text class="text-lg font-bold" style="color: #00C48C;">+25 💧</text>
        </view>
      </view>

      <button class="w-full text-white font-bold rounded-full py-3 mb-4 flex items-center justify-center" style="background-color: #00C48C; border: none; line-height: 1.5;" @click="goToOrchard">
        收下水滴，返回果园
      </button>
      <button class="w-full text-gray-500 font-bold rounded-full py-3 flex items-center justify-center" style="background-color: #F3F4F6; border: none; line-height: 1.5;" @click="focusAgain">
        再种一棵
      </button>

    </view>
  </view>
</template>

<script setup>
// 回到果园首页：这里建议用 reLaunch，它可以清空之前所有的页面记录，干净利落地回首页
const goToOrchard = () => {
  uni.reLaunch({
    url: '/pages/orchard/orchard'
  })
}

// 种新树：这里用 redirectTo，直接把当前结算页替换成果园页面
const focusAgain = () => {
  uni.redirectTo({
    url: '/pages/orchard/orchard'
  })
}
</script>

<style>
/* 微信小程序的 button 默认带有边框，这里把它强制隐藏掉，让按钮更美观 */
button::after {
  border: none;
}
</style>