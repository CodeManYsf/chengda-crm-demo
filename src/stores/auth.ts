import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { NAV_ITEMS, ROLES, STORES } from '@/mock/orgData'
import type { RoleDefinition, StoreNode, TerminalType } from '@/types/crm'

export const useAuthStore = defineStore('auth', () => {
  const isLoggedIn = ref<boolean>(false)
  const currentRoleCode = ref<string>('STORE_MANAGER')
  const userName = ref<string>('陈志强')
  const userPhone = ref<string>('13812345678')
  /** 演示开关：是否展示 P1 年后预览项 */
  const showP1Preview = ref<boolean>(false)

  const currentRole = computed<RoleDefinition>(() => {
    return ROLES.find((r) => r.code === currentRoleCode.value) || ROLES[0]
  })

  const terminal = computed<TerminalType>(() => currentRole.value.terminal)

  const visibleMenus = computed(() => {
    return NAV_ITEMS.filter((item) => {
      if (!item.terminals.includes(terminal.value)) return false
      if (!showP1Preview.value && item.phase === 'P1') return false
      return currentRole.value.allowedMenus.includes(item.path)
    })
  })

  const authorizedStores = computed<StoreNode[]>(() => {
    const role = currentRole.value
    if (role.scopeType === 'ALL') return STORES
    if (role.scopeType === 'BRAND' && role.defaultOrg.brandId) {
      return STORES.filter((s) => s.brandId === role.defaultOrg.brandId)
    }
    if (role.scopeType === 'PARK' && role.defaultOrg.parkId) {
      return STORES.filter((s) => s.parkId === role.defaultOrg.parkId)
    }
    if (role.defaultOrg.storeId) {
      return STORES.filter((s) => s.id === role.defaultOrg.storeId)
    }
    return []
  })

  function loginAs(roleCode: string, phone?: string) {
    currentRoleCode.value = roleCode
    isLoggedIn.value = true
    userPhone.value = phone ?? ''
    const roleMap: Record<string, string> = {
      STORE_MANAGER: '陈志强',
      AFTER_SALES_CLERK: '林晓燕',
      SOLICITATION_SPECIALIST: '赵敏',
      CS_CALLBACK: '王丽华',
      SA_FULL_SERVICE: '周伟明',
      SYS_ADMIN: '系统管理员',
      GROUP_EXEC: '张建国',
      BRAND_MANAGER: '李明',
      GROUP_FINANCE: '刘芳'
    }
    userName.value = roleMap[roleCode] || '演示用户'
  }

  const homePath = computed(() => currentRole.value.canManageAccount
    ? '/accounts'
    : visibleMenus.value[0]?.path || '/login')

  function canVisit(path: string) {
    return visibleMenus.value.some(item => item.path === path)
  }

  function switchRole(roleCode: string) {
    loginAs(roleCode)
  }

  function logout() {
    isLoggedIn.value = false
  }

  /** 手机号脱敏（依据权限管理设计 V0.1 固定角色规则） */
  function formatPhone(phone: string): string {
    if (!phone) return '-'
    if (currentRole.value.masking.phone === 'full') return phone
    return phone.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2')
  }

  /** 金额脱敏（含待客户确认标记） */
  function formatAmount(amount: number): string {
    const mode = currentRole.value.masking.amount
    if (mode === 'full') return `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`
    return '¥***.**'
  }

  return {
    isLoggedIn,
    currentRoleCode,
    currentRole,
    terminal,
    userName,
    userPhone,
    showP1Preview,
    visibleMenus,
    homePath,
    canVisit,
    authorizedStores,
    loginAs,
    switchRole,
    logout,
    formatPhone,
    formatAmount
  }
})
