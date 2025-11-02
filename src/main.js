import Vue from 'vue'
import App from './App.vue'
import VueRouter from 'vue-router'
import LoginPage from './components/LoginPage.vue'
import PatientInfoPage from './components/PatientInfoPage.vue'
import AiDoctorPage from './components/AiDoctorPage.vue'
import DoctorPage from './components/DoctorPage.vue'
import ReportPage from './components/ReportPage.vue'
// 引入 Font Awesome 样式
import 'font-awesome/css/font-awesome.min.css'
import '@/assets/css/global.css'

Vue.use(VueRouter)
Vue.config.productionTip = false

// 配置路由
const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginPage },
  { path: '/patient-info', component: PatientInfoPage },
  { path: '/ai-doctor', component: AiDoctorPage },
  { path: '/doctor-page', component: DoctorPage },
  { path: '/report-page', component: ReportPage }
]

const router = new VueRouter({
  routes,
  mode: 'history'
})

// 导航守卫，检查是否已登录
router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  
  // 如果访问的不是登录页且未登录，则重定向到登录页
  if (to.path !== '/login' && !isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

new Vue({
  router,
  render: h => h(App),
}).$mount('#app')
