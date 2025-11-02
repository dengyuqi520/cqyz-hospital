<template>
  <div class="ai-doctor-page">
  

    <main class="container">
      <div class="chat-container card">
        <!-- 聊天消息区域 -->
        <div class="chat-messages"
             ref="chatMessages">
          <!-- 欢迎消息 -->
          <div class="message bot-message">
            <div class="message-avatar">
              <img src="@/assets/ai-avatar.png"
                   alt="AI医生助手">
            </div>
            <div class="message-content">
              <p>您好！我是您的AI医生助手，有什么健康问题可以问我？</p>
            </div>
          </div>

          <!-- 动态消息 -->
          <div v-for="(msg, index) in messages"
               :key="index"
               :class="['message', msg.isUser ? 'user-message' : 'bot-message']">
            <div class="message-avatar">
              <!-- <i  class="fas fa-user"></i>   -->
              <img v-if="msg.isUser"
                   src="@/assets/avatar.jpg"
                   alt="用户头像">
              <img v-else
                   src="@/assets/ai-avatar.png"
                   alt="AI医生助手">
              <!-- <i 
                 class="fas fa-robot"></i>   -->
            </div>
            <div class="message-content">
              <p>{{ msg.text }}</p>
            </div>
          </div>

          <!-- 正在输入提示 -->
          <div v-if="isTyping"
               class="message bot-message typing">
            <div class="message-avatar">
              <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
              <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>

        <!-- 聊天输入区域 -->
        <div class="chat-input">
          <input type="text"
                 v-model="newMessage"
                 @keyup.enter="sendMessage"
                 class="form-control message-input"
                 placeholder="输入您的问题...">
          <button @click="sendMessage"
                  class="btn send-btn">
            <i class="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>

      <!-- 唤醒数字人医生按钮 -->
      <div class="digital-doctor-section">
        <button @click="showDigitalDoctor = true"
                class="btn digital-doctor-btn">
          <i class="fas fa-video text-lg mr-2"></i> 唤醒数字人医生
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
    </main>
  </div>
</template>

<script>
export default {
  data() {
    return {
      messages: [],
      newMessage: '',
      isTyping: false,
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
    sendMessage() {
      if (!this.newMessage.trim()) return

      // 添加用户消息
      this.messages.push({
        text: this.newMessage.trim(),
        isUser: true,
      })

      // 清空输入框
      this.newMessage = ''

      // 显示正在输入状态
      this.isTyping = true

      // 模拟AI回复延迟
      setTimeout(() => {
        this.isTyping = false

        // 根据用户消息生成简单回复
        const reply = this.generateReply(
          this.messages[this.messages.length - 1].text
        )

        // 添加AI回复
        this.messages.push({
          text: reply,
          isUser: false,
        })
      }, 1500)
    },

    generateReply(userMessage) {
      // 简单的回复逻辑，实际项目中可以对接AI接口
      const message = userMessage.toLowerCase()

      if (message.includes('气胸') || message.includes('呼吸')) {
        return '气胸患者应注意休息，避免剧烈活动。如果出现呼吸困难加重、胸痛加剧等情况，请立即通知医护人员。'
      } else if (
        message.includes('骨折') ||
        message.includes('手臂') ||
        message.includes('前臂')
      ) {
        return '前臂骨折恢复期间，请保持固定，避免负重。可以适当进行手指活动促进血液循环，如有肿胀或疼痛加剧请及时告知医生。'
      } else if (message.includes('饮食') || message.includes('吃')) {
        return '您目前的情况建议饮食清淡，多摄入富含蛋白质和钙的食物，如牛奶、鸡蛋、瘦肉等，有助于骨折愈合。'
      } else if (
        message.includes('出院') ||
        message.includes('什么时候可以走')
      ) {
        return '具体出院时间需要根据您的恢复情况由主治医生评估决定，请耐心配合治疗。'
      } else if (message.includes('谢') || message.includes('好的')) {
        return '祝您尽快康复~'
      } else if (message.includes('复查')) {
        return '您的病情情况，你的复查时间是下周二，需要我帮你预约登记吗？'
      } else {
        return '感谢您的提问。关于这个问题，建议您咨询您的主治医生获取更专业的解答。如果您有其他关于病情的问题，我会尽力为您提供帮助。'
      }
    },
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

.chat-container {
  display: flex;
  flex-direction: column;
  height: 550px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(52, 152, 219, 0.1);
  border: 1px solid #e6f2f8;
  border-radius: 10px;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background-color: #f9fcff;
}

.message {
  display: flex;
  margin-bottom: 15px;
  animation: fadeIn 0.3s ease;
}

.user-message {
  flex-direction: row-reverse;
}

.message-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%; /* 保持圆形 */
  overflow: hidden; /* 隐藏超出圆形的部分 */
  margin-right: 12px;
  flex-shrink: 0;
  box-shadow: 0 2px 5px rgba(52, 152, 219, 0.2);
}
/* 机器人头像 */
.bot-message .message-avatar {
  background-color: transparent; /* 移除原有背景色 */
}

/* 用户头像 */
.user-message .message-avatar {
  margin-right: 0;
  margin-left: 12px;
  background-color: transparent; /* 移除原有背景色 */
}

/* 头像图片样式 */
.message-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 保持图片比例并填满容器 */
}

.user-message .message-avatar {
  background-color: #2980b9;
  margin-right: 0;
  margin-left: 12px;
}

.message-content {
  max-width: 70%;
  padding: 12px 18px;
  border-radius: 18px;
  background-color: white;
  box-shadow: 0 1px 4px rgba(52, 152, 219, 0.1);
  position: relative;
}

/* 消息气泡小三角 */
.bot-message .message-content::before {
  content: '';
  position: absolute;
  left: -8px;
  top: 15px;
  width: 0;
  height: 0;
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
  border-right: 8px solid white;
}

.user-message .message-content {
  background-color: #3498db;
  color: white;
}

.user-message .message-content::before {
  content: '';
  position: absolute;
  right: -8px;
  top: 15px;
  width: 0;
  height: 0;
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
  border-left: 8px solid #3498db;
}

.chat-input {
  display: flex;
  padding: 15px;
  border-top: 1px solid #e6f2f8;
  background-color: white;
}

.message-input {
  flex: 1;
  margin-right: 10px;
  border-radius: 25px;
  padding: 12px 20px;
  border: 1px solid #bdd7e7;
  font-size: 16px;
  transition: all 0.3s ease;
}

.message-input:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
}

.send-btn {
  border-radius: 50%;
  width: 50px;
  height: 50px;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #3498db;
  border: none;
  color: white;
  transition: all 0.3s ease;
  box-shadow: 0 2px 5px rgba(52, 152, 219, 0.2);
}

.send-btn:hover {
  background-color: #2980b9;
  transform: scale(1.05);
}

.digital-doctor-section {
  text-align: center;
  margin-top: 30px;
}

.digital-doctor-btn {
  background: linear-gradient(90deg, #4da6ff, #3498db);
  font-size: 18px;
  padding: 12px 35px;
  border: none;
  color: white;
  border-radius: 6px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
}

.digital-doctor-btn:hover {
  background: linear-gradient(90deg, #3498db, #4da6ff);
  transform: translateY(-3px);
  box-shadow: 0 6px 15px rgba(52, 152, 219, 0.3);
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
}
/* 视频按钮容器 */
.video-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 20px;
  padding: 10px;
}

/* 按钮样式 */
.video-btn {
  background: linear-gradient(90deg, #3498db, #2980b9);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  box-shadow: 0 2px 5px rgba(52, 152, 219, 0.2);
}

.video-btn:hover {
  background: linear-gradient(90deg, #2980b9, #3498db);
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(52, 152, 219, 0.3);
}

/* 响应式调整 */
@media (max-width: 768px) {
  .video-buttons {
    flex-direction: column;
  }

  .video-btn {
    width: 100%;
  }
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

/* 正在输入动画 */
.typing {
  align-items: flex-end;
}

.typing-indicator {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 10px 15px;
}

.typing-indicator span {
  width: 10px;
  height: 10px;
  background-color: #3498db;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out both;
}

.typing-indicator span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing-indicator span:nth-child(2) {
  animation-delay: -0.16s;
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
