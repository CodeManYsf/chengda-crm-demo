import { REAL_COMPLAINT_CASES } from './realComplaintSeed'

export type ComplaintStatus = '待受理' | '处理中' | '待审核' | '已闭环' | '已退回' | '待核'
export type ComplaintLogType = 'handle' | 'reassign' | 'submit' | 'audit' | 'grade'

export interface ComplaintLog {
  id: string
  time: string
  operator: string
  type: ComplaintLogType
  content: string
}

export interface ComplaintCase {
  id: string
  storeId: string
  sourceSystem: string
  sourceFile: string
  sourceSheet: string
  sourceRow: number
  batchId: string
  feedbackSource: string
  sourceNo: string
  brand: string
  customerName: string
  phone: string
  plate: string
  model: string
  vin: string
  problem: string
  complaintType: string
  complaintLevel: string
  validComplaint: string
  sourceScore: string
  callbackId: string
  workOrderNo: string
  feedbackAt: string
  acceptor: string
  handler: string
  involvedStaff: string
  department: string
  assignedAt: string
  status: ComplaintStatus | string
  sourceStatus: string
  solution: string
  closeSla: string
  rootCause: string
  managementIssue: string
  managementDesc: string
  customerOpinion: string
  escalated: string
  escalateTo: string
  escalateReason: string
  brandReview: string
  brandReviewOpinion: string
  presidentReview: string
  closer: string
  closedAt: string
  closeBasis: string
  pending: string | null
  historical: boolean
  logs: ComplaintLog[]
}

export interface ComplaintException {
  row: number
  caseId: string
  plate: string
  field: string
  reason: string
}

export interface ComplaintBatch {
  id: string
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
  exceptions: ComplaintException[]
}

export const COMPLAINT_STATUSES: ComplaintStatus[] = ['待受理', '处理中', '待审核', '已闭环', '已退回', '待核']

export const FEEDBACK_SOURCES = ['来电', '现场接待', '厂家转办', '集团来访', '回访转入']

export const INITIAL_COMPLAINT_CASES: ComplaintCase[] = REAL_COMPLAINT_CASES

export const INITIAL_COMPLAINT_BATCHES: ComplaintBatch[] = [
  {
    id: 'IMP-KS-MONTH-2611',
    file: '2026年11月-成达集团客服满意度内访月报.xlsx / 客诉抱怨明细61',
    sourceSystem: '集团客服客诉抱怨明细',
    storeId: '',
    total: REAL_COMPLAINT_CASES.length,
    inserted: REAL_COMPLAINT_CASES.length,
    updated: 0,
    dup: 0,
    pending: REAL_COMPLAINT_CASES.filter((c) => c.pending).length,
    operator: '',
    time: '',
    exceptions: REAL_COMPLAINT_CASES.filter((c) => c.pending).map((c) => ({
      row: c.sourceRow,
      caseId: c.id,
      plate: c.plate,
      field: '归属门店',
      reason: c.pending || ''
    }))
  },
  {
    id: 'IMP-KS-WEEK-1123',
    file: '2026年11月成达集团客服回访周报1123-1130.xlsx / 客户反馈16',
    sourceSystem: '集团客服客诉抱怨明细',
    storeId: '',
    total: 16,
    inserted: 0,
    updated: 0,
    dup: 16,
    pending: 0,
    operator: '',
    time: '',
    exceptions: []
  }
]

export function complaintDedupeKey(item: { feedbackAt?: string; phone?: string; plate?: string; problem?: string }): string {
  return [item.feedbackAt || '', item.phone || '', item.plate || '', item.problem || ''].join('|')
}
