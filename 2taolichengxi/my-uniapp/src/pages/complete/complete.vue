<script setup>
// 空函数占位
function continueHabit() {
  console.log('continueHabit')
  uni.redirectTo({
    url: '/pages/orchard/orchard'
  })
}

function plantNewTree() {
  console.log('plantNewTree')
  uni.navigateTo({
    url: '/pages/create/create'
  })
}
</script>

<template>
  <view class="page relative bg-white min-h-screen flex flex-col items-center justify-center p-6">
    <view class="bg-white w-full p-6 flex flex-col items-center text-center transform scale-100 transition-transform duration-300 relative overflow-hidden" style="border-radius: 2rem; box-shadow: 0 8px 30px rgba(0,196,140,0.3);">
      <view class="w-28 h-28 rounded-full flex items-center justify-center mb-4 relative mt-2 border-4 border-white z-10" style="background-image: linear-gradient(to bottom right, #FEF3C7, #FEE2E2); box-shadow: 0 0 30px rgba(255,209,59,0.4);">
        <text class="text-7xl absolute z-10 animate-bounce">🌳</text>
        <view class="absolute -top-2 -right-2 text-primary w-8 h-8 fill-primary animate-pulse flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        </view>
      </view>
      <text class="text-2xl font-black text-textMain mb-4">专注完成！</text>
      <view class="w-full py-4 px-4 mb-6 relative overflow-hidden shadow-sm border border-white" style="background-image: linear-gradient(to right, #E5F9F4, #D1FAE5, #FEF3C7); border-radius: 2rem;">
        <view class="absolute -top-1 -right-1 w-16 h-16 transform -rotate-12 flex items-center justify-center" style="color: rgba(251,191,36,0.2);">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
          </svg>
        </view>
        <view class="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 font-black text-2xl mb-2 tracking-wider drop-shadow-sm flex items-center justify-center gap-2">
          <text>🎉</text> <text>21天养成达成！</text> <text>🎉</text>
        </view>
        <text class="text-gray-700 text-xs font-bold">恭喜你，【<text class="text-accent text-sm">语文素养</text>】已开花结果！</text>
      </view>
      
      <view class="w-full bg-white p-2 mb-6 flex justify-between items-center border border-gray-100 gap-2" style="border-radius: 2rem; box-shadow: 0 4px 15px rgba(0,0,0,0.04);">
        <view class="flex flex-col items-center flex-1 bg-green-50 rounded-xl py-3 px-1">
          <text class="text-xs mb-1 font-extrabold" style="font-size: 11px; color: rgba(22,163,74,0.7);">本次获得</text>
          <text class="text-green-600 font-black text-sm"><text class="text-xl">+1</text> 滴水</text>
        </view>
        <view class="flex flex-col items-center flex-1 bg-blue-50 rounded-xl py-3 px-1">
          <text class="text-xs mb-1 font-extrabold" style="font-size: 11px; color: rgba(59,130,246,0.7);">累计时长</text>
          <text class="text-blue-600 font-black text-sm"><text class="text-xl">40</text> h</text>
        </view>
        <view class="flex flex-col items-center flex-1 bg-orange-50 rounded-xl py-3 px-1">
          <text class="text-xs mb-1 font-extrabold" style="font-size: 11px; color: rgba(249,115,22,0.7);">当前阶段</text>
          <text class="text-orange-500 font-black text-sm tracking-wide">硕果累累</text>
        </view>
      </view>
      
      <view class="w-full flex flex-col gap-3">
        <button class="w-full bg-accent text-white py-4 rounded-2xl shadow-md transition transform flex flex-col items-center justify-center" @click="continueHabit">
          <text class="font-bold" style="font-size: 17px;">继续巩固此习惯</text>
          <text style="font-size: 10px; color: rgba(255,255,255,0.9); margin-top: 1px;">升级</text>
        </button>
        <button class="w-full bg-white border-2 border-accent text-accent py-4 rounded-2xl transition transform flex flex-col items-center justify-center" @click="plantNewTree">
          <text class="font-bold" style="font-size: 17px;">种下一棵新树</text>
          <text style="font-size: 10px; color: rgba(0,196,140,0.8); margin-top: 1px; font-weight: 500;">成长加速</text>
        </button>
      </view>
    </view>
  </view>
</template>

<style>
.page {
  min-height: 100vh;
  background-color: #F5F7FA;
}

.text-textMain {
  color: #333333;
}

.text-accent {
  color: #00C48C;
}

.bg-accent {
  background-color: #00C48C;
}

.bg-primary {
  background-color: #FFD13B;
}

.animate-bounce {
  animation: bounce 2s infinite;
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>