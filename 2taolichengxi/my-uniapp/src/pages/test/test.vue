<script setup>
import { ref } from 'vue'

const showActionMenu = ref(false)

function openActionMenu() {
  showActionMenu.value = true
}

function closeActionMenu() {
  showActionMenu.value = false
}
</script>

<template>
  <view class="page">
    <button @click="openActionMenu">打开弹窗</button>
    
    <!-- 习惯操作菜单弹窗 -->
    <view id="modal-habit-options" class="absolute top-0 left-0 w-full h-full z-50 flex flex-col justify-end transition-opacity duration-300" style="background-color: rgba(0,0,0,0.4); backdrop-filter: blur(2px);" v-if="showActionMenu">
      <view class="bg-white w-full p-6 pb-10 transform transition-transform duration-300" style="border-top-left-radius: 20rpx; border-top-right-radius: 20rpx; transform: translateY(0);" id="habit-options-content">
        <view class="flex justify-between items-center mb-6">
          <view class="flex items-center gap-3">
            <view class="w-10 h-10 rounded-full flex items-center justify-center text-xl">🍎</view>
            <text class="font-bold text-lg text-textMain">英语听力</text>
          </view>
          <button class="p-2 text-gray-400 transition" @click="closeActionMenu">
            <view class="w-6 h-6 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6 6 18"/>
                <path d="m6 6 12 12"/>
              </svg>
            </view>
          </button>
        </view>
        
        <view class="flex flex-col gap-3">
          <button class="flex items-center gap-3 p-4 rounded-xl bg-accent text-white transition-all" @click="closeActionMenu">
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
          <button class="flex items-center gap-3 p-4 rounded-xl bg-white border-2 border-accent text-accent transition-all" @click="closeActionMenu">
            <view class="w-5 h-5 text-accent flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </view>
            <text class="font-bold">编辑习惯</text>
          </button>
          <button class="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-100 text-red-500 transition-all" @click="closeActionMenu">
            <view class="w-5 h-5 text-red-500 flex items-center justify-center">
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
  </view>
</template>

<style>
.page {
  min-height: 100vh;
  background-color: #F5F7FA;
  display: flex;
  justify-content: center;
  align-items: center;
}

.text-accent {
  color: #00C48C;
}

.bg-accent {
  background-color: #00C48C;
}

.text-textMain {
  color: #333333;
}
</style>