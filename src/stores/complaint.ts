import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  INITIAL_COMPLAINT_BATCHES,
  INITIAL_COMPLAINT_CASES,
  complaintDedupeKey,
  type ComplaintBatch,
  type ComplaintCase,
  type ComplaintLog
} from '@/mock/complaint'

function nowText(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

function pushLog(item: ComplaintCase, log: Omit<ComplaintLog, 'id' | 'time'> & { time?: string }) {
  item.logs.unshift({
    id: `KSL-${Date.now().toString().slice(-6)}-${item.logs.length}`,
    time: log.time || nowText(),
    operator: log.operator,
    type: log.type,
    content: log.content
  })
}

export const useComplaintStore = defineStore('complaint', () => {
  const cases = ref<ComplaintCase[]>(clone(INITIAL_COMPLAINT_CASES))
  const batches = ref<ComplaintBatch[]>(clone(INITIAL_COMPLAINT_BATCHES))

  function findCase(id: string) {
    return cases.value.find((c) => c.id === id)
  }

  function canHandle(item: ComplaintCase) {
    return !(item.historical && item.status === '已闭环')
  }

  function createCase(payload: {
    storeId: string
    operator: string
    feedbackSource: string
    callbackId: string
    customerName: string
    phone: string
    plate: string
    model: string
    brand: string
    vin: string
    problem: string
    complaintType: string
    complaintLevel: string
  }): ComplaintCase | null {
    const problem = payload.problem.trim()
    if (!problem || !payload.feedbackSource) return null
    const time = nowText()
    const item: ComplaintCase = {
      id: `KS-NEW-${Date.now().toString().slice(-6)}`,
      storeId: payload.storeId,
      sourceSystem: '客诉台账登记',
      sourceFile: '',
      sourceSheet: '',
      sourceRow: 0,
      batchId: '',
      feedbackSource: payload.feedbackSource,
      sourceNo: '',
      brand: payload.brand.trim(),
      customerName: payload.customerName.trim(),
      phone: payload.phone.trim(),
      plate: payload.plate.trim(),
      model: payload.model.trim(),
      vin: payload.vin.trim().toUpperCase(),
      problem,
      complaintType: payload.complaintType.trim(),
      complaintLevel: payload.complaintLevel.trim(),
      validComplaint: '待核',
      sourceScore: '',
      callbackId: payload.callbackId.trim(),
      workOrderNo: '',
      feedbackAt: time,
      acceptor: payload.operator,
      handler: '',
      involvedStaff: '',
      department: '',
      assignedAt: '',
      status: '待受理',
      sourceStatus: '',
      solution: '',
      closeSla: '',
      rootCause: '',
      managementIssue: '',
      managementDesc: '',
      customerOpinion: '',
      escalated: '',
      escalateTo: '',
      escalateReason: '',
      brandReview: '',
      brandReviewOpinion: '',
      presidentReview: '',
      closer: '',
      closedAt: '',
      closeBasis: '',
      pending: payload.storeId ? null : '门店不明',
      historical: false,
      logs: []
    }
    pushLog(item, { operator: payload.operator, type: 'handle', content: '登记客诉' })
    cases.value.unshift(item)
    return item
  }

  function importCases(payload: {
    file: string
    storeId: string
    sourceSystem: string
    operator: string
    records: Partial<ComplaintCase>[]
    dryRun?: boolean
  }): ComplaintBatch {
    const batchId = `IMP-KS-${Date.now().toString().slice(-6)}`
    const time = nowText()
    let inserted = 0
    let updated = 0
    let dup = 0
    const exceptions: ComplaintBatch['exceptions'] = []
    const pool = payload.dryRun ? clone(cases.value) : cases.value
    const existingKeys = new Set(pool.map((c) => complaintDedupeKey(c)))

    payload.records.forEach((rec, idx) => {
      const key = complaintDedupeKey({
        feedbackAt: (rec.feedbackAt || '').slice(0, 10),
        phone: rec.phone || '',
        plate: rec.plate || '',
        problem: rec.problem || ''
      })
      if (rec.feedbackAt && rec.problem && existingKeys.has(key)) {
        dup += 1
        return
      }
      const problem = (rec.problem || '').trim()
      const pending = problem ? (payload.storeId ? null : '门店不明') : '问题描述缺失'
      const id = `KS-IMP-${String(pool.length + 1).padStart(4, '0')}`
      const item: ComplaintCase = {
        id,
        storeId: payload.storeId,
        sourceSystem: payload.sourceSystem,
        sourceFile: payload.file,
        sourceSheet: '',
        sourceRow: idx + 2,
        batchId,
        feedbackSource: rec.feedbackSource || '历史台账',
        sourceNo: rec.sourceNo || '',
        brand: rec.brand || '',
        customerName: rec.customerName || '',
        phone: rec.phone || '',
        plate: rec.plate || '',
        model: rec.model || '',
        vin: rec.vin || '',
        problem,
        complaintType: rec.complaintType || '',
        complaintLevel: rec.complaintLevel || '',
        validComplaint: '待核',
        sourceScore: rec.sourceScore || '',
        callbackId: '',
        workOrderNo: rec.workOrderNo || '',
        feedbackAt: (rec.feedbackAt || '').slice(0, 10),
        acceptor: '',
        handler: rec.handler || '',
        involvedStaff: rec.involvedStaff || '',
        department: rec.department || '',
        assignedAt: '',
        status: rec.sourceStatus === '闭环' || rec.status === '已闭环' ? '已闭环' : rec.status || '待受理',
        sourceStatus: rec.sourceStatus || rec.status || '',
        solution: rec.solution || '',
        closeSla: rec.closeSla || '',
        rootCause: rec.rootCause || '',
        managementIssue: rec.managementIssue || '',
        managementDesc: rec.managementDesc || '',
        customerOpinion: '',
        escalated: rec.escalated || '',
        escalateTo: rec.escalateTo === '/' ? '' : rec.escalateTo || '',
        escalateReason: rec.escalateReason === '/' ? '' : rec.escalateReason || '',
        brandReview: rec.brandReview || '',
        brandReviewOpinion: rec.brandReviewOpinion === '/' ? '' : rec.brandReviewOpinion || '',
        presidentReview: rec.presidentReview === '/' ? '' : rec.presidentReview || '',
        closer: '',
        closedAt: '',
        closeBasis: '',
        pending,
        historical: true,
        logs: []
      }
      pool.unshift(item)
      existingKeys.add(key)
      inserted += 1
      if (pending) {
        exceptions.push({ row: idx + 2, caseId: id, plate: item.plate, field: pending === '问题描述缺失' ? '问题描述' : '归属门店', reason: pending })
      }
    })

    const batch: ComplaintBatch = {
      id: batchId,
      file: payload.file,
      sourceSystem: payload.sourceSystem,
      storeId: payload.storeId,
      total: payload.records.length,
      inserted,
      updated,
      dup,
      pending: exceptions.length,
      operator: payload.operator,
      time,
      exceptions
    }
    if (!payload.dryRun) batches.value.unshift(batch)
    return batch
  }

  function addHandle(payload: { id: string; operator: string; content: string; solution: string }): boolean {
    const item = findCase(payload.id)
    if (!item || !canHandle(item) || !payload.content.trim()) return false
    if (payload.solution.trim()) item.solution = payload.solution.trim()
    item.status = '处理中'
    if (!item.handler) item.handler = payload.operator
    pushLog(item, { operator: payload.operator, type: 'handle', content: payload.content.trim() })
    return true
  }

  function reassignCase(payload: { id: string; newHandler: string; operator: string; reason: string }): boolean {
    const item = findCase(payload.id)
    const next = payload.newHandler.trim()
    if (!item || !canHandle(item) || !next) return false
    const prev = item.handler || '未分配'
    item.handler = next
    item.assignedAt = nowText()
    if (item.status === '待受理') item.status = '处理中'
    pushLog(item, {
      operator: payload.operator,
      type: 'reassign',
      content: payload.reason.trim() ? `${prev} → ${next}；${payload.reason.trim()}` : `${prev} → ${next}`
    })
    return true
  }

  function submitResult(payload: { id: string; operator: string; solution: string; customerOpinion: string }): boolean {
    const item = findCase(payload.id)
    if (!item || !canHandle(item) || !payload.solution.trim()) return false
    item.solution = payload.solution.trim()
    if (payload.customerOpinion.trim()) item.customerOpinion = payload.customerOpinion.trim()
    item.status = '待审核'
    pushLog(item, { operator: payload.operator, type: 'submit', content: `提交处理结果：${item.solution}` })
    return true
  }

  function auditCase(payload: { id: string; operator: string; pass: boolean; reason: string; closeBasis: string }): boolean {
    const item = findCase(payload.id)
    if (!item || !canHandle(item) || item.status !== '待审核') return false
    if (!payload.pass && !payload.reason.trim()) return false
    if (payload.pass) {
      item.status = '已闭环'
      item.closer = payload.operator
      item.closedAt = nowText()
      item.closeBasis = payload.closeBasis.trim()
      pushLog(item, { operator: payload.operator, type: 'audit', content: payload.closeBasis.trim() || '审核通过' })
    } else {
      item.status = '已退回'
      pushLog(item, { operator: payload.operator, type: 'audit', content: `审核退回：${payload.reason.trim()}` })
    }
    return true
  }

  function gradeCase(payload: { id: string; operator: string; complaintLevel: string; validComplaint: string }): boolean {
    const item = findCase(payload.id)
    if (!item || !canHandle(item)) return false
    if (!['是', '否', '待核'].includes(payload.validComplaint)) return false
    if (payload.complaintLevel.trim()) item.complaintLevel = payload.complaintLevel.trim()
    item.validComplaint = payload.validComplaint
    pushLog(item, {
      operator: payload.operator,
      type: 'grade',
      content: `定级：${item.complaintLevel || '未填等级'}；是否有效投诉 ${item.validComplaint}`
    })
    return true
  }

  function saveUpgrade(payload: {
    id: string
    operator: string
    escalated: string
    escalateTo: string
    escalateReason: string
    brandReview: string
    brandReviewOpinion: string
    presidentReview: string
  }): boolean {
    const item = findCase(payload.id)
    if (!item || !canHandle(item)) return false
    item.escalated = payload.escalated
    item.escalateTo = payload.escalateTo.trim()
    item.escalateReason = payload.escalateReason.trim()
    item.brandReview = payload.brandReview
    item.brandReviewOpinion = payload.brandReviewOpinion.trim()
    item.presidentReview = payload.presidentReview
    pushLog(item, { operator: payload.operator, type: 'handle', content: '补录升级与审阅信息' })
    return true
  }

  return {
    cases,
    batches,
    canHandle,
    createCase,
    importCases,
    addHandle,
    reassignCase,
    submitResult,
    auditCase,
    gradeCase,
    saveUpgrade
  }
})
