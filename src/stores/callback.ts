import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  INITIAL_CALLBACK_BATCHES,
  INITIAL_CALLBACK_TASKS,
  isValidVin,
  type CallbackBatch,
  type CallbackFillField,
  type CallbackKind,
  type CallbackLog,
  type CallbackTask
} from '@/mock/callback'
import { useDictStore } from '@/stores/dict'

function nowText(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

function phoneKey(task: Partial<CallbackTask>): string {
  return (task.senderPhone || task.contactPhone || task.ownerPhone || '').trim()
}

export const useCallbackStore = defineStore('callback', () => {
  const tasks = ref<CallbackTask[]>(clone(INITIAL_CALLBACK_TASKS))
  const batches = ref<CallbackBatch[]>(clone(INITIAL_CALLBACK_BATCHES))

  function evaluatePending(task: Partial<CallbackTask>, kind: CallbackKind): string[] {
    const reasons: string[] = []
    const vin = (task.vin || '').trim()
    if (!vin) reasons.push('VIN缺失')
    else if (!isValidVin(vin)) reasons.push('VIN异常')
    if (kind === '售后' && !(task.workOrderNo || '').trim() && !((task.plate || '').trim() && (task.orderOpenTime || '').trim())) {
      reasons.push('工单关联不清')
    } else if (kind === '售后' && !(task.workOrderNo || '').trim()) {
      reasons.push('工单号缺失')
    }
    const phone = phoneKey(task)
    if (phone && (phone.includes('+') || phone.includes('*'))) reasons.push('联系电话异常')
    return reasons
  }

  function findExisting(pool: CallbackTask[], kind: CallbackKind, storeId: string, rec: Partial<CallbackTask>): CallbackTask | undefined {
    const vin = (rec.vin || '').trim()
    if (kind === '售前') {
      const deliveryNo = (rec.deliveryNo || '').trim()
      return pool.find((t) => {
        if (t.kind !== '售前' || t.storeId !== storeId) return false
        if (deliveryNo && t.deliveryNo && t.deliveryNo === deliveryNo) return true
        if (vin && isValidVin(vin) && t.vin === vin) return true
        return false
      })
    }
    const workOrderNo = (rec.workOrderNo || '').trim()
    const plate = (rec.plate || '').trim()
    const open = (rec.orderOpenTime || '').trim()
    return pool.find((t) => {
      if (t.kind !== '售后' || t.storeId !== storeId) return false
      if (workOrderNo && t.workOrderNo && t.workOrderNo === workOrderNo) return true
      if (!workOrderNo && plate && open && t.plate === plate && t.orderOpenTime === open) return true
      return false
    })
  }

  function importTasks(payload: {
    file: string
    kind: CallbackKind
    storeId: string
    sourceSystem: string
    operator: string
    records: Partial<CallbackTask>[]
    dryRun?: boolean
  }): CallbackBatch {
    const batchId = `IMP-CB-${payload.kind === '售前' ? 'PRE' : 'AFT'}-${Date.now().toString().slice(-6)}`
    const time = nowText()
    let inserted = 0
    let updated = 0
    let dup = 0
    const exceptions: CallbackBatch['exceptions'] = []
    const pool: CallbackTask[] = payload.dryRun ? clone(tasks.value) : tasks.value

    payload.records.forEach((rec, idx) => {
      const existing = findExisting(pool, payload.kind, payload.storeId, rec)
      if (existing) {
        const nextStatus = (rec.taskStatus || '').trim()
        const nextResult = (rec.lastContactResult || '').trim()
        if ((nextStatus && nextStatus !== existing.taskStatus) || (nextResult && nextResult !== existing.lastContactResult)) {
          if (!payload.dryRun) {
            if (nextStatus) existing.taskStatus = nextStatus
            if (nextResult) existing.lastContactResult = nextResult
            if (rec.lastContactAt) existing.lastContactAt = rec.lastContactAt
            if (rec.satisfactionScore && existing.lastContactResult === '接通') existing.satisfactionScore = rec.satisfactionScore
          }
          updated += 1
        } else {
          dup += 1
        }
        return
      }

      const reasons = evaluatePending(rec, payload.kind)
      const id = `CB-IMP-${String(pool.length + 1).padStart(4, '0')}`
      const task: CallbackTask = {
        id,
        kind: payload.kind,
        storeId: payload.storeId,
        sourceSystem: payload.sourceSystem,
        sourceFile: payload.file,
        sourceSheet: '',
        sourceRow: idx + 2,
        batchId,
        brand: rec.brand || '',
        vehicleBrand: rec.vehicleBrand || rec.brand || '',
        vin: isValidVin(rec.vin) ? (rec.vin || '').trim().toUpperCase() : (rec.vin || '').trim(),
        plate: rec.plate || '',
        series: rec.series || '',
        model: rec.model || '',
        customerName: rec.customerName || '',
        contactPhone: rec.contactPhone || '',
        ownerName: rec.ownerName || '',
        ownerPhone: rec.ownerPhone || '',
        senderName: rec.senderName || '',
        senderPhone: rec.senderPhone || '',
        sourcePhone: rec.sourcePhone || '',
        salesAdvisor: rec.salesAdvisor || '',
        serviceAdvisor: rec.serviceAdvisor || '',
        technician: rec.technician || '',
        delivered: rec.delivered || '',
        invoiceDate: rec.invoiceDate || '',
        deliveryConfirmDate: rec.deliveryConfirmDate || '',
        outboundDate: rec.outboundDate || '',
        startDate: '',
        deliveryNo: rec.deliveryNo || '',
        workOrderNo: rec.workOrderNo || '',
        processNo: rec.processNo || '',
        repairType: rec.repairType || '',
        repairItems: rec.repairItems || '',
        orderOpenTime: rec.orderOpenTime || '',
        repairDeliveryDate: rec.repairDeliveryDate || '',
        settleTime: rec.settleTime || '',
        currentOwner: rec.currentOwner || '',
        taskStatus: rec.taskStatus || '待回访',
        lastContactAt: rec.lastContactAt || '',
        lastContactResult: rec.lastContactResult || '',
        callCount: rec.callCount ?? null,
        satisfactionScore: !rec.lastContactResult || rec.lastContactResult === '接通' ? rec.satisfactionScore || '' : '',
        satisfactionScale: rec.satisfactionScale || '',
        satisfactionType: rec.satisfactionType || '',
        fullScore: !rec.lastContactResult || rec.lastContactResult === '接通' ? rec.fullScore || '' : '',
        unsatisfiedType: rec.unsatisfiedType || '',
        exceptionType: rec.exceptionType || '',
        unreachableReason: rec.unreachableReason || '',
        feedback: rec.feedback || '',
        surveyResult: rec.surveyResult || '',
        questionnaireSummary: rec.questionnaireSummary || '',
        exempt: rec.exempt || '',
        exemptReason: rec.exemptReason || '',
        remark: rec.remark || '',
        pending: reasons.length ? reasons.join('；') : null,
        needComplaint: false,
        logs: []
      }
      pool.push(task)
      inserted += 1
      if (task.pending) {
        exceptions.push({
          row: idx + 2,
          taskId: id,
          vin: task.vin,
          plate: task.plate,
          field: !task.vin || !isValidVin(task.vin) ? 'VIN' : '核对',
          reason: task.pending,
          fieldKey: !task.vin || !isValidVin(task.vin) ? 'vin' : undefined
        })
      }
    })

    const batch: CallbackBatch = {
      id: batchId,
      kind: payload.kind,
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

  function registerCallback(payload: {
    taskId: string
    operator: string
    contactResult: string
    satisfactionScore: string
    fullScore: string
    exceptionType: string
    verifyResult: string
    feedback: string
    exempt: boolean
    exemptReason: string
  }): boolean {
    const task = tasks.value.find((t) => t.id === payload.taskId)
    if (!task || !payload.contactResult) return false
    const dict = useDictStore()
    const connected =
      dict.optionCode(task.kind === '售后' ? 'callback-after-contact' : 'callback-pre-contact', payload.contactResult) === '接通'
    const time = nowText()
    const score = connected ? payload.satisfactionScore.trim() : ''
    const full = connected ? payload.fullScore : ''
    const log: CallbackLog = {
      id: `CBL-${Date.now().toString().slice(-6)}`,
      time,
      operator: payload.operator,
      type: 'callback',
      contactResult: payload.contactResult,
      satisfactionScore: score,
      exceptionType: payload.exceptionType,
      verifyResult: payload.verifyResult,
      content: payload.feedback.trim()
    }
    task.logs.unshift(log)
    task.callCount = (task.callCount || 0) + 1
    task.lastContactAt = time
    task.lastContactResult = payload.contactResult
    if (payload.exceptionType) task.exceptionType = payload.exceptionType
    if (payload.feedback.trim()) task.feedback = payload.feedback.trim()
    if (connected) {
      if (score) task.satisfactionScore = score
      if (full) task.fullScore = full
      task.taskStatus = score ? '已完成' : '回访中'
    } else {
      task.taskStatus = '回访中'
    }
    if (payload.verifyResult === '禁联') task.taskStatus = '禁联'
    if (task.kind === '售后' && payload.exempt) {
      task.exempt = '是'
      task.exemptReason = payload.exemptReason.trim()
      task.taskStatus = '免访'
    }
    if (!task.currentOwner) task.currentOwner = payload.operator
    return true
  }

  function reassignTask(payload: { taskId: string; newOwner: string; operator: string; reason: string }): boolean {
    const task = tasks.value.find((t) => t.id === payload.taskId)
    const next = payload.newOwner.trim()
    if (!task || !next) return false
    const prev = task.currentOwner || '未分配'
    task.currentOwner = next
    task.logs.unshift({
      id: `CBR-${Date.now().toString().slice(-6)}`,
      time: nowText(),
      operator: payload.operator,
      type: 'reassign',
      contactResult: '',
      satisfactionScore: '',
      exceptionType: '',
      verifyResult: '',
      content: payload.reason.trim() ? `${prev} → ${next}；${payload.reason.trim()}` : `${prev} → ${next}`
    })
    return true
  }

  function markComplaint(taskId: string, operator: string): boolean {
    const task = tasks.value.find((t) => t.id === taskId)
    if (!task) return false
    task.needComplaint = true
    task.logs.unshift({
      id: `CBC-${Date.now().toString().slice(-6)}`,
      time: nowText(),
      operator,
      type: 'complaint',
      contactResult: '',
      satisfactionScore: '',
      exceptionType: '',
      verifyResult: '',
      content: `标记需转客诉，保留回访编号 ${task.id}`
    })
    return true
  }

  function fixException(batchId: string, excIndex: number, value: string): boolean {
    const batch = batches.value.find((b) => b.id === batchId)
    if (!batch) return false
    const exc = batch.exceptions[excIndex]
    if (!exc || !exc.fieldKey) return false
    const task = tasks.value.find((t) => t.id === exc.taskId)
    if (!task) return false
    const clean = value.trim()
    if (!clean) return false
    const key: CallbackFillField = exc.fieldKey
    if (key === 'vin') {
      const upper = clean.toUpperCase()
      if (!isValidVin(upper)) return false
      task.vin = upper
      exc.vin = upper
    } else if (key === 'phone') {
      if (task.kind === '售后') task.senderPhone = clean
      else task.contactPhone = clean
    } else if (key === 'workOrderNo') {
      task.workOrderNo = clean
    }
    exc.fixedValue = clean
    const reasons = evaluatePending(task, task.kind)
    if (task.storeId === '') reasons.push('门店不明')
    task.pending = reasons.length ? reasons.join('；') : null
    const unresolved = batch.exceptions.filter((e) => e.taskId === exc.taskId && !e.fixedValue)
    if (!unresolved.length && !task.pending) task.pending = null
    batch.pending = batch.exceptions.filter((e) => !e.fixedValue).length
    return true
  }

  return { tasks, batches, importTasks, registerCallback, reassignTask, markComplaint, fixException }
})
