import { REAL_SOLICITATION_LEADS } from './realSolicitationSeed'

export type CollectMode = '原表导入' | '截图识别'
export type VerifyStatus = '待核对' | '待补充' | '已确认'
export type ScreenshotCaptureType = '列表截图' | '详情截图'

export interface MaintenanceItem {
  code: string
  name: string
  detail: string
  status: string
  nextTime: string
  nextKm: number | null
}

export interface CallLogItem {
  seq: number
  dialAt: string
  durationSec: number
}

export interface SolicitationLead {
  id: string
  storeId: string
  sourceSystem: string
  collectMode: CollectMode
  batchId: string
  pending: string | null

  // 线索与活动（11）
  leadRef: string
  opportunityRef: string
  campaignRef: string
  campaignName: string
  scene: string
  origin: string
  sourceCreatedAt: string
  expiresAt: string
  assessed: string
  category: string
  tags: string[]

  // 客户与车辆（12）
  vin: string
  vehicleBrand: string
  series: string
  model: string
  plate: string
  customerName: string
  ownerName: string
  senderName: string
  contactMobile: string
  ownerMobile: string
  ownerTel: string
  senderMobile: string
  ownerMobileMasked?: boolean

  // 维修与保养（3）
  lastServiceAt: string
  lastServiceKm: number | null
  maintenanceItems: MaintenanceItem[]

  // 来源分配（8）
  initialStore: string
  initialStoreCode: string
  followStore: string
  followStoreCode: string
  dealer: string
  assigneeRaw: string
  assigneeRef: string
  currentOwner: string

  // 历史跟进（11，来源只读）
  rawStatus: string
  lastFollowAt: string
  followCount: number | null
  nextFollowAt: string
  feedback: string
  feedbackType: string
  followNote: string
  inviteRaw: string
  contactType: string
  rejectReason: string
  failureReason: string

  // 来源回店信息（4，来源只读）
  returned: string
  localReturn: string
  noShowReason: string
  sourceOpenedAt: string

  // 截图识别（4）
  screenshotFile: string | null
  verifyStatus: VerifyStatus | null
  uploadedBy: string | null
  uploadedAt: string | null

  // 扩展（承载 v0.2 未纳入精简清单的 29 列与品牌特有列）
  callLogs: CallLogItem[]
  extraFields: { label: string; value: string }[]
  soldWarning?: boolean

  // CRM 在线跟进与转派记录（Demo 先行设计交互，P1 接入自动流转/提醒规则）
  crmFollowLogs?: {
    id: string
    time: string
    operator: string
    type: 'follow' | 'reassign'
    feedbackType: string
    content: string
    nextFollowAt: string
  }[]
}

export type SolFillFieldKey = 'vin' | 'vehicleBrand' | 'contactMobile'

export interface SolicitationException {
  row: number
  leadId: string
  vin: string
  plate: string
  field: string
  reason: string
  fieldKey?: SolFillFieldKey
  fixedValue?: string
}

export interface SolicitationBatch {
  id: string
  collectMode: CollectMode
  file: string
  sourceSystem: string
  storeId: string
  total: number
  inserted: number
  updated: number
  dup: number
  pending: number
  operator: string
  time: string
  exceptions: SolicitationException[]
}

export interface ScreenshotVerifyRow {
  rowId: string
  imageIndex: number
  verifyStatus: VerifyStatus
  confirmedLeadId?: string
  issues: string[]

  // 可在核对台直接修改/补填的核心字段（严格对齐 v0.2 模板）
  vin: string
  plate: string
  vehicleBrand: string
  series: string
  model: string
  campaignName: string
  scene: string
  origin: string
  category: string
  tagsText: string
  customerName: string
  ownerName: string
  ownerMobile: string
  senderName: string
  senderMobile: string
  contactMobile: string
  followStore: string
  assigneeRaw: string
  rawStatus: string
  followNote: string
}

export interface ScreenshotVerifyBatch {
  id: string
  title: string
  storeId: string
  sourceSystem: string
  captureType: ScreenshotCaptureType
  uploadedBy: string
  uploadedAt: string
  images: { name: string; url: string; captureType: ScreenshotCaptureType }[]
  rows: ScreenshotVerifyRow[]
}

export const SOLICITATION_CATEGORIES = [
  '首保',
  '定保',
  '保养邀约',
  '流失预警',
  '流失挽回',
  '出质保检测',
  '卡券到期',
  '待分类'
]

export const SOLICITATION_TAGS = [
  '首保',
  '定保',
  '流失',
  '出质保检测',
  '卡券到期',
  '质流读卡',
  '成达停业',
  '维持度'
]

export const FEEDBACK_TYPES = ['成功邀约', '未成功联系', '其他', '意向客户', '战败']

/** 严格对齐《成达汽车CRM_招揽线索导入模板_v0.2_客户反馈调整版_20261218.xlsx》77 列顺序 */
export const SOLICITATION_TEMPLATE_HEADERS: string[] = [
  '来源线索ID', '来源商机ID', '活动编号', '活动名称', '场景名称', '场景分类', '原始线索来源', '来源创建时间', '线索有效期至', '是否考核', '招揽主分类', '招揽标签',
  'VIN', '车辆品牌', '车系', '车型', '车牌号', '客户姓名', '车主姓名', '送修人姓名', '联系人手机', '车主手机', '车主电话', '送修人手机',
  '销售日期', '保修起始日', '上次保养时间', '上次服务顾问', '上次保养里程', '上次进厂里程', '车机最新里程', '保养项目明细',
  '首分门店', '首分门店编码', '跟进门店', '跟进门店编码', '执行经销商', '原表负责人员', '厂家跟进人编码', '是否转派',
  '应响应时间', '实际响应时间', '是否准时响应', '应闭环时间', '实际闭环时间', '闭环超期状态', '跟进超期状态',
  '来源任务状态', '提醒内容', '提醒人', '最近跟进时间', '跟进次数', '下次跟进时间', '客户反馈', '客户反馈分类', '最近跟进原因', '跟进备注', '回访归类',
  '厂家邀约结果', '沟通成功类型', '拒绝原因', '联系失败原因', '邀约备注', '任务完结时间',
  '拨打时间（第1次）', '通话时长（第1次）', '拨打时间（第2次）', '通话时长（第2次）', '拨打时间（第3次）', '通话时长（第3次）', '呼叫次数', '通话总时长',
  '是否回厂', '是否回本店', '未到店原因', '月表开单时间', '月表开单接待'
]

export function isValidVin(vin: string | null | undefined): boolean {
  if (!vin) return false
  return /^[A-HJ-NPR-Z0-9]{17}$/.test(vin.trim().toUpperCase())
}

export function isMaskedPhone(phone: string | null | undefined): boolean {
  return Boolean(phone && phone.includes('*'))
}

function getExtra(lead: SolicitationLead, label: string): string {
  const found = lead.extraFields.find((e) => e.label === label)
  return found ? found.value : ''
}

export function leadToTemplateRow(
  l: SolicitationLead,
  formatPhone: (p: string) => string
): (string | number)[] {
  const fmtPhone = (p: string) => {
    if (!p) return ''
    if (isMaskedPhone(p)) return p
    return formatPhone(p)
  }
  const c1 = l.callLogs.find((c) => c.seq === 1)
  const c2 = l.callLogs.find((c) => c.seq === 2)
  const c3 = l.callLogs.find((c) => c.seq === 3)
  const itemsText = l.maintenanceItems.length
    ? l.maintenanceItems.map((m) => `${m.name}(${m.status})`).join('；')
    : ''

  return [
    l.leadRef, l.opportunityRef, l.campaignRef, l.campaignName, l.scene, getExtra(l, '场景分类'), l.origin, l.sourceCreatedAt, l.expiresAt, l.assessed, l.category, l.tags.join('、'),
    l.vin, l.vehicleBrand, l.series, l.model, l.plate, l.customerName, l.ownerName, l.senderName, fmtPhone(l.contactMobile), fmtPhone(l.ownerMobile), fmtPhone(l.ownerTel), fmtPhone(l.senderMobile),
    getExtra(l, '销售日期'), getExtra(l, '保修起始日'), l.lastServiceAt, getExtra(l, '上次服务顾问'), l.lastServiceKm ?? '', getExtra(l, '上次进厂里程'), getExtra(l, '车机最新里程'), itemsText,
    l.initialStore, l.initialStoreCode, l.followStore, l.followStoreCode, l.dealer, l.assigneeRaw, l.assigneeRef, getExtra(l, '是否转派'),
    getExtra(l, '应响应时间'), getExtra(l, '实际响应时间'), getExtra(l, '是否准时响应'), getExtra(l, '应闭环时间'), getExtra(l, '实际闭环时间'), getExtra(l, '闭环超期状态'), getExtra(l, '跟进超期状态'),
    l.rawStatus, getExtra(l, '提醒内容'), getExtra(l, '提醒人'), l.lastFollowAt, l.followCount ?? '', l.nextFollowAt, l.feedback, l.feedbackType, getExtra(l, '最近跟进原因'), l.followNote, getExtra(l, '回访归类'),
    l.inviteRaw, l.contactType, l.rejectReason, l.failureReason, getExtra(l, '邀约备注'), getExtra(l, '任务完结时间'),
    c1?.dialAt ?? '', c1 ? c1.durationSec : '', c2?.dialAt ?? '', c2 ? c2.durationSec : '', c3?.dialAt ?? '', c3 ? c3.durationSec : '', getExtra(l, '呼叫次数'), getExtra(l, '通话总时长(秒)'),
    l.returned, l.localReturn, l.noShowReason, l.sourceOpenedAt, getExtra(l, '月表开单接待')
  ]
}

export const INITIAL_SOLICITATION_LEADS: SolicitationLead[] = REAL_SOLICITATION_LEADS

export const INITIAL_SOLICITATION_BATCHES: SolicitationBatch[] = [
  {
    id: 'IMP-SOL-BK-2611',
    collectMode: '原表导入',
    file: '成达汽车CRM_招揽线索导入模板_v0.2_别克成唯达_2611.xlsx',
    sourceSystem: '别克 CRM月度招揽表',
    storeId: 's-1',
    total: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-BK-2611').length,
    inserted: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-BK-2611').length,
    updated: 0,
    dup: 0,
    pending: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-BK-2611' && l.pending).length,
    operator: '成美丽',
    time: '2026-12-08 15:30',
    exceptions: REAL_SOLICITATION_LEADS
      .filter((l) => l.batchId === 'IMP-SOL-BK-2611' && l.pending)
      .map((l, idx) => ({
        row: idx + 2,
        leadId: l.id,
        vin: l.vin,
        plate: l.plate,
        field: '招揽主分类 / 品牌',
        reason: l.pending || ''
      }))
  },
  {
    id: 'IMP-SOL-FD-1209',
    collectMode: '原表导入',
    file: '成达汽车CRM_招揽线索导入模板_v0.2_福特成圆达_1209.xlsx',
    sourceSystem: '福特 客户提醒回访',
    storeId: 's-6',
    total: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-FD-1209').length,
    inserted: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-FD-1209').length,
    updated: 0,
    dup: 0,
    pending: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-FD-1209' && l.pending).length,
    operator: '王微微',
    time: '2026-12-09 16:05',
    exceptions: REAL_SOLICITATION_LEADS
      .filter((l) => l.batchId === 'IMP-SOL-FD-1209' && l.pending)
      .map((l, idx) => ({
        row: idx + 2,
        leadId: l.id,
        vin: l.vin,
        plate: l.plate,
        field: '车辆品牌',
        reason: l.pending || '',
        fieldKey: 'vehicleBrand' as SolFillFieldKey
      }))
  },
  {
    id: 'IMP-SOL-ZK-1208',
    collectMode: '原表导入',
    file: '成达汽车CRM_招揽线索导入模板_v0.2_极氪商机_1208.xlsx',
    sourceSystem: '极氪 店端商机系统',
    storeId: 's-17',
    total: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-ZK-1208').length,
    inserted: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-ZK-1208').length,
    updated: 0,
    dup: 0,
    pending: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-ZK-1208' && l.pending).length,
    operator: '任璐',
    time: '2026-12-08 17:20',
    exceptions: REAL_SOLICITATION_LEADS
      .filter((l) => l.batchId === 'IMP-SOL-ZK-1208' && l.pending)
      .map((l, idx) => ({
        row: idx + 2,
        leadId: l.id,
        vin: l.vin,
        plate: l.plate,
        field: '车主手机',
        reason: l.pending || ''
      }))
  },
  {
    id: 'IMP-SOL-JLR-12',
    collectMode: '原表导入',
    file: '成达汽车CRM_招揽线索导入模板_v0.2_路虎唯圆达_12.xlsx',
    sourceSystem: '捷豹路虎 邀约系统',
    storeId: 's-16',
    total: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-JLR-12').length,
    inserted: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-JLR-12').length,
    updated: 0,
    dup: 0,
    pending: REAL_SOLICITATION_LEADS.filter((l) => l.batchId === 'IMP-SOL-JLR-12' && l.pending).length,
    operator: '杨彩虹',
    time: '2026-12-10 10:15',
    exceptions: REAL_SOLICITATION_LEADS
      .filter((l) => l.batchId === 'IMP-SOL-JLR-12' && l.pending)
      .map((l, idx) => ({
        row: idx + 2,
        leadId: l.id,
        vin: l.vin,
        plate: l.plate,
        field: '联系方式',
        reason: l.pending || '',
        fieldKey: 'contactMobile' as SolFillFieldKey
      }))
  }
]

/** 真实方程豹「精诚智慧营销平台」列表截图待核对样例（零虚构，逐格还原原图） */
export const INITIAL_SCREENSHOT_BATCHES: ScreenshotVerifyBatch[] = [
  {
    id: 'SCR-FCB-261224-01',
    title: '方程豹成旭达 · 服务类线索列表截图（3条待核对）',
    storeId: 's-15',
    sourceSystem: '方程豹 精诚智慧营销平台',
    captureType: '列表截图',
    uploadedBy: '刘金凤',
    uploadedAt: '2026-12-24 14:51',
    images: [
      {
        name: '方程豹_服务类线索列表_成旭达.png',
        url: '/samples/fcb-solicitation-list.png',
        captureType: '列表截图'
      }
    ],
    rows: [
      {
        rowId: 'SCR-R1',
        imageIndex: 0,
        verifyStatus: '待核对',
        issues: [
          '车架号被列表列宽截断（LC0F7...，不足17位），请结合详情截图补全或标待核入库',
          '客户姓名与手机号为厂家脱敏值（侯* / 157****7858），原样保留且不可拨号',
          '活动名称被截断（首保邀...），建议核对后补全'
        ],
        vin: 'LC0F7...',
        plate: '',
        vehicleBrand: '方程豹',
        series: '钛7',
        model: '',
        campaignName: '首保邀...',
        scene: '保养',
        origin: '厂家',
        category: '首保',
        tagsText: '首保',
        customerName: '侯*',
        ownerName: '',
        ownerMobile: '',
        senderName: '',
        senderMobile: '',
        contactMobile: '157****7858',
        followStore: '青岛成旭达汽...',
        assigneeRaw: '孙丹丹',
        rawStatus: '待跟进',
        followNote: ''
      },
      {
        rowId: 'SCR-R2',
        imageIndex: 0,
        verifyStatus: '待核对',
        issues: [
          '车架号被列表列宽截断（LC0F7...，不足17位），请结合详情截图补全或标待核入库',
          '客户姓名、手机号与车牌为厂家脱敏值（徐** / 159****7711 / 鲁B***...）',
          '活动名称被截断（定保邀...），建议核对后补全'
        ],
        vin: 'LC0F7...',
        plate: '鲁B***...',
        vehicleBrand: '方程豹',
        series: '钛7',
        model: '',
        campaignName: '定保邀...',
        scene: '保养',
        origin: '厂家',
        category: '定保',
        tagsText: '定保',
        customerName: '徐**',
        ownerName: '',
        ownerMobile: '',
        senderName: '',
        senderMobile: '',
        contactMobile: '159****7711',
        followStore: '青岛成旭达汽...',
        assigneeRaw: '孙丹丹',
        rawStatus: '待跟进',
        followNote: ''
      },
      {
        rowId: 'SCR-R3',
        imageIndex: 0,
        verifyStatus: '待核对',
        issues: [
          '车架号被列表列宽截断（LGXF...，不足17位），请结合详情截图补全或标待核入库',
          '客户姓名、手机号与车牌为厂家脱敏值（王** / 132****2494 / 鲁B***...）',
          '活动名称被截断（定保邀...），建议核对后补全'
        ],
        vin: 'LGXF...',
        plate: '鲁B***...',
        vehicleBrand: '方程豹',
        series: '钛3',
        model: '',
        campaignName: '定保邀...',
        scene: '保养',
        origin: '厂家',
        category: '定保',
        tagsText: '定保',
        customerName: '王**',
        ownerName: '',
        ownerMobile: '',
        senderName: '',
        senderMobile: '',
        contactMobile: '132****2494',
        followStore: '青岛成旭达汽...',
        assigneeRaw: '孙丹丹',
        rawStatus: '待跟进',
        followNote: ''
      }
    ]
  }
]
