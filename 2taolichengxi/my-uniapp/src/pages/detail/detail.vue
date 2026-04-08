<script setup>
// 空函数占位
function goBack() {
  console.log('goBack')
}

function showMore() {
  console.log('showMore')
}

function viewMoreRecords() {
  console.log('viewMoreRecords')
}

function signIn() {
  console.log('signIn')
}

function returnToOrchard() {
  console.log('returnToOrchard')
}

function startFocus() {
  console.log('startFocus')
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
      <text class="font-bold text-lg text-textMain tracking-wide">习惯详情</text>
      <view class="w-9 flex justify-center text-textMain" @click="showMore">
        <view class="w-5 h-5 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="1"/>
            <circle cx="19" cy="12" r="1"/>
            <circle cx="5" cy="12" r="1"/>
          </svg>
        </view>
      </view>
    </view>
    
    <view class="p-5 flex flex-col gap-4">
      <view class="bg-white rounded-3xl p-5 shadow-sm flex items-center justify-between">
        <view class="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl shadow-inner border border-gray-100">🌸</view>
        <view class="flex flex-col justify-center items-end">
          <text class="text-xl font-black text-textMain tracking-wide">语文素养</text>
          <text class="text-xs text-textSub mt-1 font-medium">累计专注 23 小时</text>
        </view>
      </view>
      
      <view class="bg-white rounded-3xl p-5 shadow-sm">
        <text class="font-bold text-sm text-textMain mb-4">21天进度</text>
        <view class="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
          <view class="h-full bg-green-700 rounded-full" style="width: 90%; box-shadow: inset 0 -1px 2px rgba(0,0,0,0.2);"></view>
        </view>
        <text class="text-center text-xs text-textSub font-bold">第 19 天 / 21 天</text>
      </view>
      
      <view class="bg-white rounded-3xl p-5 shadow-sm">
        <text class="font-bold text-sm text-textMain mb-4">里程碑</text>
        <view class="flex flex-col gap-4 relative">
          <view class="absolute top-2 bottom-2 w-px bg-green-100 -z-10" style="left: 7px;"></view>
          <view class="flex items-center gap-3 text-sm text-green-600 font-bold bg-white">
            <view class="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center">
              <view class="w-3 h-3 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
              </view>
            </view>
            <text>第1天：种下种子</text>
          </view>
          <view class="flex items-center gap-3 text-sm text-green-600 font-bold bg-white">
            <view class="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center">
              <view class="w-3 h-3 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
              </view>
            </view>
            <text>第3天：发芽</text>
          </view>
          <view class="flex items-center gap-3 text-sm text-green-600 font-bold bg-white">
            <view class="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center">
              <view class="w-3 h-3 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
              </view>
            </view>
            <text>第7天：幼苗</text>
          </view>
          <view class="flex items-center gap-3 text-sm text-green-600 font-bold bg-white">
            <view class="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center">
              <view class="w-3 h-3 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
              </view>
            </view>
            <text>第14天：小树</text>
          </view>
          <view class="flex items-center gap-3 text-sm text-gray-400 font-medium bg-white">
            <view class="w-4 h-4 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center">
              <view class="w-2 h-2 rounded-full bg-gray-200"></view>
            </view>
            <text>第21天：开花结果</text>
          </view>
        </view>
      </view>
      
      <view class="bg-white rounded-3xl p-5 shadow-sm">
        <view class="flex justify-between items-center mb-5">
          <text class="font-bold text-sm text-textMain">专注记录</text>
          <text class="text-green-600 font-bold" @click="viewMoreRecords" style="font-size: 11px;">查看更多</text>
        </view>
        <view class="flex flex-col gap-4">
          <view class="flex justify-between font-bold items-center" style="font-size: 11px;">
            <text class="w-16 text-textSub">3月25日</text>
            <text class="flex-1 text-center text-gray-300">未打卡</text>
            <view class="w-16 flex justify-end">
              <button class="bg-orange-50 text-orange-500 border border-orange-200 px-2 py-1 rounded-md shadow-sm" @click="signIn" style="font-size: 10px;">补签</button>
            </view>
          </view>
          <view class="flex justify-between font-bold items-center" style="font-size: 11px;">
            <text class="w-16 text-textSub">3月24日</text>
            <text class="flex-1 text-center text-textMain">背诵第5课</text>
            <text class="w-16 text-right text-textSub">25分钟</text>
          </view>
          <view class="flex justify-between font-bold items-center" style="font-size: 11px;">
            <text class="w-16 text-textSub">3月23日</text>
            <text class="flex-1 text-center text-textMain">默写生字</text>
            <text class="w-16 text-right text-textSub">20分钟</text>
          </view>
        </view>
      </view>
      
      <view class="flex gap-4 mb-4">
        <button class="flex-1 py-4 bg-white border border-gray-200 text-accent font-bold rounded-2xl shadow-sm" @click="returnToOrchard">返回果园</button>
        <button class="flex-1 py-4 bg-white border border-accent text-accent font-bold rounded-2xl shadow-sm" @click="startFocus">开始专注</button>
      </view>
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
</style>
