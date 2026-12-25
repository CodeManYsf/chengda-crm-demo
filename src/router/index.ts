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
        { path: 'accounts', redirect: '/system/staff' },
        { path: 'system/roles', name: 'RolePermission', component: () => import('@/views/RolePermissionView.vue') },
        { path: 'system/staff', name: 'StaffManage', component: () => import('@/views/AccountManageView.vue') },
        { path: 'system/brands', name: 'BrandManage', component: () => import('@/views/BrandManageView.vue') },
        { path: 'system/dicts', name: 'DataDict', component: () => import('@/views/DataDictView.vue') },
        { path: 'system/org', redirect: '/system/brands' },
        // 待细化的模块先使用共享预览模板。
        { path: 'dashboard/aftersales', name: 'AftersalesDashboard', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'aftersales' } },
        { path: 'dashboard/warfare', name: 'WarfareDashboard', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'warfare' } },
        { path: 'dashboard/service', name: 'ServiceDashboard', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'service' } },
        { path: 'dashboard/accident', name: 'AccidentDashboard', component: () => import('@/views/ModulePlaceholderView.vue'), meta: { key: 'accidentDash' } },
        { path: 'customer', name: 'Customer', component: () => import('@/views/CustomerVehiclesView.vue') },
        { path: 'repair', name: 'Repair', component: () => import('@/views/RepairOrdersView.vue') },
        { path: 'repair/sa-order', name: 'SaOrder', component: () => import('@/views/FullServiceOrderView.vue') },
        { path: 'solicitation', name: 'Solicitation', component: () => import('@/views/SolicitationLeadsView.vue') },
        { path: 'renewal', name: 'Renewal', component: () => import('@/views/RenewalLeadsView.vue') },
        { path: 'accident', name: 'Accident', component: () => import('@/views/AccidentLeadsView.vue') },
        { path: 'callback', name: 'Callback', component: () => import('@/views/CallbackManageView.vue') },
        { path: 'complaint', name: 'Complaint', component: () => import('@/views/ComplaintLedgerView.vue') },
        { path: 'target', name: 'Target', component: () => import('@/views/TargetManageView.vue') },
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
  if (to.path === '/accounts') return '/system/staff'
  if (to.path === '/system/org') return '/system/brands'
  return auth.canVisit(to.path) || auth.homePath
})

export default router
