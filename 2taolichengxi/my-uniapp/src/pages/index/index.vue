<script setup>
function goToCreateHabit() {
  uni.navigateTo({
    url: '/pages/create/create'
  })
}
</script>

<template>
  <view class="flex-col-center py-20">
    <view class="text-xl text-blue-500 mb-4">
      UnoCSS 已配置成功！
    </view>
    <view class="text-gray-600 mb-4">
      现在可以使用 Tailwind 风格的类名了
    </view>
    <view class="flex gap-4 mb-8">
      <view class="w-20 h-20 bg-blue-500 text-white rounded-lg flex-center">
        Box 1
      </view>
      <view class="w-20 h-20 bg-green-500 text-white rounded-lg flex-center">
        Box 2
      </view>
      <view class="w-20 h-20 bg-red-500 text-white rounded-lg flex-center">
        Box 3
      </view>
    </view>
    <button class="bg-accent text-white px-8 py-3 rounded-full font-bold" @click="goToCreateHabit">
      种新树
    </button>
  </view>
</template>
