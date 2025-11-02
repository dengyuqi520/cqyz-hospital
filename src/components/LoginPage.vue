<template>
  <div class="login-page">
    <div class="login-container">
      <h1 class="top-titile">健康导航</h1>
      <!-- 医院Logo和名称 -->
      <div class="hospital-logo">
        <!-- <i class="fas fa-hospital text-primary text-5xl mb-3"></i>   -->
        <h1 class="hospital-name">电子病历系统</h1>
      </div>

      <!-- 登录表单卡片 -->
      <div class="login-card card">
        <h2 class="login-title">
          <i class="fas fa-sign-in-alt mr-2"></i>  患者信息登录
        </h2>

        <form @submit.prevent="handleLogin"
              class="login-form">
          <div class="form-group">
            <label for="username">
              <i class="fas fa-user text-primary"></i>   账号
            </label>
            <input type="text"
                   id="username"
                   v-model="username"
                   class="form-control"
                   placeholder="请输入账号"
                   required>
          </div>

          <div class="form-group">
            <label for="password">
              <i class="fas fa-lock text-primary"></i>   密码
            </label>
            <input type="password"
                   id="password"
                   v-model="password"
                   class="form-control"
                   placeholder="请输入密码"
                   required>
          </div>

          <button type="submit"
                  class="btn login-btn">
            <i class="fas fa-arrow-right mr-2"></i>  登录
          </button>
        </form>

        <!-- 登录提示 -->
        <div class="login-hint">
          <p>
            <i class="fas fa-info-circle text-primary"></i>  
            忘记密码 &nbsp;&nbsp;&nbsp; 注册账号
          </p>
        </div>
      </div>
    </div>

    <!-- 装饰元素 -->
    <div class="bg-decoration"></div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
    }
  },
  methods: {
    handleLogin() {
      // 简单的登录验证
      if (this.username === '刘梅' && this.password === '123456') {
        // 保存登录状态
        localStorage.setItem('isLoggedIn', 'true')
        // 跳转到病人信息页面
        this.$router.push('/patient-info')
      } else {
        // 显示错误提示
        alert('账号或密码错误，请重试')
      }
    },
  },
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f0f7ff;
  position: relative;
  overflow: hidden;
  /* 设置背景图，替换url中的路径为你的图片地址 */
  background-image: url('@/assets/login-bg.jpg'); /* 假设图片放在src/assets目录下 */
  background-size: cover; /* 背景图覆盖整个页面 */
  background-position: center; /* 背景图居中显示 */
  background-repeat: no-repeat; /* 背景图不重复 */
  min-height: 100vh; /* 确保背景图铺满整个屏幕高度 */
  position: relative;
}
/* 增加半透明遮罩，提升文字可读性 */
.login-page::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3); /* 黑色半透明遮罩，可调整透明度 */
  z-index: 1;
}

/* 背景装饰 */
.bg-decoration {
  position: absolute;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(
      circle at 20% 30%,
      rgba(52, 152, 219, 0.1) 0%,
      transparent 40%
    ),
    radial-gradient(
      circle at 80% 70%,
      rgba(52, 152, 219, 0.1) 0%,
      transparent 40%
    );
  z-index: 0;
}

.login-container {
  width: 100%;
  max-width: 450px;
  padding: 20px;
  z-index: 1;
  position: relative;
  z-index: 2; /* 高于遮罩层级 */
}
.top-titile {
  text-align: center;
  font-size: 100px;
  color: white;
  position: absolute;
  top: -200px;
}
.hospital-logo {
  text-align: center;
  margin-bottom: 30px;
  color: #2980b9;
}

.hospital-name {
  font-size: 36px;
  font-weight: 700;
  letter-spacing: 1px;
  margin: 0;
  color: white;
}

.login-card {
  background-color: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(52, 152, 219, 0.15);
  position: relative;
  overflow: hidden;
}

/* 卡片装饰 */
.login-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 10px;
  background: linear-gradient(90deg, #3498db, #2980b9);
}

.login-title {
  text-align: center;
  color: #2980b9;
  margin-bottom: 30px;
  font-size: 28px;
  font-weight: 600;
}

.form-group {
  margin-bottom: 25px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-weight: 500;
}

.form-control {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #bdd7e7;
  border-radius: 6px;
  font-size: 16px;
  transition: all 0.3s ease;
}

.form-control:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
}

.login-btn {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  font-weight: 500;
  background-color: #3498db;
  border-color: #3498db;
  color: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.login-btn:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}

.login-hint {
  margin-top: 20px;
  text-align: center;
  color: #7f8c8d;
  font-size: 14px;
}

/* 动画效果 */
.login-card {
  animation: fadeInUp 0.6s ease;
}

.hospital-logo {
  animation: fadeIn 0.8s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
