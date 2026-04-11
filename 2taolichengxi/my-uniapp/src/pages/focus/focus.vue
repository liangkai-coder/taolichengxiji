<script setup>
import { ref } from 'vue'

const timeRemaining = ref('25:00')
const isRunning = ref(false)
const isPlayingNoise = ref(false)

// 创建音频实例
const audioCtx = uni.createInnerAudioContext()
audioCtx.loop = true
// 设置白噪音测试链接
// 注意：请确保此链接有效，或替换为本地音频文件路径
// 例如：/static/audio/rain.mp3（需在对应目录放置音频文件）
audioCtx.src = 'https://web-ext-storage.dcloud.net.cn/uni-app/ForElise.mp3'

// 监听播放状态
audioCtx.onPlay(() => {
  isPlayingNoise.value = true
  console.log('白噪音开始播放')
})

audioCtx.onPause(() => {
  isPlayingNoise.value = false
  console.log('白噪音暂停播放')
})

audioCtx.onError((res) => {
  console.error('音频播放失败', res.errMsg)
  isPlayingNoise.value = false
  uni.showToast({
    title: '音频加载失败',
    icon: 'none'
  })
})

function goBack() {
  console.log('goBack')
  // 页面跳转前销毁音频实例
  audioCtx.destroy()
  uni.navigateBack()
}

function showMore() {
  console.log('showMore')
}

function selectWhiteNoise() {
  console.log('selectWhiteNoise')
  toggleWhiteNoise()
}

function toggleWhiteNoise() {
  if (isPlayingNoise.value) {
    audioCtx.pause()
  } else {
    audioCtx.play()
  }
}

function startFocus() {
  console.log('startFocus')
  // 页面跳转前销毁音频实例
  audioCtx.destroy()
  uni.redirectTo({
    url: '/pages/complete/complete'
  })
}
</script>

<template>
  <view class="page">
    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="nav-back" @tap="goBack">
        <text class="nav-icon">‹</text>
      </view>
      <text class="nav-title">我的新习惯</text>
      <view class="nav-more" @tap="showMore">
        <text class="nav-dots">···</text>
      </view>
    </view>

    <!-- 主要内容区域 -->
    <view class="content">
      <!-- 圆形插图区域 -->
      <view class="illustration-container">
        <view class="illustration-circle">
          <view class="illustration-inner">
            <!-- 桃树SVG -->
            <svg class="tree-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <!-- 背景圆 -->
              <circle cx="100" cy="100" r="95" fill="#E8F5E8"/>
              <!-- 地面 -->
              <ellipse cx="100" cy="160" rx="80" ry="25" fill="#90EE90"/>
              <!-- 树干 -->
              <rect x="92" y="100" width="16" height="50" fill="#8B4513" rx="3"/>
              <!-- 树冠 -->
              <circle cx="100" cy="80" r="35" fill="#4CAF50"/>
              <circle cx="75" cy="70" r="25" fill="#4CAF50"/>
              <circle cx="125" cy="70" r="25" fill="#4CAF50"/>
              <circle cx="85" cy="50" r="20" fill="#4CAF50"/>
              <circle cx="115" cy="50" r="20" fill="#4CAF50"/>
              <circle cx="100" cy="40" r="22" fill="#4CAF50"/>
              <!-- 桃花 -->
              <circle cx="85" cy="65" r="6" fill="#FFB6C1"/>
              <circle cx="115" cy="65" r="6" fill="#FFB6C1"/>
              <circle cx="100" cy="55" r="6" fill="#FFB6C1"/>
              <circle cx="90" cy="80" r="5" fill="#FFB6C1"/>
              <circle cx="110" cy="80" r="5" fill="#FFB6C1"/>
              <circle cx="100" cy="70" r="5" fill="#FFB6C1"/>
              <!-- 草地装饰 -->
              <ellipse cx="60" cy="155" rx="8" ry="4" fill="#7CB342"/>
              <ellipse cx="140" cy="155" rx="8" ry="4" fill="#7CB342"/>
            </svg>
          </view>
        </view>

        <!-- 成长中标签 -->
        <view class="status-badge">
          <text class="status-icon">🌱</text>
          <text class="status-text">成长中...</text>
        </view>
      </view>

      <!-- 计时器 -->
      <view class="timer-section">
        <text class="timer-display">25:00</text>
        <view class="task-info">
          <text class="task-label">今日任务：</text>
          <text class="task-name">我的新习惯 日常打卡</text>
        </view>
      </view>

      <!-- 白噪音选择 -->
      <view class="white-noise-section" :class="{ 'active': isPlayingNoise }" @tap="selectWhiteNoise">
        <view class="noise-icon" :class="{ 'active': isPlayingNoise }">
          <text class="music-icon" :class="{ 'active': isPlayingNoise }">♪</text>
        </view>
        <view class="noise-info">
          <text class="noise-label" :class="{ 'active': isPlayingNoise }">白噪音：森林晨曦</text>
        </view>
        <text class="noise-arrow" :class="{ 'active': isPlayingNoise }">›</text>
      </view>

      <!-- 开始专注按钮 -->
      <view class="action-section">
        <view class="start-btn" @tap="startFocus">
          <text class="start-btn-text">开始专注</text>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background-color: #FFFFFF;
  display: flex;
  flex-direction: column;
}

/* 顶部导航栏 */
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  padding-top: 44px;
  background-color: #FFFFFF;
}

.nav-back {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-icon {
  font-size: 28px;
  color: #333333;
  font-weight: 300;
}

.nav-title {
  font-size: 17px;
  font-weight: 600;
  color: #333333;
}

.nav-more {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-dots {
  font-size: 20px;
  color: #333333;
  font-weight: bold;
  letter-spacing: 2px;
}

/* 主要内容 */
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 24px 40px;
}

/* 插图区域 */
.illustration-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 24px;
}

.illustration-circle {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: linear-gradient(135deg, #00C48C 0%, #00A884 100%);
  padding: 8px;
  box-shadow: 0 8px 32px rgba(0, 196, 140, 0.3);
}

.illustration-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: #FFFFFF;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tree-svg {
  width: 180px;
  height: 180px;
}

/* 成长中标签 */
.status-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: #FFFFFF;
  border: 1px solid #E8F5E8;
  border-radius: 16px;
  padding: 6px 12px;
  margin-top: -16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.status-icon {
  font-size: 14px;
}

.status-text {
  font-size: 13px;
  color: #00C48C;
  font-weight: 500;
}

/* 计时器区域 */
.timer-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 32px;
}

.timer-display {
  font-size: 56px;
  font-weight: 700;
  color: #333333;
  letter-spacing: -2px;
  margin-bottom: 12px;
}

.task-info {
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: #F5F7FA;
  padding: 8px 16px;
  border-radius: 20px;
}

.task-label {
  font-size: 14px;
  color: #888888;
}

.task-name {
  font-size: 14px;
  color: #333333;
  font-weight: 500;
}

/* 白噪音区域 */
.white-noise-section {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: #FFFFFF;
  border: 1px solid #F0F0F0;
  border-radius: 12px;
  padding: 12px 16px;
  margin-bottom: 24px;
}

.noise-icon {
  width: 36px;
  height: 36px;
  background-color: #E8F5E8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.music-icon {
  font-size: 18px;
  color: #00C48C;
}

.noise-info {
  flex: 1;
}

.noise-label {
  font-size: 15px;
  color: #333333;
  font-weight: 500;
}

.noise-arrow {
  font-size: 20px;
  color: #CCCCCC;
}

/* 白噪音激活状态 */
.white-noise-section.active {
  border-color: #00C48C;
  background-color: #F0FFF4;
}

.noise-icon.active {
  background-color: #00C48C;
}

.music-icon.active {
  color: #FFFFFF;
}

.noise-label.active {
  color: #00C48C;
  font-weight: 600;
}

.noise-arrow.active {
  color: #00C48C;
}

/* 按钮区域 */
.action-section {
  width: 100%;
  margin-top: auto;
}

.start-btn {
  width: 100%;
  height: 52px;
  background-color: #00C48C;
  border-radius: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0, 196, 140, 0.3);
}

.start-btn-text {
  font-size: 17px;
  font-weight: 600;
  color: #FFFFFF;
}
</style>
