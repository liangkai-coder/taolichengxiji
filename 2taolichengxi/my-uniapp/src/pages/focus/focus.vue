<script setup>
// 空函数占位
function goBack() {
  console.log('goBack')
  uni.navigateBack()
}

function showMore() {
  console.log('showMore')
}

function selectWhiteNoise() {
  console.log('selectWhiteNoise')
}

const finishFocus = () => {
  uni.redirectTo({
    url: '/pages/finish/finish'
  })
}
</script>

<template>
  <view class="page relative bg-white min-h-screen">
    <view class="pt-12 pb-4 px-5 flex justify-between items-center z-10">
      <button class="p-2 bg-bg rounded-full text-textMain transition" @click="goBack">
        <view class="w-6 h-6 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </view>
      </button>
      <text class="font-bold text-lg text-textMain">语文素养</text>
      <button class="p-2 text-textSub transition" @click="showMore">
        <view class="w-6 h-6 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="1"/>
            <circle cx="19" cy="12" r="1"/>
            <circle cx="5" cy="12" r="1"/>
          </svg>
        </view>
      </button>
    </view>
    
    <view class="flex-1 flex flex-col items-center pt-10 px-6">
      <view class="relative w-64 h-64 flex items-center justify-center mb-10">
        <svg class="absolute w-full h-full transform -rotate-90 z-20 pointer-events-none" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#F5F7FA" stroke-width="6"></circle>
          <circle cx="50" cy="50" r="45" fill="none" stroke="#00C48C" stroke-width="6" stroke-dasharray="283" stroke-dashoffset="50" stroke-linecap="round"></circle>
        </svg>
        
        <view class="rounded-full overflow-hidden relative z-10 focus-breathing" style="width: 85%; height: 85%; background-color: rgba(229, 249, 244, 0.2);">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" class="w-full h-full">
            <circle cx="150" cy="150" r="148" fill="#e0f2fe"/>
            <path d="M0 220 Q150 180 300 220 L300 300 L0 300 Z" fill="#86efac"/>
            <g transform="translate(150, 220)">
              <path d="M-20 0 L-15 -80 Q-10 -120 0 -140 Q10 -120 15 -80 L20 0 Z" fill="#92400e"/>
              <g fill="#16a34a">
                <circle cx="0" cy="-140" r="60"/>
                <circle cx="-40" cy="-120" r="45"/>
                <circle cx="40" cy="-120" r="45"/>
                <circle cx="-20" cy="-170" r="40"/>
                <circle cx="20" cy="-170" r="40"/>
              </g>
              <g fill="#fbcfe8">
                <circle cx="-30" cy="-130" r="12"/>
                <circle cx="20" cy="-150" r="10"/>
                <circle cx="0" cy="-160" r="11"/>
                <circle cx="40" cy="-120" r="9"/>
                <circle cx="-10" cy="-110" r="10"/>
              </g>
            </g>
          </svg>
        </view>
        
        <view class="absolute -bottom-4 bg-white border border-gray-100 shadow-sm px-4 py-2 rounded-full text-sm font-bold text-accent flex items-center gap-1 z-30">
          <view class="w-4 h-4 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 20h10"/>
              <path d="M10 20c5.5-2.5.8-6.4 3-10"/>
              <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/>
              <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>
            </svg>
          </view>
          <text>成长中...</text>
        </view>
      </view>
      
      <text class="text-6xl font-black text-textMain tracking-tighter mb-2">24:59</text>
      
      <view class="text-textSub font-medium bg-bg px-4 py-1 rounded-full text-sm mb-10">
        <text>今日任务：</text>
        <text>完成第一单元复习</text>
      </view>
      
      <button class="w-full bg-white border shadow-sm rounded-full p-2 pr-4 flex items-center justify-between mb-6 group" @click="selectWhiteNoise" style="border-color: rgba(229, 231, 235, 0.8);">
        <view class="flex items-center gap-3">
          <view class="w-10 h-10 rounded-full bg-accentLight text-accent flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 18V5l12-2v13"/>
              <circle cx="6" cy="18" r="3"/>
              <circle cx="18" cy="16" r="3"/>
            </svg>
          </view>
          <text class="text-textMain font-bold text-sm tracking-wide">白噪音：森林晨曦</text>
        </view>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m9 18 6-6-6-6"/>
        </svg>
      </button>
      
      <view class="flex w-full mt-auto mb-8">
        <button class="w-full bg-primary text-textMain font-bold py-4 rounded-2xl shadow-md transition text-lg" @click="finishFocus">
          <text>提前完成</text>
        </button>
      </view>
    </view>
  </view>
</template>

<style>
.page {
  min-height: 100vh;
}

.focus-breathing {
  animation: pulse-soft 4s infinite ease-in-out;
}

@keyframes pulse-soft {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.bg-accentLight {
  background-color: #E5F9F4;
}

.bg-bg {
  background-color: #F5F7FA;
}

.bg-primary {
  background-color: #FFD13B;
}

.text-accent {
  color: #00C48C;
}

.text-textMain {
  color: #333333;
}

.text-textSub {
  color: #888888;
}

.text-primary {
  color: #FFD13B;
}

.border-accent {
  border-color: #00C48C;
}

.shadow-soft {
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

.shadow-float {
  box-shadow: 0 8px 30px rgba(0,196,140,0.3);
}
</style>
