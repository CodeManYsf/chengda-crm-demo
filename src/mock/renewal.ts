import { REAL_RENEWAL_LEADS } from './realRenewalSeed'
import { isMaskedPhone, isValidVin, type CollectMode, type ScreenshotCaptureType, type VerifyStatus } from './solicitation'

export { isMaskedPhone, isValidVin }
export type { CollectMode, ScreenshotCaptureType, VerifyStatus }

export interface RenewalFollowLog {
  id: string
  time: string
  operator: string
  type: 'follow' | 'reassign'
  feedbackType: string
  content: string
  nextFollowAt: string
}

export interface RenewalLead {
  id: string
  storeId: string
  sourceSystem: string
  collectMode: CollectMode
  batchId: string
  pending: string | null

  // 来源与类型
  rawSource: string
  situationNote: string
  renewalType: string
  rawStatus: string

  // 车辆（6）
  vin: string
  vehicleBrand: string
  series: string
  model: string
  plate: string
  engineNo: string

  // 客户与联系方式（严格角色分列）
  customerType: string
  ownerName: string
  insuredName: string
  customerName: string
  contactName: string
  contactMobile: string
  unknownPhone: string
  customerNature: string
  idType: string
  idNoPoa: string
  idNoDp: string
  idNo: string
  address: string

  // 销售与保期（10）
  salesConsultant: string
  salesDate: string
  archiveDate: string
  handleDate: string
  policyStartDate: string
  policyEndDate: string
  compulsoryStartDate: string
  compulsoryEndDate: string
  commercialStartDate: string
  commercialEndDate: string

  // 保司与保费（对齐 v0.4 58 列，已合并驾意险）
  insurer: string
  lastInsurer: string
  commercialFee: number | null
  compulsoryFee: number | null
  vehicleTax: number | null
  driverAccidentFee: number | null
  invoiceTotal: number | null
  actualPaidFee: number | null
  commercialRefund: number | null
  driverRefund: number | null
  rebateTotal: number | null
  insuranceDiscount: number | null
  driverDiscount: number | null
  commercialProfit: number | null
  driverProfit: number | null
  profitTotal: number | null
  gift: string
  unitCount: number | null
  cardAmount: number | null
  receivedAmount: number | null
  customerDiscount: number | null
  totalPremium: number | null
  newCarPrice: number | null
  loanInstitution: string
  thirdPartyCoverage: string

  // 负责与跟进
  currentOwner: string
  issuer: string
  nextFollowAt: string
  feedbackType: string
  feedback: string
  remark: string

  // 截图识别追溯
  screenshotFile: string | null
  verifyStatus: VerifyStatus | null
  uploadedBy: string | null
  uploadedAt: string | null

  // CRM 在线跟进与转派轨迹
  crmFollowLogs?: RenewalFollowLog[]
}

export type RenewalFillFieldKey = 'vin' | 'insurer' | 'unknownPhone'

export interface RenewalException {
  row: number
  leadId: string
  vin: string
  plate: string
  field: string
  reason: string
  fieldKey?: RenewalFillFieldKey
  fixedValue?: string
}

export interface RenewalBatch {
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
  exceptions: RenewalException[]
}

export interface RenewalScreenshotRow {
  rowId: string
  imageIndex: number
  verifyStatus: VerifyStatus
  confirmedLeadId?: string
  issues: string[]

  vin: string
  plate: string
  vehicleBrand: string
  series: string
  renewalType: string
  rawStatus: string
  customerName: string
  unknownPhone: string
  insurer: string
  policyEndDate: string
  currentOwner: string
  remark: string
}

export interface RenewalScreenshotBatch {
  id: string
  title: string
  storeId: string
  sourceSystem: string
  captureType: ScreenshotCaptureType
  uploadedBy: string
  uploadedAt: string
  images: { name: string; url: string; captureType: ScreenshotCaptureType }[]
  rows: RenewalScreenshotRow[]
}

export const RENEWAL_TYPES = ['续转续', '新转续', '间转续', '待续保', '已出单', '两年外']

export const RENEWAL_FEEDBACK_TYPES = ['已预约出单', '意向跟进中', '已报价待考虑', '未接通', '已在外续保', '战败', '其他']

/** 严格对齐《成达汽车CRM_续保线索导入模板_v0.4_合并驾意险重复字段_20261218.xlsx》58 列顺序 */
export const RENEWAL_TEMPLATE_HEADERS: string[] = [
  '原始来源', '情况说明', 'VIN', '车辆品牌', '车系', '车型', '车牌号', '发动机号',
  '客户类型', '车主姓名', '被保人名称', '客户名称', '联系人姓名', '联系人手机', '未标明联系电话',
  '客户性质', '证件类型', '证件号码（POA）', '证件号码（DP）', '证件号码', '地址',
  '销售顾问', '销售日期', '建档日期', '办理日期', '起保日期', '终保日期',
  '交强险起期', '交强险止期', '商业险起期', '商业险止期',
  '保险公司', '去年保司',
  '商业险保费', '交强险保费', '车船税', '驾意险保费', '保单发票合计', '客户实交保费',
  '商业险退费', '驾乘险退费', '返利合计', '保险折扣', '驾乘险折扣',
  '商业险利润', '驾乘险利润', '利润合计', '赠送', '台次',
  '刷卡金额', '实收金额', '客户折让', '总保费', '新车购置价',
  '贷款机构名称', '三者责任保额（万）', '出单员', '备注'
]

export function leadToRenewalTemplateRow(l: RenewalLead, maskFn: (p: string) => string): string[] {
  const num = (v: number | null) => (v === null || v === undefined ? '' : String(v))
  const ph = (p: string) => (!p ? '' : isMaskedPhone(p) ? p : maskFn(p))
  return [
    l.rawSource, l.situationNote, l.vin, l.vehicleBrand, l.series, l.model, l.plate, l.engineNo,
    l.customerType, l.ownerName, l.insuredName, l.customerName, l.contactName, ph(l.contactMobile), ph(l.unknownPhone),
    l.customerNature, l.idType, l.idNoPoa, l.idNoDp, l.idNo, l.address,
    l.salesConsultant, l.salesDate, l.archiveDate, l.handleDate, l.policyStartDate, l.policyEndDate,
    l.compulsoryStartDate, l.compulsoryEndDate, l.commercialStartDate, l.commercialEndDate,
    l.insurer, l.lastInsurer,
    num(l.commercialFee), num(l.compulsoryFee), num(l.vehicleTax), num(l.driverAccidentFee),
    num(l.invoiceTotal), num(l.actualPaidFee), num(l.commercialRefund), num(l.driverRefund),
    num(l.rebateTotal), num(l.insuranceDiscount), num(l.driverDiscount),
    num(l.commercialProfit), num(l.driverProfit), num(l.profitTotal), l.gift, num(l.unitCount),
    num(l.cardAmount), num(l.receivedAmount), num(l.customerDiscount), num(l.totalPremium), num(l.newCarPrice),
    l.loanInstitution, l.thirdPartyCoverage, l.issuer, l.remark
  ]
}

export const INITIAL_RENEWAL_LEADS: RenewalLead[] = REAL_RENEWAL_LEADS

export const INITIAL_RENEWAL_BATCHES: RenewalBatch[] = [
  {
    id: 'IMP-REN-BK-2612',
    collectMode: '原表导入',
    file: '续保线索导入模板_v0.4_别克成唯达_2612.xlsx',
    sourceSystem: '别克 续保准备台账',
    storeId: 's-1',
    total: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-BK-2612').length,
    inserted: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-BK-2612').length,
    updated: 0,
    dup: 0,
    pending: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-BK-2612' && l.pending).length,
    operator: '李海峰',
    time: '2026-12-08 16:10',
    exceptions: []
  },
  {
    id: 'IMP-REN-FD-2612',
    collectMode: '原表导入',
    file: '续保线索导入模板_v0.4_福特成圆达_2612.xlsx',
    sourceSystem: '福特 续保出单报表',
    storeId: 's-6',
    total: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-FD-2612').length,
    inserted: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-FD-2612').length,
    updated: 0,
    dup: 0,
    pending: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-FD-2612' && l.pending).length,
    operator: '孙厉霞',
    time: '2026-12-09 14:20',
    exceptions: []
  },
  {
    id: 'IMP-REN-ZK-2611',
    collectMode: '原表导入',
    file: '续保线索导入模板_v0.4_极氪成泓_2611.xlsx',
    sourceSystem: '极氪 续保下发名单',
    storeId: 's-17',
    total: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-ZK-2611').length,
    inserted: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-ZK-2611').length,
    updated: 0,
    dup: 0,
    pending: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-ZK-2611' && l.pending).length,
    operator: '任璐',
    time: '2026-11-16 17:40',
    exceptions: []
  },
  {
    id: 'IMP-REN-JL-2612',
    collectMode: '原表导入',
    file: '续保线索导入模板_v0.4_路虎唯圆达_2612.xlsx',
    sourceSystem: '捷豹路虎 续保台账',
    storeId: 's-16',
    total: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-JL-2612').length,
    inserted: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-JL-2612').length,
    updated: 0,
    dup: 0,
    pending: REAL_RENEWAL_LEADS.filter((l) => l.batchId === 'IMP-REN-JL-2612' && l.pending).length,
    operator: '杨彩虹',
    time: '2026-12-10 11:05',
    exceptions: []
  }
]

/** 真实方程豹「精诚智慧营销平台 · 续保线索管理」截图待核对样例（零虚构） */
export const INITIAL_RENEWAL_SCREENSHOT_BATCHES: RenewalScreenshotBatch[] = [
  {
    id: 'SCR-REN-FCB-261224-01',
    title: '方程豹成旭达 · 续保线索管理列表截图（1条待核对）',
    storeId: 's-15',
    sourceSystem: '方程豹 精诚智慧营销平台',
    captureType: '列表截图',
    uploadedBy: '刘金凤',
    uploadedAt: '2026-12-24 16:50',
    images: [
      {
        name: '精诚智慧营销平台_续保线索管理_成旭达.png',
        url: '/samples/fcb-renewal-list.png',
        captureType: '列表截图'
      }
    ],
    rows: [
      {
        rowId: 'r-fcb-1',
        imageIndex: 0,
        verifyStatus: '待核对',
        issues: [
          'VIN 列表截断（LC0F...），需对照详情图补全 17 位标准 VIN',
          '车牌号脱敏截断（鲁B***...）',
          '客户姓名与联系方式脱敏（王** / 186****0222）'
        ],
        vin: 'LC0F...',
        plate: '鲁B***...',
        vehicleBrand: '方程豹',
        series: '豹8',
        renewalType: '续转续',
        rawStatus: '可出单',
        customerName: '王**',
        unknownPhone: '186****0222',
        insurer: '中国平安',
        policyEndDate: '2027-01-16',
        currentOwner: '刘金凤',
        remark: ''
      }
    ]
  }
]
