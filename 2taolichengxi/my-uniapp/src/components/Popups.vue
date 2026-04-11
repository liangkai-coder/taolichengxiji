<script setup>
// 空函数占位
function closeWhitenoiseModal() {
  console.log('closeWhitenoiseModal')
}

function selectWhitenoise(option) {
  console.log('selectWhitenoise', option)
}

function closeAchievementModal() {
  console.log('closeAchievementModal')
}

function continueHabit() {
  console.log('continueHabit')
}

function plantNewTree() {
  console.log('plantNewTree')
}

function closeHabitOptionsModal() {
  console.log('closeHabitOptionsModal')
}

function viewHabitDetail() {
  console.log('viewHabitDetail')
}

function editHabit() {
  console.log('editHabit')
}

function deleteHabit() {
  console.log('deleteHabit')
}

function closeRetroactiveModal() {
  console.log('closeRetroactiveModal')
}

function confirmRetroactive() {
  console.log('confirmRetroactive')
}
</script>

<template>
  <!-- 白噪音选择弹窗 -->
  <view id="modal-whitenoise" class="absolute top-0 left-0 w-full h-full z-50 flex flex-col justify-end transition-opacity duration-300" style="background-color: rgba(0,0,0,0.4); backdrop-filter: blur(2px);" v-if="false">
    <view class="bg-white w-full p-6 pb-12 transform transition-transform duration-300" style="border-top-left-radius: 2rem; border-top-right-radius: 2rem; transform: translateY(0);" id="whitenoise-content">
      <view class="flex justify-between items-center mb-6">
        <text class="font-bold text-xl text-textMain">专注白噪音</text>
        <button class="p-2 text-gray-400 bg-gray-50 rounded-full transition" @click="closeWhitenoiseModal">
          <view class="w-5 h-5 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6 6 18"/>
              <path d="m6 6 12 12"/>
            </svg>
          </view>
        </button>
      </view>
      <view class="flex flex-col gap-3">
        <button class="wn-option flex items-center justify-between p-4 rounded-2xl border border-accent text-accent transition-all" style="background-color: rgba(229,249,244,0.3);" @click="selectWhitenoise('森林晨曦')">
          <view class="flex items-center gap-3">
            <view class="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
              <view class="w-5 h-5 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 18V5l12-2v13"/>
                  <circle cx="6" cy="18" r="3"/>
                  <circle cx="18" cy="16" r="3"/>
                </svg>
              </view>
            </view>
            <text class="font-bold">森林晨曦</text>
          </view>
          <view class="wn-check w-5 h-5 rounded-full border-4 border-accent bg-white"></view>
        </button>
        <button class="wn-option flex items-center justify-between p-4 rounded-2xl bg-white border border-gray-100 text-textMain transition-all" @click="selectWhitenoise('淅沥小雨')">
          <view class="flex items-center gap-3">
            <view class="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
              <view class="w-5 h-5 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 13v8"/>
                  <path d="M8 13v8"/>
                  <path d="M12 15v8"/>
                  <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/>
                </svg>
              </view>
            </view>
            <text class="font-bold">淅沥小雨</text>
          </view>
          <view class="wn-check w-5 h-5 rounded-full border-2 border-gray-200 bg-white"></view>
        </button>
        <button class="wn-option flex items-center justify-between p-4 rounded-2xl bg-white border border-gray-100 text-textMain transition-all" @click="selectWhitenoise('海浪拍岸')">
          <view class="flex items-center gap-3">
            <view class="w-10 h-10 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <view class="w-5 h-5 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 21v-4"/>
                  <path d="M7 21v-6"/>
                  <path d="M12 21v-8"/>
                  <path d="M17 21v-6"/>
                  <path d="M22 21v-4"/>
                  <path d="M2 14a10 10 0 0 1 20 0"/>
                </svg>
              </view>
            </view>
            <text class="font-bold">海浪拍岸</text>
          </view>
          <view class="wn-check w-5 h-5 rounded-full border-2 border-gray-200 bg-white"></view>
        </button>
        <button class="wn-option flex items-center justify-between p-4 rounded-2xl bg-white border border-gray-100 text-textMain transition-all" @click="selectWhitenoise('宁静书房')">
          <view class="flex items-center gap-3">
            <view class="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center">
              <view class="w-5 h-5 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
                </svg>
              </view>
            </view>
            <text class="font-bold">宁静书房</text>
          </view>
          <view class="wn-check w-5 h-5 rounded-full border-2 border-gray-200 bg-white"></view>
        </button>
      </view>
    </view>
  </view>

  <!-- 成就结算弹窗 -->
  <view id="modal-achievement" class="absolute top-0 left-0 w-full h-full z-50 flex flex-col items-center justify-center p-6" style="background-color: rgba(0,0,0,0.6); backdrop-filter: blur(4px);" v-if="false">
    <view class="bg-white w-full p-6 flex flex-col items-center text-center transform scale-100 transition-transform duration-300 relative overflow-hidden" style="border-radius: 2rem;" id="modal-content">
      <view class="w-28 h-28 rounded-full flex items-center justify-center mb-4 relative mt-2 border-4 border-white z-10" style="background-image: linear-gradient(to bottom right, #FEF3C7, #FEE2E2); box-shadow: 0 0 30px rgba(255,209,59,0.4);">
        <text class="text-7xl absolute z-10 animate-bounce" id="modal-final-emoji">🌳</text>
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
          <text>🎉</text> <text id="modal-achievement-title">21天养成达成！</text> <text>🎉</text>
        </view>
        <text class="text-gray-700 text-xs font-bold">恭喜你，【<text id="modal-habit-name" class="text-accent text-sm">习惯名称</text>】已开花结果！</text>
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
          <text class="text-orange-500 font-black text-sm tracking-wide" id="modal-stage-text">硕果累累</text>
        </view>
      </view>
      
      <view class="w-full flex flex-col gap-3">
        <button class="w-full bg-accent text-white py-4 rounded-2xl shadow-md transition transform flex flex-col items-center justify-center" @click="continueHabit">
          <text class="font-bold" style="font-size: 17px;">继续巩固此习惯</text>
          <text style="font-size: 10px; color: rgba(255,255,255,0.9); margin-top: 1px;" id="modal-btn-1-sub">升级</text>
        </button>
        <button class="w-full bg-white border-2 border-accent text-accent py-4 rounded-2xl transition transform flex flex-col items-center justify-center" @click="plantNewTree">
          <text class="font-bold" style="font-size: 17px;">种下一棵新树</text>
          <text style="font-size: 10px; color: rgba(0,196,140,0.8); margin-top: 1px; font-weight: 500;" id="modal-btn-2-sub">成长加速</text>
        </button>
      </view>
    </view>
  </view>

  <!-- 习惯操作菜单弹窗 -->
  <view id="modal-habit-options" class="absolute top-0 left-0 w-full h-full z-50 flex flex-col justify-end transition-opacity duration-300" style="background-color: rgba(0,0,0,0.4); backdrop-filter: blur(2px);" v-if="false">
    <view class="bg-white w-full p-6 pb-10 transform transition-transform duration-300" style="border-top-left-radius: 20rpx; border-top-right-radius: 20rpx; transform: translateY(0);" id="habit-options-content">
      <view class="flex justify-between items-center mb-6">
        <view class="flex items-center gap-3">
          <view class="w-12 h-12 text-accent rounded-full flex items-center justify-center text-2xl shadow-inner border border-white" style="background-color: rgba(229,249,244,0.5);" id="opt-habit-emoji">�</view>
          <text class="font-black text-xl text-textMain tracking-wide" id="opt-habit-name">英语听力</text>
        </view>
        <button class="p-2 text-gray-400 bg-gray-50 rounded-full transition" @click="closeHabitOptionsModal">
          <view class="w-5 h-5 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6 6 18"/>
              <path d="m6 6 12 12"/>
            </svg>
          </view>
        </button>
      </view>
      
      <view class="flex flex-col gap-3">
        <button class="flex items-center gap-3 p-4 rounded-xl bg-accent text-white transition-all shadow-sm" @click="viewHabitDetail">
          <view class="w-5 h-5 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </view>
          <text class="font-bold">习惯详情</text>
        </button>
        <button class="flex items-center gap-3 p-4 rounded-xl bg-white border border-gray-100 text-textMain transition-all" @click="editHabit">
          <view class="w-5 h-5 text-accent flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </view>
          <text class="font-bold">编辑习惯</text>
        </button>
        <button class="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-100 text-red-500 transition-all" @click="deleteHabit">
          <view class="w-5 h-5 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 6h18"/>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
              <line x1="10" y1="11" x2="10" y2="17"/>
              <line x1="14" y1="11" x2="14" y2="17"/>
            </svg>
          </view>
          <text class="font-bold">删除此习惯</text>
        </button>
      </view>
    </view>
  </view>

  <!-- 补卡操作弹窗 -->
  <view id="modal-retroactive" class="absolute top-0 left-0 w-full h-full z-50 flex flex-col justify-end transition-opacity duration-300" style="background-color: rgba(0,0,0,0.4); backdrop-filter: blur(2px);" v-if="false">
    <view class="bg-white w-full p-6 pb-10 transform transition-transform duration-300" style="border-top-left-radius: 2rem; border-top-right-radius: 2rem; transform: translateY(0);" id="retroactive-content">
      <view class="flex justify-between items-center mb-6">
        <view class="flex items-center gap-3">
          <view class="w-10 h-10 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center text-xl shadow-inner border border-white font-bold">补</view>
          <text class="font-black text-xl text-textMain tracking-wide">补签记录</text>
        </view>
        <button class="p-2 text-gray-400 bg-gray-50 rounded-full transition" @click="closeRetroactiveModal">
          <view class="w-5 h-5 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6 6 18"/>
              <path d="m6 6 12 12"/>
            </svg>
          </view>
        </button>
      </view>
      
      <view class="border border-orange-100 rounded-2xl p-4 mb-6" style="background-color: rgba(254, 243, 199, 0.5);">
        <view class="flex justify-between items-center mb-3">
          <text class="text-sm text-textSub font-bold">习惯名称</text>
          <text class="text-sm text-textMain font-black" id="retro-habit-name">语文素养</text>
        </view>
        <view class="flex justify-between items-center">
          <text class="text-sm text-textSub font-bold">补签日期</text>
          <text class="text-sm text-orange-500 font-black" id="retro-date">3月25日</text>
        </view>
      </view>

      <button id="retro-confirm-btn" class="w-full bg-orange-400 text-white font-bold py-4 rounded-2xl shadow-md transition transform text-lg flex justify-center items-center gap-2" @click="confirmRetroactive">
        <view class="w-5 h-5 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </view>
        <text>确认补签</text>
      </button>
    </view>
  </view>
</template>

<style>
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

.shadow-sm {
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

.bg-gradient-to-br {
  background-image: linear-gradient(to bottom right, #FEF3C7, #FEE2E2);
}

.bg-gradient-to-r {
  background-image: linear-gradient(to right, #E5F9F4, #D1FAE5, #FEF3C7);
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

.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}

.backdrop-blur-2px {
  backdrop-filter: blur(2px);
}

.transition-opacity {
  transition: opacity 0.3s ease;
}

.transition-transform {
  transition: transform 0.3s ease;
}

.transition-all {
  transition: all 0.3s ease;
}

.transform {
  transform: translateY(0);
}

.transform.translate-y-full {
  transform: translateY(100%);
}


</style>
