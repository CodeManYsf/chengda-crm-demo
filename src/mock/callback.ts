import { REAL_CALLBACK_AFTER, REAL_CALLBACK_PRE } from './realCallbackSeed'
import { isValidVin } from './solicitation'

export { isValidVin }

export type CallbackKind = '售前' | '售后'
export type CallbackStatus = '待回访' | '回访中' | '已完成' | '免访' | '禁联' | '待核'

export interface CallbackLog {
  id: string
  time: string
  operator: string
  type: 'callback' | 'reassign' | 'complaint'
  contactResult: string
  satisfactionScore: string
  exceptionType: string
  verifyResult: string
  content: string
}

export interface CallbackTask {
  id: string
  kind: CallbackKind
  storeId: string
  sourceSystem: string
  sourceFile: string
  sourceSheet: string
  sourceRow: number
  batchId: string
  brand: string
  vehicleBrand: string
  vin: string
  plate: string
  series: string
  model: string
  customerName: string
  contactPhone: string
  ownerName: string
  ownerPhone: string
  senderName: string
  senderPhone: string
  sourcePhone: string
  salesAdvisor: string
  serviceAdvisor: string
  technician: string
  delivered: string
  invoiceDate: string
  deliveryConfirmDate: string
  outboundDate: string
  startDate: string
  deliveryNo: string
  workOrderNo: string
  processNo: string
  repairType: string
  repairItems: string
  orderOpenTime: string
  repairDeliveryDate: string
  settleTime: string
  currentOwner: string
  taskStatus: CallbackStatus | string
  lastContactAt: string
  lastContactResult: string
  callCount: number | null
  satisfactionScore: string
  satisfactionScale: string
  satisfactionType: string
  fullScore: string
  unsatisfiedType: string
  exceptionType: string
  unreachableReason: string
  feedback: string
  surveyResult: string
  questionnaireSummary: string
  exempt: string
  exemptReason: string
  remark: string
  pending: string | null
  needComplaint: boolean
  logs: CallbackLog[]
}

export type CallbackFillField = 'vin' | 'phone' | 'workOrderNo'

export interface CallbackException {
  row: number
  taskId: string
  vin: string
  plate: string
  field: string
  reason: string
  fieldKey?: CallbackFillField
  fixedValue?: string
}

export interface CallbackBatch {
  id: string
  kind: CallbackKind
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
  exceptions: CallbackException[]
}

export const CALLBACK_STATUSES: CallbackStatus[] = ['待回访', '回访中', '已完成', '免访', '禁联', '待核']

export const PRE_CONTACT_RESULTS = [
  '接通', '无人接听', '关机', '停机', '空号', '忙线', '拒接', '中途挂断', '转语音', '电话错误', '非送修人', '拒绝回访'
]

export const AFTER_CONTACT_RESULTS = [...PRE_CONTACT_RESULTS, '在修未完工']

export const EXCEPTION_TYPES = ['电话错误', '空号', '非送修人', '拒绝回访']

export const VERIFY_RESULTS = ['号码已核实', '仍无法联系', '已更新联系方式', '禁联']

export const INITIAL_CALLBACK_TASKS: CallbackTask[] = [...REAL_CALLBACK_PRE, ...REAL_CALLBACK_AFTER]

function batchOf(id: string, kind: CallbackKind, file: string, sourceSystem: string, storeId: string, operator: string, time: string): CallbackBatch {
  const rows = INITIAL_CALLBACK_TASKS.filter((t) => t.batchId === id)
  return {
    id,
    kind,
    file,
    sourceSystem,
    storeId,
    total: rows.length,
    inserted: rows.length,
    updated: 0,
    dup: 0,
    pending: rows.filter((t) => t.pending).length,
    operator,
    time,
    exceptions: rows
      .filter((t) => t.pending)
      .map((t) => ({
        row: t.sourceRow,
        taskId: t.id,
        vin: t.vin,
        plate: t.plate,
        field: !t.vin || !isValidVin(t.vin) ? 'VIN' : t.pending?.includes('工单号') ? '来源工单号' : '核对',
        reason: t.pending || '',
        fieldKey: !t.vin || !isValidVin(t.vin) ? 'vin' : undefined
      }))
  }
}

export const INITIAL_CALLBACK_BATCHES: CallbackBatch[] = [
  batchOf('IMP-CB-AFT-BK', '售后', '跟踪记录查询-别克售后内访完成导出系统表.xlsx', '别克跟踪记录', 's-1', '', '2026-12-10 14:35'),
  batchOf('IMP-CB-AFT-FD', '售后', '福特售后满意度12月.xlsx', '福特售后满意度', 's-6', '', ''),
  batchOf('IMP-CB-AFT-TS', '售后', '集团腾势回访-交车时间-1210.xlsx', '腾势回访', '', '', ''),
  batchOf('IMP-CB-PRE-BK', '售前', '成唯达别克售前回访1101-1108B.xlsx', '别克售前表', 's-1', '', ''),
  batchOf('IMP-CB-PRE-FD', '售前', '新车满意度回访-福特.xlsx', '福特新车满意度', 's-6', '', ''),
  batchOf('IMP-CB-PRE-TS', '售前', '26年11月腾势交车记录-1210.xlsx', '腾势交车记录', '', '', ''),
  batchOf('IMP-CB-PRE-FCB', '售前', '方程豹售前-2026年11月交车确认订单.xlsx', '方程豹交车确认', 's-15', '', ''),
  batchOf('IMP-CB-PRE-JLR', '售前', '捷豹路虎售前表.xlsx', '捷豹路虎售前表', 's-16', '', '')
]
