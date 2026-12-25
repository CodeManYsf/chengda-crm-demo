import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  BRAND_CATALOG,
  INITIAL_AUDIT_LOGS,
  INITIAL_FIXED_ROLES,
  MENU_CATALOG,
  ORG_CATALOG,
  SCOPE_TYPE_LABELS,
  buildInitialAccounts,
  type PermissionAuditLog,
  type RbacRole,
  type RbacScopeType,
  type StaffAccount,
  type StaffGrant
} from '@/mock/rbac'
import { STORES } from '@/mock/orgData'
import { useSolicitationStore } from '@/stores/solicitation'
import { useRenewalStore } from '@/stores/renewal'
import { useCallbackStore } from '@/stores/callback'
import { useComplaintStore } from '@/stores/complaint'

function nowText(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

function ensureRoleMenus(role: RbacRole): RbacRole {
  for (const item of MENU_CATALOG) {
    if (role.menuPermissions.some((p) => p.menuPath === item.path)) continue
    const admin = role.code === 'SYS_ADMIN'
    role.menuPermissions.push({
      menuPath: item.path,
      canQuery: admin,
      canImport: false,
      canHandle: admin && item.handleSupported
    })
  }
  return role
}

export interface GrantCoverage {
  grantId: string
  roleCode: string
  roleName: string
  scopeType: RbacScopeType
  scopeText: string
  allStores: boolean
  storeIds: string[]
  canQuery: boolean
  canImport: boolean
  canHandle: boolean
}

export interface MenuEffectiveEntry {
  menuPath: string
  menuTitle: string
  moduleName: string
  phase: string
  canQuery: boolean
  canImport: boolean
  canHandle: boolean
  querySources: string[]
  importSources: string[]
  queryStoreIds: string[]
  importStoreIds: string[]
  queryAllStores: boolean
  importAllStores: boolean
}

export interface EffectivePermissions {
  accountId: string
  employeeNo: string
  name: string
  isEnabled: boolean
  activeGrants: GrantCoverage[]
  menus: MenuEffectiveEntry[]
  allowedMenuPaths: string[]
  authorizedStoreIds: string[]
  hasAllStoreAccess: boolean
  canImportAny: boolean
  maskingNotes: { roleName: string; phone: string; idCard: string; repairAmount: string; totalRevenue: string; complaint: string }[]
}

export interface PendingBusinessSummary {
  solicitation: number
  renewal: number
  callback: number
  complaint: number
  total: number
}

export const useRbacStore = defineStore('rbac', () => {
  const roles = ref<RbacRole[]>(clone(INITIAL_FIXED_ROLES).map(ensureRoleMenus))
  const accounts = ref<StaffAccount[]>(buildInitialAccounts())
  const orgs = ref(clone(ORG_CATALOG))
  const brands = ref(clone(BRAND_CATALOG))
  const auditLogs = ref<PermissionAuditLog[]>(clone(INITIAL_AUDIT_LOGS))

  function pushAudit(
    operator: string,
    actionType: PermissionAuditLog['actionType'],
    targetName: string,
    detail: string
  ) {
    auditLogs.value.unshift({
      id: `LOG-${Date.now().toString().slice(-6)}-${auditLogs.value.length + 1}`,
      time: nowText(),
      operator,
      actionType,
      targetName,
      detail
    })
  }

  function findRole(code: string): RbacRole | undefined {
    return roles.value.find((r) => r.code === code)
  }

  function findAccountById(id: string): StaffAccount | undefined {
    return accounts.value.find((a) => a.id === id)
  }

  function findAccountByPhone(phone: string): StaffAccount | undefined {
    const clean = phone.trim()
    return accounts.value.find((a) => a.phone === clean)
  }

  function roleUserCount(roleCode: string): number {
    return accounts.value.filter(
      (a) => a.status !== '已停用' && a.grants.some((g) => g.status === '生效' && g.roleCode === roleCode)
    ).length
  }

  function resolveGrantStoreIds(grant: StaffGrant): { allStores: boolean; storeIds: string[]; scopeText: string } {
    if (grant.scopeType === 'SYSTEM') {
      return { allStores: true, storeIds: STORES.map((s) => s.id), scopeText: '成达集团' }
    }
    if (grant.scopeType === 'ALL') {
      return { allStores: true, storeIds: STORES.map((s) => s.id), scopeText: '集团全部门店' }
    }
    if (grant.scopeType === 'BRAND') {
      const bNames = grant.brandIds
        .map((bid) => brands.value.find((b) => b.id === bid)?.name || bid)
        .join('、')
      const matched = STORES.filter((s) => grant.brandIds.includes(s.brandId)).map((s) => s.id)
      return {
        allStores: false,
        storeIds: matched,
        scopeText: bNames ? `品牌：${bNames}` : '指定品牌（未选）'
      }
    }
    if (grant.scopeType === 'TEAM') {
      const tNames = grant.teamIds
        .map((tid) => orgs.value.find((o) => o.id === tid)?.name || tid)
        .join('、')
      // Team grants also include any explicitly assigned storeIds; do not auto-grant all group stores!
      const sNames = grant.storeIds
        .map((sid) => STORES.find((s) => s.id === sid)?.name || sid)
        .join('、')
      const text = [tNames ? `团队：${tNames}` : '', sNames ? `覆盖门店：${sNames}` : '覆盖门店待确认']
        .filter(Boolean)
        .join(' / ')
      return { allStores: false, storeIds: [...grant.storeIds], scopeText: text || '指定团队' }
    }
    const sNames = grant.storeIds
      .map((sid) => STORES.find((s) => s.id === sid)?.name || sid)
      .join('、')
    const prefix = grant.scopeType === 'SELF' ? '本人负责 · ' : '指定门店 · '
    return {
      allStores: false,
      storeIds: [...grant.storeIds],
      scopeText: sNames ? `${prefix}${sNames}` : `${SCOPE_TYPE_LABELS[grant.scopeType]}（未选门店）`
    }
  }

  function computeEffectivePermissions(accountId: string): EffectivePermissions | null {
    const acc = findAccountById(accountId)
    if (!acc) return null

    const isEnabled = acc.status === '已启用'
    const activeRawGrants = isEnabled ? acc.grants.filter((g) => g.status === '生效') : []

    const activeGrants: GrantCoverage[] = []
    const menuMap = new Map<string, MenuEffectiveEntry>()
    const allStoreSet = new Set<string>()
    let hasAllStoreAccess = false
    const seenMaskRoles = new Set<string>()
    const maskingNotes: EffectivePermissions['maskingNotes'] = []

    for (const m of MENU_CATALOG) {
      menuMap.set(m.path, {
        menuPath: m.path,
        menuTitle: m.title,
        moduleName: m.moduleName,
        phase: m.phase,
        canQuery: false,
        canImport: false,
        canHandle: false,
        querySources: [],
        importSources: [],
        queryStoreIds: [],
        importStoreIds: [],
        queryAllStores: false,
        importAllStores: false
      })
    }

    for (const g of activeRawGrants) {
      const role = findRole(g.roleCode)
      if (!role || role.status !== '启用') continue
      const resolved = resolveGrantStoreIds(g)
      if (resolved.allStores) hasAllStoreAccess = true
      resolved.storeIds.forEach((sid) => allStoreSet.add(sid))

      const hasAnyImport = role.menuPermissions.some((p) => p.canImport)
      const hasAnyHandle = role.menuPermissions.some((p) => p.canHandle)
      activeGrants.push({
        grantId: g.id,
        roleCode: role.code,
        roleName: role.name,
        scopeType: g.scopeType,
        scopeText: resolved.scopeText,
        allStores: resolved.allStores,
        storeIds: resolved.storeIds,
        canQuery: role.menuPermissions.some((p) => p.canQuery),
        canImport: hasAnyImport,
        canHandle: hasAnyHandle
      })

      if (!seenMaskRoles.has(role.code)) {
        seenMaskRoles.add(role.code)
        maskingNotes.push({
          roleName: role.name,
          phone: role.masking.phone,
          idCard: role.masking.idCard,
          repairAmount: role.masking.repairAmount,
          totalRevenue: role.masking.totalRevenue,
          complaint: role.masking.complaint
        })
      }

      const sourceLabel = `${role.name}（${resolved.scopeText}）`
      for (const perm of role.menuPermissions) {
        const entry = menuMap.get(perm.menuPath)
        if (!entry) continue
        if (perm.canQuery) {
          entry.canQuery = true
          entry.querySources.push(sourceLabel)
          if (resolved.allStores) entry.queryAllStores = true
          resolved.storeIds.forEach((sid) => {
            if (!entry.queryStoreIds.includes(sid)) entry.queryStoreIds.push(sid)
          })
        }
        if (perm.canImport) {
          entry.canImport = true
          entry.importSources.push(sourceLabel)
          if (resolved.allStores) entry.importAllStores = true
          resolved.storeIds.forEach((sid) => {
            if (!entry.importStoreIds.includes(sid)) entry.importStoreIds.push(sid)
          })
        }
        if (perm.canHandle) {
          entry.canHandle = true
        }
      }
    }

    const menus = Array.from(menuMap.values()).filter((m) => m.canQuery)
    return {
      accountId: acc.id,
      employeeNo: acc.employeeNo,
      name: acc.name,
      isEnabled,
      activeGrants,
      menus,
      allowedMenuPaths: menus.map((m) => m.menuPath),
      authorizedStoreIds: hasAllStoreAccess ? STORES.map((s) => s.id) : Array.from(allStoreSet),
      hasAllStoreAccess,
      canImportAny: menus.some((m) => m.canImport),
      maskingNotes
    }
  }

  function toggleRoleMenuPermission(
    roleCode: string,
    menuPath: string,
    field: 'canQuery' | 'canImport' | 'canHandle',
    value: boolean,
    operator: string
  ) {
    const role = findRole(roleCode)
    if (!role) return
    const item = role.menuPermissions.find((p) => p.menuPath === menuPath)
    const meta = MENU_CATALOG.find((m) => m.path === menuPath)
    if (!item || !meta) return

    if (field === 'canQuery') {
      item.canQuery = value
      if (!value) {
        item.canImport = false
        item.canHandle = false
      }
    } else if (field === 'canImport' && meta.importSupported) {
      item.canImport = value
      if (value) item.canQuery = true
    } else if (field === 'canHandle' && meta.handleSupported) {
      item.canHandle = value
      if (value) item.canQuery = true
    }

    const actionName = field === 'canQuery' ? '菜单/查询' : field === 'canImport' ? '导入' : '办理/维护'
    pushAudit(
      operator,
      '角色权限变更',
      `${role.name} · ${meta.title}`,
      `${value ? '开启' : '关闭'}「${actionName}」权限（企微与飞书同步生效）`
    )
  }

  function createRole(
    payload: {
      name: string
      code: string
      description: string
      defaultScopeType: RbacScopeType
      terminals: RbacRole['terminals']
    },
    operator: string
  ) {
    const name = payload.name.trim()
    const code = payload.code.trim().toUpperCase()
    if (!name) return { ok: false, message: '请填写角色名称' }
    if (!/^[A-Z][A-Z0-9_]{1,31}$/.test(code)) {
      return { ok: false, message: '角色编码需以字母开头，仅含大写字母、数字和下划线' }
    }
    if (roles.value.some((role) => role.code === code)) {
      return { ok: false, message: '角色编码已存在' }
    }
    if (roles.value.some((role) => role.name === name)) {
      return { ok: false, message: '角色名称已存在' }
    }
    if (!payload.terminals.length) return { ok: false, message: '请至少选择一个适用端' }
    if (payload.defaultScopeType === 'SYSTEM') {
      return { ok: false, message: '新建角色不能使用系统管理范围' }
    }

    const nextNo = roles.value.reduce((max, role) => {
      const n = Number(role.id.replace(/^R/, ''))
      return Number.isFinite(n) ? Math.max(max, n) : max
    }, 0) + 1

    const role: RbacRole = {
      id: `R${String(nextNo).padStart(2, '0')}`,
      code,
      name,
      terminals: [...payload.terminals],
      defaultScopeType: payload.defaultScopeType,
      scopeRequirement: SCOPE_TYPE_LABELS[payload.defaultScopeType],
      description: payload.description.trim(),
      status: '启用',
      masking: {
        phone: '隐藏',
        idCard: '隐藏',
        repairAmount: '隐藏',
        totalRevenue: '隐藏',
        complaint: '隐藏',
        note: '新建角色默认隐藏敏感字段，放开前需单独确认。'
      },
      menuPermissions: MENU_CATALOG.map((item) => ({
        menuPath: item.path,
        canQuery: false,
        canImport: false,
        canHandle: false
      }))
    }
    roles.value.push(role)
    pushAudit(operator, '角色权限变更', role.name, `新建角色「${role.name}」（${role.code}），菜单权限待配置`)
    return { ok: true, message: `已新建「${role.name}」`, code: role.code }
  }

  function updateRoleProfile(
    roleCode: string,
    payload: { name: string; description: string },
    operator: string
  ) {
    const role = findRole(roleCode)
    if (!role) return { ok: false, message: '角色不存在' }
    const name = payload.name.trim()
    if (!name) return { ok: false, message: '请填写角色名称' }
    role.name = name
    role.description = payload.description.trim()
    pushAudit(operator, '角色权限变更', role.name, '已更新角色名称与描述')
    return { ok: true, message: `已保存「${role.name}」` }
  }

  function setRoleStatus(roleCode: string, status: '启用' | '停用', operator: string) {
    const role = findRole(roleCode)
    if (!role) return { ok: false, message: '角色不存在' }
    if (role.code === 'SYS_ADMIN' && status === '停用') {
      return { ok: false, message: '系统管理员角色不能停用' }
    }
    if (status === '停用' && roleUserCount(roleCode) > 0) {
      return { ok: false, message: '该角色仍有授权人员，请先撤销授权再停用' }
    }
    role.status = status
    pushAudit(operator, '角色权限变更', role.name, `角色状态改为「${status}」`)
    return { ok: true, message: `「${role.name}」已${status}` }
  }

  function saveRoleMenuPermissions(
    roleCode: string,
    nextPerms: { menuPath: string; canQuery: boolean; canImport: boolean; canHandle: boolean }[],
    operator: string
  ) {
    const role = findRole(roleCode)
    if (!role) return { ok: false, message: '角色不存在' }
    for (const next of nextPerms) {
      const item = role.menuPermissions.find((p) => p.menuPath === next.menuPath)
      const meta = MENU_CATALOG.find((m) => m.path === next.menuPath)
      if (!item || !meta) continue
      item.canQuery = next.canQuery
      item.canImport = meta.importSupported && next.canImport && next.canQuery
      item.canHandle = meta.handleSupported && next.canHandle && next.canQuery
      if (item.canImport || item.canHandle) item.canQuery = true
    }
    pushAudit(operator, '角色权限变更', role.name, '已保存该角色的菜单、查询、导入与办理权限，企微与飞书同步生效')
    return { ok: true, message: `已保存「${role.name}」的权限配置` }
  }

  function createAccount(
    payload: {
      name: string
      phone: string
      orgId: string
      rawJob: string
      remark: string
      wecomBound: boolean
      feishuBound: boolean
      enableNow: boolean
    },
    operator: string
  ): { ok: boolean; message: string; account?: StaffAccount } {
    const name = payload.name.trim()
    const phone = payload.phone.trim()
    if (!name) return { ok: false, message: '请填写员工姓名' }
    if (!/^1\d{10}$/.test(phone)) return { ok: false, message: '请输入正确的 11 位手机号' }
    if (accounts.value.some((a) => a.phone === phone)) {
      return { ok: false, message: `手机号 ${phone} 已存在，系统不允许重复开通，请核对是否同名或兼岗` }
    }

    const maxNo = accounts.value.reduce((max, a) => {
      const n = parseInt(a.employeeNo, 10)
      return Number.isFinite(n) && n > max ? n : max
    }, 0)
    if (maxNo >= 99999) {
      return { ok: false, message: '员工编号已达到 99999 上限，已暂停分配，请联系管理员扩容' }
    }
    const employeeNo = String(maxNo + 1).padStart(5, '0')
    const org = orgs.value.find((o) => o.id === payload.orgId) || orgs.value[0]

    const acc: StaffAccount = {
      id: `acc-${employeeNo}`,
      employeeNo,
      name,
      phone,
      password: phone.slice(-8),
      status: payload.enableNow ? '已启用' : '待启用',
      wecomBound: payload.wecomBound,
      feishuBound: payload.feishuBound,
      isDualOrg: false,
      hasPendingJob: !payload.rawJob.trim(),
      hasPendingOrg: org.pendingConfirm,
      remark: payload.remark.trim(),
      appointments: [
        {
          id: `APT-${employeeNo}-1`,
          rowNo: 0,
          rawBrand: org.brandNames,
          rawOrg: org.name,
          orgId: org.id,
          orgCode: org.orgCode,
          rawJob: payload.rawJob.trim() || '待核岗位',
          suggestedRoleCode: '',
          note: '管理员手工新增'
        }
      ],
      grants: []
    }
    accounts.value.unshift(acc)
    pushAudit(
      operator,
      '新增账号',
      `${acc.name} (${acc.employeeNo})`,
      `开通手机号 ${phone}（初始密码为手机号后8位），任职 ${org.name} / ${acc.appointments[0].rawJob}，状态：${acc.status}`
    )
    return { ok: true, message: `已创建账号 ${acc.name}（编号 ${acc.employeeNo}）`, account: acc }
  }

  function enableAccount(accountId: string, operator: string): { ok: boolean; message: string } {
    const acc = findAccountById(accountId)
    if (!acc) return { ok: false, message: '账号不存在' }
    if (!/^1\d{10}$/.test(acc.phone)) return { ok: false, message: '手机号格式无效，无法启用' }
    acc.status = '已启用'
    pushAudit(operator, '开通启用', `${acc.name} (${acc.employeeNo})`, '账号状态变更为「已启用」，允许凭已绑定身份或手机号登录')
    return { ok: true, message: `已启用 ${acc.name}` }
  }

  function bindIdentity(accountId: string, terminal: 'wecom' | 'feishu', bound: boolean, operator: string) {
    const acc = findAccountById(accountId)
    if (!acc) return
    if (terminal === 'wecom') acc.wecomBound = bound
    else acc.feishuBound = bound
    const label = terminal === 'wecom' ? '企业微信' : '飞书'
    pushAudit(operator, '身份绑定', `${acc.name} (${acc.employeeNo})`, `${bound ? '绑定' : '解绑'}${label}身份`)
  }

  function resetPassword(accountId: string, operator: string): string {
    const acc = findAccountById(accountId)
    if (!acc) return ''
    acc.password = acc.phone.slice(-8)
    pushAudit(operator, '重置密码', `${acc.name} (${acc.employeeNo})`, '已将登录密码重置为手机号后 8 位')
    return acc.password
  }

  function addGrant(
    accountId: string,
    payload: {
      appointmentId: string
      roleCode: string
      scopeType: RbacScopeType
      brandIds: string[]
      storeIds: string[]
      teamIds: string[]
    },
    operator: string
  ): { ok: boolean; message: string } {
    const acc = findAccountById(accountId)
    const role = findRole(payload.roleCode)
    if (!acc || !role) return { ok: false, message: '账号或角色不存在' }
    if (role.status !== '启用') return { ok: false, message: '停用角色不能再授权' }
    if (payload.scopeType === 'BRAND' && payload.brandIds.length === 0) {
      return { ok: false, message: '按品牌授权时请至少选择一个品牌' }
    }
    if ((payload.scopeType === 'STORE' || payload.scopeType === 'SELF') && payload.storeIds.length === 0) {
      return { ok: false, message: '请至少选择一个授权门店' }
    }
    if (payload.scopeType === 'TEAM' && payload.teamIds.length === 0) {
      return { ok: false, message: '请选择所属团队' }
    }

    const grant: StaffGrant = {
      id: `GRT-${acc.employeeNo}-${Date.now().toString().slice(-4)}`,
      appointmentId: payload.appointmentId || acc.appointments[0]?.id || '',
      roleCode: role.code,
      scopeType: payload.scopeType,
      brandIds: [...payload.brandIds],
      storeIds: [...payload.storeIds],
      teamIds: [...payload.teamIds],
      status: '生效',
      grantedAt: nowText(),
      grantedBy: operator
    }
    acc.grants.unshift(grant)
    const resolved = resolveGrantStoreIds(grant)
    pushAudit(
      operator,
      '分配授权',
      `${acc.name} (${acc.employeeNo})`,
      `分配角色「${role.name}」，范围：${resolved.scopeText}（合并生效）`
    )
    return { ok: true, message: `已为 ${acc.name} 分配「${role.name}」` }
  }

  function revokeGrant(accountId: string, grantId: string, operator: string) {
    const acc = findAccountById(accountId)
    if (!acc) return
    const g = acc.grants.find((item) => item.id === grantId)
    if (!g || g.status === '已撤销') return
    g.status = '已撤销'
    g.revokedAt = nowText()
    g.revokedBy = operator
    const roleName = findRole(g.roleCode)?.name || g.roleCode
    const resolved = resolveGrantStoreIds(g)
    pushAudit(
      operator,
      '撤销授权',
      `${acc.name} (${acc.employeeNo})`,
      `撤销角色「${roleName}」（${resolved.scopeText}），该项立即失效，其他有效授权继续生效`
    )
  }

  function getPendingBusinessSummary(account: StaffAccount): PendingBusinessSummary {
    const sol = useSolicitationStore()
    const ren = useRenewalStore()
    const cb = useCallbackStore()
    const comp = useComplaintStore()
    const name = account.name

    const solicitation = sol.leads.filter((l) => l.currentOwner === name && l.rawStatus !== '已战败' && l.rawStatus !== '已转化' && l.rawStatus !== '已完成').length
    const renewal = ren.leads.filter((l) => l.currentOwner === name && l.rawStatus !== '已出单' && l.rawStatus !== '已成交' && l.rawStatus !== '已战败').length
    const callback = cb.tasks.filter((t) => t.currentOwner === name && t.taskStatus !== '已完成' && t.taskStatus !== '免访').length
    const complaint = comp.cases.filter((c) => c.handler === name && c.status !== '已闭环').length

    return {
      solicitation,
      renewal,
      callback,
      complaint,
      total: solicitation + renewal + callback + complaint
    }
  }

  function disableAccountWithHandover(
    accountId: string,
    payload: {
      mode: 'all' | 'byModule'
      targetAllId: string
      targets: {
        solicitation: string
        renewal: string
        callback: string
        complaint: string
      }
    },
    operator: string
  ): { ok: boolean; message: string } {
    const acc = findAccountById(accountId)
    if (!acc) return { ok: false, message: '账号不存在' }
    if (acc.isBuiltInAdmin) return { ok: false, message: '预置系统管理员不可停用' }

    const summary = getPendingBusinessSummary(acc)
    const sol = useSolicitationStore()
    const ren = useRenewalStore()
    const cb = useCallbackStore()
    const comp = useComplaintStore()

    const resolveName = (id: string) => findAccountById(id)?.name || ''
    const detailParts: string[] = []

    if (summary.total > 0) {
      if (payload.mode === 'all') {
        const receiver = resolveName(payload.targetAllId)
        if (!receiver) return { ok: false, message: '请选择整包交接接收人' }
        if (summary.solicitation > 0) {
          sol.leads.forEach((l) => { if (l.currentOwner === acc.name) l.currentOwner = receiver })
        }
        if (summary.renewal > 0) {
          ren.leads.forEach((l) => { if (l.currentOwner === acc.name) l.currentOwner = receiver })
        }
        if (summary.callback > 0) {
          cb.tasks.forEach((t) => { if (t.currentOwner === acc.name && t.taskStatus !== '已完成' && t.taskStatus !== '免访') t.currentOwner = receiver })
        }
        if (summary.complaint > 0) {
          comp.cases.forEach((c) => { if (c.handler === acc.name && c.status !== '已闭环') c.handler = receiver })
        }
        detailParts.push(`整包交接 ${summary.total} 条未完结业务给 ${receiver}`)
      } else {
        if (summary.solicitation > 0) {
          const r = resolveName(payload.targets.solicitation)
          if (!r) return { ok: false, message: '请选择招揽模块接收人' }
          sol.leads.forEach((l) => { if (l.currentOwner === acc.name) l.currentOwner = r })
          detailParts.push(`招揽 ${summary.solicitation} 条 → ${r}`)
        }
        if (summary.renewal > 0) {
          const r = resolveName(payload.targets.renewal)
          if (!r) return { ok: false, message: '请选择续保模块接收人' }
          ren.leads.forEach((l) => { if (l.currentOwner === acc.name) l.currentOwner = r })
          detailParts.push(`续保 ${summary.renewal} 条 → ${r}`)
        }
        if (summary.callback > 0) {
          const r = resolveName(payload.targets.callback)
          if (!r) return { ok: false, message: '请选择内访模块接收人' }
          cb.tasks.forEach((t) => { if (t.currentOwner === acc.name && t.taskStatus !== '已完成' && t.taskStatus !== '免访') t.currentOwner = r })
          detailParts.push(`内访 ${summary.callback} 条 → ${r}`)
        }
        if (summary.complaint > 0) {
          const r = resolveName(payload.targets.complaint)
          if (!r) return { ok: false, message: '请选择客诉模块接收人' }
          comp.cases.forEach((c) => { if (c.handler === acc.name && c.status !== '已闭环') c.handler = r })
          detailParts.push(`客诉 ${summary.complaint} 条 → ${r}`)
        }
      }
    } else {
      detailParts.push('名下无未完结业务，直接停用')
    }

    acc.status = '已停用'
    pushAudit(
      operator,
      '停用交接',
      `${acc.name} (${acc.employeeNo})`,
      `已停用账号（保留编号 ${acc.employeeNo} 与历史经办记录，禁止企微/飞书及密码登录）；${detailParts.join('；')}`
    )
    return { ok: true, message: `已停用 ${acc.name} 并完成交接记录` }
  }

  function nextBrandCode() {
    const max = brands.value.reduce((n, item) => {
      const num = Number(item.brandCode.replace(/\D/g, ''))
      return Number.isFinite(num) ? Math.max(n, num) : n
    }, 0)
    return `BR${String(max + 1).padStart(5, '0')}`
  }

  function addBrand(name: string, operator: string) {
    const brandName = name.trim()
    if (!brandName) return { ok: false, message: '请填写品牌名称' }
    if (brands.value.some((item) => item.name === brandName)) return { ok: false, message: '品牌名称已存在' }
    const brand = {
      brandCode: nextBrandCode(),
      id: `brand-${Date.now().toString().slice(-6)}`,
      name: brandName,
      status: '启用' as const
    }
    brands.value.push(brand)
    pushAudit(operator, '品牌变更', brand.name, `新增品牌 ${brand.brandCode}`)
    return { ok: true, message: `已新增「${brand.name}」`, brand }
  }

  function setBrandStatus(brandId: string, status: '启用' | '停用', operator: string) {
    const brand = brands.value.find((item) => item.id === brandId)
    if (!brand) return { ok: false, message: '品牌不存在' }
    if (brand.status === status) return { ok: false, message: `品牌已是${status}` }
    brand.status = status
    pushAudit(operator, '品牌变更', brand.name, `${status}品牌 ${brand.brandCode}`)
    return { ok: true, message: `「${brand.name}」已${status}` }
  }

  const enabledAccounts = computed(() => accounts.value.filter((a) => a.status === '已启用'))

  return {
    roles,
    accounts,
    orgs,
    brands,
    auditLogs,
    enabledAccounts,
    findRole,
    findAccountById,
    findAccountByPhone,
    roleUserCount,
    resolveGrantStoreIds,
    computeEffectivePermissions,
    toggleRoleMenuPermission,
    createRole,
    updateRoleProfile,
    setRoleStatus,
    saveRoleMenuPermissions,
    createAccount,
    enableAccount,
    bindIdentity,
    resetPassword,
    addGrant,
    revokeGrant,
    getPendingBusinessSummary,
    disableAccountWithHandover,
    addBrand,
    setBrandStatus
  }
})
