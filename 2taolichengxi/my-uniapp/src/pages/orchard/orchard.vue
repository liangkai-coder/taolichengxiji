<script setup>
// 空函数占位
function share() {
  console.log('share')
}

function switchView(type) {
  console.log('switchView', type)
}

function viewHabitDetail(habit) {
  console.log('viewHabitDetail', habit)
}

function addNewHabit() {
  uni.navigateTo({
    url: '/pages/create/create'
  })
}

function navigateTo(tab) {
  console.log('navigateTo', tab)
}
</script>

<template>
  <view class="page pb-32">
    <view class="pt-14 pb-16 px-6 relative text-white shadow-md shrink-0" style="background-image: linear-gradient(to bottom right, #10B981, #14B8A6); border-bottom-left-radius: 40px; border-bottom-right-radius: 40px;">
      <view class="flex justify-between items-center mb-6">
        <view>
          <text class="text-2xl font-bold mb-1">早安，小探险家！</text>
          <text class="text-sm" style="color: rgba(255, 255, 255, 0.8);">今天有 2 个习惯待打卡</text>
        </view>
        <view class="flex gap-2">
          <view class="backdrop-blur-md px-3 py-2 rounded-full flex items-center gap-1 text-sm font-bold" style="background-color: rgba(255, 255, 255, 0.2);">
            <text>🪙</text>
            <text>120</text>
          </view>
          <button class="backdrop-blur-md px-3 py-2 rounded-full flex items-center justify-center gap-1 text-sm font-bold" @click="share" style="background-color: rgba(255, 255, 255, 0.2);">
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
      </view>
      
      <view class="absolute -bottom-10 left-6 right-6 bg-white rounded-2xl p-4 shadow-soft flex justify-between items-center text-textMain">
        <view class="text-center flex-1">
          <view class="text-xs text-textSub mb-1">累计专注</view>
          <view class="font-bold text-xl">
            <text class="text-accent">42</text>
            <text class="text-sm font-normal"> 小时</text>
          </view>
        </view>
        <view class="w-px h-8 bg-gray-100"></view>
        <view class="text-center flex-1">
          <view class="text-xs text-textSub mb-1">收获果实</view>
          <view class="font-bold text-xl">
            <text>15</text>
            <text class="text-sm font-normal"> 颗</text>
          </view>
        </view>
        <view class="w-px h-8 bg-gray-100"></view>
        <view class="text-center flex-1">
          <view class="text-xs text-textSub mb-1">21天徽章</view>
          <view class="font-bold text-xl text-primaryDark">
            <text>2</text>
            <text class="text-sm font-normal"> 枚</text>
          </view>
        </view>
      </view>
    </view>

    <view class="mt-16 px-5">
      <view class="flex justify-between items-center mb-4">
        <text class="text-lg font-bold text-textMain">我的果园</text>
        <view class="p-1 rounded-xl flex items-center" style="background-color: rgba(229, 231, 235, 0.5);">
          <button class="px-3 py-2 rounded-lg font-bold bg-white shadow-sm text-textMain" @click="switchView('card')" style="font-size: 11px;">卡片</button>
          <button class="px-3 py-2 rounded-lg font-bold text-gray-500" @click="switchView('panorama')" style="font-size: 11px;">全景</button>
        </view>
      </view>
      
      <view class="grid grid-cols-2 gap-4">
        <view class="bg-white rounded-3xl p-4 shadow-sm relative overflow-hidden flex flex-col items-center cursor-pointer" @click="viewHabitDetail('语文素养')" style="min-height: 170px;">
          <view class="absolute top-0 left-0 w-full h-1 bg-accent"></view>
          <view class="bg-accentLight text-accent font-bold px-2 py-1 rounded-br-lg absolute top-1 left-0 h-5 flex items-center z-10" style="font-size: 10px;">幼苗期</view>
          <view class="absolute top-1 z-10" style="left: 55%; transform: translateX(-50%);">
            <view class="bg-orange-50 text-orange-500 font-bold px-2 py-1 rounded-full h-5 border border-orange-100 flex items-center justify-center" style="font-size: 10px;">可补卡</view>
          </view>
          <view class="absolute top-1 right-2 text-gray-300 p-2 h-5 flex items-center justify-center z-10">
            <view class="w-4 h-4 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="1"/>
                <circle cx="19" cy="12" r="1"/>
                <circle cx="5" cy="12" r="1"/>
              </svg>
            </view>
          </view>
          <view class="w-20 h-20 bg-bg rounded-full flex items-center justify-center text-4xl mt-5 mb-2 shrink-0 relative z-0">🍑</view>
          <text class="font-bold text-textMain text-sm mb-1 mt-1">语文素养</text>
          <view class="w-full mt-auto pt-2">
            <view class="flex justify-between text-textSub mb-1" style="font-size: 10px;">
            <text>第3天</text>
            <text>3/21</text>
          </view>
          <view class="w-full bg-bg h-2 rounded-full overflow-hidden">
            <view class="bg-accent h-full rounded-full" style="width: 15%;"></view>
          </view>
          </view>
        </view>

        <view class="bg-white rounded-3xl p-4 shadow-sm relative overflow-hidden flex flex-col items-center border cursor-pointer" @click="viewHabitDetail('英语听力')" style="border-color: rgba(255, 209, 59, 0.2); min-height: 170px;">
          <view class="absolute top-0 left-0 w-full h-1 bg-primary"></view>
          <view class="bg-orange-100 text-orange-500 font-bold px-2 py-1 rounded-br-lg absolute top-1 left-0 h-5 flex items-center z-10" style="font-size: 10px;">结果期</view>
          <view class="absolute top-1 right-2 text-gray-300 p-2 h-5 flex items-center justify-center z-10">
            <view class="w-4 h-4 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="1"/>
                <circle cx="19" cy="12" r="1"/>
                <circle cx="5" cy="12" r="1"/>
              </svg>
            </view>
          </view>
          <view class="w-20 h-20 bg-yellow-50 rounded-full flex items-center justify-center text-4xl mt-5 mb-2 shrink-0 relative z-0">🍎</view>
          <text class="font-bold text-textMain text-sm mb-1 mt-1">英语听力</text>
          <view class="w-full mt-auto pt-2">
            <view class="flex justify-between text-textSub mb-1" style="font-size: 10px;">
            <text>第20天</text>
            <text class="text-primaryDark">20/21</text>
          </view>
          <view class="w-full bg-bg h-2 rounded-full overflow-hidden">
            <view class="bg-primary h-full rounded-full" style="width: 95%;"></view>
          </view>
          </view>
        </view>
        
        <view class="bg-card border-2 border-dashed border-gray-200 rounded-3xl p-4 flex flex-col items-center justify-center text-gray-400 cursor-pointer" @click="addNewHabit" style="min-height: 170px;">
          <view class="w-16 h-16 bg-bg rounded-full flex items-center justify-center mb-2">
            <view class="w-8 h-8 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </view>
          </view>
          <text class="font-bold text-sm">种新树</text>
        </view>
      </view>
    </view>

    <button class="absolute bottom-24 right-6 w-14 h-14 bg-gradient-to-r from-accent to-green-400 rounded-full shadow-float flex items-center justify-center text-white z-40" @click="addNewHabit">
      <view class="w-6 h-6 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
        </svg>
      </view>
    </button>

    <view class="absolute bottom-0 w-full bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center z-30 pb-8">
      <view class="flex flex-col items-center text-accent" @click="navigateTo('orchard')">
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

.bg-bg {
  background-color: #F5F7FA;
}

.bg-primary {
  background-color: #FFD13B;
}

.bg-card {
  background-color: #FFFFFF;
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

.text-primaryDark {
  color: #FFB800;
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

.grid {
  display: grid;
}

.grid-cols-2 {
  grid-template-columns: repeat(2, 1fr);
}

.gap-4 {
  gap: 1rem;
}
</style>