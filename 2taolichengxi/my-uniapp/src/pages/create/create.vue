<script setup>
import { ref } from 'vue'

// 响应式数据
const habitTitle = ref('')
const focusDuration = ref(25)
const selectedPartner = ref('tree') // tree 或 pet
const selectedTree = ref('peach') // peach, pear, apple
const selectedHabitType = ref('focus') // focus 或 instant
const selectedFrequencyType = ref('cycle') // cycle 或 interval
const selectedCycleUnit = ref('day') // day, week, month
const selectedCycleCount = ref(1)
const selectedCheckinMode = ref('relaxed') // relaxed 或 strict

// 空函数占位
function goBack() {
  console.log('goBack')
}

function save() {
  console.log('save')
}

function selectPartner(type) {
  selectedPartner.value = type
}

function selectTree(tree) {
  selectedTree.value = tree
}

function selectHabitType(type) {
  selectedHabitType.value = type
}

function selectFrequencyType(type) {
  selectedFrequencyType.value = type
}

function selectCheckinMode(mode) {
  selectedCheckinMode.value = mode
}

function startFocus() {
  console.log('startFocus')
  uni.navigateTo({
    url: '/pages/focus/focus'
  })
}
</script>

<template>
  <view class="page pb-10">
    <view class="pt-12 pb-4 px-5 flex justify-between items-center bg-white sticky top-0 z-20" style="box-shadow: 0 2px 10px rgba(0,0,0,0.02);">
      <button class="p-2 bg-bg rounded-full text-textMain" @click="goBack">
        <view class="w-5 h-5 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </view>
      </button>
      <text class="font-bold text-lg text-textMain tracking-wide">创建习惯</text>
      <button class="bg-accent text-white px-4 py-2 rounded-full font-bold text-sm shadow-sm" @click="save">保存</button>
    </view>
    
    <view class="p-5 flex flex-col gap-4">
      <view class="bg-white rounded-3xl p-5 shadow-sm">
        <view class="flex justify-between items-center mb-3">
          <label class="text-sm font-bold text-textMain">习惯标题</label>
          <text class="text-gray-400" style="font-size: 10px;">1-20字符</text>
        </view>
        <input type="text" v-model="habitTitle" placeholder="比如：语文素养" class="w-full bg-bg rounded-xl px-4 py-3 text-sm transition border border-transparent text-textMain">
      </view>
      
      <view class="bg-white rounded-3xl p-5 shadow-sm">
        <label class="block text-sm font-bold text-textMain mb-3">与谁同行？</label>
        <view class="flex gap-3 mb-4">
          <button class="flex-1 py-3" :class="selectedPartner === 'tree' ? 'bg-accentLight text-accent border-2 border-accent' : 'bg-bg text-textSub border-2 border-transparent'" @click="selectPartner('tree')">
            <view class="flex justify-center items-center gap-2">
              <text>🌳</text>
              <text class="font-bold">树</text>
            </view>
          </button>
          <button class="flex-1 py-3" :class="selectedPartner === 'pet' ? 'bg-accentLight text-accent border-2 border-accent' : 'bg-bg text-textSub border-2 border-transparent'" @click="selectPartner('pet')">
            <view class="flex justify-center items-center gap-2">
              <text>🐰</text>
              <text class="font-bold">宠</text>
            </view>
          </button>
        </view>
        <view class="flex gap-2">
          <button class="flex-1 py-2" :class="selectedTree === 'peach' ? 'bg-accentLight text-accent border-2 border-accent' : 'bg-bg text-textSub border-2 border-transparent'" @click="selectTree('peach')">
            <view class="flex flex-col items-center justify-center gap-1 text-xs">
              <text class="text-xl">🍑</text>
              <text class="font-bold">桃树</text>
            </view>
          </button>
          <button class="flex-1 py-2" :class="selectedTree === 'pear' ? 'bg-accentLight text-accent border-2 border-accent' : 'bg-bg text-textSub border-2 border-transparent'" @click="selectTree('pear')">
            <view class="flex flex-col items-center justify-center gap-1 text-xs">
              <text class="text-xl">🍐</text>
              <text class="font-bold">李树</text>
            </view>
          </button>
          <button class="flex-1 py-2" :class="selectedTree === 'apple' ? 'bg-accentLight text-accent border-2 border-accent' : 'bg-bg text-textSub border-2 border-transparent'" @click="selectTree('apple')">
            <view class="flex flex-col items-center justify-center gap-1 text-xs">
              <text class="text-xl">🍎</text>
              <text class="font-bold">苹果树</text>
            </view>
          </button>
        </view>
      </view>
      
      <view class="bg-white rounded-3xl p-5 shadow-sm">
        <label class="block text-sm font-bold text-textMain mb-3">习惯类型</label>
        <view class="flex gap-3">
          <button class="flex-1" :class="selectedHabitType === 'focus' ? 'bg-accentLight border-2 border-accent' : 'bg-white border-2 border-gray-100 opacity-60'" @click="selectHabitType('focus')">
            <view class="p-3 flex items-start gap-2 text-left">
              <view class="w-5 h-5 mt-1 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
                </svg>
              </view>
              <view>
                <text class="font-bold text-sm mb-1" :class="selectedHabitType === 'focus' ? 'text-accent' : 'text-textMain'">专注型</text>
                <text class="leading-tight" :class="selectedHabitType === 'focus' ? 'text-accent' : 'text-textSub'" style="font-size: 10px;">需要设定时长<br>专注计时</text>
              </view>
            </view>
          </button>
          <button class="flex-1" :class="selectedHabitType === 'instant' ? 'bg-accentLight border-2 border-accent' : 'bg-white border-2 border-gray-100 opacity-60'" @click="selectHabitType('instant')">
            <view class="p-3 flex items-start gap-2 text-left">
              <view class="w-5 h-5 mt-1 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
              </view>
              <view>
                <text class="font-bold text-sm mb-1" :class="selectedHabitType === 'instant' ? 'text-accent' : 'text-textMain'">即时型</text>
                <text class="leading-tight" :class="selectedHabitType === 'instant' ? 'text-accent' : 'text-textSub'" style="font-size: 10px;">一键打卡<br>设定每日次数</text>
              </view>
            </view>
          </button>
        </view>
      </view>
      
      <view class="bg-white rounded-3xl p-2 shadow-sm flex flex-col mb-6">
        <view class="flex flex-col border-b border-gray-50">
          <view class="p-4 flex justify-between items-center">
            <text class="font-bold text-textMain text-sm">专注时长</text>
            <view class="flex items-center text-accent text-sm font-bold px-3 py-2 rounded-xl border" style="background-color: rgba(229, 249, 244, 0.5); border-color: rgba(0, 196, 140, 0.2);">
              <input type="number" v-model="focusDuration" class="w-10 bg-transparent text-right outline-none font-black text-accent pr-1">
              <text>分钟</text>
              <view class="w-3 h-3 ml-1 opacity-50 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </view>
            </view>
          </view>
        </view>
        <view class="p-4 flex flex-col border-b border-gray-50">
          <text class="font-bold text-textMain text-sm mb-4">执行频次</text>
          <view class="flex flex-col gap-3 mb-5">
            <label class="flex flex-col gap-3 p-4 rounded-2xl" :class="selectedFrequencyType === 'cycle' ? 'border-2 border-accent bg-accentLight' : 'border-2 border-gray-100 bg-white'" @click="selectFrequencyType('cycle')">
              <view class="flex items-center gap-2">
                <view class="w-4 h-4 rounded-full" :class="selectedFrequencyType === 'cycle' ? 'border-4 border-accent bg-white' : 'border-2 border-gray-300 bg-white'">
                </view>
                <text class="font-bold text-sm" :class="selectedFrequencyType === 'cycle' ? 'text-accent' : 'text-textMain'">按周期执行</text>
              </view>
              <view class="flex items-center text-sm ml-6 gap-2">
                <text class="font-bold">每</text>
                <view class="bg-white px-2 py-2 rounded-xl flex items-center border shadow-sm" style="border-color: rgba(0, 196, 140, 0.2);">
                  <text class="bg-transparent font-bold text-accent pr-1">{{ selectedCycleUnit }}</text>
                  <view class="w-3 h-3 flex items-center justify-center" style="color: rgba(0, 196, 140, 0.5);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </view>
                </view>
                <text class="font-bold">执行</text>
                <view class="bg-white px-2 py-2 rounded-xl flex items-center border shadow-sm" style="border-color: rgba(0, 196, 140, 0.2);">
                  <text class="bg-transparent font-bold text-accent pr-1">{{ selectedCycleCount }}</text>
                  <view class="w-3 h-3 flex items-center justify-center" style="color: rgba(0, 196, 140, 0.5);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </view>
                </view>
                <text class="font-bold">次</text>
              </view>
            </label>
            <label class="flex flex-col gap-3 p-4 rounded-2xl" :class="selectedFrequencyType === 'interval' ? 'border-2 border-accent bg-accentLight' : 'border-2 border-gray-100 bg-white'" @click="selectFrequencyType('interval')">
              <view class="flex items-center gap-2">
                <view class="w-4 h-4 rounded-full" :class="selectedFrequencyType === 'interval' ? 'border-4 border-accent bg-white' : 'border-2 border-gray-300 bg-white'">
                </view>
                <text class="font-bold text-sm" :class="selectedFrequencyType === 'interval' ? 'text-accent' : 'text-textMain'">按间隔执行</text>
              </view>
            </label>
          </view>
          <text class="font-bold text-textMain text-sm mb-3">打卡模式</text>
          <view class="flex flex-col gap-3">
            <button class="flex items-center justify-between p-4 rounded-2xl" :class="selectedCheckinMode === 'relaxed' ? 'border-2 border-accent bg-accentLight' : 'border-2 border-gray-100 bg-white'" @click="selectCheckinMode('relaxed')">
              <view class="flex flex-col gap-1">
                <text class="font-bold text-sm" :class="selectedCheckinMode === 'relaxed' ? 'text-accent' : 'text-textMain'">宽松模式</text>
                <text :class="selectedCheckinMode === 'relaxed' ? 'text-accent' : 'text-textSub'" style="font-size: 10px;">每日任意时间完成即可</text>
              </view>
              <view class="w-4 h-4 rounded-full" :class="selectedCheckinMode === 'relaxed' ? 'border-4 border-accent bg-white' : 'border-2 border-gray-300 bg-white'">
              </view>
            </button>
            <button class="flex items-center justify-between p-4 rounded-2xl" :class="selectedCheckinMode === 'strict' ? 'border-2 border-accent bg-accentLight' : 'border-2 border-gray-100 bg-white'" @click="selectCheckinMode('strict')">
              <view class="flex flex-col gap-1">
                <text class="font-bold text-sm" :class="selectedCheckinMode === 'strict' ? 'text-accent' : 'text-textMain'">严格模式</text>
                <text :class="selectedCheckinMode === 'strict' ? 'text-accent' : 'text-textSub'" style="font-size: 10px;">需在设定的固定时间点完成</text>
              </view>
              <view class="w-4 h-4 rounded-full" :class="selectedCheckinMode === 'strict' ? 'border-4 border-accent bg-white' : 'border-2 border-gray-300 bg-white'">
              </view>
            </button>
          </view>
        </view>
      </view>
    </view>
    
    <view class="p-5">
      <button @click="startFocus" class="w-full bg-primary text-textMain font-bold py-4 rounded-2xl shadow-md transition transform flex justify-center items-center gap-2 text-lg">
        <text>浇水开始</text>
      </button>
    </view>
  </view>
</template>

<style>
.page {
  min-height: 100vh;
  background-color: #F5F7FA;
}

.bg-bg {
  background-color: #F5F7FA;
}

.bg-accentLight {
  background-color: #E5F9F4;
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

.border-accent {
  border-color: #00C48C;
}

.shadow-sm {
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

.animate-bounce {
  animation: bounce 1s infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(-25%);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: translateY(0);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}
</style>
