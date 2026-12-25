import type { DemoAccount, NavItem, RoleDefinition, StoreNode } from '@/types/crm'

export const PARKS: { id: string; name: string }[] = []

// 严格按字段清单 R17 候选品牌
export const BRANDS = [
  { id: 'brand-buick', name: '别克' },
  { id: 'brand-ford', name: '福特' },
  { id: 'brand-zeekr', name: '极氪' },
  { id: 'brand-jaguar', name: '捷豹' },
  { id: 'brand-lr', name: '路虎' },
  { id: 'brand-denza', name: '腾势' },
  { id: 'brand-fcb', name: '方程豹' },
  { id: 'brand-tesla', name: '特斯拉' }
]

// 严格按《成达集团CRM名单.xlsx》中的 17 家门店（不虚构任何门店或园区）
export const STORES: StoreNode[] = [
  { id: 's-1', name: '成唯达', brandId: 'brand-buick', brandName: '别克', parkId: '', parkName: '', isFullService: null, monthlyOutput: 186.4, monthlyTarget: 200, intakeCount: 842, solicitationRate: 34.2, renewalRate: 58.6, openComplaints: 2, accidentEnabled: true },
  { id: 's-2', name: '成上达', brandId: 'brand-buick', brandName: '别克', parkId: '', parkName: '', isFullService: null, monthlyOutput: 142.8, monthlyTarget: 150, intakeCount: 655, solicitationRate: 31.8, renewalRate: 54.1, openComplaints: 1, accidentEnabled: true },
  { id: 's-3', name: '成裕达别克', brandId: 'brand-buick', brandName: '别克', parkId: '', parkName: '', isFullService: null, monthlyOutput: 128.5, monthlyTarget: 140, intakeCount: 590, solicitationRate: 30.6, renewalRate: 52.4, openComplaints: 0, accidentEnabled: true },
  { id: 's-4', name: '成达崂山', brandId: 'brand-buick', brandName: '别克/福特', parkId: '', parkName: '', isFullService: null, monthlyOutput: 165.0, monthlyTarget: 170, intakeCount: 720, solicitationRate: 33.1, renewalRate: 55.2, openComplaints: 1, accidentEnabled: true },
  { id: 's-5', name: '胶州福特', brandId: 'brand-ford', brandName: '福特', parkId: '', parkName: '', isFullService: null, monthlyOutput: 112.4, monthlyTarget: 120, intakeCount: 486, solicitationRate: 29.8, renewalRate: 50.1, openComplaints: 0, accidentEnabled: true },
  { id: 's-6', name: '成圆达', brandId: 'brand-ford', brandName: '福特', parkId: '', parkName: '', isFullService: null, monthlyOutput: 154.2, monthlyTarget: 160, intakeCount: 618, solicitationRate: 32.4, renewalRate: 53.6, openComplaints: 1, accidentEnabled: true },
  { id: 's-7', name: '成泰达', brandId: 'brand-ford', brandName: '福特', parkId: '', parkName: '', isFullService: null, monthlyOutput: 118.6, monthlyTarget: 125, intakeCount: 512, solicitationRate: 30.2, renewalRate: 49.8, openComplaints: 0, accidentEnabled: false },
  { id: 's-8', name: '成致达', brandId: 'brand-ford', brandName: '福特', parkId: '', parkName: '', isFullService: null, monthlyOutput: 109.0, monthlyTarget: 115, intakeCount: 472, solicitationRate: 28.9, renewalRate: 48.5, openComplaints: 1, accidentEnabled: true },
  { id: 's-9', name: '胶州腾势', brandId: 'brand-denza', brandName: '腾势', parkId: '', parkName: '', isFullService: null, monthlyOutput: 98.5, monthlyTarget: 105, intakeCount: 382, solicitationRate: 31.2, renewalRate: 54.0, openComplaints: 0, accidentEnabled: true },
  { id: 's-10', name: '成势达', brandId: 'brand-denza', brandName: '腾势', parkId: '', parkName: '', isFullService: null, monthlyOutput: 174.5, monthlyTarget: 170, intakeCount: 681, solicitationRate: 35.6, renewalRate: 59.1, openComplaints: 1, accidentEnabled: true },
  { id: 's-11', name: '成达腾势', brandId: 'brand-denza', brandName: '腾势', parkId: '', parkName: '', isFullService: null, monthlyOutput: 146.0, monthlyTarget: 150, intakeCount: 540, solicitationRate: 34.0, renewalRate: 56.8, openComplaints: 0, accidentEnabled: true },
  { id: 's-12', name: '成泽达', brandId: 'brand-tesla', brandName: '特斯拉', parkId: '', parkName: '', isFullService: null, monthlyOutput: 138.2, monthlyTarget: 145, intakeCount: 495, solicitationRate: 30.5, renewalRate: 51.2, openComplaints: 1, accidentEnabled: true },
  { id: 's-13', name: '成正达', brandId: 'brand-fcb', brandName: '方程豹', parkId: '', parkName: '', isFullService: null, monthlyOutput: 116.8, monthlyTarget: 120, intakeCount: 428, solicitationRate: 32.0, renewalRate: 53.5, openComplaints: 0, accidentEnabled: true },
  { id: 's-14', name: '成泽/正达', brandId: 'brand-fcb', brandName: '特斯拉/方程豹', parkId: '', parkName: '', isFullService: null, monthlyOutput: 92.4, monthlyTarget: 100, intakeCount: 340, solicitationRate: 29.4, renewalRate: 50.0, openComplaints: 0, accidentEnabled: false },
  { id: 's-15', name: '成旭达', brandId: 'brand-fcb', brandName: '方程豹', parkId: '', parkName: '', isFullService: null, monthlyOutput: 104.6, monthlyTarget: 110, intakeCount: 396, solicitationRate: 31.1, renewalRate: 52.8, openComplaints: 1, accidentEnabled: true },
  { id: 's-16', name: '唯圆达', brandId: 'brand-lr', brandName: '路虎', parkId: '', parkName: '', isFullService: null, monthlyOutput: 218.0, monthlyTarget: 220, intakeCount: 526, solicitationRate: 37.2, renewalRate: 61.5, openComplaints: 1, accidentEnabled: true },
  { id: 's-17', name: '成泓', brandId: 'brand-lr', brandName: '路虎', parkId: '', parkName: '', isFullService: null, monthlyOutput: 134.5, monthlyTarget: 140, intakeCount: 462, solicitationRate: 33.8, renewalRate: 56.2, openComplaints: 0, accidentEnabled: false }
]

/** 权限管理设计 V0.1：14 固定角色（演示端聚焦核心代表角色 + 完整清单可切） */
export const ROLES: RoleDefinition[] = [
  {
    code: 'STORE_MANAGER',
    name: '门店负责人',
    terminal: 'wecom',
    scopeType: 'STORE',
    scopeLabel: '本门店全部数据',
    description: '企微端：查看本门店经营总览（只读）、维护门店目标、管理门店业务台账与客诉',
    canViewOverview: true,
    canImport: true,
    canExport: false,
    canManageAccount: false,
    canEditTarget: true,
    masking: { phone: 'full', amount: 'full', complaint: 'full' },
    defaultOrg: { brandId: 'brand-buick', storeId: 's-1', displayName: '成唯达' },
    allowedMenus: ['/workbench', '/dashboard/overview', '/customer', '/repair', '/repair/sa-order', '/solicitation', '/renewal', '/accident', '/callback', '/complaint', '/target']
  },
  {
    code: 'AFTER_SALES_CLERK',
    name: '售后内勤',
    terminal: 'wecom',
    scopeType: 'STORE',
    scopeLabel: '本门店台账数据',
    description: '企微端：负责维修原表、招揽、续保、事故、内访、客诉等 Excel 导入与异常核对',
    canViewOverview: false,
    canImport: true,
    canExport: false,
    canManageAccount: false,
    canEditTarget: false,
    masking: { phone: 'full', amount: 'full', complaint: 'full' },
    defaultOrg: { brandId: 'brand-buick', storeId: 's-1', displayName: '成唯达' },
    allowedMenus: ['/workbench', '/customer', '/repair', '/repair/sa-order', '/solicitation', '/renewal', '/accident', '/callback', '/complaint']
  },
  {
    code: 'SOLICITATION_SPECIALIST',
    name: '招揽专员',
    terminal: 'wecom',
    scopeType: 'SELF',
    scopeLabel: '本人负责客户/招揽线索',
    description: '企微端：招揽线索采集（含单/多张截图 OCR 人工校对）、招揽查询与跟进',
    canViewOverview: false,
    canImport: true,
    canExport: false,
    canManageAccount: false,
    canEditTarget: false,
    masking: { phone: 'full', amount: 'masked', complaint: 'summary' },
    defaultOrg: { brandId: 'brand-buick', storeId: 's-1', displayName: '成唯达' },
    allowedMenus: ['/workbench', '/customer', '/solicitation']
  },
  {
    code: 'CS_CALLBACK',
    name: '客服回访专员',
    terminal: 'wecom',
    scopeType: 'STORE',
    scopeLabel: '本门店回访与客诉台账',
    description: '企微端：内访管理（售后/售前回访）、客诉台账查询及授权通话录音解析',
    canViewOverview: false,
    canImport: true,
    canExport: false,
    canManageAccount: false,
    canEditTarget: false,
    masking: { phone: 'full', amount: 'masked', complaint: 'full' },
    defaultOrg: { brandId: 'brand-buick', storeId: 's-1', displayName: '成唯达' },
    allowedMenus: ['/workbench', '/customer', '/callback', '/complaint', '/ai-call']
  },
  {
    code: 'SA_FULL_SERVICE',
    name: '机电SA（全能修）',
    terminal: 'wecom',
    scopeType: 'SELF',
    scopeLabel: '本人接车与维修工单',
    description: '企微端：仅全能修门店启用 SA 开单（P0），查询维修工单与车主车辆',
    canViewOverview: false,
    canImport: false,
    canExport: false,
    canManageAccount: false,
    canEditTarget: false,
    masking: { phone: 'full', amount: 'full', complaint: 'summary' },
    defaultOrg: { brandId: 'brand-buick', storeId: 's-2', displayName: '成上达' },
    allowedMenus: ['/workbench', '/repair', '/repair/sa-order', '/customer']
  },
  {
    code: 'SYS_ADMIN',
    name: '超级管理员',
    terminal: 'wecom',
    scopeType: 'ALL',
    scopeLabel: '全集团系统账号与组织管理',
    description: '企微端：设计评审默认身份，可查看全部企微端业务页面，并负责账号、角色与停用交接管理',
    canViewOverview: true,
    canImport: true,
    canExport: false,
    canManageAccount: true,
    canEditTarget: true,
    // 设计调试期临时开放，后续权限设计阶段再按规则收紧
    masking: { phone: 'full', amount: 'full', complaint: 'full' },
    defaultOrg: { displayName: '成达集团总部' },
    allowedMenus: [
      '/workbench',
      '/dashboard/overview',
      '/customer',
      '/repair',
      '/repair/sa-order',
      '/solicitation',
      '/renewal',
      '/accident',
      '/callback',
      '/complaint',
      '/target',
      '/ai-call',
      '/system/roles',
      '/system/staff',
      '/system/brands',
      '/system/dicts'
    ]
  },
  {
    code: 'GROUP_EXEC',
    name: '集团管理层',
    terminal: 'feishu',
    scopeType: 'ALL',
    scopeLabel: '全集团 → 品牌 → 门店下钻',
    description: '飞书端：查看经营总览与四大专题看板，按授权范围下钻（电话脱敏；工单金额脱敏待确认）',
    canViewOverview: true,
    canImport: false,
    canExport: false,
    canManageAccount: false,
    canEditTarget: false,
    masking: { phone: 'masked', amount: 'pending_confirm', complaint: 'summary' },
    defaultOrg: { displayName: '成达集团' },
    allowedMenus: ['/dashboard/overview', '/dashboard/aftersales', '/dashboard/warfare', '/dashboard/service', '/dashboard/accident', '/ai-chat']
  },
  {
    code: 'BRAND_MANAGER',
    name: '品牌管理层（别克）',
    terminal: 'feishu',
    scopeType: 'BRAND',
    scopeLabel: '别克品牌下属全部门店',
    description: '飞书端：查看本品牌经营总览与专题看板，本品牌客诉详情建议完整可见（待客户确认）',
    canViewOverview: true,
    canImport: false,
    canExport: false,
    canManageAccount: false,
    canEditTarget: false,
    masking: { phone: 'masked', amount: 'full', complaint: 'pending_confirm' },
    defaultOrg: { brandId: 'brand-buick', displayName: '别克品牌管理部' },
    allowedMenus: ['/dashboard/overview', '/dashboard/aftersales', '/dashboard/warfare', '/dashboard/service', '/dashboard/accident', '/ai-chat']
  },
  {
    code: 'GROUP_FINANCE',
    name: '集团财务管理',
    terminal: 'feishu',
    scopeType: 'ALL',
    scopeLabel: '全集团经营与售后产值',
    description: '飞书端：查看全集团经营总览与售后产值看板（金额完整可见，客户电话脱敏）',
    canViewOverview: true,
    canImport: false,
    canExport: false,
    canManageAccount: false,
    canEditTarget: false,
    masking: { phone: 'masked', amount: 'full', complaint: 'summary' },
    defaultOrg: { displayName: '集团财务中心' },
    allowedMenus: ['/dashboard/overview', '/dashboard/aftersales']
  }
]

// 顺序即导航展示顺序。角色和使用端的交集由 auth 统一计算。
export const NAV_ITEMS: NavItem[] = [
  { path: '/workbench', title: '工作台', moduleName: '概览', phase: 'P0', icon: 'Grid', terminals: ['wecom'] },
  { path: '/dashboard/overview', title: '经营总览', moduleName: '概览', phase: 'P0', icon: 'DataBoard', terminals: ['wecom', 'feishu'] },
  { path: '/customer', title: '车主车辆', moduleName: '售后维修', phase: 'P0', icon: 'Van', terminals: ['wecom'] },
  { path: '/repair', title: '维修工单', moduleName: '售后维修', phase: 'P0', icon: 'Tools', terminals: ['wecom'] },
  { path: '/repair/sa-order', title: '全能修开单', moduleName: '售后维修', phase: 'P0', icon: 'EditPen', terminals: ['wecom'] },
  { path: '/solicitation', title: '招揽线索', moduleName: '客户运营', phase: 'P0', icon: 'Postcard', terminals: ['wecom'] },
  { path: '/renewal', title: '续保线索', moduleName: '客户运营', phase: 'P0', icon: 'DocumentChecked', terminals: ['wecom'] },
  { path: '/accident', title: '事故线索', moduleName: '客户运营', phase: 'P0', icon: 'Warning', terminals: ['wecom'], pendingConfirm: true },
  { path: '/callback', title: '内访管理', moduleName: '客户服务', phase: 'P0', icon: 'Headset', terminals: ['wecom'] },
  { path: '/complaint', title: '客诉台账', moduleName: '客户服务', phase: 'P0', icon: 'ChatDotRound', terminals: ['wecom'] },
  { path: '/dashboard/aftersales', title: '售后产值', moduleName: '经营管理', phase: 'P0', icon: 'TrendCharts', terminals: ['feishu'] },
  { path: '/dashboard/warfare', title: '招揽与续保', moduleName: '经营管理', phase: 'P0', icon: 'DataAnalysis', terminals: ['feishu'] },
  { path: '/dashboard/service', title: '回访与客诉', moduleName: '经营管理', phase: 'P0', icon: 'Service', terminals: ['feishu'] },
  { path: '/dashboard/accident', title: '事故与送修', moduleName: '经营管理', phase: 'P0', icon: 'Van', terminals: ['feishu'], pendingConfirm: true },
  { path: '/ai-chat', title: '经营分析问答', moduleName: 'AI 应用', phase: 'P1', icon: 'MagicStick', terminals: ['feishu'] },
  { path: '/ai-call', title: '通话录音解析', moduleName: 'AI 应用', phase: 'P1', icon: 'Microphone', terminals: ['wecom'] },
  { path: '/target', title: '目标维护', moduleName: '经营管理', phase: 'P0', icon: 'Aim', terminals: ['wecom'] },
  { path: '/system/roles', title: '角色管理', moduleName: '系统管理', phase: 'P0', icon: 'Key', terminals: ['wecom', 'feishu'] },
  { path: '/system/staff', title: '人员管理', moduleName: '系统管理', phase: 'P0', icon: 'User', terminals: ['wecom', 'feishu'] },
  { path: '/system/brands', title: '品牌管理', moduleName: '系统管理', phase: 'P0', icon: 'OfficeBuilding', terminals: ['wecom', 'feishu'] },
  { path: '/system/dicts', title: '数据管理', moduleName: '系统管理', phase: 'P0', icon: 'Collection', terminals: ['wecom', 'feishu'] }
]

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: 'u-1',
    name: '陈志强',
    phone: '13812345678',
    roles: ['门店负责人'],
    storeName: '成唯达',
    terminal: 'wecom',
    status: 'active',
    pendingTasks: { solicitation: 0, renewal: 0, callback: 0, complaint: 2 }
  },
  {
    id: 'u-2',
    name: '林晓燕',
    phone: '13987654321',
    roles: ['售后内勤', '招揽专员'],
    storeName: '成唯达',
    terminal: 'wecom',
    status: 'active',
    pendingTasks: { solicitation: 28, renewal: 12, callback: 5, complaint: 1 }
  },
  {
    id: 'u-3',
    name: '周伟明',
    phone: '13766554433',
    roles: ['机电SA（全能修）'],
    storeName: '成上达',
    terminal: 'wecom',
    status: 'active',
    pendingTasks: { solicitation: 0, renewal: 0, callback: 0, complaint: 0 }
  },
  {
    id: 'u-4',
    name: '王丽华',
    phone: '13622334455',
    roles: ['续保专员', '客服回访员'],
    storeName: '成圆达',
    terminal: 'wecom',
    status: 'active',
    pendingTasks: { solicitation: 0, renewal: 35, callback: 19, complaint: 0 }
  },
  {
    id: 'u-5',
    name: '张建国',
    phone: '13511002299',
    roles: ['集团管理层'],
    storeName: '成达集团总部',
    terminal: 'feishu',
    status: 'active',
    pendingTasks: { solicitation: 0, renewal: 0, callback: 0, complaint: 0 }
  }
]
