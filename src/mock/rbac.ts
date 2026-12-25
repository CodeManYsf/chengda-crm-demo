import { REAL_STAFF_SEED, type RawStaffAppointment } from './realStaffSeed'
import type { PhaseTag, TerminalType } from '@/types/crm'

export type RbacScopeType = 'SYSTEM' | 'ALL' | 'BRAND' | 'STORE' | 'TEAM' | 'SELF'

export type AccountStatus = '待启用' | '已启用' | '已停用'

export interface MenuCatalogItem {
  path: string
  title: string
  moduleName: string
  phase: PhaseTag
  terminals: TerminalType[]
  importSupported: boolean
  handleSupported: boolean
  note?: string
}

export interface RoleMenuPermission {
  menuPath: string
  canQuery: boolean
  canImport: boolean
  canHandle: boolean
}

export interface RoleFixedMasking {
  phone: string
  idCard: string
  repairAmount: string
  totalRevenue: string
  complaint: string
  note: string
}

export interface RbacRole {
  id: string
  code: string
  name: string
  terminals: TerminalType[]
  defaultScopeType: RbacScopeType
  scopeRequirement: string
  description: string
  status: '启用' | '停用'
  masking: RoleFixedMasking
  menuPermissions: RoleMenuPermission[]
}

export interface OrgUnitRecord {
  orgCode: string
  id: string
  name: string
  rawName: string
  orgType: '集团' | '园区' | '公司' | '部门' | '门店'
  parentOrgCode: string
  brandIds: string[]
  brandNames: string
  status: '启用' | '停用'
  pendingConfirm: boolean
  pendingNote: string
}

export interface BrandRecord {
  brandCode: string
  id: string
  name: string
  status: '启用' | '停用'
}

export interface StaffGrant {
  id: string
  appointmentId: string
  roleCode: string
  scopeType: RbacScopeType
  brandIds: string[]
  storeIds: string[]
  teamIds: string[]
  status: '生效' | '已撤销'
  grantedAt: string
  grantedBy: string
  revokedAt?: string
  revokedBy?: string
}

export interface StaffAccount {
  id: string
  employeeNo: string
  name: string
  phone: string
  password: string
  status: AccountStatus
  wecomBound: boolean
  feishuBound: boolean
  isDualOrg: boolean
  hasPendingJob: boolean
  hasPendingOrg: boolean
  isBuiltInAdmin?: boolean
  remark: string
  appointments: RawStaffAppointment[]
  grants: StaffGrant[]
}

export interface PermissionAuditLog {
  id: string
  time: string
  operator: string
  actionType: '开通启用' | '身份绑定' | '分配授权' | '撤销授权' | '角色权限变更' | '停用交接' | '重置密码' | '新增账号' | '字典变更' | '品牌变更' | '目标变更'
  targetName: string
  detail: string
}

export const SCOPE_TYPE_LABELS: Record<RbacScopeType, string> = {
  SYSTEM: '系统管理',
  ALL: '集团全部',
  BRAND: '指定品牌',
  STORE: '指定门店',
  TEAM: '指定团队',
  SELF: '本人负责'
}

export const BRAND_CATALOG: BrandRecord[] = [
  { brandCode: 'BR00001', id: 'brand-buick', name: '别克', status: '启用' },
  { brandCode: 'BR00002', id: 'brand-ford', name: '福特', status: '启用' },
  { brandCode: 'BR00003', id: 'brand-zeekr', name: '极氪', status: '启用' },
  { brandCode: 'BR00004', id: 'brand-jaguar', name: '捷豹', status: '启用' },
  { brandCode: 'BR00005', id: 'brand-lr', name: '路虎', status: '启用' },
  { brandCode: 'BR00006', id: 'brand-denza', name: '腾势', status: '启用' },
  { brandCode: 'BR00007', id: 'brand-fcb', name: '方程豹', status: '启用' },
  { brandCode: 'BR00008', id: 'brand-tesla', name: '特斯拉', status: '启用' }
]

export const ORG_CATALOG: OrgUnitRecord[] = [
  { orgCode: 'ORG00001', id: 'org-group', name: '成达集团', rawName: '集团总部', orgType: '集团', parentOrgCode: '', brandIds: [], brandNames: '全部代理品牌', status: '启用', pendingConfirm: false, pendingNote: '顶层组织，下级园区与公司层级待客户确认' },
  { orgCode: 'ORG00002', id: 's-1', name: '成唯达', rawName: '成唯达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-buick'], brandNames: '别克', status: '启用', pendingConfirm: false, pendingNote: '' },
  { orgCode: 'ORG00003', id: 's-2', name: '成上达', rawName: '成上达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-buick'], brandNames: '别克', status: '启用', pendingConfirm: false, pendingNote: '' },
  { orgCode: 'ORG00004', id: 's-3', name: '成裕达别克', rawName: '成裕达 别克', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-buick'], brandNames: '别克', status: '启用', pendingConfirm: false, pendingNote: '名单原值含空格「成裕达  别克」，作为名称别名核对' },
  { orgCode: 'ORG00005', id: 's-4', name: '成达崂山', rawName: '成达崂山', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-buick', 'brand-ford'], brandNames: '别克/福特', status: '启用', pendingConfirm: true, pendingNote: '9行名单标别克/福特，需确认跨品牌服务范围与业绩口径' },
  { orgCode: 'ORG00006', id: 's-5', name: '胶州福特', rawName: '胶州 福特', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-ford'], brandNames: '福特', status: '启用', pendingConfirm: true, pendingNote: '需确认与字段清单「成圆达胶州」的归属关系' },
  { orgCode: 'ORG00007', id: 's-6', name: '成圆达', rawName: '成圆达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-ford'], brandNames: '福特', status: '启用', pendingConfirm: true, pendingNote: '需确认对应成圆达李沧还是成圆达胶州网点' },
  { orgCode: 'ORG00008', id: 's-7', name: '成泰达', rawName: '成泰达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-ford'], brandNames: '福特', status: '启用', pendingConfirm: false, pendingNote: '' },
  { orgCode: 'ORG00009', id: 's-8', name: '成致达', rawName: '成致达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-ford'], brandNames: '福特', status: '启用', pendingConfirm: false, pendingNote: '' },
  { orgCode: 'ORG00010', id: 's-9', name: '胶州腾势', rawName: '胶州 腾势', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-denza'], brandNames: '腾势', status: '启用', pendingConfirm: true, pendingNote: '需确认与「成势达胶州分」是否为同一网点' },
  { orgCode: 'ORG00011', id: 's-10', name: '成势达', rawName: '成势达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-denza'], brandNames: '腾势', status: '启用', pendingConfirm: false, pendingNote: '' },
  { orgCode: 'ORG00012', id: 's-11', name: '成达腾势', rawName: '成达腾势', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-denza'], brandNames: '腾势', status: '启用', pendingConfirm: false, pendingNote: '' },
  { orgCode: 'ORG00013', id: 's-12', name: '成泽达', rawName: '成泽达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-tesla'], brandNames: '特斯拉', status: '启用', pendingConfirm: false, pendingNote: '' },
  { orgCode: 'ORG00014', id: 's-13', name: '成正达', rawName: '成正达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-fcb'], brandNames: '方程豹', status: '启用', pendingConfirm: false, pendingNote: '' },
  { orgCode: 'ORG00015', id: 's-14', name: '成泽/正达', rawName: '成泽/正达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-tesla', 'brand-fcb'], brandNames: '特斯拉/方程豹', status: '启用', pendingConfirm: true, pendingNote: '组合组织写法，需确认拆分为成泽达与成正达分别授权' },
  { orgCode: 'ORG00016', id: 's-15', name: '成旭达', rawName: '成旭达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-fcb'], brandNames: '方程豹', status: '启用', pendingConfirm: false, pendingNote: '' },
  { orgCode: 'ORG00017', id: 's-16', name: '唯圆达', rawName: '唯圆达', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-lr', 'brand-jaguar'], brandNames: '路虎/捷豹', status: '启用', pendingConfirm: false, pendingNote: '同一经营单位代理双品牌，仅授路虎时不得带出捷豹数据' },
  { orgCode: 'ORG00018', id: 's-17', name: '成泓', rawName: '成泓', orgType: '门店', parentOrgCode: 'ORG00001', brandIds: ['brand-lr'], brandNames: '路虎（看板标极氪待核）', status: '启用', pendingConfirm: true, pendingNote: 'CRM名单24行均标路虎，集团看板图标注极氪，待客户确认前保留原值' },
  { orgCode: 'ORG00019', id: 'team-feihu', name: '飞虎队', rawName: '飞虎队', orgType: '部门', parentOrgCode: 'ORG00001', brandIds: [], brandNames: '集团团队', status: '启用', pendingConfirm: true, pendingNote: '按团队维护，加入团队不自动获得全集团客户库权限，可管门店待确认' },
  { orgCode: 'ORG00020', id: 'team-cs', name: '集团客服', rawName: '集团客服', orgType: '部门', parentOrgCode: 'ORG00001', brandIds: [], brandNames: '集团团队', status: '启用', pendingConfirm: true, pendingNote: '按团队维护，可管理的门店与客诉范围待确认' }
]

export const MENU_CATALOG: MenuCatalogItem[] = [
  { path: '/workbench', title: '工作台', moduleName: '概览', phase: 'P0', terminals: ['wecom'], importSupported: false, handleSupported: false, note: 'P0框架/P1任务办理' },
  { path: '/dashboard/overview', title: '经营总览', moduleName: '概览', phase: 'P0', terminals: ['wecom', 'feishu'], importSupported: false, handleSupported: false, note: '按授权范围逐级下钻' },
  { path: '/customer', title: '车主车辆', moduleName: '售后维修', phase: 'P0', terminals: ['wecom'], importSupported: false, handleSupported: false, note: '从维修原表提取查询' },
  { path: '/repair', title: '维修工单', moduleName: '售后维修', phase: 'P0', terminals: ['wecom'], importSupported: true, handleSupported: false, note: '查询与原表导入分开授权' },
  { path: '/repair/sa-order', title: '全能修开单', moduleName: '售后维修', phase: 'P0', terminals: ['wecom'], importSupported: false, handleSupported: true, note: '仅全能修门店启用' },
  { path: '/solicitation', title: '招揽线索', moduleName: '客户运营', phase: 'P0', terminals: ['wecom'], importSupported: true, handleSupported: true, note: '原表导入与截图识别单独校验' },
  { path: '/renewal', title: '续保线索', moduleName: '客户运营', phase: 'P0', terminals: ['wecom'], importSupported: true, handleSupported: true, note: '不办理报价与保单' },
  { path: '/accident', title: '事故线索', moduleName: '客户运营', phase: 'P0', terminals: ['wecom'], importSupported: true, handleSupported: true, note: '是否纳入本期仍待确认' },
  { path: '/callback', title: '内访管理', moduleName: '客户服务', phase: 'P0', terminals: ['wecom'], importSupported: true, handleSupported: true, note: '售前/售后回访；低分不自动转客诉' },
  { path: '/complaint', title: '客诉台账', moduleName: '客户服务', phase: 'P0', terminals: ['wecom'], importSupported: true, handleSupported: true, note: '办理、定级与审核关闭' },
  { path: '/dashboard/aftersales', title: '售后产值', moduleName: '经营管理', phase: 'P0', terminals: ['feishu'], importSupported: false, handleSupported: false },
  { path: '/dashboard/warfare', title: '招揽与续保', moduleName: '经营管理', phase: 'P0', terminals: ['feishu'], importSupported: false, handleSupported: false },
  { path: '/dashboard/service', title: '回访与客诉', moduleName: '经营管理', phase: 'P0', terminals: ['feishu'], importSupported: false, handleSupported: false },
  { path: '/dashboard/accident', title: '事故与送修', moduleName: '经营管理', phase: 'P0', terminals: ['feishu'], importSupported: false, handleSupported: false },
  { path: '/target', title: '目标维护', moduleName: '经营管理', phase: 'P0', terminals: ['wecom'], importSupported: false, handleSupported: true, note: '按门店设定本期经营指标值' },
  { path: '/ai-chat', title: '经营分析问答', moduleName: 'AI 应用', phase: 'P1', terminals: ['feishu'], importSupported: false, handleSupported: false, note: '另需按42人名单逐人核验AI资格' },
  { path: '/ai-call', title: '通话录音解析', moduleName: 'AI 应用', phase: 'P1', terminals: ['wecom'], importSupported: false, handleSupported: false },
  { path: '/system/roles', title: '角色管理', moduleName: '系统管理', phase: 'P0', terminals: ['wecom', 'feishu'], importSupported: false, handleSupported: true, note: '仅系统管理员可用，两端共用配置' },
  { path: '/system/staff', title: '人员管理', moduleName: '系统管理', phase: 'P0', terminals: ['wecom', 'feishu'], importSupported: false, handleSupported: true, note: '仅系统管理员可用' },
  { path: '/system/brands', title: '品牌管理', moduleName: '系统管理', phase: 'P0', terminals: ['wecom', 'feishu'], importSupported: false, handleSupported: true, note: '品牌、门店与团队主数据' },
  { path: '/system/dicts', title: '数据管理', moduleName: '系统管理', phase: 'P0', terminals: ['wecom', 'feishu'], importSupported: false, handleSupported: true, note: '业务选项字典' }
]

function buildMenuPerms(
  queryPaths: string[],
  importPaths: string[] = [],
  handlePaths: string[] = []
): RoleMenuPermission[] {
  const qSet = new Set(queryPaths)
  const iSet = new Set(importPaths)
  const hSet = new Set(handlePaths)
  return MENU_CATALOG.map((m) => ({
    menuPath: m.path,
    canQuery: qSet.has(m.path),
    canImport: m.importSupported && iSet.has(m.path),
    canHandle: m.handleSupported && hSet.has(m.path)
  }))
}

export const INITIAL_FIXED_ROLES: RbacRole[] = [
  {
    id: 'R01',
    code: 'SYS_ADMIN',
    name: '系统管理员',
    terminals: ['wecom', 'feishu'],
    defaultScopeType: 'SYSTEM',
    scopeRequirement: '集团系统管理（无需门店范围）',
    description: '负责组织核对、账号开通/绑定/启停与业务交接、固定角色菜单授权与人员授权（演示评审期保留全企微页浏览）',
    status: '启用',
    masking: {
      phone: '默认隐藏（演示评审期临时开放）',
      idCard: '隐藏',
      repairAmount: '默认隐藏（待客户确认）',
      totalRevenue: '默认隐藏（待客户确认）',
      complaint: '默认隐藏（待客户确认）',
      note: '权限方案建议系统管理员不看客户明细、电话和财务金额；当前Demo为方便评审临时开放企微业务页，正式上线按确认收紧。'
    },
    menuPermissions: buildMenuPerms(
      [
        '/workbench', '/dashboard/overview', '/customer', '/repair', '/repair/sa-order',
        '/solicitation', '/renewal', '/accident', '/callback', '/complaint',
        '/target', '/ai-call', '/system/roles', '/system/staff', '/system/brands', '/system/dicts'
      ],
      ['/repair', '/solicitation', '/renewal', '/accident', '/callback', '/complaint'],
      ['/repair/sa-order', '/solicitation', '/renewal', '/accident', '/callback', '/complaint', '/target', '/system/roles', '/system/staff', '/system/brands', '/system/dicts']
    )
  },
  {
    id: 'R02',
    code: 'GROUP_EXEC',
    name: '集团管理层',
    terminals: ['feishu'],
    defaultScopeType: 'ALL',
    scopeRequirement: '集团（或按需指定品牌）',
    description: '飞书端查看经营总览与四大专题看板，按授权范围逐级下钻；明细下钻需另批',
    status: '启用',
    masking: {
      phone: '部分脱敏 (138****1234)',
      idCard: '隐藏',
      repairAmount: '待确认',
      totalRevenue: '汇总可见（明细另批）',
      complaint: '仅看摘要',
      note: '先开经营汇总，是否允许穿透单张工单明细由客户评审确认。'
    },
    menuPermissions: buildMenuPerms(
      ['/dashboard/overview', '/dashboard/aftersales', '/dashboard/warfare', '/dashboard/service', '/dashboard/accident', '/ai-chat']
    )
  },
  {
    id: 'R03',
    code: 'GROUP_FINANCE',
    name: '集团财务管理',
    terminals: ['feishu'],
    defaultScopeType: 'ALL',
    scopeRequirement: '集团或指定公司',
    description: '飞书端查看经营总览与售后产值看板，核对金额、结算和收款口径',
    status: '启用',
    masking: {
      phone: '隐藏',
      idCard: '隐藏',
      repairAmount: '完整只读',
      totalRevenue: '完整只读',
      complaint: '仅看摘要',
      note: '仅核对财务金额与产值，不查看客户联系方式与客诉原文。'
    },
    menuPermissions: buildMenuPerms(['/dashboard/overview', '/dashboard/aftersales'])
  },
  {
    id: 'R04',
    code: 'GROUP_OPS',
    name: '集团运营管理',
    terminals: ['feishu', 'wecom'],
    defaultScopeType: 'ALL',
    scopeRequirement: '集团或指定品牌/门店',
    description: '查看经营总览与四大专题看板，并在企微端维护集团及下属目标与预警阈值',
    status: '启用',
    masking: {
      phone: '部分脱敏 (138****1234)',
      idCard: '隐藏',
      repairAmount: '待确认',
      totalRevenue: '汇总可见',
      complaint: '仅看摘要',
      note: '侧重转化率、执行率与目标达成。'
    },
    menuPermissions: buildMenuPerms(
      ['/dashboard/overview', '/dashboard/aftersales', '/dashboard/warfare', '/dashboard/service', '/dashboard/accident', '/target', '/ai-chat'],
      [],
      ['/target']
    )
  },
  {
    id: 'R05',
    code: 'BRAND_MANAGER',
    name: '品牌管理层',
    terminals: ['feishu', 'wecom'],
    defaultScopeType: 'BRAND',
    scopeRequirement: '必须指定一个或多个已核准品牌',
    description: '查看本品牌经营总览与四大专题看板，维护本品牌目标与预警阈值',
    status: '启用',
    masking: {
      phone: '部分脱敏 (138****1234)',
      idCard: '隐藏',
      repairAmount: '完整只读',
      totalRevenue: '汇总可见',
      complaint: '待确认（建议本品牌完整）',
      note: '唯圆达同时代理捷豹和路虎，仅授路虎时不得带出捷豹数据。'
    },
    menuPermissions: buildMenuPerms(
      ['/dashboard/overview', '/dashboard/aftersales', '/dashboard/warfare', '/dashboard/service', '/dashboard/accident', '/target', '/ai-chat'],
      [],
      ['/target']
    )
  },
  {
    id: 'R06',
    code: 'STORE_MANAGER',
    name: '门店负责人',
    terminals: ['wecom', 'feishu'],
    defaultScopeType: 'STORE',
    scopeRequirement: '必须指定具体授权门店',
    description: '管理授权门店的经营总览、业务台账、客诉闭环与本门店目标维护',
    status: '启用',
    masking: {
      phone: '完整只读（待确认）',
      idCard: '隐藏',
      repairAmount: '完整只读',
      totalRevenue: '完整只读',
      complaint: '完整可见',
      note: '仅限人员授权中指定的门店，跨店兼岗不得借用本店站长权限管理他店。'
    },
    menuPermissions: buildMenuPerms(
      [
        '/workbench', '/dashboard/overview', '/customer', '/repair', '/repair/sa-order',
        '/solicitation', '/renewal', '/accident', '/callback', '/complaint', '/target',
        '/dashboard/aftersales', '/dashboard/warfare', '/dashboard/service', '/dashboard/accident'
      ],
      ['/repair', '/solicitation', '/renewal', '/accident', '/callback', '/complaint'],
      ['/solicitation', '/renewal', '/accident', '/callback', '/complaint', '/target']
    )
  },
  {
    id: 'R07',
    code: 'CS_MANAGER',
    name: '客服管理人员',
    terminals: ['wecom', 'feishu'],
    defaultScopeType: 'STORE',
    scopeRequirement: '具体门店或指定客服团队（如集团客服）',
    description: '管理授权范围的车主查询、维修/招揽/续保/内访/客诉导入与办理，查看回访与客诉看板',
    status: '启用',
    masking: {
      phone: '完整只读',
      idCard: '隐藏',
      repairAmount: '隐藏',
      totalRevenue: '隐藏',
      complaint: '完整可见',
      note: '管理客服团队回访与客诉闭环，不涉及财务收入口径。'
    },
    menuPermissions: buildMenuPerms(
      ['/workbench', '/customer', '/repair', '/solicitation', '/renewal', '/callback', '/complaint', '/dashboard/service', '/ai-call'],
      ['/repair', '/solicitation', '/renewal', '/callback', '/complaint'],
      ['/solicitation', '/renewal', '/callback', '/complaint']
    )
  },
  {
    id: 'R08',
    code: 'RENEWAL_MANAGER',
    name: '续保管理人员',
    terminals: ['wecom', 'feishu'],
    defaultScopeType: 'TEAM',
    scopeRequirement: '具体门店或指定续保团队（如飞虎队）',
    description: '管理授权团队的续保名单导入、分配与跟进进度，查看招揽与续保战力看板',
    status: '启用',
    masking: {
      phone: '完整只读',
      idCard: '隐藏',
      repairAmount: '隐藏',
      totalRevenue: '隐藏',
      complaint: '隐藏 / 仅摘要',
      note: '加入集团续保团队不自动获得全集团客户库权限。'
    },
    menuPermissions: buildMenuPerms(
      ['/workbench', '/renewal', '/dashboard/warfare'],
      ['/renewal'],
      ['/renewal']
    )
  },
  {
    id: 'R09',
    code: 'MECH_SA',
    name: '机电服务顾问',
    terminals: ['wecom'],
    defaultScopeType: 'SELF',
    scopeRequirement: '具体门店（仅看本人接待业务）',
    description: '查询本人接待的车主车辆与维修工单；全能修门店可进行 SA 开单，协同客诉办理',
    status: '启用',
    masking: {
      phone: '部分脱敏 / 完整待确认',
      idCard: '隐藏',
      repairAmount: '工单金额只读',
      totalRevenue: '隐藏',
      complaint: '仅看摘要',
      note: '全能修开单仅在确认的全能修门店生效；厂家工单仍在原系统处理。'
    },
    menuPermissions: buildMenuPerms(
      ['/workbench', '/customer', '/repair', '/repair/sa-order', '/complaint'],
      [],
      ['/repair/sa-order', '/complaint']
    )
  },
  {
    id: 'R10',
    code: 'ACCIDENT_SA',
    name: '事故服务顾问',
    terminals: ['wecom'],
    defaultScopeType: 'SELF',
    scopeRequirement: '具体门店（仅看本人负责业务）',
    description: '查询本人负责的车主车辆、维修工单与事故线索，记录事故跟进与留修结果',
    status: '启用',
    masking: {
      phone: '部分脱敏 / 完整待确认',
      idCard: '隐藏',
      repairAmount: '工单金额只读',
      totalRevenue: '隐藏',
      complaint: '仅看摘要',
      note: '事故模块是否纳入本期仍待客户确认。'
    },
    menuPermissions: buildMenuPerms(
      ['/workbench', '/customer', '/repair', '/repair/sa-order', '/accident', '/complaint'],
      [],
      ['/repair/sa-order', '/accident', '/complaint']
    )
  },
  {
    id: 'R11',
    code: 'CLAIM_STAFF',
    name: '保险理赔人员',
    terminals: ['wecom'],
    defaultScopeType: 'SELF',
    scopeRequirement: '具体门店（仅看本人负责理赔）',
    description: '跟进本人负责的事故/理赔线索及相关材料',
    status: '启用',
    masking: {
      phone: '部分脱敏 / 完整待确认',
      idCard: '隐藏（理赔需用另批）',
      repairAmount: '按需另批',
      totalRevenue: '隐藏',
      complaint: '仅看摘要',
      note: '理赔证件号是否开放需业务单独确认。'
    },
    menuPermissions: buildMenuPerms(
      ['/workbench', '/customer', '/accident'],
      [],
      ['/accident']
    )
  },
  {
    id: 'R12',
    code: 'SOLICITATION_SPECIALIST',
    name: '招揽专员',
    terminals: ['wecom'],
    defaultScopeType: 'SELF',
    scopeRequirement: '具体门店（仅看本人招揽线索）',
    description: '招揽线索查询、截图识别核对录入与跟进，查看招揽与续保战力看板本人业绩',
    status: '启用',
    masking: {
      phone: '完整只读',
      idCard: '隐藏',
      repairAmount: '隐藏',
      totalRevenue: '隐藏',
      complaint: '仅看摘要',
      note: '来源已脱敏的号码保持原样不可拨号；原表导入权限默认关闭（截图识别开放）。'
    },
    menuPermissions: buildMenuPerms(
      ['/workbench', '/customer', '/solicitation', '/dashboard/warfare'],
      ['/solicitation'],
      ['/solicitation']
    )
  },
  {
    id: 'R13',
    code: 'RENEWAL_STAFF',
    name: '续保专员',
    terminals: ['wecom'],
    defaultScopeType: 'SELF',
    scopeRequirement: '具体门店或续保团队（本人负责）',
    description: '查询和跟进本人负责的续保线索，查看招揽与续保战力看板本人业绩',
    status: '启用',
    masking: {
      phone: '完整只读',
      idCard: '隐藏',
      repairAmount: '隐藏',
      totalRevenue: '隐藏',
      complaint: '隐藏',
      note: '不在 CRM 中办理报价与出单，仅登记客户反馈与来源结果。'
    },
    menuPermissions: buildMenuPerms(
      ['/workbench', '/renewal', '/dashboard/warfare'],
      [],
      ['/renewal']
    )
  },
  {
    id: 'R14',
    code: 'CALLBACK_STAFF',
    name: '回访专员',
    terminals: ['wecom'],
    defaultScopeType: 'SELF',
    scopeRequirement: '具体门店或客服团队',
    description: '售前/售后回访导入与查询、客诉台账查询与登记、回访与客诉看板及通话录音解析（P1）',
    status: '启用',
    masking: {
      phone: '部分脱敏 / 完整待确认',
      idCard: '隐藏',
      repairAmount: '隐藏',
      totalRevenue: '隐藏',
      complaint: '完整可见',
      note: '权限方案建议脱敏+授权拨号，具体方式待客户确认。'
    },
    menuPermissions: buildMenuPerms(
      ['/workbench', '/customer', '/callback', '/complaint', '/dashboard/service', '/ai-call'],
      ['/callback', '/complaint'],
      ['/callback', '/complaint']
    )
  },
  {
    id: 'R15',
    code: 'AFTER_SALES_CLERK',
    name: '售后内勤',
    terminals: ['wecom'],
    defaultScopeType: 'STORE',
    scopeRequirement: '必须指定具体授权门店（跨店配多条授权）',
    description: '负责授权门店的维修原表、招揽、续保、事故、内访等导入与异常核对，查看售后产值看板',
    status: '启用',
    masking: {
      phone: '部分脱敏 / 完整待确认',
      idCard: '隐藏',
      repairAmount: '完整只读',
      totalRevenue: '完整只读（待确认）',
      complaint: '完整 / 摘要待确认',
      note: '无导入权限或超出授权门店时拒绝入库；导出年前暂不开通。'
    },
    menuPermissions: buildMenuPerms(
      ['/workbench', '/customer', '/repair', '/solicitation', '/renewal', '/accident', '/callback', '/complaint', '/dashboard/aftersales', '/dashboard/accident'],
      ['/repair', '/solicitation', '/renewal', '/accident', '/callback', '/complaint'],
      []
    )
  }
]

// 默认首批启用演示账号（均取自真实名单，用于评审验证单店授权、多组织兼岗合并生效与停用交接；其余保持待启用待核）
const PRE_ENABLED_PHONES = new Set([
  '15053266003', // 魏花：成唯达 售后客户专员 + 飞虎队 续保专员
  '15053266030', // 房巍：成唯达 客户服务经理 + 集团客服 客服经理
  '15053266027', // 牛建光：成唯达 售后客户专员 + 飞虎队 续保专员
  '15053266200', // 李玲玲：成圆达 续保专员 + 成泓 续保
  '13608989068', // 安赛：成圆达 内勤 + 成泓 内勤
  '15105326373', // 宋彩妍：成致达 售后内勤 + 成正达 内勤
  '15053263509', // 陈程程：成泽达 客服回访 + 成正达 客服
  '13210297138'  // 王睿：成泓 回访 + 集团客服 回访/招揽
])

function defaultScopeForRole(roleCode: string): RbacScopeType {
  const found = INITIAL_FIXED_ROLES.find((r) => r.code === roleCode)
  return found?.defaultScopeType || 'STORE'
}

export function buildInitialAccounts(): StaffAccount[] {
  const accounts: StaffAccount[] = [
    {
      id: 'acc-sys-admin',
      employeeNo: '00000',
      name: '系统管理员',
      phone: '13812345678',
      password: '12345678',
      status: '已启用',
      wecomBound: true,
      feishuBound: true,
      isDualOrg: false,
      hasPendingJob: false,
      hasPendingOrg: false,
      isBuiltInAdmin: true,
      remark: '集团预置系统管理员账号（默认登录演示身份）',
      appointments: [
        {
          id: 'APT-00000-1',
          rowNo: 0,
          rawBrand: '集团总部',
          rawOrg: '成达集团',
          orgId: 'org-group',
          orgCode: 'ORG00001',
          rawJob: '系统管理员',
          suggestedRoleCode: 'SYS_ADMIN',
          note: '系统预置'
        }
      ],
      grants: [
        {
          id: 'GRT-00000-1',
          appointmentId: 'APT-00000-1',
          roleCode: 'SYS_ADMIN',
          scopeType: 'SYSTEM',
          brandIds: [],
          storeIds: [],
          teamIds: [],
          status: '生效',
          grantedAt: '2026-12-20 09:00',
          grantedBy: '系统初始化'
        }
      ]
    }
  ]

  // Also pre-enable 1 store manager, 1 after-sales clerk, 1 solicitation, 1 mech SA from 成唯达 / 成上达 for demo testing
  let enabledStoreManager = false
  let enabledClerk = false
  let enabledSolicit = false
  let enabledMechSa = false

  for (const raw of REAL_STAFF_SEED) {
    let shouldEnable = PRE_ENABLED_PHONES.has(raw.phone)
    const firstAppt = raw.appointments[0]

    if (!shouldEnable && !raw.isDualOrg && !raw.hasPendingJob && firstAppt) {
      if (!enabledStoreManager && firstAppt.suggestedRoleCode === 'STORE_MANAGER' && firstAppt.orgId === 's-1') {
        shouldEnable = true
        enabledStoreManager = true
      } else if (!enabledClerk && firstAppt.suggestedRoleCode === 'AFTER_SALES_CLERK' && firstAppt.orgId === 's-1') {
        shouldEnable = true
        enabledClerk = true
      } else if (!enabledSolicit && firstAppt.suggestedRoleCode === 'SOLICITATION_SPECIALIST' && firstAppt.orgId === 's-1') {
        shouldEnable = true
        enabledSolicit = true
      } else if (!enabledMechSa && firstAppt.suggestedRoleCode === 'MECH_SA' && firstAppt.orgId === 's-2') {
        shouldEnable = true
        enabledMechSa = true
      }
    }

    const grants: StaffGrant[] = []
    if (shouldEnable) {
      raw.appointments.forEach((apt, idx) => {
        // Only auto-create grant when suggestedRoleCode is clear; leave pending jobs un-granted
        const roleCode = apt.suggestedRoleCode
        if (!roleCode) return
        const isTeam = apt.orgId.startsWith('team-')
        const scopeType: RbacScopeType = isTeam
          ? 'TEAM'
          : roleCode === 'BRAND_MANAGER'
            ? 'BRAND'
            : defaultScopeForRole(roleCode)
        grants.push({
          id: `GRT-${raw.employeeNo}-${idx + 1}`,
          appointmentId: apt.id,
          roleCode,
          scopeType,
          brandIds: roleCode === 'BRAND_MANAGER' ? ['brand-buick'] : [],
          storeIds: isTeam
            ? raw.appointments.filter((a) => a.orgId.startsWith('s-')).map((a) => a.orgId)
            : !isTeam && apt.orgId.startsWith('s-')
              ? [apt.orgId]
              : [],
          teamIds: isTeam ? [apt.orgId] : [],
          status: '生效',
          grantedAt: '2026-12-24 10:00',
          grantedBy: '系统管理员'
        })
      })
    }

    const hasActiveGrant = grants.length > 0
    accounts.push({
      id: `acc-${raw.employeeNo}`,
      employeeNo: raw.employeeNo,
      name: raw.name,
      phone: raw.phone,
      password: raw.phone.slice(-8),
      status: shouldEnable && hasActiveGrant ? '已启用' : '待启用',
      wecomBound: shouldEnable && hasActiveGrant,
      feishuBound: shouldEnable && grants.some((g) => ['STORE_MANAGER', 'CS_MANAGER', 'BRAND_MANAGER', 'GROUP_EXEC'].includes(g.roleCode)),
      isDualOrg: raw.isDualOrg,
      hasPendingJob: raw.hasPendingJob,
      hasPendingOrg: raw.hasPendingOrg,
      remark: raw.remark,
      appointments: raw.appointments,
      grants
    })
  }

  return accounts
}

export const INITIAL_AUDIT_LOGS: PermissionAuditLog[] = [
  {
    id: 'LOG-001',
    time: '2026-12-24 10:00',
    operator: '系统管理员',
    actionType: '开通启用',
    targetName: '房巍 (00017)',
    detail: '按《成达集团CRM名单.xlsx》初始化两条任职，授成唯达「客服管理人员」与集团客服「客服管理人员」合并生效'
  },
  {
    id: 'LOG-002',
    time: '2026-12-24 10:05',
    operator: '系统管理员',
    actionType: '分配授权',
    targetName: '李玲玲 (00060)',
    detail: '分配跨店授权：成圆达「续保专员」+ 成泓「续保专员」，各店数据范围独立校验'
  },
  {
    id: 'LOG-003',
    time: '2026-12-24 10:12',
    operator: '系统管理员',
    actionType: '角色权限变更',
    targetName: '全固定角色',
    detail: '依据功能清单 R6，统一关闭全模块导出权限（年前暂不开通）'
  }
]
