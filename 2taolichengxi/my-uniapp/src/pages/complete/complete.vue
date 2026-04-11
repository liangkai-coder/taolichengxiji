<script setup>
// 空函数占位
function continueHabit() {
  console.log('continueHabit')
  uni.switchTab({
    url: '/pages/orchard/orchard'
  })
}

function plantNewTree() {
  console.log('plantNewTree')
  uni.navigateTo({
    url: '/pages/create/create'
  })
}
</script>

<template>
  <view class="page">
    <view class="card">
      <view class="tree-icon">
        <text class="tree-emoji animate-bounce">🌳</text>
        <view class="star-icon animate-pulse">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        </view>
      </view>
      <text class="title">专注完成！</text>
      <view class="achievement-card">
        <view class="achievement-title">
          <text>🎉</text>
          <text>21天养成达成！</text>
          <text>🎉</text>
        </view>
        <text class="achievement-desc">恭喜你，【<text class="habit-name">语文素养</text>】已开花结果！</text>
      </view>
      
      <view class="stats-card">
        <view class="stat-item">
          <text class="stat-label">本次获得</text>
          <text class="stat-value"><text class="stat-number">+1</text> 滴水</text>
        </view>
        <view class="stat-item">
          <text class="stat-label">累计时长</text>
          <text class="stat-value"><text class="stat-number">40</text> h</text>
        </view>
        <view class="stat-item">
          <text class="stat-label">当前阶段</text>
          <text class="stat-value">硕果累累</text>
        </view>
      </view>
    </view>
    
    <view class="button-container">
      <view class="primary-button" @click="continueHabit">
        <text class="button-text">继续巩固此习惯</text>
        <text class="button-subtext">升级</text>
      </view>
      <view class="secondary-button" @click="plantNewTree">
        <text class="button-text secondary">种下一棵新树</text>
        <text class="button-subtext secondary">成长加速</text>
      </view>
    </view>
  </view>
</template>

<style>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 40rpx;
  box-sizing: border-box;
  background: linear-gradient(to bottom, #e0f7fa, #ffffff);
}

.card {
  width: 100%;
  background: #fff;
  border-radius: 30rpx;
  padding: 40rpx;
  box-shadow: 0 10rpx 30rpx rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.tree-icon {
  width: 280rpx;
  height: 280rpx;
  border-radius: 50%;
  background-image: linear-gradient(to bottom right, #FEF3C7, #FEE2E2);
  box-shadow: 0 0 30px rgba(255,209,59,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 40rpx;
  position: relative;
  border: 4rpx solid #fff;
}

.tree-emoji {
  font-size: 140rpx;
  position: relative;
  z-index: 10;
}

.star-icon {
  position: absolute;
  top: -20rpx;
  right: -20rpx;
  width: 80rpx;
  height: 80rpx;
  color: #FFD13B;
  display: flex;
  align-items: center;
  justify-content: center;
}

.title {
  font-size: 48rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 40rpx;
}

.achievement-card {
  width: 100%;
  padding: 40rpx;
  background-image: linear-gradient(to right, #E5F9F4, #D1FAE5, #FEF3C7);
  border-radius: 20rpx;
  margin-bottom: 40rpx;
  position: relative;
  overflow: hidden;
  border: 1rpx solid #fff;
  box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.05);
}

.achievement-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20rpx;
  color: #059669;
}

.achievement-desc {
  font-size: 24rpx;
  font-weight: bold;
  color: #777777;
}

.habit-name {
  color: #00C48C;
  font-size: 28rpx;
}

.stats-card {
  width: 100%;
  background: #fff;
  border-radius: 20rpx;
  padding: 20rpx;
  box-shadow: 0 4rpx 15rpx rgba(0,0,0,0.04);
  border: 1rpx solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 10rpx;
  background: #f9fafb;
  border-radius: 15rpx;
  margin: 0 5rpx;
}

.stat-label {
  font-size: 22rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
  color: rgba(22,163,74,0.7);
}

.stat-value {
  font-size: 24rpx;
  font-weight: bold;
  color: #059669;
}

.stat-number {
  font-size: 36rpx;
}

.button-container {
  width: 90%;
  margin-top: 60rpx;
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.primary-button {
  width: 100%;
  height: 90rpx;
  border-radius: 45rpx;
  background: #00C48C;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 5rpx 15rpx rgba(0,196,140,0.3);
  transition: all 0.3s ease;
  cursor: pointer;
}

.primary-button:active {
  transform: scale(0.98);
}

.secondary-button {
  width: 100%;
  height: 90rpx;
  border-radius: 45rpx;
  background: #fff;
  color: #00C48C;
  border: 2rpx solid #00C48C;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  cursor: pointer;
}

.secondary-button:active {
  transform: scale(0.98);
}

.button-text {
  font-size: 34rpx;
  font-weight: bold;
  margin-bottom: 5rpx;
}

.button-text.secondary {
  color: #00C48C;
}

.button-subtext {
  font-size: 20rpx;
  color: rgba(255,255,255,0.9);
}

.button-subtext.secondary {
  color: rgba(0,196,140,0.8);
  font-weight: 500;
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
</style>