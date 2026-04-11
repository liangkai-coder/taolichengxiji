<script setup>
import { ref, computed } from 'vue'

// 状态管理
const habitTitle = ref('')
const habitNote = ref('')
const selectedCompanionType = ref('tree')
const selectedCompanion = ref('peach')
const habitType = ref('focus')
const focusDuration = ref(25)
const freqType = ref('cycle')
const checkinMode = ref('loose')
const reminders = ref(['08:30'])

// 计算属性
const currentCompanionOptions = computed(() => {
  return selectedCompanionType.value === 'tree' ? ['peach', 'plum', 'apple'] : ['dog', 'rabbit', 'parrot']
})

const companionLabels = {
  peach: '桃树',
  plum: '李树',
  apple: '苹果树',
  dog: '狗',
  rabbit: '兔',
  parrot: '鹦鹉'
}

// 方法
function goBack() {
  uni.navigateBack()
}

function saveHabit() {
  console.log('保存习惯')
  // 这里可以添加保存逻辑
}

function switchCompanionType(type) {
  selectedCompanionType.value = type
  selectedCompanion.value = type === 'tree' ? 'peach' : 'dog'
}

function selectCompanion(companion) {
  selectedCompanion.value = companion
}

function toggleHabitType(type) {
  habitType.value = type
}

function selectFreqType(type) {
  freqType.value = type
}

function setCheckinMode(mode) {
  checkinMode.value = mode
}

function addReminder() {
  // 这里可以添加时间选择逻辑
  reminders.value.push('12:00')
}

function removeReminder(index) {
  reminders.value.splice(index, 1)
}

function startFocus() {
  uni.navigateTo({
    url: '/pages/focus/focus'
  })
}
</script>

<template>
  <view class="create-page">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="nav-left" @tap="goBack">
        <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m15 18-6-6 6-6"/>
        </svg>
      </view>
      <text class="nav-title">创建习惯</text>
      <view class="nav-right" @tap="saveHabit">
        <text class="save-btn">保存</text>
      </view>
    </view>

    <!-- 主要内容区域 -->
    <view class="content">
      <!-- 习惯标题 -->
      <view class="form-card">
        <view class="form-header">
          <label class="form-label">习惯标题</label>
          <span class="form-hint">1-20字符</span>
        </view>
        <input type="text" v-model="habitTitle" placeholder="比如：语文素养" class="form-input">
      </view>

      <!-- 备注 -->
      <view class="form-card">
        <view class="form-header">
          <label class="form-label">备注（可选）</label>
        </view>
        <textarea v-model="habitNote" placeholder="记录习惯的细节，如'每天背诵课文、默写生字'" class="form-textarea"></textarea>
      </view>

      <!-- 与谁同行 -->
      <view class="form-card">
        <label class="form-label">与谁同行？</label>
        <view class="companion-type-buttons">
          <view class="companion-type-btn" :class="{ 'active': selectedCompanionType === 'tree' }" @tap="switchCompanionType('tree')">
            <svg class="companion-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
              <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
              <line x1="6" y1="1" x2="6" y2="4"/>
              <line x1="10" y1="1" x2="10" y2="4"/>
              <line x1="14" y1="1" x2="14" y2="4"/>
            </svg>
            <text class="companion-text">树</text>
          </view>
          <view class="companion-type-btn" :class="{ 'active': selectedCompanionType === 'pet' }" @tap="switchCompanionType('pet')">
            <svg class="companion-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
              <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
              <line x1="6" y1="1" x2="6" y2="4"/>
              <line x1="10" y1="1" x2="10" y2="4"/>
              <line x1="14" y1="1" x2="14" y2="4"/>
            </svg>
            <text class="companion-text">宠</text>
          </view>
        </view>
        
        <view class="companion-options" v-if="selectedCompanionType === 'tree'">
          <view class="companion-option" :class="{ 'active': selectedCompanion === 'peach' }" @tap="selectCompanion('peach')">
            <svg class="option-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              <path d="M12 8v4"/>
              <path d="M12 16h.01"/>
            </svg>
            <text class="option-text">桃树</text>
          </view>
          <view class="companion-option" :class="{ 'active': selectedCompanion === 'plum' }" @tap="selectCompanion('plum')">
            <svg class="option-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              <path d="M12 8v4"/>
              <path d="M12 16h.01"/>
            </svg>
            <text class="option-text">李树</text>
          </view>
          <view class="companion-option" :class="{ 'active': selectedCompanion === 'apple' }" @tap="selectCompanion('apple')">
            <svg class="option-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              <path d="M12 8v4"/>
              <path d="M12 16h.01"/>
            </svg>
            <text class="option-text">苹果树</text>
          </view>
        </view>
        
        <view class="companion-options" v-else>
          <view class="companion-option" :class="{ 'active': selectedCompanion === 'dog' }" @tap="selectCompanion('dog')">
            <svg class="option-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              <path d="M12 8v4"/>
              <path d="M12 16h.01"/>
            </svg>
            <text class="option-text">狗</text>
          </view>
          <view class="companion-option" :class="{ 'active': selectedCompanion === 'rabbit' }" @tap="selectCompanion('rabbit')">
            <svg class="option-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              <path d="M12 8v4"/>
              <path d="M12 16h.01"/>
            </svg>
            <text class="option-text">兔</text>
          </view>
          <view class="companion-option" :class="{ 'active': selectedCompanion === 'parrot' }" @tap="selectCompanion('parrot')">
            <svg class="option-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              <path d="M12 8v4"/>
              <path d="M12 16h.01"/>
            </svg>
            <text class="option-text">鹦鹉</text>
          </view>
        </view>
      </view>

      <!-- 养成预览 -->
      <view class="form-card">
        <label class="form-label">养成预览</label>
        <view class="preview-container">
          <view class="preview-item">
            <view class="preview-icon start">
              <svg class="preview-svg" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                <path d="M12 8v4"/>
                <path d="M12 16h.01"/>
              </svg>
            </view>
            <text class="preview-label start">小苗</text>
          </view>
          <view class="preview-arrow">
            <svg class="arrow-svg" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
            </svg>
          </view>
          <view class="preview-item">
            <view class="preview-icon end">
              <svg class="preview-svg" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                <line x1="6" y1="1" x2="6" y2="4"/>
                <line x1="10" y1="1" x2="10" y2="4"/>
                <line x1="14" y1="1" x2="14" y2="4"/>
              </svg>
            </view>
            <text class="preview-label end">大树</text>
          </view>
        </view>
        <text class="preview-desc">坚持21天，它就会长成这样</text>
      </view>

      <!-- 习惯类型 -->
      <view class="form-card">
        <label class="form-label">习惯类型</label>
        <view class="habit-type-buttons">
          <view class="habit-type-btn" :class="{ 'active': habitType === 'focus' }" @tap="toggleHabitType('focus')">
            <svg class="type-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
            </svg>
            <div class="type-content">
              <div class="type-title">专注型</div>
              <div class="type-desc">需要设定时长<br>专注计时</div>
            </div>
          </view>
          <view class="habit-type-btn" :class="{ 'active': habitType === 'instant' }" @tap="toggleHabitType('instant')">
            <svg class="type-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            <div class="type-content">
              <div class="type-title">即时型</div>
              <div class="type-desc">一键打卡<br>设定每日次数</div>
            </div>
          </view>
        </view>
      </view>

      <!-- 动态设置区域 -->
      <view class="form-card settings-card">
        <!-- 专注时长 -->
        <view class="setting-item" v-if="habitType === 'focus'">
          <span class="setting-label">专注时长</span>
          <view class="duration-input">
            <input type="number" v-model="focusDuration" min="1" max="60" class="duration-number">
            <span class="duration-unit">分钟</span>
            <svg class="edit-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </view>
        </view>

        <!-- 执行频次 -->
        <view class="setting-item">
          <span class="setting-label">执行频次</span>
          
          <!-- 按周期执行 -->
          <view class="freq-option" :class="{ 'active': freqType === 'cycle' }" @tap="selectFreqType('cycle')">
            <div class="freq-header">
              <div class="freq-radio" :class="{ 'active': freqType === 'cycle' }"></div>
              <span class="freq-text">按周期执行</span>
            </div>
            <div class="freq-content" :class="{ 'active': freqType === 'cycle' }">
              <span>每</span>
              <view class="freq-select">
                <select class="freq-select-input">
                  <option>天</option>
                  <option>周</option>
                  <option>月</option>
                </select>
                <svg class="select-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </view>
              <span>执行</span>
              <view class="freq-select">
                <select class="freq-select-input">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                </select>
                <svg class="select-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </view>
              <span>次</span>
            </div>
          </view>

          <!-- 按间隔执行 -->
          <view class="freq-option" :class="{ 'active': freqType === 'interval' }" @tap="selectFreqType('interval')">
            <div class="freq-header">
              <div class="freq-radio" :class="{ 'active': freqType === 'interval' }"></div>
              <span class="freq-text">按间隔执行</span>
            </div>
            <div class="freq-content" :class="{ 'active': freqType === 'interval' }">
              <span>每隔</span>
              <view class="freq-input">
                <input type="number" value="2" min="1" class="freq-input-number">
              </view>
              <span>天执行</span>
              <view class="freq-select">
                <select class="freq-select-input">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                </select>
                <svg class="select-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </view>
              <span>次</span>
            </div>
          </view>
        </view>

        <!-- 打卡模式 -->
        <view class="setting-item">
          <span class="setting-label">打卡模式</span>
          <div class="checkin-modes">
            <view class="checkin-mode" :class="{ 'active': checkinMode === 'loose' }" @tap="setCheckinMode('loose')">
              <div class="mode-content">
                <div class="mode-title">宽松模式</div>
                <div class="mode-desc">每日任意时间完成即可</div>
              </div>
              <div class="mode-radio" :class="{ 'active': checkinMode === 'loose' }"></div>
            </view>
            <view class="checkin-mode" :class="{ 'active': checkinMode === 'strict' }" @tap="setCheckinMode('strict')">
              <div class="mode-content">
                <div class="mode-title">严格模式</div>
                <div class="mode-desc">需在设定的固定时间点内完成</div>
              </div>
              <div class="mode-radio" :class="{ 'active': checkinMode === 'strict' }"></div>
            </view>
          </div>
        </view>

        <!-- 设置提醒 -->
        <view class="setting-item">
          <div class="reminder-header">
            <span class="setting-label">设置提醒</span>
            <view class="add-reminder" @tap="addReminder">
              <svg class="add-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              <span>添加</span>
            </view>
          </div>
          <div class="reminder-tags">
            <view class="reminder-tag" v-for="(reminder, index) in reminders" :key="index">
              <span>{{ reminder }}</span>
              <svg class="remove-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" @tap="removeReminder(index)">
                <path d="M18 6 6 18"/>
                <path d="m6 6 12 12"/>
              </svg>
            </view>
          </div>
          <text class="reminder-hint">支持添加多个24小时制时间提醒</text>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped>
/* 全局样式 */
.create-page {
  min-height: 100vh;
  background-color: #F5F7FA;
}

/* 顶部导航栏 */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  padding-top: 44px;
  background-color: #FFFFFF;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  position: sticky;
  top: 0;
  z-index: 20;
}

.nav-left {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #F5F7FA;
  border-radius: 50%;
}

.nav-icon {
  color: #333333;
}

.nav-title {
  font-size: 18px;
  font-weight: bold;
  color: #333333;
  letter-spacing: 0.5px;
}

.nav-right {
  background-color: #00C48C;
  padding: 6px 16px;
  border-radius: 20px;
  box-shadow: 0 2px 4px rgba(0, 196, 140, 0.2);
}

.save-btn {
  font-size: 14px;
  font-weight: bold;
  color: #FFFFFF;
}

/* 主要内容 */
.content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 表单卡片 */
.form-card {
  background-color: #FFFFFF;
  border-radius: 24px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.form-label {
  font-size: 14px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 12px;
}

.form-hint {
  font-size: 10px;
  color: #999999;
}

.form-input {
  width: 100%;
  height: 48px;
  background-color: #F5F7FA;
  border-radius: 12px;
  padding: 0 16px;
  font-size: 14px;
  color: #333333;
  border: none;
  box-sizing: border-box;
}

.form-input::placeholder {
  color: #888888;
}

.form-textarea {
  width: 100%;
  min-height: 80px;
  background-color: #F5F7FA;
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 14px;
  color: #333333;
  border: none;
  box-sizing: border-box;
  resize: none;
}

.form-textarea::placeholder {
  color: #888888;
}

/* 伙伴选择 */
.companion-type-buttons {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.companion-type-btn {
  flex: 1;
  height: 44px;
  background-color: #F5F7FA;
  border: 2px solid transparent;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.companion-type-btn.active {
  background-color: #E5F9F4;
  border-color: #00C48C;
}

.companion-icon {
  width: 20px;
  height: 20px;
  color: #888888;
}

.companion-type-btn.active .companion-icon {
  color: #00C48C;
}

.companion-text {
  font-size: 16px;
  font-weight: bold;
  color: #888888;
}

.companion-type-btn.active .companion-text {
  color: #00C48C;
}

.companion-options {
  display: flex;
  gap: 8px;
}

.companion-option {
  flex: 1;
  height: 64px;
  background-color: #F5F7FA;
  border: 2px solid transparent;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: all 0.3s ease;
}

.companion-option.active {
  background-color: #E5F9F4;
  border-color: #00C48C;
}

.option-icon {
  width: 24px;
  height: 24px;
  color: #888888;
}

.companion-option.active .option-icon {
  color: #00C48C;
}

.option-text {
  font-size: 12px;
  font-weight: bold;
  color: #888888;
}

.companion-option.active .option-text {
  color: #00C48C;
}

/* 养成预览 */
.preview-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  margin: 16px 0;
}

.preview-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.preview-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.preview-icon.start {
  background-color: #F8F5EE;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid #F0F0F0;
}

.preview-icon.end {
  background-color: rgba(229, 249, 244, 0.6);
  box-shadow: 0 0 20px rgba(0, 196, 140, 0.2);
  border: 1px solid rgba(0, 196, 140, 0.2);
}

.preview-svg {
  color: #333333;
}

.preview-icon.end .preview-svg {
  color: #00C48C;
}

.preview-label {
  font-size: 12px;
  font-weight: bold;
  color: #888888;
}

.preview-label.end {
  color: #00C48C;
}

.preview-arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: -20px;
}

.arrow-svg {
  color: #00C48C;
  animation: pulse 2s infinite ease-in-out;
}

@keyframes pulse {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(5px);
  }
}

.preview-desc {
  font-size: 10px;
  color: #999999;
  text-align: center;
  margin-top: 16px;
  font-weight: 500;
}

/* 习惯类型 */
.habit-type-buttons {
  display: flex;
  gap: 12px;
}

.habit-type-btn {
  flex: 1;
  background-color: #FFFFFF;
  border: 2px solid #F0F0F0;
  border-radius: 16px;
  padding: 12px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  transition: all 0.3s ease;
  opacity: 0.6;
}

.habit-type-btn.active {
  background-color: #E5F9F4;
  border-color: #00C48C;
  opacity: 1;
}

.type-icon {
  width: 20px;
  height: 20px;
  color: #333333;
  margin-top: 2px;
}

.habit-type-btn.active .type-icon {
  color: #00C48C;
}

.type-content {
  flex: 1;
}

.type-title {
  font-size: 14px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 2px;
}

.habit-type-btn.active .type-title {
  color: #00C48C;
}

.type-desc {
  font-size: 10px;
  color: #888888;
  line-height: 1.4;
}

.habit-type-btn.active .type-desc {
  color: rgba(0, 196, 140, 0.7);
}

/* 设置卡片 */
.settings-card {
  padding: 8px;
  margin-bottom: 24px;
}

.setting-item {
  padding: 16px;
  border-bottom: 1px solid #F0F0F0;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-label {
  font-size: 14px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 16px;
  display: block;
}

/* 专注时长 */
.duration-input {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: rgba(229, 249, 244, 0.5);
  padding: 6px 12px;
  border-radius: 12px;
  border: 1px solid rgba(0, 196, 140, 0.2);
  align-self: flex-end;
}

.duration-number {
  width: 40px;
  background-color: transparent;
  border: none;
  font-size: 14px;
  font-weight: bold;
  color: #00C48C;
  text-align: right;
  padding-right: 4px;
}

.duration-unit {
  font-size: 14px;
  font-weight: bold;
  color: #00C48C;
}

.edit-icon {
  width: 12px;
  height: 12px;
  color: rgba(0, 196, 140, 0.5);
}

/* 执行频次 */
.freq-option {
  border: 2px solid #F0F0F0;
  border-radius: 16px;
  padding: 14px;
  margin-bottom: 12px;
  transition: all 0.3s ease;
}

.freq-option.active {
  border-color: #00C48C;
  background-color: #E5F9F4;
}

.freq-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.freq-radio {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #CCCCCC;
  background-color: #FFFFFF;
  transition: all 0.3s ease;
}

.freq-radio.active {
  border: 4px solid #00C48C;
}

.freq-text {
  font-size: 14px;
  font-weight: bold;
  color: #333333;
}

.freq-option.active .freq-text {
  color: #00C48C;
}

.freq-content {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 24px;
  opacity: 0.4;
  pointer-events: none;
  transition: all 0.3s ease;
}

.freq-content.active {
  opacity: 1;
  pointer-events: auto;
}

.freq-select {
  background-color: #FFFFFF;
  border: 1px solid rgba(0, 196, 140, 0.2);
  border-radius: 8px;
  padding: 6px 8px;
  display: flex;
  align-items: center;
  gap: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.freq-select-input {
  background-color: transparent;
  border: none;
  font-size: 14px;
  font-weight: bold;
  color: #00C48C;
  appearance: none;
  padding-right: 4px;
}

.select-icon {
  width: 12px;
  height: 12px;
  color: rgba(0, 196, 140, 0.5);
}

.freq-input {
  background-color: #F5F7FA;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  padding: 6px 8px;
  width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.05);
}

.freq-input-number {
  width: 100%;
  background-color: transparent;
  border: none;
  font-size: 14px;
  font-weight: bold;
  color: #333333;
  text-align: center;
}

/* 打卡模式 */
.checkin-modes {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.checkin-mode {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px;
  border: 2px solid #F0F0F0;
  border-radius: 16px;
  transition: all 0.3s ease;
}

.checkin-mode.active {
  border-color: #00C48C;
  background-color: #E5F9F4;
}

.mode-content {
  flex: 1;
}

.mode-title {
  font-size: 14px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 2px;
}

.checkin-mode.active .mode-title {
  color: #00C48C;
}

.mode-desc {
  font-size: 10px;
  color: #888888;
}

.checkin-mode.active .mode-desc {
  color: rgba(0, 196, 140, 0.7);
}

.mode-radio {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #CCCCCC;
  background-color: #FFFFFF;
  transition: all 0.3s ease;
}

.mode-radio.active {
  border: 4px solid #00C48C;
}

/* 设置提醒 */
.reminder-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.add-reminder {
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: #FFF3E0;
  color: #FF9800;
  font-size: 12px;
  font-weight: bold;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
}

.add-icon {
  width: 12px;
  height: 12px;
}

.reminder-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
}

.reminder-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: #F0F0F0;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: bold;
  color: #333333;
}

.remove-icon {
  width: 12px;
  height: 12px;
  color: #999999;
  transition: all 0.3s ease;
}

.remove-icon:hover {
  color: #FF5252;
}

.reminder-hint {
  font-size: 10px;
  color: #999999;
}
</style>
