<script setup>
// 空函数占位
function switchObCompanionType(type) {
  console.log('switchObCompanionType', type)
}

function selectObCompanion(button, containerId, companion) {
  console.log('selectObCompanion', button, containerId, companion)
}

function startFirstFocus() {
  console.log('startFirstFocus')
  uni.navigateTo({
    url: '/pages/focus/focus'
  })
}
</script>

<template>
  <view id="view-onboarding" class="page active relative bg-gradient-to-b from-accentLight to-white">
    <view class="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <view class="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl" style="background-color: rgba(255, 209, 59, 0.2);"></view>
      <view class="absolute top-40 -left-10 w-32 h-32 rounded-full blur-xl" style="background-color: rgba(0, 196, 140, 0.2);"></view>
    </view>
    
    <view class="relative flex flex-col items-center px-6 pt-10 pb-32 z-10 w-full">
      <text class="text-3xl font-bold text-textMain mb-2 mt-4">欢迎来到桃李蹊园</text>
      <text class="text-textSub mb-8">种一棵树，养一只宠，成一个习惯</text>
      
      <view class="w-64 h-64 flex-shrink-0 backdrop-blur-sm rounded-full shadow-soft flex items-center justify-center mb-8 border-4 border-white animate-float relative overflow-hidden" style="background-color: rgba(255, 255, 255, 0.5);">
        <image src="https://picsum.photos/300/300" class="w-full h-full rounded-full object-cover"></image>
      </view>
      
      <view class="w-full bg-white p-6 rounded-3xl shadow-soft flex-shrink-0">
        <view class="mb-5 text-left">
          <label class="block text-sm font-bold text-gray-700 mb-2">给习惯起个名字</label>
          <input type="text" id="onboarding-habit-name" placeholder="例如：语文素养 / 每日阅读" class="w-full bg-bg rounded-xl px-4 py-3 text-textMain border border-transparent">
        </view>
        
        <view class="mb-6 text-left">
          <label class="block text-sm font-bold text-gray-700 mb-3">与谁同行？</label>
          <view class="flex gap-3 mb-4">
            <button id="ob-type-tree-btn" @click="switchObCompanionType('tree')" class="flex-1 py-3 bg-accentLight text-accent font-bold rounded-xl border-2 border-accent transition-all flex justify-center items-center gap-2">🌳 树</button>
            <button id="ob-type-pet-btn" @click="switchObCompanionType('pet')" class="flex-1 py-3 bg-bg text-textSub font-bold rounded-xl border-2 border-transparent transition-all flex justify-center items-center gap-2">🐰 宠</button>
          </view>

          <view id="ob-opts-tree" class="flex gap-2 transition-all">
            <button id="ob-btn-peach" @click="selectObCompanion($event.target, 'ob-opts-tree', 'peach')" class="flex-1 py-2 bg-accentLight text-accent font-bold rounded-xl border-2 border-accent flex flex-col items-center justify-center gap-1 text-xs transition-all"><text class="text-xl">🍑</text> 桃树</button>
            <button id="ob-btn-plum" @click="selectObCompanion($event.target, 'ob-opts-tree', 'plum')" class="flex-1 py-2 bg-bg text-textSub font-bold rounded-xl border-2 border-transparent flex flex-col items-center justify-center gap-1 text-xs transition-all"><text class="text-xl">🍐</text> 李树</button>
            <button id="ob-btn-apple" @click="selectObCompanion($event.target, 'ob-opts-tree', 'apple')" class="flex-1 py-2 bg-bg text-textSub font-bold rounded-xl border-2 border-transparent flex flex-col items-center justify-center gap-1 text-xs transition-all"><text class="text-xl">🍎</text> 苹果树</button>
          </view>

          <view id="ob-opts-pet" class="hidden flex gap-2 transition-all">
            <button id="ob-btn-dog" @click="selectObCompanion($event.target, 'ob-opts-pet', 'dog')" class="flex-1 py-2 bg-accentLight text-accent font-bold rounded-xl border-2 border-accent flex flex-col items-center justify-center gap-1 text-xs transition-all"><text class="text-xl">🐶</text> 狗</button>
            <button id="ob-btn-rabbit" @click="selectObCompanion($event.target, 'ob-opts-pet', 'rabbit')" class="flex-1 py-2 bg-bg text-textSub font-bold rounded-xl border-2 border-transparent flex flex-col items-center justify-center gap-1 text-xs transition-all"><text class="text-xl">🐰</text> 兔</button>
            <button id="ob-btn-parrot" @click="selectObCompanion($event.target, 'ob-opts-pet', 'parrot')" class="flex-1 py-2 bg-bg text-textSub font-bold rounded-xl border-2 border-transparent flex flex-col items-center justify-center gap-1 text-xs transition-all"><text class="text-xl">🦜</text> 鹦鹉</button>
          </view>
        </view>

        <button @click="startFirstFocus" class="w-full bg-primary text-textMain font-bold py-4 rounded-2xl shadow-md transition transform flex justify-center items-center gap-2 text-lg">
          <text id="ob-action-text">浇水并开始</text>
        </button>
      </view>
    </view>
  </view>
</template>

<style>
.page {
  min-height: 100vh;
}

.illu-item {
  opacity: 1;
}

.illu-item.hidden {
  opacity: 0;
  pointer-events: none;
  position: absolute;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* 确保背景渐变和颜色正确 */
.bg-gradient-to-b {
  background-image: linear-gradient(to bottom, #E5F9F4, #ffffff);
}

.bg-accentLight {
  background-color: #E5F9F4;
}

.bg-accent {
  background-color: #00C48C;
}

.bg-primary {
  background-color: #FFD13B;
}

.bg-bg {
  background-color: #F5F7FA;
}

.text-accent {
  color: #00C48C;
}

.text-primary {
  color: #FFD13B;
}

.text-textMain {
  color: #333333;
}

.text-textSub {
  color: #888888;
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
