import type { DemoAccount, NavItem, RoleDefinition, StoreNode } from '@/types/crm'

export const PARKS = [
  { id: 'park-1', name: '城东汽车园区' },
  { id: 'park-2', name: '城西汽车园区' },
  { id: 'park-3', name: '经开区汽车园区' },
  { id: 'park-4', name: '高新汽车园区' },
  { id: 'park-5', name: '南部新城园区' }
]

export const BRANDS = [
  { id: 'brand-buick', name: '别克' },
  { id: 'brand-chevy', name: '雪佛兰' },
  { id: 'brand-cadillac', name: '凯迪拉克' },
  { id: 'brand-vw', name: '上汽大众' },
  { id: 'brand-toyota', name: '一汽丰田' },
  { id: 'brand-byd', name: '比亚迪' },
  { id: 'brand-geely', name: '吉利' },
  { id: 'brand-denza', name: '腾势' },
  { id: 'brand-ford', name: '福特' },
  { id: 'brand-qnx', name: '全能修' }
]

export const STORES: StoreNode[] = [
  { id: 's-1', name: '成唯达别克旗舰店', brandId: 'brand-buick', brandName: '别克', parkId: 'park-1', parkName: '城东汽车园区', isFullService: false, monthlyOutput: 186.4, monthlyTarget: 200, intakeCount: 842, solicitationRate: 34.2, renewalRate: 58.6, openComplaints: 2, accidentEnabled: true },
  { id: 's-2', name: '成达别克经开店', brandId: 'brand-buick', brandName: '别克', parkId: 'park-3', parkName: '经开区汽车园区', isFullService: false, monthlyOutput: 142.8, monthlyTarget: 150, intakeCount: 655, solicitationRate: 31.8, renewalRate: 54.1, openComplaints: 1, accidentEnabled: true },
  { id: 's-3', name: '成达雪佛兰城东店', brandId: 'brand-chevy', brandName: '雪佛兰', parkId: 'park-1', parkName: '城东汽车园区', isFullService: false, monthlyOutput: 96.2, monthlyTarget: 110, intakeCount: 468, solicitationRate: 28.4, renewalRate: 49.5, openComplaints: 0, accidentEnabled: false },
  { id: 's-4', name: '成达凯迪拉克中心', brandId: 'brand-cadillac', brandName: '凯迪拉克', parkId: 'park-4', parkName: '高新汽车园区', isFullService: false, monthlyOutput: 248.5, monthlyTarget: 240, intakeCount: 612, solicitationRate: 38.6, renewalRate: 63.2, openComplaints: 1, accidentEnabled: true },
  { id: 's-5', name: '成达大众城西店', brandId: 'brand-vw', brandName: '上汽大众', parkId: 'park-2', parkName: '城西汽车园区', isFullService: false, monthlyOutput: 168.0, monthlyTarget: 175, intakeCount: 790, solicitationRate: 32.5, renewalRate: 55.8, openComplaints: 3, accidentEnabled: true },
  { id: 's-6', name: '成达大众南部店', brandId: 'brand-vw', brandName: '上汽大众', parkId: 'park-5', parkName: '南部新城园区', isFullService: false, monthlyOutput: 121.6, monthlyTarget: 130, intakeCount: 540, solicitationRate: 29.7, renewalRate: 51.0, openComplaints: 1, accidentEnabled: false },
  { id: 's-7', name: '成达一汽丰田城东店', brandId: 'brand-toyota', brandName: '一汽丰田', parkId: 'park-1', parkName: '城东汽车园区', isFullService: false, monthlyOutput: 192.3, monthlyTarget: 185, intakeCount: 880, solicitationRate: 36.1, renewalRate: 60.4, openComplaints: 0, accidentEnabled: true },
  { id: 's-8', name: '成达比亚迪高新店', brandId: 'brand-byd', brandName: '比亚迪', parkId: 'park-4', parkName: '高新汽车园区', isFullService: false, monthlyOutput: 215.9, monthlyTarget: 210, intakeCount: 1120, solicitationRate: 35.0, renewalRate: 57.2, openComplaints: 2, accidentEnabled: true },
  { id: 's-9', name: '成达比亚迪经开店', brandId: 'brand-byd', brandName: '比亚迪', parkId: 'park-3', parkName: '经开区汽车园区', isFullService: false, monthlyOutput: 158.4, monthlyTarget: 160, intakeCount: 830, solicitationRate: 33.4, renewalRate: 53.9, openComplaints: 1, accidentEnabled: false },
  { id: 's-10', name: '成达吉利城西店', brandId: 'brand-geely', brandName: '吉利', parkId: 'park-2', parkName: '城西汽车园区', isFullService: false, monthlyOutput: 108.5, monthlyTarget: 120, intakeCount: 590, solicitationRate: 27.6, renewalRate: 48.2, openComplaints: 2, accidentEnabled: false },
  { id: 's-11', name: '成达全能修城东店', brandId: 'brand-qnx', brandName: '全能修', parkId: 'park-1', parkName: '城东汽车园区', isFullService: true, monthlyOutput: 84.6, monthlyTarget: 85, intakeCount: 510, solicitationRate: 30.8, renewalRate: 44.0, openComplaints: 0, accidentEnabled: true },
  { id: 's-12', name: '成达全能修高新店', brandId: 'brand-qnx', brandName: '全能修', parkId: 'park-4', parkName: '高新汽车园区', isFullService: true, monthlyOutput: 76.2, monthlyTarget: 80, intakeCount: 445, solicitationRate: 29.1, renewalRate: 42.5, openComplaints: 1, accidentEnabled: false },
  { id: 's-13', name: '成达腾势中心', brandId: 'brand-denza', brandName: '腾势', parkId: 'park-4', parkName: '高新汽车园区', isFullService: false, monthlyOutput: 174.5, monthlyTarget: 170, intakeCount: 681, solicitationRate: 35.6, renewalRate: 59.1, openComplaints: 1, accidentEnabled: true },
  { id: 's-14', name: '成达福特高新店', brandId: 'brand-ford', brandName: '福特', parkId: 'park-4', parkName: '高新汽车园区', isFullService: false, monthlyOutput: 132.0, monthlyTarget: 140, intakeCount: 520, solicitationRate: 30.2, renewalRate: 50.4, openComplaints: 0, accidentEnabled: true }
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
    canExport: true,
    canManageAccount: false,
    canEditTarget: true,
    masking: { phone: 'full', amount: 'full', complaint: 'full' },
    defaultOrg: { parkId: 'park-1', brandId: 'brand-buick', storeId: 's-1', displayName: '成唯达别克旗舰店' },
    allowedMenus: ['/workbench', '/dashboard/overview', '/customer', '/repair', '/solicitation', '/renewal', '/accident', '/callback', '/complaint', '/target']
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
    canExport: true,
    canManageAccount: false,
    canEditTarget: false,
    masking: { phone: 'full', amount: 'full', complaint: 'full' },
    defaultOrg: { parkId: 'park-1', brandId: 'brand-buick', storeId: 's-1', displayName: '成唯达别克旗舰店' },
    allowedMenus: ['/workbench', '/customer', '/repair', '/solicitation', '/renewal', '/accident', '/callback', '/complaint']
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
    defaultOrg: { parkId: 'park-1', brandId: 'brand-buick', storeId: 's-1', displayName: '成唯达别克旗舰店' },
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
    defaultOrg: { parkId: 'park-1', brandId: 'brand-buick', storeId: 's-1', displayName: '成唯达别克旗舰店' },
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
    defaultOrg: { parkId: 'park-1', brandId: 'brand-qnx', storeId: 's-11', displayName: '成达全能修城东店' },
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
    canExport: true,
    canManageAccount: true,
    canEditTarget: true,
    // 设计调试期临时开放，后续权限设计阶段再按规则收紧
    masking: { phone: 'full', amount: 'full', complaint: 'full' },
    defaultOrg: { displayName: '成达汽车集团总部' },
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
      '/accounts'
    ]
  },
  {
    code: 'GROUP_EXEC',
    name: '集团管理层',
    terminal: 'feishu',
    scopeType: 'ALL',
    scopeLabel: '全集团 → 园区 → 品牌 → 门店下钻',
    description: '飞书端：查看经营总览与四大专题看板，按授权范围下钻（电话脱敏；工单金额脱敏待确认）',
    canViewOverview: true,
    canImport: false,
    canExport: false,
    canManageAccount: false,
    canEditTarget: false,
    masking: { phone: 'masked', amount: 'pending_confirm', complaint: 'summary' },
    defaultOrg: { displayName: '成达汽车集团' },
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
  { path: '/dashboard/aftersales', title: '售后产值', moduleName: '经营看板', phase: 'P0', icon: 'TrendCharts', terminals: ['feishu'] },
  { path: '/dashboard/warfare', title: '招揽与续保', moduleName: '经营看板', phase: 'P0', icon: 'DataAnalysis', terminals: ['feishu'] },
  { path: '/dashboard/service', title: '回访与客诉', moduleName: '经营看板', phase: 'P0', icon: 'Service', terminals: ['feishu'] },
  { path: '/dashboard/accident', title: '事故与送修', moduleName: '经营看板', phase: 'P0', icon: 'Van', terminals: ['feishu'], pendingConfirm: true },
  { path: '/ai-chat', title: '经营分析问答', moduleName: 'AI 应用', phase: 'P1', icon: 'MagicStick', terminals: ['feishu'] },
  { path: '/ai-call', title: '通话录音解析', moduleName: 'AI 应用', phase: 'P1', icon: 'Microphone', terminals: ['wecom'] },
  { path: '/target', title: '目标维护', moduleName: '系统管理', phase: 'P0', icon: 'Aim', terminals: ['wecom'] },
  { path: '/accounts', title: '账号管理', moduleName: '系统管理', phase: 'P0', icon: 'Setting', terminals: ['wecom', 'feishu'] }
]

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: 'u-1',
    name: '陈志强',
    phone: '13812345678',
    roles: ['门店负责人'],
    storeName: '成唯达别克旗舰店',
    terminal: 'wecom',
    status: 'active',
    pendingTasks: { solicitation: 0, renewal: 0, callback: 0, complaint: 2 }
  },
  {
    id: 'u-2',
    name: '林晓燕',
    phone: '13987654321',
    roles: ['售后内勤', '招揽专员'],
    storeName: '成唯达别克旗舰店',
    terminal: 'wecom',
    status: 'active',
    pendingTasks: { solicitation: 28, renewal: 12, callback: 5, complaint: 1 }
  },
  {
    id: 'u-3',
    name: '周伟明',
    phone: '13766554433',
    roles: ['机电SA（全能修）'],
    storeName: '成达全能修城东店',
    terminal: 'wecom',
    status: 'active',
    pendingTasks: { solicitation: 0, renewal: 0, callback: 0, complaint: 0 }
  },
  {
    id: 'u-4',
    name: '王丽华',
    phone: '13622334455',
    roles: ['续保专员', '客服回访员'],
    storeName: '成达大众城西店',
    terminal: 'wecom',
    status: 'active',
    pendingTasks: { solicitation: 0, renewal: 35, callback: 19, complaint: 0 }
  },
  {
    id: 'u-5',
    name: '张建国',
    phone: '13511002299',
    roles: ['集团管理层'],
    storeName: '成达汽车集团总部',
    terminal: 'feishu',
    status: 'active',
    pendingTasks: { solicitation: 0, renewal: 0, callback: 0, complaint: 0 }
  }
]
