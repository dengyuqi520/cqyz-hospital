<template>
  <div class="doctor-page">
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
          <i class="fas fa-robot text-2xl mr-2"></i>&nbsp;&nbsp;
          <h1 class="page-title">AI医生助手</h1>
        </div>
        <button @click="$router.go(-1)"
                class="btn btn-secondary back-btn">
          <i class="fas fa-arrow-left mr-2"></i> 返回
        </button>
      </div>
    </header>
    <!-- 背景图 -->
    <div class="page-background"></div>

    <div class="container">
      <div class="doctor-container">
        <!-- 医生图片及标注 -->
        <div class="doctor-image-container">
          <!-- <img src="@/assets/ai-avatar.png" alt="AI医生" class="doctor-image"> -->
          <!-- <div class="doctor-label">
            <i class="fas fa-arrow-right mr-1"></i> AI李医生
          </div> -->
          <!-- <div class="doctor-speech-bubble">
            <p>检查结果显示气胸已明显改善，引流管在位通畅。</p>
            <div class="speech-arrow"></div>
          </div> -->
        </div>

        <!-- 按钮区域 -->
        <div class="doctor-actions">
          <button @click="$router.push('/report-page')"
                  class="btn report-btn">
            <i class="fas fa-file-alt mr-2"></i> 查看完整报告
          </button>
          <button @click="showDigitalDoctor = true"
                  class="btn consult-btn">
            <i class="fas fa-comments mr-2"></i> 咨询AI医生
          </button>
        </div>

        <!-- 数字人医生视频弹窗 -->
        <div v-if="showDigitalDoctor"
             class="modal-overlay"
             @click="showDigitalDoctor = false">
          <div class="modal-content"
               @click.stop>
            <button @click="showDigitalDoctor = false"
                    class="close-btn">
              <i class="fas fa-times"></i>
            </button>
            <div class="video-container">
              <video ref="doctorVideo"
                     autoplay
                     playsinline
                     class="doctor-video"
                     controlslist="nodownload"
                     @ended="handleVideoEnd">
                <source src="@/assets/video.mp4"
                        type="video/mp4">
                您的浏览器不支持视频播放
              </video>
              <!-- 视频结束蒙层 -->
              <div v-if="isVideoEnded"
                   class="video-overlay"></div>
              <!-- 视频结束后显示的按钮组 -->
              <div v-if="isVideoEnded"
                   class="video-buttons">
                <button @click="handleContinueQuestion"
                        class="video-btn">继续提问</button>
                <button @click="handleHealthGuidance"
                        class="video-btn">健康指导</button>
                <button @click="handleRehabilitation"
                        class="video-btn">康复训练</button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showDigitalDoctor: false,
      isVideoEnded: false, // 新增：标记视频是否播放结束
    }
  },
  watch: {
    messages() {
      // 消息更新后滚动到底部
      this.scrollToBottom()
    },
  },
  methods: {
    handleVideoEnd() {
      // 视频结束后，将当前时间设置为视频总时长（确保停在最后一帧）
      const video = this.$refs.doctorVideo
      if (video) {
        video.currentTime = video.duration
        this.isVideoEnded = true // 显示按钮
      }
    },
    // 继续提问按钮
    handleContinueQuestion() {
      // 可添加继续提问的逻辑
      this.isVideoEnded = false // 隐藏按钮
      // 如果需要关闭视频弹窗：this.showDigitalDoctor = false;
    },
    // 健康指导按钮
    handleHealthGuidance() {
      // 可添加健康指导的逻辑
      this.isVideoEnded = false
    },
    // 康复训练按钮
    handleRehabilitation() {
      // 可添加康复训练的逻辑
      this.isVideoEnded = false
    },
    scrollToBottom() {
      // 等待DOM更新后执行滚动
      this.$nextTick(() => {
        const chatContainer = this.$refs.chatMessages
        chatContainer.scrollTop = chatContainer.scrollHeight
      })
    },
  },
  mounted() {
    // 初始化滚动到底部
    this.scrollToBottom()
  },
}
</script>

<style scoped>
.page-header {
  background: linear-gradient(90deg, #2980b9, #3498db);
  color: white;
  padding: 5px 0;
  margin-bottom: 30px;
  box-shadow: 0 3px 10px rgba(52, 152, 219, 0.2);
}

.page-header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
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
.header-content {
  display: flex;
  align-items: center;
}

.page-title {
  color: white;
  margin: 0;
  font-size: 24px;
}

.back-btn {
  background-color: rgba(255, 255, 255, 0.2);
  border: none;
  padding: 8px 16px;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}
.page-background {
  position: fixed;
  top: -85px;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('@/assets/xiongpian2.jpg');
  background-size: cover;
  background-position: center;
  z-index: -1;
  filter: brightness(0.9);
}

.doctor-container {
  /* padding: 750px 20px; */
  text-align: center;
  padding-top: 555px;
  font-size: 28px;
}
/* 医生对话气泡 */
.doctor-speech-bubble {
  position: absolute;
  right: -365px;
  top: -350px;
  transform: translateY(-50%);
  background-color: white;
  color: #34495e;
  padding: 15px 20px;
  border-radius: 12px;
  box-shadow: 0 3px 15px rgba(52, 152, 219, 0.2);
  max-width: 250px;
  border: 1px solid #e6f2f8;
}

/* 气泡小三角（指向医生） */
.speech-arrow {
  position: absolute;
  left: -10px;
  top: 50%;
  transform: translateY(-50%);
  width: 0;
  height: 0;
  border-top: 10px solid transparent;
  border-bottom: 10px solid transparent;
  border-right: 10px solid white;
}

/* 响应式调整（小屏幕时调整位置） */
@media (max-width: 992px) {
  .doctor-speech-bubble {
    right: auto;
    left: 50%;
    top: -80px;
    transform: translateX(-50%);
  }

  .speech-arrow {
    left: 50%;
    top: 100%;
    transform: translateX(-50%);
    border-right: 10px solid transparent;
    border-left: 10px solid transparent;
    border-top: 10px solid white;
  }
}
.doctor-image-container {
  position: relative;
  display: inline-block;
  margin-bottom: 65px;
}

.doctor-image {
  width: 300px;
  height: auto;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.doctor-label {
  position: absolute;
  left: -420px;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(52, 152, 219, 0.9);
  color: white;
  padding: 8px 15px;
  border-radius: 20px;
  box-shadow: 0 3px 10px rgba(52, 152, 219, 0.3);
  white-space: nowrap;
}

.doctor-actions {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.report-btn,
.consult-btn {
  padding: 12px 30px;
  font-size: 48px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: all 0.3s;
  background-color: #3498db;
  color: white;
}

.report-btn:hover,
.consult-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
}

/* 模态框样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.modal-content {
  background-color: white;
  border-radius: 10px;
  width: 90%;
  max-width: 1400px;
  position: relative;
  animation: scaleIn 0.3s ease;
  overflow: hidden;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(0, 0, 0, 0.1);
  border: none;
  color: #555;
  font-size: 24px;
  cursor: pointer;
  width: 35px;
  height: 35px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  transition: all 0.2s ease;
  z-index: 10;
}

.close-btn:hover {
  background-color: rgba(231, 76, 60, 0.1);
  color: #e74c3c;
}

.video-container {
  padding: 0;
  position: relative; /* 作为蒙层的定位容器 */
}
/* 视频结束蒙层样式 */
.video-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3); /* 半透明黑色蒙层 */
  backdrop-filter: blur(5px); /* 模糊效果 */
  z-index: 1; /* 位于视频上方，按钮下方 */
  pointer-events: none; /* 不影响按钮点击 */
}

/* 按钮组容器 - 浮于视频中心 */
.video-buttons {
  position: absolute; /* 绝对定位，基于视频容器 */
  top: 50%; /* 垂直居中 */
  left: 50%; /* 水平居中 */
  transform: translate(-50%, -50%); /* 精确居中 */
  display: flex;
  gap: 30px; /* 按钮间距加大 */
  z-index: 3; /* 确保在蒙层和视频上方 */
  padding: 20px;
}

.video-btn {
  background: linear-gradient(135deg, #3498db, #2980b9); /* 渐变增强层次 */
  color: white;
  border: none;
  padding: 20px 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 48px;
  min-width: 250px;
  text-align: center;
  /* 核心立体效果：内阴影+外阴影组合 */
  box-shadow: 
    0 8px 15px rgba(52, 152, 219, 0.4), /* 外层下阴影（模拟凸起阴影） */
    inset 0 3px 5px rgba(255, 255, 255, 0.2), /* 内层上高光（模拟按钮顶部反光） */
    inset 0 -3px 5px rgba(0, 0, 0, 0.1); /* 内层下阴影（模拟按钮底部暗部） */
  position: relative;
  overflow: hidden;
}

/* 悬浮时增强立体效果（模拟按钮按下/抬起反馈） */
.video-btn:hover {
  background: linear-gradient(135deg, #2980b9, #3498db);
  transform: translateY(-5px); /* 轻微上移，增强悬浮感 */
  box-shadow: 
    0 12px 20px rgba(52, 152, 219, 0.5), /* 外层阴影放大 */
    inset 0 4px 6px rgba(255, 255, 255, 0.25), /* 内层高光增强 */
    inset 0 -4px 6px rgba(0, 0, 0, 0.15);
}

/* 点击时添加"按下"效果（进一步强化交互反馈） */
.video-btn:active {
  transform: translateY(-2px); /* 回落，模拟按下 */
  box-shadow: 
    0 4px 8px rgba(52, 152, 219, 0.3), /* 外层阴影缩小 */
    inset 0 2px 4px rgba(0, 0, 0, 0.15), /* 内层高光变阴影 */
    inset 0 -2px 4px rgba(255, 255, 255, 0.1);
}

.doctor-video {
  width: 100%;
  border-radius: 8px;
  /* 视频增强效果 */
  filter: contrast(1.2) brightness(1.05) saturate(1.3); /* 增强对比度、亮度和饱和度 */
  /* 彻底隐藏所有可能的默认控件 */
  pointer-events: none; /* 禁止鼠标交互，避免触发控件 */
  outline: none;
}
/* 隐藏视频容器的焦点样式（部分浏览器） */
.video-container:focus-within {
  outline: none;
}
/* 响应式调整（小屏幕自动堆叠） */
@media (max-width: 1024px) {
  .video-buttons {
    flex-direction: column;
    gap: 20px;
    width: 80%;
  }

  .video-btn {
    width: 100%;
    padding: 20px 30px;
    font-size: 20px;
  }
}
@media (max-width: 768px) {
  .doctor-image {
    width: 200px;
  }

  .doctor-label {
    left: 50%;
    top: -30px;
    transform: translateX(-50%);
  }

  .doctor-actions {
    flex-direction: column;
  }
}
/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes scaleIn {
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes typing {
  0% {
    transform: translateY(0px);
  }
  28% {
    transform: translateY(-5px);
  }
  44% {
    transform: translateY(0px);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .message-content {
    max-width: 85%;
  }

  .modal-content {
    width: 95%;
    max-width: none;
  }
}
</style>