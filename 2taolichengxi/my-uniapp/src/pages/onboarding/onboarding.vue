<script setup>
import { ref } from 'vue'

const habitName = ref('')
const currentType = ref('tree')
const selectedTree = ref('peach')
const selectedPet = ref('dog')

function switchObCompanionType(type) {
  console.log('switchObCompanionType', type)
  currentType.value = type
}

function selectObCompanion(companion) {
  console.log('selectObCompanion', companion)
  if (currentType.value === 'tree') {
    selectedTree.value = companion
  } else {
    selectedPet.value = companion
  }
}

function startFirstFocus() {
  console.log('startFirstFocus')
  uni.navigateTo({
    url: '/pages/focus/focus'
  })
}
</script>

<template>
  <view class="page">
    <view class="page-bg">
      <view class="bg-circle-1"></view>
      <view class="bg-circle-2"></view>
    </view>

    <view class="page-content">
      <text class="main-title">欢迎来到桃李蹊园</text>
      <text class="sub-title">种一棵树，养一只宠，成一个习惯</text>

      <view class="illustration">
        <image v-if="currentType === 'tree'" :src="'/static/images/tree-' + selectedTree + '.svg'" mode="aspectFit" class="illustration-img"/>
        <image v-else :src="'/static/images/pet-' + selectedPet + '.svg'" mode="aspectFit" class="illustration-img"/>
      </view>

      <view class="form-card">
        <view class="form-item">
          <label class="form-label">给习惯起个名字</label>
          <input type="text" v-model="habitName" placeholder="例如：语文素养 / 每日阅读" class="form-input">
        </view>

        <view class="form-item">
          <label class="form-label">与谁同行？</label>
          <view class="type-buttons">
            <view class="type-btn" :class="{ 'active': currentType === 'tree' }" @tap="switchObCompanionType('tree')">
              <text>🌳</text>
              <text class="type-text">树</text>
            </view>
            <view class="type-btn" :class="{ 'active': currentType === 'pet' }" @tap="switchObCompanionType('pet')">
              <text>🐰</text>
              <text class="type-text">宠</text>
            </view>
          </view>

          <view class="companion-buttons" v-if="currentType === 'tree'">
            <view class="companion-btn" :class="{ 'active': selectedTree === 'peach' }" @tap="selectObCompanion('peach')">
              <text class="companion-icon">🍑</text>
              <text class="companion-text">桃树</text>
            </view>
            <view class="companion-btn" :class="{ 'active': selectedTree === 'pear' }" @tap="selectObCompanion('pear')">
              <text class="companion-icon">🍐</text>
              <text class="companion-text">李树</text>
            </view>
            <view class="companion-btn" :class="{ 'active': selectedTree === 'apple' }" @tap="selectObCompanion('apple')">
              <text class="companion-icon">🍎</text>
              <text class="companion-text">苹果树</text>
            </view>
          </view>

          <view class="companion-buttons" v-if="currentType === 'pet'">
            <view class="companion-btn" :class="{ 'active': selectedPet === 'dog' }" @tap="selectObCompanion('dog')">
              <text class="companion-icon">🐶</text>
              <text class="companion-text">狗</text>
            </view>
            <view class="companion-btn" :class="{ 'active': selectedPet === 'rabbit' }" @tap="selectObCompanion('rabbit')">
              <text class="companion-icon">🐰</text>
              <text class="companion-text">兔</text>
            </view>
            <view class="companion-btn" :class="{ 'active': selectedPet === 'bird' }" @tap="selectObCompanion('bird')">
              <text class="companion-icon">🐦</text>
              <text class="companion-text">鹦鹉</text>
            </view>
          </view>
        </view>

        <view class="start-btn" @tap="startFirstFocus">
          <text class="start-btn-text">浇水并开始</text>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(to bottom, #E5F9F4, #ffffff);
  position: relative;
  overflow: hidden;
}

.page-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;
}

.bg-circle-1 {
  position: absolute;
  top: -40px;
  right: -40px;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background-color: rgba(255, 209, 59, 0.2);
  filter: blur(40px);
}

.bg-circle-2 {
  position: absolute;
  top: 160px;
  left: -40px;
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background-color: rgba(0, 196, 140, 0.2);
  filter: blur(24px);
}

.page-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 24px 128px;
}

.main-title {
  font-size: 28px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 8px;
  margin-top: 16px;
}

.sub-title {
  font-size: 14px;
  color: #888888;
  margin-bottom: 32px;
}

.illustration {
  width: 256px;
  height: 256px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(8px);
  border: 4px solid #ffffff;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
  overflow: hidden;
}

.illustration-img {
  width: 200px;
  height: 200px;
}

.form-card {
  width: 100%;
  background-color: #ffffff;
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.form-item {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 8px;
  text-align: left;
}

.form-input {
  width: 100%;
  height: 48px;
  background-color: #F5F7FA;
  border-radius: 12px;
  padding: 0 16px;
  font-size: 14px;
  color: #333333;
  border: 2px solid transparent;
  box-sizing: border-box;
}

.form-input::placeholder {
  color: #888888;
}

.type-buttons {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.type-btn {
  flex: 1;
  height: 48px;
  background-color: #F5F7FA;
  border-radius: 12px;
  border: 2px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.type-btn.active {
  background-color: #E5F9F4;
  border-color: #00C48C;
}

.type-text {
  font-size: 16px;
  font-weight: bold;
  color: #888888;
}

.type-btn.active .type-text {
  color: #00C48C;
}

.companion-buttons {
  display: flex;
  gap: 8px;
}

.companion-btn {
  flex: 1;
  height: 64px;
  background-color: #F5F7FA;
  border-radius: 12px;
  border: 2px solid transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: all 0.3s ease;
}

.companion-btn.active {
  background-color: #E5F9F4;
  border-color: #00C48C;
}

.companion-icon {
  font-size: 20px;
}

.companion-text {
  font-size: 12px;
  font-weight: bold;
  color: #888888;
}

.companion-btn.active .companion-text {
  color: #00C48C;
}

.start-btn {
  width: 100%;
  height: 56px;
  background-color: #FFD13B;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(255, 209, 59, 0.3);
  margin-top: 24px;
}

.start-btn-text {
  font-size: 18px;
  font-weight: bold;
  color: #333333;
}
</style>
