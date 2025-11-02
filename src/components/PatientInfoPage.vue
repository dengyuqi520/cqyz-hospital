<template>
  <div class="patient-info-page">
    <header class="page-header">
      <div class="container">
        <!-- 左侧：圆形图片 + 文本 -->
        <div class="header-left">
          <!-- 圆形图片 -->
          <div class="header-logo">
            <img src="@/assets/hospital.jpg"
                 alt="医疗logo">
          </div>
          <!-- 文本 -->
          <div class="header-text">
            <h1 class="page-title">健康导航</h1>
          </div>
        </div>
        <div class="header-content">
          <i class="fas fa-hospital-user text-2xl mr-2"></i> &nbsp;&nbsp;
          <h1 class="page-title">乡镇医院</h1>
        </div>
        <button @click="handleLogout"
                class="btn btn-secondary logout-btn">
          <i class="fas fa-sign-out-alt mr-2"></i> 退出登录
        </button>
      </div>
    </header>

    <main class="container">
      <!-- 病人信息卡片 -->
      <div class="patient-card card">
        <!-- 病人基本信息头部 -->
        <div class="patient-header">
          <div class="left-group">
            <div class="patient-avatar">
              <img src="@/assets/avatar.jpg"
                   alt="病人头像">
            </div>
            <div class="patient-basic">
              <div class="patient-name-row">
                <h2 class="patient-name">刘梅</h2>
                <span class="patient-status badge">住院中</span>
              </div>
              <p class="patient-id">
                <i class="fas fa-id-card-alt mr-1"></i> 住院号: PAT-2025-0712213
              </p>
            </div>
          </div>
          <!-- 操作按钮 -->
          <div class="right-group">
            <!-- <div class="action-buttons">
              <button @click="$router.push('/ai-doctor')"
                      class="btn ai-assistant-btn">
                <i class="fas fa-robot mr-2"></i>   AI医生助手
              </button>
            </div> -->
            <div class="patient-qr">
              <!-- <i class="fas fa-qrcode text-4xl text-primary"></i>   -->
            </div>
          </div>
        </div>

        <!-- 病人详细信息 -->
        <div class="patient-details">
          <!-- 基本信息 -->
          <div class="detail-section">
            <h3 class="section-title">
              <i class="fas fa-user-circle mr-2"></i> 基本信息
            </h3>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-venus-mars text-primary mr-1"></i> 性别:</span>
                <span class="detail-value">女</span>
              </div>
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-birthday-cake text-primary mr-1"></i> 年龄:</span>
                <span class="detail-value">37岁</span>
              </div>
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-phone text-primary mr-1"></i> 联系方式:</span>
                <span class="detail-value">13*********</span>
              </div>
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-map-marker-alt text-primary mr-1"></i> 地址:</span>
                <span class="detail-value">中国****</span>
              </div>
            </div>
          </div>

          <!-- 住院信息 -->
          <div class="detail-section">
            <h3 class="section-title">
              <i class="fas fa-hospital text-primary mr-2"></i> 住院信息
            </h3>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-calendar-check text-primary mr-1"></i> 住院时间:</span>
                <span class="detail-value">2025年08月20日</span>
              </div>
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-calendar-times text-primary mr-1"></i> 住院天数:</span>
                <span class="detail-value">7天</span>
              </div>
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-procedures text-primary mr-1"></i> 科室:</span>
                <span class="detail-value">急诊科</span>
              </div>
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-bed text-primary mr-1"></i> 病房号:</span>
                <span class="detail-value">302房5床</span>
              </div>
            </div>
          </div>

          <!-- 病情信息 -->
          <div class="detail-section">
            <h3 class="section-title">
              <i class="fas fa-heartbeat text-primary mr-2"></i> 病情信息
            </h3>
            <div class="detail-grid">
              <div class="detail-item full-width"
                   @click="showTooltip = true">
                <span class="detail-label"><i class="fas fa-file-medical-alt text-primary mr-1"></i> 住院原因:</span>
                <span class="detail-value">气胸、左前臂骨折</span>
              </div>
              <div class="detail-item full-width">
                <!-- <span class="detail-value"> -->
                <div class="info-value relative"
                     style="position: relative;">
                  <span class="detail-label"><i class="fas fa-notes-medical text-primary mr-1"></i> 病情描述:</span>
                  患者因车祸导致左前臂骨折，伴随气胸症状。入院时呼吸略困难，左前臂活动受限，有明显压痛。
                  已进行骨折固定处理，气胸情况目前稳定，
                  需进一步观察治疗。
                </div>
              </div>
              <div class="tooltip-content" v-if="showTooltip">
                <div class="tooltip-title">辅助检测项目</div>
                <ul class="test-list">
                  <li><i class="fas fa-check-circle"></i> 血常规————完成</li>
                  <li><i class="fas fa-check-circle"></i> 血气分析————完成</li>
                  <li><i class="fas fa-check-circle"></i> 胸部x线————完成</li>
                  <li><i class="fas fa-check-circle"></i> 左前臂x线————完成</li>
                </ul>
                <button @click="$router.push('/doctor-page')"
                        class="tooltip-btn">
                  <i class="fas fa-robot mr-1"></i> 联系AI医生
                </button>
              </div>
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-user-md text-primary mr-1"></i> 主治医生:</span>
                <span class="detail-value">李医生</span>
              </div>
              <div class="detail-item">
                <span class="detail-label"><i class="fas fa-user-nurse text-primary mr-1"></i> 护理等级:</span>
                <span class="detail-value">二级护理</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </main>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showTooltip: false,
    }
  },
  methods: {
    handleLogout() {
      // 清除登录状态并返回登录页
      localStorage.removeItem('isLoggedIn')
      this.$router.push('/login')
    },
    // 其他方法...
    goToDoctorPage() {
      this.$router.push('/doctor-page')
    },
  },
}
</script>

<style scoped>
.page-header {
  background: linear-gradient(90deg, #2980b9, #3498db);
  color: white;
  padding: 5px 0;
  margin-bottom: 15px;
  box-shadow: 0 3px 10px rgba(52, 152, 219, 0.2);
}

.page-header .container {
  display: flex;
  justify-content: space-between;
  /* align-items: center; */
}
/* 头部左侧容器：图片和文本横向排列 */
.header-left {
  display: flex;
  align-items: center;
  gap: 12px; /* 图片和文本的间距 */
}

/* 圆形图片容器 */
.header-logo {
  width: 48px; /* 圆形图片大小 */
  height: 48px;
  border-radius: 50%; /* 圆形 */
  overflow: hidden; /* 裁剪图片为圆形 */
  border: 2px solid rgba(255, 255, 255, 0.8); /* 白色边框，增强科技感 */
  box-shadow: 0 2px 8px rgba(52, 152, 219, 0.3); /* 蓝色阴影 */
}

/* 圆形图片样式 */
.header-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 图片填满容器，不变形 */
}

/* 文本样式（可选调整，保持科技蓝风格） */
.header-text .page-title {
  margin: 0;
  color: white;
  font-size: 28px;
  font-weight: 600;
}
.left-group {
  display: flex;
  flex-direction: column;
  width: 75%; /* 根据需要调整 */
}
.right {
  width: 20%; /* 根据需要调整 */
}
.header-content {
  display: flex;
  align-items: center;
}

.page-title {
  color: white;
  margin: 0;
  font-size: 24px;
}

.logout-btn {
  background-color: rgba(255, 255, 255, 0.2);
  border: none;
  padding: 8px 16px;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.patient-card {
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(52, 152, 219, 0.1);
  border: 1px solid rgba(50, 147, 212, 0.3);
  background-color: white;
  overflow: hidden;
}

/* 卡片装饰 */
.patient-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #3498db, #2980b9);
}

.patient-header {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(50, 147, 212, 0.3);
}

.patient-avatar {
  /* 确保头像容器为圆形 */
  width: 90px; /* 调整头像大小 */
  height: 90px;
  border-radius: 50%; /* 关键属性：将方形容器变为圆形 */
  overflow: hidden; /* 隐藏超出圆形范围的图片部分 */
  border: 4px solid rgba(255, 255, 255, 0.8); /* 白色边框增强科技感 */
  box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3); /* 蓝色阴影增强立体感 */
}
/* 确保图片在圆形容器内正确显示 */
.patient-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 保持图片比例并填满容器 */
  display: block;
}

.patient-name-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.patient-name {
  font-size: 28px;
  margin-bottom: 5px;
  color: #2c3e50;
  font-weight: 600;
}
.action-buttons {
  text-align: right;
  margin-top: 30px;
}

.patient-status {
  background-color: #e6f7ff;
  color: #3498db;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

.patient-id {
  color: #666;
  font-size: 16px;
  display: flex;
  align-items: center;
}

.patient-qr {
  margin-left: auto;
  opacity: 0.8;
}

.detail-section {
  margin-bottom: 15px;
  position: relative;
  padding: 0 10px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 18px;
  margin-bottom: 15px;
  color: #2980b9;
  padding-bottom: 8px;
  border-bottom: 2px solid rgba(50, 147, 212, 0.3);
  display: inline-block;
  font-weight: 600;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.detail-item {
  padding: 12px 15px;
  border-radius: 8px;
  transition: all 0.3s ease;
  background-color: #f9fcff;
  border: 1px solid rgba(50, 147, 212, 0.3);
}

.detail-item:hover {
  background-color: #f0f7ff;
  transform: translateY(-2px);
  box-shadow: 0 3px 10px rgba(52, 152, 219, 0.1);
}

.detail-item.full-width {
  grid-column: 1 / -1;
}

.detail-label {
  display: inline-block;
  width: 110px;
  font-weight: 500;
  color: #4a6fa5;
}

.detail-value {
  color: #333;
  line-height: 1.6;
}

.ai-assistant-btn {
  font-size: 18px;
  padding: 12px 35px;
  background: linear-gradient(90deg, #3498db, #2980b9);
  border: none;
  border-radius: 6px;
  color: white;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
}

.ai-assistant-btn:hover {
  background: linear-gradient(90deg, #2980b9, #3498db);
  transform: translateY(-3px);
  box-shadow: 0 6px 15px rgba(52, 152, 219, 0.3);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .patient-header {
    flex-direction: column;
    text-align: center;
  }

  .patient-avatar {
    margin-right: 0;
    margin-bottom: 15px;
  }

  .patient-qr {
    margin-left: 0;
    margin-top: 15px;
  }

  .patient-name-row {
    justify-content: center;
  }
}
.info-value {
  position: static !important; /* 覆盖内联style的relative，避免浮窗继承此定位 */
}

/* 浮窗触发区：仅作为交互区域，不影响定位 */
.tooltip-trigger {
  position: relative;
  display: inline-block;
  cursor: pointer;
}

/* 浮窗样式 - 固定在页面右侧 */
.tooltip-content {
  position: fixed !important; /* 强制基于浏览器视口定位 */
  right: 20px !important; /* 固定靠右20px，不随滚动变化 */
  top: 50% !important; /* 垂直居中基准 */
  transform: translateY(-50%) !important; /* 精确垂直居中，抵消top:50%的偏移 */
  width: 280px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(52, 152, 219, 0.2);
  padding: 20px;
  z-index: 9999 !important; /* 最高层级，避免被遮挡 */
  border: 1px solid #e6f2f8;
  /* 禁止任何意外偏移 */
  margin: 0 !important;
  left: auto !important;
  bottom: auto !important;
  float: none !important;
}

/* 浮窗标题 */
.tooltip-title {
  font-weight: 600;
  color: #2980b9;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e6f2f8;
  font-size: 20px;
}

/* 检测项目列表 */
.test-list {
  list-style: none;
  padding: 0;
  margin: 0 0 20px 0;
}

.test-list li {
  padding: 8px 0;
  display: flex;
  align-items: center;
  color: #34495e;
  font-size: 20px;
}

.test-list li i {
  color: #27ae60;
  margin-right: 10px;
  font-size: 16px;
}

/* 按钮样式 */
.tooltip-btn {
  width: 100%;
  background: linear-gradient(90deg, #3498db, #2980b9);
  color: white;
  border: none;
  padding: 10px 0;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 20px;
  box-shadow: 0 2px 5px rgba(52, 152, 219, 0.2);
}

.tooltip-btn:hover {
  background: linear-gradient(90deg, #2980b9, #3498db);
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(52, 152, 219, 0.3);
}

/* 响应式调整（小屏幕自动调整位置） */
@media (max-width: 768px) {
  .tooltip-content {
    right: auto !important;
    left: 50% !important;
    top: 50% !important;
    transform: translate(-50%, -50%) !important;
    width: 90%;
    max-width: 300px;
  }
}
</style>
