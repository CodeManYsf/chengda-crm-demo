import { REAL_REPAIR_ORDERS } from './realSeedData'

export interface RepairProcess {
  no: string
  item: string
  repairType?: string // 工序级维修类型（腾势/方程豹每道工序可不同）
  settleObject?: string // 工序级结算对象（如自费维修、免费索赔、店端内部结算）
  status: string
  completed: boolean
  settleNo?: string | null
  repairAmount?: number | null
  received?: number | null
  settledAt?: string | null
  technician?: string | null
}

/** 品牌/来源特有字段：不进入全店列表，仅在详情按来源展示 */
export interface RepairExtraField {
  label: string
  value: string
}

export interface RepairOrder {
  id: string // 维修工单号（保留前导零）
  storeId: string // 所属门店
  sourceSystem: string // 来源系统
  openedAt: string // 开单时间
  advisor: string // 服务顾问
  status: string // 工单状态（厂家原词）
  batchId: string
  pending: string | null // 待核原因，null 表示无需待核
  vin: string | null
  plate: string
  brand: string
  model: string
  mileage: number | null
  ownerName: string
  ownerPhone: string
  driverName: string
  driverPhone: string
  repairType: string
  repairSubType: string
  itemSummary: string
  processes: RepairProcess[]
  completed: boolean | null // 是否竣工（整单）
  completedAt: string | null
  settledAt: string | null
  paidOff: boolean | null // 是否结清
  delivered: boolean | null // 是否交车
  deliveredAt: string | null
  settleNo: string | null
  settleObject: string
  repairAmount: number | null // 维修金额
  settleAmount: number | null // 结算金额
  receivable: number | null // 应收金额
  received: number | null // 收款金额
  actualTotal: number | null // 实收维修总费用（福特专用）
  extraFields: RepairExtraField[]
}

export type FillFieldKey = 'vin' | 'ownerPhone' | 'openedAt'

export interface ImportException {
  row: number
  orderId?: string | null // 原表维修工单号，为空时显示 —
  vin?: string | null // 原表 VIN，缺失时显示 —
  plate?: string // 原表车牌号，便于核对定位
  field: string
  reason: string
  fieldKey?: FillFieldKey // 支持在线补填的字段；未配置则需改原表重导
  resolved?: boolean // 已在线补填
  resolvedAt?: string
}

export interface RepairBatch {
  id: string
  template: string
  storeId: string
  file: string
  total: number
  added: number // 新增入库
  updated: number // 更新入库（状态或金额明确前进）
  dup: number // 完全一致，重复跳过
  pending: number // 异常待核（冲突或缺失）
  merged?: number // 腾势/方程豹工序行合并为工单的行数
  time: string
  exceptions: ImportException[]
}

export interface ImportTemplate {
  name: string
  sourceSystem: string
  matchedFields: number
  hasProcess: boolean
  fileHints: string[]
}

export const IMPORT_TEMPLATES: ImportTemplate[] = [
  { name: '腾势/方程豹 维修业务查询导出', sourceSystem: '腾势售后系统', matchedFields: 31, hasProcess: true, fileHints: ['腾势', '方程豹', 'fcbsd', 'tsqcsd'] },
  { name: '福特 维修业务查询', sourceSystem: '福特 维修业务查询', matchedFields: 30, hasProcess: false, fileHints: ['福特', '维修业务查询-'] },
  { name: '别克 DMS 维修业务查询', sourceSystem: '别克 DMS 2.0', matchedFields: 28, hasProcess: false, fileHints: ['别克', 'dytzsp', 'dytzsp_维修'] },
  { name: '极氪 服务工单信息表', sourceSystem: '极氪售后系统', matchedFields: 27, hasProcess: false, fileHints: ['极氪', '服务工单'] },
  { name: '特斯拉 维修工单', sourceSystem: '特斯拉售后系统', matchedFields: 24, hasProcess: false, fileHints: ['特斯拉', '维修工单_'] },
  { name: '捷豹路虎 维修估价信息', sourceSystem: '捷豹路虎 维修估价', matchedFields: 18, hasProcess: false, fileHints: ['路虎', '捷豹', '唯圆达', '维修估价'] },
  { name: '全能修开单导出', sourceSystem: '全能修开单', matchedFields: 24, hasProcess: false, fileHints: ['全能修'] }
]

export const IMPORT_TEMPLATE_NAMES = IMPORT_TEMPLATES.map((t) => t.name)

export const REPAIR_ORDERS: RepairOrder[] = REAL_REPAIR_ORDERS

export const REPAIR_BATCHES: RepairBatch[] = [
  {
    id: 'IMP-BUICK-1208', template: '别克 DMS 维修业务查询', storeId: 's-1', file: '2101400_dytzsp_维修业务查询 - 2026-12-08T152625.363.xlsx',
    total: 1182, added: 10, updated: 0, dup: 0, pending: 0, time: '2026-12-08 15:26', exceptions: []
  },
  {
    id: 'IMP-FORD-1209', template: '福特 维修业务查询', storeId: 's-6', file: '维修业务查询-20261209-103454.xlsx',
    total: 459, added: 10, updated: 0, dup: 0, pending: 0, time: '2026-12-09 10:34', exceptions: []
  },
  {
    id: 'IMP-ZEEKR-1208', template: '极氪 服务工单信息表', storeId: 's-17', file: '服务工单信息表-20261208171129_1796721104.xlsx',
    total: 2220, added: 10, updated: 0, dup: 0, pending: 0, time: '2026-12-08 17:11', exceptions: []
  },
  {
    id: 'IMP-TESLA-1209', template: '特斯拉 维修工单', storeId: 's-12', file: '维修工单_2026-12-01_2026-12-09.xlsx',
    total: 2, added: 2, updated: 0, dup: 0, pending: 0, time: '2026-12-09 16:00', exceptions: []
  },
  {
    id: 'IMP-TESLA-11CSV', template: '特斯拉 维修工单', storeId: 's-12', file: '维修工单_2026-11-01_2026-11-30.csv',
    total: 183, added: 8, updated: 0, dup: 0, pending: 8, time: '2026-12-01 09:00',
    exceptions: [
      { row: 1, orderId: 'SV192E0D10', vin: null, plate: '', field: 'VIN / 车牌 / 开单时间', reason: '11月CSV原表无VIN与车牌，且时间被Excel截断为 mm:ss.0' }
    ]
  },
  {
    id: 'IMP-DENZA-1217', template: '腾势/方程豹 维修业务查询导出', storeId: 's-10', file: '腾势维修业务查询导出__20261217_101542234_92986.xlsx',
    total: 693, added: 10, updated: 0, dup: 0, pending: 0, merged: 10, time: '2026-12-17 10:15', exceptions: []
  },
  {
    id: 'IMP-FCB-1217', template: '腾势/方程豹 维修业务查询导出', storeId: 's-15', file: '方程豹维修业务查询导出__20261217_101254327_80036(1).xlsx',
    total: 609, added: 10, updated: 0, dup: 0, pending: 0, merged: 10, time: '2026-12-17 10:12', exceptions: []
  },
  {
    id: 'IMP-JLR-11', template: '捷豹路虎 维修估价信息', storeId: 's-16', file: '唯圆达-维修估价信息.xlsx',
    total: 1519, added: 10, updated: 0, dup: 0, pending: 0, time: '2026-11-30 18:00', exceptions: []
  }
]

export function findImportTemplate(name: string) {
  return IMPORT_TEMPLATES.find((t) => t.name === name)
}

export function sourceHasProcess(sourceSystem: string) {
  return sourceSystem.includes('腾势') || sourceSystem.includes('方程豹')
}

export function detectImportSource(storeName: string, fileName: string, brandName = '') {
  const file = fileName.toLowerCase()
  const byFile = IMPORT_TEMPLATES.find((t) => t.fileHints.some((h) => file.includes(h.toLowerCase())))
  if (byFile) return byFile
  const hint = `${storeName} ${brandName}`
  if (hint.includes('腾势') || hint.includes('方程豹')) {
    return IMPORT_TEMPLATES.find((t) => t.name === '腾势/方程豹 维修业务查询导出')!
  }
  if (hint.includes('福特')) return IMPORT_TEMPLATES.find((t) => t.name === '福特 维修业务查询')!
  if (hint.includes('极氪')) return IMPORT_TEMPLATES.find((t) => t.name === '极氪 服务工单信息表')!
  if (hint.includes('特斯拉')) return IMPORT_TEMPLATES.find((t) => t.name === '特斯拉 维修工单')!
  if (hint.includes('路虎') || hint.includes('捷豹')) return IMPORT_TEMPLATES.find((t) => t.name === '捷豹路虎 维修估价信息')!
  return IMPORT_TEMPLATES.find((t) => t.name === '别克 DMS 维修业务查询')!
}
