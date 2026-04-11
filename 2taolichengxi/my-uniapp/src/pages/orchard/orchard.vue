<script setup>
import { ref } from 'vue'

const currentView = ref('card')
const currentActionHabit = ref('')
const currentActionColor = ref('green')
const showActionMenu = ref(false)

const habits = [
  {
    key: 'language',
    name: '语文素养',
    stage: '幼苗期',
    stageClass: 'green',
    status: '可补卡',
    dayLabel: '第3天',
    progressText: '3/21',
    progress: '15%',
    fruitClass: 'orange',
    progressClass: 'green',
  },
  {
    key: 'english',
    name: '英语听力',
    stage: '结果期',
    stageClass: 'orange',
    status: '可补卡',
    dayLabel: '第20天',
    progressText: '20/21',
    progress: '95%',
    fruitClass: 'red',
    progressClass: 'yellow',
  },
]

function share() {
  console.log('share')
}

function switchView(type) {
  currentView.value = type
}

function viewHabitDetail(habit) {
  console.log('viewHabitDetail', habit)
  uni.navigateTo({
    url: '/pages/detail/detail',
  })
}

function addNewHabit() {
  uni.navigateTo({
    url: '/pages/create/create',
  })
}

function openActionMenu(habit) {
  currentActionHabit.value = habit.name
  currentActionColor.value = habit.progressClass
  showActionMenu.value = true
}

function closeActionMenu() {
  showActionMenu.value = false
}

function editHabit() {
  closeActionMenu()
  uni.navigateTo({
    url: '/pages/create/create',
  })
}
</script>

<template>
  <view class="page">
    <view class="header-bg">
      <view class="header-content">
        <view class="greeting">
          <text class="greeting-text">早安，小探险家！</text>
          <text class="subtext">今天有 2 个习惯待打卡</text>
        </view>
        <view class="header-actions">
          <view class="coin-container">
            <view class="coin-dot"></view>
            <text class="coin-count">120</text>
          </view>
          <button class="share-button" @tap="share">
            <svg class="share-icon" viewBox="0 0 24 24" fill="none">
              <circle cx="18" cy="5" r="2.5" stroke="currentColor" stroke-width="1.8" />
              <circle cx="6" cy="12" r="2.5" stroke="currentColor" stroke-width="1.8" />
              <circle cx="18" cy="19" r="2.5" stroke="currentColor" stroke-width="1.8" />
              <path d="M8.2 11l7-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path d="M8.2 13l7 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
            <text>分享</text>
          </button>
        </view>
      </view>
    </view>

    <view class="stats-card">
      <view class="stat-item">
        <text class="stat-label">累计专注</text>
        <view class="stat-value">
          <text class="stat-number green">42</text>
          <text class="stat-unit">小时</text>
        </view>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <text class="stat-label">收获果实</text>
        <view class="stat-value">
          <text class="stat-number">15</text>
          <text class="stat-unit">颗</text>
        </view>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <text class="stat-label">21天徽章</text>
        <view class="stat-value">
          <text class="stat-number yellow">2</text>
          <text class="stat-unit">枚</text>
        </view>
      </view>
    </view>

    <view class="section-header">
      <text class="section-title">我的果园</text>
      <view class="view-switcher">
        <button class="switch-button" :class="{ active: currentView === 'card' }" @tap="switchView('card')">卡片</button>
        <button class="switch-button" :class="{ active: currentView === 'panorama' }" @tap="switchView('panorama')">全景</button>
      </view>
    </view>

    <view class="habit-list">
      <view v-if="currentView === 'card'" class="card-grid">
        <view
          v-for="habit in habits"
          :key="habit.key"
          class="habit-card"
          :class="[habit.stageClass === 'orange' ? 'habit-card-yellow' : 'habit-card-green']"
          @tap="viewHabitDetail(habit.name)"
        >
          <view class="habit-top-line" :class="habit.stageClass === 'orange' ? 'line-yellow' : 'line-green'"></view>
          <view class="habit-stage" :class="habit.stageClass === 'orange' ? 'stage-orange' : 'stage-green'">
            {{ habit.stage }}
          </view>
          <view class="habit-status">{{ habit.status }}</view>
          <view class="more-button" @tap.stop="openActionMenu(habit)">
            <view class="menu-line"></view>
            <view class="menu-line"></view>
            <view class="menu-line"></view>
          </view>

          <view class="habit-icon-wrap" :class="habit.fruitClass === 'red' ? 'fruit-wrap-yellow' : 'fruit-wrap-green'">
            <svg v-if="habit.fruitClass === 'orange'" class="fruit-icon" viewBox="0 0 64 64">
              <path d="M33 18c1-5 4-8 9-9 1 4 0 7-2 10" fill="#22C55E" />
              <path d="M31 19c-4-5-9-7-15-6 2 5 6 8 11 9" fill="#10B981" />
              <path d="M32 22c9 0 18 7 18 17s-8 17-18 17-18-7-18-17 9-17 18-17z" fill="#FF8A34" />
            </svg>
            <svg v-else class="fruit-icon" viewBox="0 0 64 64">
              <path d="M33 18c1-5 4-8 9-9 1 4 0 7-2 10" fill="#22C55E" />
              <path d="M31 19c-4-5-9-7-15-6 2 5 6 8 11 9" fill="#10B981" />
              <path d="M24 23c4 0 7 2 8 5 1-3 4-5 8-5 7 0 13 6 13 14 0 9-7 17-21 17S11 46 11 37c0-8 6-14 13-14z" fill="#FF3B30" />
            </svg>
          </view>

          <text class="habit-name">{{ habit.name }}</text>

          <view class="habit-progress">
            <view class="progress-info">
              <text>{{ habit.dayLabel }}</text>
              <text :class="habit.progressClass === 'yellow' ? 'progress-text-yellow' : ''">{{ habit.progressText }}</text>
            </view>
            <view class="progress-bar">
              <view
                class="progress-fill"
                :class="habit.progressClass === 'yellow' ? 'fill-yellow' : 'fill-green'"
                :style="{ width: habit.progress }"
              ></view>
            </view>
          </view>
        </view>

        <view class="habit-card add-card" @tap="addNewHabit">
          <view class="add-icon">
            <svg class="add-icon-svg" viewBox="0 0 24 24" fill="none">
              <path d="M12 6v12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path d="M6 12h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </view>
          <text class="add-text">种新树</text>
        </view>
      </view>

      <view v-else class="panorama-view">
        <view class="panorama-container">
          <image src="https://img.yzcdn.cn/vant/apple-1.jpg" mode="aspectFit" class="panorama-image" />
        </view>
      </view>
    </view>

    <button class="add-button" @tap="addNewHabit">
      <svg class="float-icon" viewBox="0 0 24 24" fill="none">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="8" y="2.5" width="8" height="4" rx="1" stroke="currentColor" stroke-width="1.8" />
        <path d="M12 11v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        <path d="M9 14h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      </svg>
    </button>

    <view v-if="showActionMenu" class="action-menu" @tap="closeActionMenu">
      <view class="action-menu-content" @tap.stop>
        <view class="action-menu-header">
          <view class="action-menu-title">
            <view class="action-habit-icon" :class="currentActionColor === 'yellow' ? 'fruit-wrap-yellow' : 'fruit-wrap-green'">
              <svg v-if="currentActionColor !== 'yellow'" class="action-fruit-icon" viewBox="0 0 64 64">
                <path d="M33 18c1-5 4-8 9-9 1 4 0 7-2 10" fill="#22C55E" />
                <path d="M31 19c-4-5-9-7-15-6 2 5 6 8 11 9" fill="#10B981" />
                <path d="M32 22c9 0 18 7 18 17s-8 17-18 17-18-7-18-17 9-17 18-17z" fill="#FF8A34" />
              </svg>
              <svg v-else class="action-fruit-icon" viewBox="0 0 64 64">
                <path d="M33 18c1-5 4-8 9-9 1 4 0 7-2 10" fill="#22C55E" />
                <path d="M31 19c-4-5-9-7-15-6 2 5 6 8 11 9" fill="#10B981" />
                <path d="M24 23c4 0 7 2 8 5 1-3 4-5 8-5 7 0 13 6 13 14 0 9-7 17-21 17S11 46 11 37c0-8 6-14 13-14z" fill="#FF3B30" />
              </svg>
            </view>
            <text class="action-habit-name">{{ currentActionHabit }}</text>
          </view>
          <button class="close-button" @tap="closeActionMenu">
            <text class="close-text">×</text>
          </button>
        </view>

        <view class="action-buttons">
          <button class="action-button primary" @tap="viewHabitDetail(currentActionHabit); closeActionMenu()">
            <svg class="action-icon" viewBox="0 0 24 24" fill="none">
              <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
              <path d="M14 3v6h6" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
              <path d="M8 13h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path d="M8 17h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
            <text>习惯详情</text>
          </button>
          <button class="action-button secondary" @tap="editHabit">
            <svg class="action-icon" viewBox="0 0 24 24" fill="none">
              <path d="M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17v3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
            </svg>
            <text>编辑习惯</text>
          </button>
          <button class="action-button danger" @tap="closeActionMenu">
            <svg class="action-icon" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path d="M7 7v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V7" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
              <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
            </svg>
            <text>删除此习惯</text>
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 140rpx;
}

.header-bg {
  position: relative;
  padding: 112rpx 48rpx 128rpx;
  border-bottom-left-radius: 80rpx;
  border-bottom-right-radius: 80rpx;
  background: linear-gradient(135deg, #34d399 0%, #14b8a6 100%);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.05);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24rpx;
}

.greeting {
  flex: 1;
  color: #fff;
}

.greeting-text {
  display: block;
  margin-bottom: 12rpx;
  font-size: 52rpx;
  line-height: 1.15;
  font-weight: 700;
}

.subtext {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.88);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.coin-container,
.share-button {
  height: 68rpx;
  padding: 0 24rpx;
  border-radius: 999rpx;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  color: #fff;
  font-size: 26rpx;
  font-weight: 700;
}

.coin-dot {
  width: 18rpx;
  height: 18rpx;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #ffe89f 0%, #ffc938 65%, #f59e0b 100%);
  box-shadow: 0 0 0 4rpx rgba(255, 209, 59, 0.16);
}

.coin-count {
  line-height: 1;
}

.share-button::after,
.switch-button::after,
.more-button::after,
.add-button::after,
.close-button::after,
.action-button::after {
  border: none;
}

.share-icon {
  width: 28rpx;
  height: 28rpx;
}

.stats-card {
  position: relative;
  z-index: 2;
  margin: -64rpx 48rpx 0;
  padding: 28rpx 24rpx;
  background: #fff;
  border-radius: 32rpx;
  box-shadow: 0 8rpx 30rpx rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-label {
  display: block;
  margin-bottom: 8rpx;
  font-size: 20rpx;
  color: #888;
}

.stat-value {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 8rpx;
}

.stat-number {
  font-size: 42rpx;
  font-weight: 700;
  color: #333;
}

.stat-number.green {
  color: #00c48c;
}

.stat-number.yellow {
  color: #ffb800;
}

.stat-unit {
  font-size: 24rpx;
  color: #555;
}

.stat-divider {
  width: 2rpx;
  height: 64rpx;
  background: #f0f0f0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 44rpx 40rpx 28rpx;
}

.section-title {
  font-size: 42rpx;
  font-weight: 700;
  color: #333;
}

.view-switcher {
  padding: 6rpx;
  border-radius: 24rpx;
  background: rgba(229, 231, 235, 0.5);
  display: flex;
  align-items: center;
}

.switch-button {
  min-width: 74rpx;
  height: 52rpx;
  padding: 0 22rpx;
  border-radius: 18rpx;
  background: transparent;
  color: #9ca3af;
  font-size: 22rpx;
  font-weight: 700;
  line-height: 52rpx;
}

.switch-button.active {
  background: #fff;
  color: #333;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.06);
}

.habit-list {
  padding: 0 40rpx;
}

.card-grid {
  overflow: hidden;
}

.habit-card {
  position: relative;
  float: left;
  overflow: hidden;
  width: 308rpx;
  margin-right: 14rpx;
  margin-bottom: 24rpx;
  min-height: 340rpx;
  padding: 52rpx 24rpx 24rpx;
  border-radius: 32rpx;
  background: #fff;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
}

.habit-card:nth-child(2n) {
  margin-right: 0;
}

.habit-card-green {
  border: 2rpx solid transparent;
}

.habit-card-yellow {
  border: 2rpx solid rgba(255, 209, 59, 0.28);
}

.habit-top-line {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 8rpx;
}

.line-green {
  background: #00c48c;
}

.line-yellow {
  background: #ffd13b;
}

.habit-stage {
  position: absolute;
  top: 12rpx;
  left: 0;
  z-index: 2;
  height: 36rpx;
  padding: 0 14rpx;
  border-bottom-right-radius: 16rpx;
  display: flex;
  align-items: center;
  font-size: 18rpx;
  font-weight: 700;
}

.stage-green {
  background: #e5f9f4;
  color: #00c48c;
}

.stage-orange {
  background: #ffedd5;
  color: #fb923c;
}

.habit-status {
  position: absolute;
  top: 12rpx;
  left: 96rpx;
  z-index: 2;
  height: 36rpx;
  padding: 0 16rpx;
  border-radius: 999rpx;
  border: 2rpx solid #fed7aa;
  background: #fff7ed;
  color: #f97316;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18rpx;
  font-weight: 700;
  line-height: 1;
}

.more-button {
  position: absolute;
  top: 12rpx;
  right: 14rpx;
  z-index: 2;
  width: 44rpx;
  height: 44rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5rpx;
  background: transparent;
}

.menu-line {
  width: 20rpx;
  height: 4rpx;
  border-radius: 999rpx;
  background: #111827;
}

.habit-icon-wrap {
  width: 128rpx;
  height: 128rpx;
  margin: 26rpx 0 18rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fruit-wrap-green {
  background: #f5f7fa;
}

.fruit-wrap-yellow {
  background: #fefce8;
}

.fruit-icon {
  width: 74rpx;
  height: 74rpx;
}

.habit-name {
  margin-bottom: 18rpx;
  font-size: 30rpx;
  font-weight: 700;
  color: #333;
  text-align: center;
  line-height: 1.2;
}

.habit-progress {
  width: 100%;
  margin-top: auto;
}

.progress-info {
  margin-bottom: 10rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 20rpx;
  color: #888;
}

.progress-text-yellow {
  color: #ffb800;
}

.progress-bar {
  width: 100%;
  height: 10rpx;
  border-radius: 999rpx;
  background: #f5f7fa;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 999rpx;
}

.fill-green {
  background: #00c48c;
}

.fill-yellow {
  background: #ffd13b;
}

.add-card {
  display: flex;
  min-height: 340rpx;
  border: 2rpx dashed #e5e7eb;
  box-shadow: none;
  justify-content: center;
}

.add-icon {
  width: 96rpx;
  height: 96rpx;
  margin-bottom: 18rpx;
  border-radius: 50%;
  background: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
}

.add-icon-svg {
  width: 42rpx;
  height: 42rpx;
}

.add-text {
  font-size: 28rpx;
  font-weight: 700;
  color: #9ca3af;
}

.panorama-view {
  padding-top: 8rpx;
}

.panorama-container {
  background: #fff;
  border-radius: 32rpx;
  padding: 24rpx;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.05);
}

.panorama-image {
  width: 100%;
  height: 420rpx;
}

.add-button {
  position: fixed;
  right: 36rpx;
  bottom: 110rpx;
  z-index: 30;
  width: 92rpx;
  height: 92rpx;
  padding: 0;
  border-radius: 50%;
  background: linear-gradient(90deg, #00c48c 0%, #4ade80 100%);
  box-shadow: 0 12rpx 32rpx rgba(0, 196, 140, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.float-icon {
  width: 42rpx;
  height: 42rpx;
}

.action-menu {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 50;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: flex-end;
}

.action-menu-content {
  width: 100%;
  padding: 40rpx 40rpx 84rpx;
  border-top-left-radius: 36rpx;
  border-top-right-radius: 36rpx;
  background: #fff;
}

.action-menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 36rpx;
  padding-right: 8rpx;
}

.action-menu-title {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.action-habit-icon {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-fruit-icon {
  width: 42rpx;
  height: 42rpx;
}

.action-habit-name {
  font-size: 32rpx;
  font-weight: 700;
  color: #333;
}

.close-button {
  width: 72rpx;
  height: 72rpx;
  padding: 0;
  margin-right: -6rpx;
  border-radius: 50%;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
}

.close-text {
  font-size: 40rpx;
  line-height: 1;
  font-weight: 400;
}

.close-icon,
.action-icon {
  width: 32rpx;
  height: 32rpx;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
}

.action-button {
  width: 100%;
  height: 96rpx;
  padding: 0 28rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  gap: 18rpx;
  font-size: 28rpx;
  font-weight: 700;
}

.action-button.primary {
  background: #00c48c;
  color: #fff;
}

.action-button.secondary {
  border: 2rpx solid #00c48c;
  background: #fff;
  color: #00c48c;
}

.action-button.danger {
  border: 2rpx solid #fecaca;
  background: #fef2f2;
  color: #ef4444;
}
</style>
