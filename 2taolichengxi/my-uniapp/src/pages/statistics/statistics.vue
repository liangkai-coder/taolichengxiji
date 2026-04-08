<script setup>
// 空函数占位
function share() {
  console.log('share')
}

function shareData() {
  console.log('shareData')
}

function navigateTo(tab) {
  console.log('navigateTo', tab)
}
</script>

<template>
  <view class="page pb-32">
    <view class="pt-12 pb-4 px-5 flex justify-between items-center bg-white sticky top-0 z-20" style="box-shadow: 0 2px 10px rgba(0,0,0,0.02);">
      <view class="w-16"></view>
      <text class="font-bold text-lg text-textMain tracking-wide">数据分析</text>
      <button class="w-16 flex justify-end items-center gap-1 text-textMain font-bold text-sm" @click="share">
        <view class="w-4 h-4 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="18" cy="5" r="3"/>
            <circle cx="6" cy="12" r="3"/>
            <circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
        </view>
        <text>分享</text>
      </button>
    </view>
    
    <view class="p-5 flex flex-col gap-4">
      <view class="rounded-3xl p-5 text-white shadow-md relative overflow-hidden" style="background-image: linear-gradient(to bottom right, #10B981, #14B8A6);">
        <view class="absolute -right-4 -bottom-4 w-24 h-24 flex items-center justify-center" style="color: rgba(255,255,255,0.1);">
          <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"/>
            <line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
            <line x1="2" y1="20" x2="22" y2="20"/>
          </svg>
        </view>
        <text class="font-bold mb-4 opacity-90">总览数据</text>
        <view class="flex justify-between items-end">
          <view>
            <text class="opacity-80 mb-1 font-bold" style="font-size: 10px;">累计专注 (小时)</text>
            <text class="text-4xl font-black">42</text>
          </view>
          <view class="flex gap-4">
            <view class="text-center">
              <text class="opacity-80 mb-1 font-bold" style="font-size: 10px;">坚持天数</text>
              <text class="text-xl font-black">18</text>
            </view>
            <view class="text-center">
              <text class="opacity-80 mb-1 font-bold" style="font-size: 10px;">完美达成</text>
              <text class="text-xl font-black">5</text>
            </view>
          </view>
        </view>
      </view>

      <view class="bg-white rounded-3xl p-5 shadow-sm">
        <text class="font-bold text-sm text-textMain mb-4">近7天专注时长 (分钟)</text>
        <view class="flex justify-between items-end h-32 mt-4 px-2">
          <view class="flex flex-col items-center gap-2">
            <view class="w-6 bg-accentLight rounded-t-md h-8 relative">
              <text class="absolute bottom-full mb-1 text-gray-400 w-full text-center" style="font-size: 10px;">10</text>
          </view>
          <text class="text-textSub font-bold" style="font-size: 10px;">一</text>
          </view>
          <view class="flex flex-col items-center gap-2">
            <view class="w-6 bg-accent rounded-t-md h-24 relative shadow-md">
              <text class="absolute bottom-full mb-1 text-accent font-black w-full text-center" style="font-size: 10px;">45</text>
          </view>
          <text class="text-textMain font-black" style="font-size: 10px;">二</text>
          </view>
          <view class="flex flex-col items-center gap-2">
            <view class="w-6 bg-accentLight rounded-t-md h-12 relative">
              <text class="absolute bottom-full mb-1 text-gray-400 w-full text-center" style="font-size: 10px;">20</text>
          </view>
          <text class="text-textSub font-bold" style="font-size: 10px;">三</text>
          </view>
          <view class="flex flex-col items-center gap-2">
            <view class="w-6 bg-accentLight rounded-t-md h-16 relative">
              <text class="absolute bottom-full mb-1 text-gray-400 w-full text-center" style="font-size: 10px;">30</text>
          </view>
          <text class="text-textSub font-bold" style="font-size: 10px;">四</text>
          </view>
          <view class="flex flex-col items-center gap-2">
            <view class="w-6 bg-accentLight rounded-t-md h-20 relative">
              <text class="absolute bottom-full mb-1 text-gray-400 w-full text-center" style="font-size: 10px;">35</text>
          </view>
          <text class="text-textSub font-bold" style="font-size: 10px;">五</text>
          </view>
          <view class="flex flex-col items-center gap-2">
            <view class="w-6 bg-accentLight rounded-t-md h-6 relative">
              <text class="absolute bottom-full mb-1 text-gray-400 w-full text-center" style="font-size: 10px;">5</text>
          </view>
          <text class="text-textSub font-bold" style="font-size: 10px;">六</text>
          </view>
          <view class="flex flex-col items-center gap-2">
            <view class="w-6 bg-gray-100 rounded-t-md h-1 relative"></view>
            <text class="text-gray-300 font-bold" style="font-size: 10px;">日</text>
          </view>
        </view>
      </view>

      <button class="w-full bg-primary text-textMain font-bold py-4 rounded-2xl shadow-md flex justify-center items-center gap-2 mb-8 mt-2" @click="shareData">
        <view class="w-5 h-5 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="18" cy="5" r="3"/>
            <circle cx="6" cy="12" r="3"/>
            <circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
        </view>
        <text class="text-lg">分享我的专注数据</text>
      </button>
    </view>

    <view class="absolute bottom-0 w-full bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center z-30 pb-8">
      <view class="flex flex-col items-center text-gray-300" @click="navigateTo('orchard')">
        <view class="w-6 h-6 mb-1 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </view>
        <text class="font-bold" style="font-size: 10px;">果园</text>
      </view>
      <view class="flex flex-col items-center text-accent" @click="navigateTo('statistics')">
        <view class="w-6 h-6 mb-1 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"/>
            <line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
            <line x1="2" y1="20" x2="22" y2="20"/>
          </svg>
        </view>
        <text class="font-bold" style="font-size: 10px;">统计</text>
      </view>
      <view class="flex flex-col items-center text-gray-300" @click="navigateTo('profile')">
        <view class="w-6 h-6 mb-1 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </view>
        <text class="font-bold" style="font-size: 10px;">我的</text>
      </view>
    </view>
  </view>
</template>

<style>
.page {
  min-height: 100vh;
  background-color: #F5F7FA;
}

.bg-accentLight {
  background-color: #E5F9F4;
}

.bg-primary {
  background-color: #FFD13B;
}

.text-textMain {
  color: #333333;
}

.text-textSub {
  color: #888888;
}

.text-accent {
  color: #00C48C;
}

.shadow-md {
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

.from-emerald-400 {
  background-image: linear-gradient(to bottom right, #10B981, #14B8A6);
}

.to-teal-500 {
  background-image: linear-gradient(to bottom right, #10B981, #14B8A6);
}

.bg-gradient-to-br {
  background-image: linear-gradient(to bottom right, #10B981, #14B8A6);
}
</style>
