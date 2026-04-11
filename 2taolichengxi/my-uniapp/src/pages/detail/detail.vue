<script setup>
function goBack() {
  uni.navigateBack()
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
  uni.switchTab({
    url: '/pages/orchard/orchard',
  })
}

function startFocus() {
  uni.navigateTo({
    url: '/pages/focus/focus',
  })
}
</script>

<template>
  <view class="page">
    <view class="topbar">
      <button class="nav-btn" @tap="goBack">
        <svg class="nav-icon" viewBox="0 0 24 24" fill="none">
          <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <text class="topbar-title">习惯详情</text>
      <view class="topbar-more" @tap="showMore">
        <view class="topbar-dot"></view>
        <view class="topbar-dot"></view>
        <view class="topbar-dot"></view>
      </view>
    </view>

    <view class="content">
      <view class="card hero-card">
        <view class="hero-icon-wrap">
          <svg class="hero-icon" viewBox="0 0 64 64">
            <path d="M33 18c1-5 4-8 9-9 1 4 0 7-2 10" fill="#22C55E" />
            <path d="M31 19c-4-5-9-7-15-6 2 5 6 8 11 9" fill="#10B981" />
            <path d="M32 22c9 0 18 7 18 17s-8 17-18 17-18-7-18-17 9-17 18-17z" fill="#FF8A34" />
          </svg>
        </view>
        <view class="hero-texts">
          <text class="hero-title">语文素养</text>
          <text class="hero-subtitle">累计专注 23 小时</text>
        </view>
      </view>

      <view class="card">
        <text class="section-title">21天进度</text>
        <view class="progress-track">
          <view class="progress-fill"></view>
        </view>
        <text class="progress-caption">第 19 天 / 21 天</text>
      </view>

      <view class="card">
        <text class="section-title">里程碑</text>
        <view class="milestone-list">
          <view class="milestone-line"></view>

          <view class="milestone-item">
            <view class="milestone-dot milestone-dot-done">
              <svg class="check-icon" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </view>
            <text class="milestone-text milestone-text-done">第1天：种下种子</text>
          </view>

          <view class="milestone-item">
            <view class="milestone-dot milestone-dot-done">
              <svg class="check-icon" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </view>
            <text class="milestone-text milestone-text-done">第3天：发芽</text>
          </view>

          <view class="milestone-item">
            <view class="milestone-dot milestone-dot-done">
              <svg class="check-icon" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </view>
            <text class="milestone-text milestone-text-done">第7天：幼苗</text>
          </view>

          <view class="milestone-item">
            <view class="milestone-dot milestone-dot-done">
              <svg class="check-icon" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </view>
            <text class="milestone-text milestone-text-done">第14天：小树</text>
          </view>

          <view class="milestone-item">
            <view class="milestone-dot milestone-dot-pending">
              <view class="milestone-dot-inner"></view>
            </view>
            <text class="milestone-text milestone-text-pending">第21天：开花结果</text>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="record-head">
          <text class="section-title">专注记录</text>
          <text class="record-more" @tap="viewMoreRecords">查看更多</text>
        </view>

        <view class="record-list">
          <view class="record-item">
            <text class="record-date">3月25日</text>
            <text class="record-center record-empty">未打卡</text>
            <view class="record-end">
              <button class="repair-btn" @tap="signIn">补签</button>
            </view>
          </view>

          <view class="record-item">
            <text class="record-date">3月24日</text>
            <text class="record-center record-main">背诵第5课</text>
            <text class="record-time">25分钟</text>
          </view>

          <view class="record-item">
            <text class="record-date">3月23日</text>
            <text class="record-center record-main">默写生字</text>
            <text class="record-time">20分钟</text>
          </view>
        </view>
      </view>

      <view class="bottom-actions">
        <button class="action-btn action-btn-plain" @tap="returnToOrchard">返回果园</button>
        <button class="action-btn action-btn-accent" @tap="startFocus">开始专注</button>
      </view>
    </view>
  </view>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: #f5f7fa;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  padding: 96rpx 40rpx 32rpx;
  background: #fff;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.02);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-btn {
  width: 72rpx;
  height: 72rpx;
  padding: 0;
  border-radius: 50%;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #333;
}

.nav-btn::after,
.repair-btn::after,
.action-btn::after {
  border: none;
}

.nav-icon {
  width: 36rpx;
  height: 36rpx;
}

.topbar-title {
  font-size: 34rpx;
  font-weight: 700;
  color: #333;
  letter-spacing: 2rpx;
}

.topbar-more {
  width: 72rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6rpx;
}

.topbar-dot {
  width: 8rpx;
  height: 8rpx;
  border-radius: 50%;
  background: #333;
}

.content {
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.card {
  background: #fff;
  border-radius: 48rpx;
  padding: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.hero-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.hero-icon-wrap {
  width: 112rpx;
  height: 112rpx;
  border-radius: 32rpx;
  border: 2rpx solid #f3f4f6;
  background: #f9fafb;
  box-shadow: inset 0 6rpx 12rpx rgba(0, 0, 0, 0.04);
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-icon {
  width: 64rpx;
  height: 64rpx;
}

.hero-texts {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.hero-title {
  font-size: 40rpx;
  line-height: 1.15;
  font-weight: 900;
  color: #333;
  letter-spacing: 1rpx;
}

.hero-subtitle {
  margin-top: 10rpx;
  font-size: 22rpx;
  font-weight: 500;
  color: #888;
}

.section-title {
  display: block;
  margin-bottom: 28rpx;
  font-size: 28rpx;
  font-weight: 700;
  color: #333;
}

.progress-track {
  width: 100%;
  height: 20rpx;
  border-radius: 999rpx;
  background: #f3f4f6;
  overflow: hidden;
  margin-bottom: 18rpx;
}

.progress-fill {
  width: 90%;
  height: 100%;
  border-radius: 999rpx;
  background: #15803d;
  box-shadow: inset 0 -2rpx 4rpx rgba(0, 0, 0, 0.18);
}

.progress-caption {
  display: block;
  text-align: center;
  font-size: 22rpx;
  font-weight: 700;
  color: #888;
}

.milestone-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.milestone-line {
  position: absolute;
  left: 14rpx;
  top: 12rpx;
  bottom: 12rpx;
  width: 2rpx;
  background: #dcfce7;
}

.milestone-item {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 18rpx;
  background: #fff;
}

.milestone-dot {
  width: 32rpx;
  height: 32rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.milestone-dot-done {
  background: #dcfce7;
}

.milestone-dot-pending {
  background: #f9fafb;
  border: 2rpx solid #e5e7eb;
}

.milestone-dot-inner {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  background: #d1d5db;
}

.check-icon {
  width: 18rpx;
  height: 18rpx;
  color: #16a34a;
}

.milestone-text {
  font-size: 24rpx;
}

.milestone-text-done {
  color: #16a34a;
  font-weight: 700;
}

.milestone-text-pending {
  color: #9ca3af;
  font-weight: 500;
}

.record-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28rpx;
}

.record-head .section-title {
  margin-bottom: 0;
}

.record-more {
  font-size: 20rpx;
  font-weight: 700;
  color: #00c48c;
}

.record-list {
  display: flex;
  flex-direction: column;
  gap: 22rpx;
}

.record-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 20rpx;
  font-weight: 700;
}

.record-date,
.record-time {
  width: 120rpx;
  color: #888;
}

.record-center {
  flex: 1;
  text-align: center;
}

.record-empty {
  color: #d1d5db;
}

.record-main {
  color: #333;
}

.record-end {
  width: 120rpx;
  display: flex;
  justify-content: flex-end;
}

.repair-btn {
  height: 44rpx;
  padding: 0 18rpx;
  border-radius: 12rpx;
  border: 2rpx solid #fed7aa;
  background: #fff7ed;
  color: #f97316;
  font-size: 18rpx;
  font-weight: 700;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
}

.bottom-actions {
  display: flex;
  gap: 24rpx;
  margin-bottom: 16rpx;
}

.action-btn {
  flex: 1;
  height: 88rpx;
  border-radius: 32rpx;
  font-size: 28rpx;
  font-weight: 700;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.action-btn-plain {
  border: 2rpx solid #e5e7eb;
  background: #fff;
  color: #00c48c;
}

.action-btn-accent {
  border: 2rpx solid #00c48c;
  background: #fff;
  color: #00c48c;
}
</style>
