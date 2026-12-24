export type TerminalType = 'wecom' | 'feishu'

export type PhaseTag = 'P0' | 'P1'

export type OrgScopeType = 'ALL' | 'PARK' | 'BRAND' | 'STORE' | 'SELF'

export interface RoleDefinition {
  code: string
  name: string
  terminal: TerminalType
  scopeType: OrgScopeType
  scopeLabel: string
  description: string
  canViewOverview: boolean
  canImport: boolean
  canExport: boolean
  canManageAccount: boolean
  canEditTarget: boolean
  /** 权限管理设计 V0.1：敏感字段固定脱敏策略 */
  masking: {
    phone: 'full' | 'masked'
    amount: 'full' | 'masked' | 'pending_confirm'
    complaint: 'full' | 'summary' | 'pending_confirm'
  }
  /** 演示默认归属组织 */
  defaultOrg: {
    parkId?: string
    brandId?: string
    storeId?: string
    displayName: string
  }
  /** 可访问路由路径前缀 */
  allowedMenus: string[]
}

export interface StoreNode {
  id: string
  name: string
  brandId: string
  brandName: string
  parkId: string
  parkName: string
  isFullService: boolean | null // 全能修门店标识；名单未提供，统一为 null（待确认），SA 开单范围未定
  monthlyOutput: number // 万元
  monthlyTarget: number // 万元
  intakeCount: number
  solicitationRate: number // %
  renewalRate: number // %
  openComplaints: number
  accidentEnabled: boolean // 事故车是否接入
}

export interface DemoAccount {
  id: string
  name: string
  phone: string
  roles: string[] // 支持兼岗合并生效
  storeName: string
  terminal: TerminalType
  status: 'active' | 'disabled'
  pendingTasks: {
    solicitation: number
    renewal: number
    callback: number
    complaint: number
  }
}

export interface NavItem {
  path: string
  title: string
  moduleName: string
  phase: PhaseTag
  icon: string
  terminals: TerminalType[]
  pendingConfirm?: boolean
  badgeText?: string
}

export interface RecordDetail {
  title: string
  fields: Record<string, string | number | null>
  note?: string
}
