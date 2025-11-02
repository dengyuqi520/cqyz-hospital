// src/router/index.js
import Vue from 'vue'
import Router from 'vue-router'
// 导入你的页面组件
import LoginPage from '../views/LoginPage.vue'
import PatientInfoPage from '../views/PatientInfoPage.vue'
import AiDoctorPage from '../views/AiDoctorPage.vue'
import DoctorPage from '../views/DoctorPage.vue'
import ReportPage from '../views/ReportPage.vue'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginPage
    },
    {
      path: '/patient-info',
      name: 'PatientInfo',
      component: PatientInfoPage
    },
    {
      path: '/ai-doctor',
      name: 'AiDoctor',
      component: AiDoctorPage
    },
    // 在routes数组中添加
    {
      path: '/doctor-page',
      name: 'DoctorPage',
      component: DoctorPage
    },
    {
      path: '/report-page',
      name: 'ReportPage',
      component: ReportPage
    }
  ]
})