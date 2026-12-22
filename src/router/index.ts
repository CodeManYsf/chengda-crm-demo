import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginView.vue')
    },
    {
      path: '/',
      component: () => import('@/layout/MainLayout.vue'),
      redirect: () => useAuthStore().homePath,
      children: [
        { path: 'workbench', name: 'Workbench', component: () => import('@/views/WorkbenchView.vue') },
        { path: 'dashboard/overview', name: 'OverviewDashboard', component: () => import('@/views/OverviewDashboardView.vue') },
        { path: 'accounts', name: 'AccountManage', component: () => import('@/views/AccountManageView.vue') },
        // 待细化的模块先使用共享预览模板。
        { path: 'dashboard/aftersales', name: 'AftersalesDashboard', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'aftersales' } },
        { path: 'dashboard/warfare', name: 'WarfareDashboard', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'warfare' } },
        { path: 'dashboard/service', name: 'ServiceDashboard', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'service' } },
        { path: 'dashboard/accident', name: 'AccidentDashboard', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'accidentDash' } },
        { path: 'customer', name: 'Customer', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'customer' } },
        { path: 'repair', name: 'Repair', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'repair' } },
        { path: 'repair/sa-order', name: 'SaOrder', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'saOrder' } },
        { path: 'solicitation', name: 'Solicitation', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'solicitation' } },
        { path: 'renewal', name: 'Renewal', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'renewal' } },
        { path: 'accident', name: 'Accident', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'accident' } },
        { path: 'callback', name: 'Callback', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'callback' } },
        { path: 'complaint', name: 'Complaint', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'complaint' } },
        { path: 'target', name: 'Target', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'target' } },
        { path: 'ai-chat', name: 'AiChat', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'aiChat' } },
        { path: 'ai-call', name: 'AiCall', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'aiCall' } }
      ]
    }
  ]
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.path === '/login') return true
  if (!auth.isLoggedIn) return '/login'
  return auth.canVisit(to.path) || auth.homePath
})

export default router
