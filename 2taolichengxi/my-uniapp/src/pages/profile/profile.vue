<script setup>
// 空函数占位
function goToSettings() {
  console.log('goToSettings')
}

function viewAllBadges() {
  console.log('viewAllBadges')
}

function goToAchievements() {
  console.log('goToAchievements')
}

function navigateTo(tab) {
  console.log('navigateTo', tab)
}
</script>

<template>
  <view class="page pb-32">
    <view class="bg-white pt-14 pb-6 px-6 shadow-sm relative overflow-hidden shrink-0" style="border-bottom-left-radius: 40px; border-bottom-right-radius: 40px;">
      <view class="absolute top-0 right-0 w-40 h-40 rounded-full blur-2xl transform translate-x-10 -translate-y-10" style="background-color: rgba(0,196,140,0.1);"></view>
      <view class="flex justify-between items-start mb-6 pt-4">
        <view class="flex items-center gap-4">
          <view class="w-16 h-16 bg-gradient-to-tr from-accentLight to-emerald-200 rounded-full p-1 shadow-sm relative">
            <view class="w-full h-full bg-white rounded-full flex items-center justify-center text-3xl overflow-hidden border-2 border-white">👦</view>
            <view class="absolute bottom-0 right-0 w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center border-2 border-white">
              <view class="w-3 h-3 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </view>
            </view>
          </view>
          <view>
            <text class="text-xl font-black text-textMain mb-1 tracking-wide">小探险家</text>
            <view class="flex items-center gap-1 bg-orange-50 text-orange-500 border border-orange-100 font-bold px-2 py-1 rounded-full w-max shadow-sm" style="font-size: 10px;">
              <view class="w-3 h-3 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 18l6-6-6-6"/>
                  <path d="M8 6l-6 6 6 6"/>
                  <path d="M3 12h18"/>
                </svg>
              </view>
              <text>园艺学徒</text>
            </view>
          </view>
        </view>
        <button class="p-2 text-gray-400 bg-gray-50 rounded-full" @click="goToSettings">
          <view class="w-5 h-5 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </view>
        </button>
      </view>
      <view class="flex justify-around mt-6 pt-5 border-t" style="border-top-color: rgba(249,250,251,0.8);">
        <view class="flex flex-col items-center gap-1">
          <text class="font-black text-xl text-textMain">12</text>
          <text class="text-textSub font-bold" style="font-size: 10px;">养成习惯</text>
        </view>
        <view class="w-px h-8 bg-gray-100 mt-1"></view>
        <view class="flex flex-col items-center gap-1">
          <text class="font-black text-xl text-accent">120</text>
          <text class="text-textSub font-bold" style="font-size: 10px;">水滴余额</text>
        </view>
        <view class="w-px h-8 bg-gray-100 mt-1"></view>
        <view class="flex flex-col items-center gap-1">
          <text class="font-black text-xl text-textMain">365</text>
          <text class="text-textSub font-bold" style="font-size: 10px;">总打卡(次)</text>
        </view>
      </view>
    </view>

    <view class="p-5 flex flex-col gap-4">
      <view class="bg-white rounded-3xl p-5 shadow-sm">
        <view class="flex justify-between items-center mb-5">
          <text class="font-bold text-sm text-textMain">我的成就徽章</text>
          <view class="text-textSub font-bold flex items-center gap-1" style="font-size: 11px;" @click="viewAllBadges">
            <text>全部</text>
            <view class="w-3 h-3 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </view>
          </view>
        </view>
        <view class="flex justify-between">
          <view class="flex flex-col items-center gap-2">
            <view class="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-2xl border-2 border-orange-100" style="box-shadow: 0 2px 10px rgba(251,146,60,0.2);">🏅</view>
            <text class="font-bold text-textMain" style="font-size: 10px;">初级专注</text>
          </view>
          <view class="flex flex-col items-center gap-2">
            <view class="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-2xl border-2 border-blue-100" style="box-shadow: 0 2px 10px rgba(59,130,246,0.2);">🏆</view>
            <text class="font-bold text-textMain" style="font-size: 10px;">早起鸟</text>
          </view>
          <view class="flex flex-col items-center gap-2 opacity-50 grayscale">
            <view class="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-2xl border border-gray-200">👑</view>
            <text class="font-bold text-textSub" style="font-size: 10px;">21天达人</text>
          </view>
          <view class="flex flex-col items-center gap-2 opacity-50 grayscale">
            <view class="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-2xl border border-gray-200">🌟</view>
            <text class="font-bold text-textSub" style="font-size: 10px;">大满贯</text>
          </view>
        </view>
      </view>
      
      <view class="bg-white rounded-3xl p-2 shadow-sm mb-4">
        <button class="w-full p-4 flex items-center justify-between border-b border-gray-50" @click="goToAchievements">
          <view class="flex items-center gap-3">
            <view class="w-9 h-9 rounded-xl bg-green-50 text-accent flex items-center justify-center">
              <view class="w-4 h-4 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="8" r="7"/>
                  <path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.11"/>
                </svg>
              </view>
            </view>
            <text class="font-bold text-sm tracking-wide">成就与奖杯</text>
          </view>
          <view class="w-5 h-5 text-gray-300 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </view>
        </button>
      </view>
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
      <view class="flex flex-col items-center text-gray-300" @click="navigateTo('statistics')">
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
      <view class="flex flex-col items-center text-accent" @click="navigateTo('profile')">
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

.shadow-sm {
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

.bg-gradient-to-tr {
  background-image: linear-gradient(to top right, #E5F9F4, #A7F3D0);
}

.blur-2xl {
  filter: blur(24px);
}

.opacity-50 {
  opacity: 0.5;
}

.grayscale {
  filter: grayscale(100%);
}
</style>
