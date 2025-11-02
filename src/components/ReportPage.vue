<template>
  <div class="report-page">
    <header class="page-header">
      <div class="container">
        <div class="header-left">
          <div class="header-logo">
            <img src="@/assets/hospital.jpg"
                 alt="医疗logo">
          </div>
          <div class="header-text">
            <h1 class="page-title">医疗报告</h1>
          </div>
        </div>
        <button @click="$router.go(-1)"
                class="btn btn-secondary back-btn">
          <i class="fas fa-arrow-left mr-2"></i>  返回
        </button>
      </div>
    </header>

    <main class="container report-container">
      <h2 class="report-title">刘梅-X线检查报告</h2>

      <div class="report-info">
        <div class="report-item">
          <span class="report-label">检查部位：</span>
          <span class="report-value">胸部正位片（立位）</span>
        </div>
        <div class="report-item">
          <span class="report-label">检查日期：</span>
          <span class="report-value">2025-08-20</span>
        </div>
      </div>

      <div class="report-section">
        <h3 class="section-title">影像学表现：</h3>
        <p class="section-content">
          右上肺野外带可见透亮无肺纹理区，局部肺组织受压向内收缩，肺边缘呈纤细线状影（脏层胸膜线）。受压肺组织体积缩小，估算压缩程度约为40%。纵隔向健侧轻度移位，患侧膈面稍下降。余肺野未见明显渗出或实变影，心影形态、大小正常。肋骨、胸廓骨质结构完整，未见骨折或破坏征象。
        </p>
      </div>

      <div class="report-section">
        <h3 class="section-title">影像学诊断：</h3>
        <p class="section-content">右侧气胸。</p>
        <p class="section-content">建议密切随访，结合临床进行干预。</p>
      </div>

      <div class="image-container">
        <img src="@/assets/xiongpian.png"
             alt="胸部X线片"
             class="xray-image">
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'ReportPage',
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
.report-container {
  background-color: white;
  border-radius: 10px;
  padding: 30px;
  margin: 30px auto;
  max-width: 800px;
  box-shadow: 0 5px 20px rgba(52, 152, 219, 0.1);
}

.report-title {
  color: #2980b9;
  border-bottom: 2px solid #e6f2f8;
  padding-bottom: 10px;
  margin-top: 0;
}

.report-info {
  margin: 20px 0;
  padding: 15px;
  background-color: #f9fcff;
  border-radius: 6px;
}

.report-item {
  margin: 10px 0;
}

.report-label {
  font-weight: bold;
  color: #34495e;
  display: inline-block;
  width: 100px;
}

.report-section {
  margin: 30px 0;
}

.section-title {
  color: #3498db;
  margin-bottom: 10px;
}

.section-content {
  line-height: 1.6;
  color: #34495e;
}

.image-container {
  text-align: center;
  margin: 30px 0;
}

.xray-image {
  max-width: 100%;
  border-radius: 8px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}
</style>