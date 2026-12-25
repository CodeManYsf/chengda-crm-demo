import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { NAV_ITEMS, ROLES, STORES } from '@/mock/orgData'
import { useRbacStore } from '@/stores/rbac'
import type { OrgScopeType, RoleDefinition, StoreNode, TerminalType } from '@/types/crm'

const STORAGE_KEY = 'chengda_crm_session_v2'

interface SavedSession {
  isLoggedIn: boolean
  activeAccountId: string | null
  currentRoleCode: string
  activeTerminal: TerminalType
  userName: string
  userPhone: string
  showP1Preview: boolean
}

function loadSession(): SavedSession | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as SavedSession) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const rbac = useRbacStore()
  const saved = loadSession()

  const isLoggedIn = ref<boolean>(saved?.isLoggedIn ?? false)
  const activeAccountId = ref<string | null>(saved?.activeAccountId ?? 'acc-sys-admin')
  const currentRoleCode = ref<string>(saved?.currentRoleCode ?? 'SYS_ADMIN')
  const activeTerminal = ref<TerminalType>(saved?.activeTerminal ?? 'wecom')
  const userName = ref<string>(saved?.userName ?? '系统管理员')
  const userPhone = ref<string>(saved?.userPhone ?? '13812345678')
  /** 演示开关：是否展示 P1 年后预览项 */
  const showP1Preview = ref<boolean>(saved?.showP1Preview ?? false)

  function persist() {
    try {
      const payload: SavedSession = {
        isLoggedIn: isLoggedIn.value,
        activeAccountId: activeAccountId.value,
        currentRoleCode: currentRoleCode.value,
        activeTerminal: activeTerminal.value,
        userName: userName.value,
        userPhone: userPhone.value,
        showP1Preview: showP1Preview.value
      }
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // ignore storage failure
    }
  }

  const activeAccount = computed(() => {
    if (!activeAccountId.value) return null
    return rbac.findAccountById(activeAccountId.value) || null
  })

  const effectivePermissions = computed(() => {
    if (!activeAccountId.value) return null
    return rbac.computeEffectivePermissions(activeAccountId.value)
  })

  const baseRole = computed<RoleDefinition>(() => {
    return ROLES.find((r) => r.code === currentRoleCode.value) || ROLES[0]
  })

  /** 运行时角色聚合视图：账号模式按全部有效授权合并；演示视角模式联动角色权限配置 */
  const currentRole = computed<RoleDefinition>(() => {
    const eff = effectivePermissions.value
    if (activeAccount.value && eff) {
      const roleNames = [...new Set(eff.activeGrants.map((g) => g.roleName))]
      const scopeTexts = [...new Set(eff.activeGrants.map((g) => g.scopeText))]
      const primaryRoleCode = eff.activeGrants[0]?.roleCode || 'SYS_ADMIN'
      const matchedRbacRole = rbac.findRole(primaryRoleCode)
      const isSysAdmin = eff.activeGrants.some((g) => g.roleCode === 'SYS_ADMIN')

      let scopeType: OrgScopeType = 'STORE'
      if (eff.hasAllStoreAccess) scopeType = 'ALL'
      else if (eff.activeGrants.some((g) => g.scopeType === 'BRAND')) scopeType = 'BRAND'
      else if (eff.activeGrants.every((g) => g.scopeType === 'SELF')) scopeType = 'SELF'

      const phoneFull = isSysAdmin || eff.maskingNotes.some((m) => m.phone.includes('完整'))
      const amountFull = isSysAdmin || eff.maskingNotes.some((m) => m.repairAmount.includes('完整') || m.repairAmount.includes('只读'))
      const complaintFull = isSysAdmin || eff.maskingNotes.some((m) => m.complaint.includes('完整'))

      return {
        code: primaryRoleCode,
        name: roleNames.length > 1 ? roleNames.join(' + ') : (roleNames[0] || '未分配角色'),
        terminal: activeTerminal.value,
        scopeType,
        scopeLabel: scopeTexts.length ? scopeTexts.join('；') : '无有效授权范围',
        description: matchedRbacRole?.description || '多授权合并生效',
        canViewOverview: eff.allowedMenuPaths.includes('/dashboard/overview'),
        canImport: eff.canImportAny,
        canExport: false,
        canManageAccount: eff.allowedMenuPaths.includes('/system/staff') || eff.allowedMenuPaths.includes('/system/roles'),
        canEditTarget: eff.menus.some((m) => m.menuPath === '/target' && m.canHandle),
        masking: {
          phone: phoneFull ? 'full' : 'masked',
          amount: amountFull ? 'full' : 'masked',
          complaint: complaintFull ? 'full' : 'summary'
        },
        defaultOrg: {
          displayName: scopeTexts.length ? scopeTexts.join(' / ') : (activeAccount.value.appointments[0]?.rawOrg || '成达集团')
        },
        allowedMenus: eff.allowedMenuPaths
      }
    }

    // 演示评审角色视角：菜单与导入权限实时同步自角色权限配置
    const rbacRole = rbac.findRole(baseRole.value.code) || rbac.findRole(currentRoleCode.value)
    if (rbacRole) {
      const allowedMenus = rbacRole.menuPermissions.filter((p) => p.canQuery).map((p) => p.menuPath)
      const canImport = rbacRole.menuPermissions.some((p) => p.canImport)
      const phoneFull = rbacRole.masking.phone.includes('完整')
      const amountFull = rbacRole.masking.repairAmount.includes('完整') || rbacRole.masking.repairAmount.includes('只读')
      const complaintFull = rbacRole.masking.complaint.includes('完整')
      return {
        code: rbacRole.code,
        name: rbacRole.name,
        terminal: activeTerminal.value,
        scopeType: rbacRole.defaultScopeType === 'ALL' || rbacRole.defaultScopeType === 'SYSTEM'
          ? 'ALL'
          : rbacRole.defaultScopeType === 'BRAND'
            ? 'BRAND'
            : rbacRole.defaultScopeType === 'SELF'
              ? 'SELF'
              : 'STORE',
        scopeLabel: rbacRole.scopeRequirement,
        description: rbacRole.description,
        canViewOverview: allowedMenus.includes('/dashboard/overview'),
        canImport,
        canExport: false,
        canManageAccount: allowedMenus.includes('/system/staff') || allowedMenus.includes('/system/roles'),
        canEditTarget: rbacRole.menuPermissions.some((p) => p.menuPath === '/target' && p.canHandle),
        masking: {
          phone: phoneFull ? 'full' : 'masked',
          amount: amountFull ? 'full' : 'masked',
          complaint: complaintFull ? 'full' : 'summary'
        },
        defaultOrg: { displayName: rbacRole.scopeRequirement },
        allowedMenus
      }
    }

    return { ...baseRole.value, canExport: false }
  })

  const terminal = computed<TerminalType>(() => currentRole.value.terminal)

  const visibleMenus = computed(() => {
    const allowed = currentRole.value.allowedMenus
    return NAV_ITEMS.filter((item) => {
      if (!item.terminals.includes(terminal.value)) return false
      if (!showP1Preview.value && item.phase === 'P1') return false
      return allowed.includes(item.path)
    })
  })

  const authorizedStores = computed<StoreNode[]>(() => {
    const eff = effectivePermissions.value
    if (activeAccount.value && eff) {
      if (!eff.isEnabled || eff.activeGrants.length === 0) return []
      if (eff.hasAllStoreAccess) return STORES
      const idSet = new Set(eff.authorizedStoreIds)
      return STORES.filter((s) => idSet.has(s.id))
    }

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

  /** 校验指定业务模块的导入权限（支持校验目标门店是否落在有效授权内） */
  function canImportModule(menuPath: string, storeId?: string): boolean {
    const eff = effectivePermissions.value
    if (activeAccount.value && eff) {
      const m = eff.menus.find((x) => x.menuPath === menuPath)
      if (!m || !m.canImport) return false
      if (!storeId) return true
      return m.importAllStores || m.importStoreIds.includes(storeId)
    }
    const rbacRole = rbac.findRole(currentRole.value.code)
    if (rbacRole) {
      const p = rbacRole.menuPermissions.find((x) => x.menuPath === menuPath)
      if (!p?.canImport) return false
    } else if (!currentRole.value.canImport) {
      return false
    }
    if (!storeId) return true
    return authorizedStores.value.some((s) => s.id === storeId)
  }

  /** 账号密码登录（真实校验状态与手机号后 8 位初始密码） */
  function loginWithCredentials(phone: string, password: string): { ok: boolean; message: string } {
    const cleanPhone = phone.trim()
    if (!/^1\d{10}$/.test(cleanPhone)) {
      return { ok: false, message: '请输入正确的 11 位手机号' }
    }
    if (!password) {
      return { ok: false, message: '请输入密码' }
    }
    const acc = rbac.findAccountByPhone(cleanPhone)
    if (!acc) {
      return { ok: false, message: '该手机号尚未在 CRM 中开通账号，请联系系统管理员' }
    }
    if (acc.status === '已停用') {
      return { ok: false, message: '该账号已停用，禁止使用账号密码及企微/飞书登录' }
    }
    if (acc.status === '待启用') {
      return { ok: false, message: '该账号处于「待启用」状态，请联系系统管理员核对岗位并启用' }
    }
    if (acc.password !== password) {
      return { ok: false, message: '密码错误（初始密码为手机号后 8 位，忘记密码请联系系统管理员重置）' }
    }
    const eff = rbac.computeEffectivePermissions(acc.id)
    if (!eff || eff.activeGrants.length === 0) {
      return { ok: false, message: '该账号尚未分配任何有效岗位角色，无法进入业务页面' }
    }

    activeAccountId.value = acc.id
    currentRoleCode.value = eff.activeGrants[0].roleCode
    // 默认优先企微端；若仅绑定飞书或仅含飞书角色则进飞书端
    const firstRole = rbac.findRole(eff.activeGrants[0].roleCode)
    activeTerminal.value = !acc.wecomBound && acc.feishuBound
      ? 'feishu'
      : firstRole && !firstRole.terminals.includes('wecom')
        ? 'feishu'
        : 'wecom'
    userName.value = acc.name
    userPhone.value = acc.phone
    isLoggedIn.value = true
    persist()
    return { ok: true, message: `欢迎，${acc.name}` }
  }

  /** 企业微信 / 飞书免登身份校验（未绑定或账号停用均拦截） */
  function loginWithBoundAccount(term: TerminalType, accountId: string): { ok: boolean; message: string } {
    const acc = rbac.findAccountById(accountId)
    if (!acc) return { ok: false, message: '未找到匹配的 CRM 账号' }
    if (acc.status === '已停用') {
      return { ok: false, message: `账号「${acc.name}」已停用，禁止通过${term === 'wecom' ? '企业微信' : '飞书'}登录` }
    }
    if (acc.status === '待启用') {
      return { ok: false, message: `账号「${acc.name}」尚未启用，请联系系统管理员开通` }
    }
    if (term === 'wecom' && !acc.wecomBound) {
      return { ok: false, message: `「${acc.name}」尚未绑定企业微信身份，不能使用企微授权登录` }
    }
    if (term === 'feishu' && !acc.feishuBound) {
      return { ok: false, message: `「${acc.name}」尚未绑定飞书身份，不能使用飞书授权登录` }
    }
    const eff = rbac.computeEffectivePermissions(acc.id)
    if (!eff || eff.activeGrants.length === 0) {
      return { ok: false, message: `「${acc.name}」当前无有效角色授权，无法访问业务数据` }
    }

    activeAccountId.value = acc.id
    activeTerminal.value = term
    currentRoleCode.value = eff.activeGrants[0].roleCode
    userName.value = acc.name
    userPhone.value = acc.phone
    isLoggedIn.value = true
    persist()
    return { ok: true, message: `已通过${term === 'wecom' ? '企业微信' : '飞书'}登录：${acc.name}` }
  }

  /** 演示评审用：按预设角色视角切换（独立于正式员工登录） */
  function loginAs(roleCode: string, phone?: string) {
    activeAccountId.value = null
    currentRoleCode.value = roleCode
    const rbacRole = rbac.findRole(roleCode)
    const matched = ROLES.find((r) => r.code === roleCode)
    if (rbacRole) {
      activeTerminal.value = rbacRole.terminals.includes('wecom') ? 'wecom' : 'feishu'
      userName.value = `${rbacRole.name}（视角）`
    } else if (matched) {
      activeTerminal.value = matched.terminal
      const roleMap: Record<string, string> = {
        STORE_MANAGER: '陈志强（视角）',
        AFTER_SALES_CLERK: '林晓燕（视角）',
        SOLICITATION_SPECIALIST: '赵敏（视角）',
        CS_CALLBACK: '王丽华（视角）',
        SA_FULL_SERVICE: '周伟明（视角）',
        SYS_ADMIN: '系统管理员',
        GROUP_EXEC: '张建国（视角）',
        BRAND_MANAGER: '李明（视角）',
        GROUP_FINANCE: '刘芳（视角）'
      }
      userName.value = roleMap[roleCode] || '演示视角'
    } else {
      activeTerminal.value = 'wecom'
      userName.value = '演示视角'
    }
    isLoggedIn.value = true
    userPhone.value = phone ?? ''
    persist()
  }

  /** 本人修改密码 */
  function changePassword(oldPwd: string, newPwd: string): { ok: boolean; message: string } {
    if (!oldPwd || newPwd.length < 8) {
      return { ok: false, message: '请填写原密码和至少 8 位的新密码' }
    }
    if (activeAccount.value) {
      if (activeAccount.value.password !== oldPwd) {
        return { ok: false, message: '原密码不正确' }
      }
      activeAccount.value.password = newPwd
      return { ok: true, message: '密码修改成功，下次登录生效' }
    }
    return { ok: true, message: '演示视角密码修改成功' }
  }

  const homePath = computed(() => visibleMenus.value[0]?.path || '/login')

  function canVisit(path: string) {
    return visibleMenus.value.some((item) => item.path === path)
  }

  function switchRole(roleCode: string) {
    loginAs(roleCode)
  }

  function switchToAccount(accountId: string, term?: TerminalType) {
    const acc = rbac.findAccountById(accountId)
    if (!acc) return { ok: false, message: '账号不存在' }
    const targetTerm: TerminalType = term || (acc.wecomBound ? 'wecom' : 'feishu')
    return loginWithBoundAccount(targetTerm, accountId)
  }

  function logout() {
    isLoggedIn.value = false
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  watch(showP1Preview, () => {
    if (isLoggedIn.value) persist()
  })

  /** 手机号脱敏（依据固定角色规则） */
  function formatPhone(phone: string): string {
    if (!phone) return '-'
    if (currentRole.value.masking.phone === 'full') return phone
    return phone.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2')
  }

  /** 金额脱敏 */
  function formatAmount(amount: number): string {
    const mode = currentRole.value.masking.amount
    if (mode === 'full') return `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`
    return '¥***.**'
  }

  return {
    isLoggedIn,
    activeAccountId,
    activeAccount,
    effectivePermissions,
    currentRoleCode,
    currentRole,
    terminal,
    userName,
    userPhone,
    showP1Preview,
    visibleMenus,
    homePath,
    canVisit,
    canImportModule,
    canExport: computed(() => false),
    authorizedStores,
    loginWithCredentials,
    loginWithBoundAccount,
    loginAs,
    switchRole,
    switchToAccount,
    changePassword,
    logout,
    formatPhone,
    formatAmount
  }
})
