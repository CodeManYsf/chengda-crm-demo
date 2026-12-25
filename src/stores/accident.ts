import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  INITIAL_ACCIDENT_BATCHES,
  INITIAL_ACCIDENT_LEADS,
  INITIAL_ACCIDENT_SCREENSHOT_BATCHES,
  isMaskedPhone,
  isValidVin,
  type AccidentBatch,
  type AccidentLead,
  type AccidentScreenshotBatch,
  type AccidentScreenshotRow,
  type ScreenshotCaptureType
} from '@/mock/accident'
import { useDictStore } from '@/stores/dict'

function nowText(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

export const useAccidentStore = defineStore('accident', () => {
  const leads = ref<AccidentLead[]>(clone(INITIAL_ACCIDENT_LEADS))
  const batches = ref<AccidentBatch[]>(clone(INITIAL_ACCIDENT_BATCHES))
  const screenshotBatches = ref<AccidentScreenshotBatch[]>(clone(INITIAL_ACCIDENT_SCREENSHOT_BATCHES))

  function evaluateScreenshotRowIssues(row: AccidentScreenshotRow): string[] {
    const issues: string[] = []
    if (!isValidVin(row.vin)) {
      issues.push(row.vin ? `VIN 截断或非 17 位（${row.vin}），需补全` : 'VIN 缺失')
    }
    if (row.plate && (row.plate.includes('*') || row.plate.includes('...'))) {
      issues.push(`车牌号脱敏或截断（${row.plate}）`)
    }
    if (isMaskedPhone(row.unknownPhone)) {
      issues.push('联系方式已脱敏，不可直接拨号')
    }
    return issues
  }

  function confirmScreenshotRows(batchId: string, rowIds: string[], operator: string): { inserted: number; pending: number } {
    const sBatch = screenshotBatches.value.find((b) => b.id === batchId)
    if (!sBatch) return { inserted: 0, pending: 0 }
    const targetRows = sBatch.rows.filter((r) => rowIds.includes(r.rowId) && r.verifyStatus !== '已确认')
    if (!targetRows.length) return { inserted: 0, pending: 0 }

    const time = nowText()
    const newLeads: AccidentLead[] = []
    const exceptions: AccidentBatch['exceptions'] = []

    targetRows.forEach((row, idx) => {
      const issues = evaluateScreenshotRowIssues(row)
      row.issues = issues
      const leadId = `SG-SCR-${String(leads.value.length + newLeads.length + 1).padStart(4, '0')}`
      const img = sBatch.images[row.imageIndex] || sBatch.images[0]

      const lead: AccidentLead = {
        id: leadId,
        storeId: sBatch.storeId,
        sourceSystem: sBatch.sourceSystem,
        collectMode: '截图识别',
        batchId: sBatch.id,
        pending: issues.length ? issues.join('；') : null,
        reportNo: '',
        leadSource: row.leadSource.trim() || sBatch.sourceSystem,
        leadChannel: '',
        sourceChannel: '',
        pushTime: time,
        registerDate: time.slice(0, 10),
        reportTime: '',
        accidentTime: '',
        leadTime: '',
        responseTime: '',
        responseDuration: '',
        overtimePush: '',
        sameDayPush: '',
        dayOrNight: '',
        directOrTransfer: '',
        repairNature: row.repairNature.trim(),
        liabilityType: '',
        firstPushStore: '',
        recommendStore: '',
        vin: row.vin.trim().toUpperCase(),
        plate: row.plate.trim(),
        series: row.series.trim(),
        model: '',
        carAge: '',
        ownerName: '',
        customerName: row.customerName.trim(),
        contactName: '',
        unknownPhone: row.unknownPhone.trim(),
        claimAdvisor: '',
        onsiteStaff: '',
        accidentDistrict: row.accidentDistrict.trim(),
        accidentAddress: row.accidentAddress.trim(),
        accidentDesc: '',
        damageDesc: '',
        damagePart: '',
        leadTag: '',
        invalidReason: '',
        benefitTag: '',
        insurer: row.insurer.trim(),
        payMethod: '',
        estimatedAmount: null,
        retentionAmount: null,
        assessedAmount: null,
        settledAmount: null,
        partsFee: null,
        laborFee: null,
        lastVisitDate: '',
        orderOpenTime: '',
        orderStatus: '',
        orderSettleTime: '',
        firstFollower: row.currentOwner.trim() || operator,
        lastFollower: '',
        currentOwner: row.currentOwner.trim() || operator,
        rawStatus: row.rawStatus.trim() || '待维修',
        followResult: '',
        followContent: '',
        follow1Time: '',
        follow1Summary: '',
        follow1Record: '',
        follow2Time: '',
        follow2Summary: '',
        follow2Record: '',
        follow3Time: '',
        follow3Summary: '',
        follow3Record: '',
        defeatReason: '',
        defeatDetail: '',
        aiFailReason: '',
        lossDestination: '',
        customerFeedback: '',
        isValidLead: '',
        isBookedReturn: '',
        isFollowOvertime: '',
        remark: row.remark.trim(),
        screenshotFile: img ? img.url : null,
        verifyStatus: '已确认',
        uploadedBy: sBatch.uploadedBy,
        uploadedAt: sBatch.uploadedAt
      }

      newLeads.push(lead)
      row.verifyStatus = '已确认'
      row.confirmedLeadId = leadId

      if (issues.length) {
        exceptions.push({
          row: idx + 1,
          leadId,
          vin: lead.vin,
          plate: lead.plate,
          field: !isValidVin(lead.vin) ? 'VIN 车架号' : '联系电话',
          reason: issues.join('；'),
          fieldKey: !isValidVin(lead.vin) ? 'vin' : 'unknownPhone'
        })
      }
    })

    leads.value = [...newLeads, ...leads.value]
    const existingBatch = batches.value.find((b) => b.id === sBatch.id)
    if (existingBatch) {
      existingBatch.total += newLeads.length
      existingBatch.inserted += newLeads.length
      existingBatch.pending += exceptions.length
      existingBatch.exceptions.push(...exceptions)
      existingBatch.time = time
    } else {
      batches.value.unshift({
        id: sBatch.id,
        collectMode: '截图识别',
        file: sBatch.images.map((i) => i.name).join('、'),
        sourceSystem: sBatch.sourceSystem,
        storeId: sBatch.storeId,
        total: newLeads.length,
        inserted: newLeads.length,
        updated: 0,
        dup: 0,
        pending: exceptions.length,
        operator,
        time,
        exceptions
      })
    }
    return { inserted: newLeads.length, pending: exceptions.length }
  }

  function createScreenshotBatch(payload: {
    storeId: string
    sourceSystem: string
    captureType: ScreenshotCaptureType
    uploadedBy: string
    images: { name: string; url: string; captureType: ScreenshotCaptureType }[]
  }): AccidentScreenshotBatch {
    const id = `SCR-ACC-${Date.now().toString().slice(-6)}`
    const uploadedAt = nowText()
    const rows: AccidentScreenshotRow[] = payload.images.map((_, idx) => {
      const r: AccidentScreenshotRow = {
        rowId: `${id}-r${idx + 1}`,
        imageIndex: idx,
        verifyStatus: '待核对',
        issues: [],
        vin: '',
        plate: '',
        series: '',
        leadSource: '保司-推修',
        insurer: '',
        repairNature: '送修',
        customerName: '',
        unknownPhone: '',
        accidentDistrict: '',
        accidentAddress: '',
        rawStatus: '待维修',
        currentOwner: payload.uploadedBy,
        remark: ''
      }
      r.issues = evaluateScreenshotRowIssues(r)
      return r
    })
    const batch: AccidentScreenshotBatch = {
      id,
      title: `${payload.sourceSystem} · ${payload.captureType}（${payload.images.length}张）`,
      storeId: payload.storeId,
      sourceSystem: payload.sourceSystem,
      captureType: payload.captureType,
      uploadedBy: payload.uploadedBy,
      uploadedAt,
      images: payload.images,
      rows
    }
    screenshotBatches.value.unshift(batch)
    return batch
  }

  function addRowToScreenshotBatch(batchId: string, imageIndex: number): AccidentScreenshotRow | null {
    const sBatch = screenshotBatches.value.find((b) => b.id === batchId)
    if (!sBatch) return null
    const r: AccidentScreenshotRow = {
      rowId: `${batchId}-r${sBatch.rows.length + 1}-${Date.now().toString().slice(-3)}`,
      imageIndex,
      verifyStatus: '待核对',
      issues: [],
      vin: '',
      plate: '',
      series: '',
      leadSource: '保司-推修',
      insurer: '',
      repairNature: '送修',
      customerName: '',
      unknownPhone: '',
      accidentDistrict: '',
      accidentAddress: '',
      rawStatus: '待维修',
      currentOwner: sBatch.uploadedBy,
      remark: ''
    }
    r.issues = evaluateScreenshotRowIssues(r)
    sBatch.rows.push(r)
    return r
  }

  function importTemplateLeads(payload: {
    file: string
    storeId: string
    sourceSystem: string
    operator: string
    records: Partial<AccidentLead>[]
    dryRun?: boolean
  }): AccidentBatch {
    const batchId = `IMP-ACC-${Date.now().toString().slice(-6)}`
    const time = nowText()
    let inserted = 0
    let updated = 0
    let dup = 0
    const exceptions: AccidentBatch['exceptions'] = []
    const pool: AccidentLead[] = payload.dryRun ? clone(leads.value) : leads.value

    payload.records.forEach((rec, idx) => {
      const vin = (rec.vin || '').trim().toUpperCase()
      const reportNo = (rec.reportNo || '').trim()
      const plate = (rec.plate || '').trim()

      // 去重：报案号 -> 同门店+同VIN+同推送/出险时间
      const existing = pool.find((l) => {
        if (reportNo && l.reportNo && l.reportNo === reportNo) return true
        if (vin && l.storeId === payload.storeId && l.vin === vin && l.accidentTime && l.accidentTime === (rec.accidentTime || '')) return true
        return false
      })

      if (existing) {
        if (rec.rawStatus && rec.rawStatus !== existing.rawStatus) {
          existing.rawStatus = rec.rawStatus
          if (rec.followResult) existing.followResult = rec.followResult
          updated += 1
        } else {
          dup += 1
        }
        return
      }

      const pendingReasons: string[] = []
      if (!isValidVin(vin)) pendingReasons.push(vin ? `VIN异常（${vin}）` : 'VIN缺失')
      if (isMaskedPhone(rec.unknownPhone || '')) pendingReasons.push('手机号来源已脱敏')

      const leadId = `SG-IMP-${String(pool.length + inserted + 1).padStart(4, '0')}`
      const newLead: AccidentLead = {
        id: leadId,
        storeId: payload.storeId,
        sourceSystem: payload.sourceSystem,
        collectMode: '原表导入',
        batchId,
        pending: pendingReasons.length ? pendingReasons.join('；') : null,
        reportNo,
        leadSource: rec.leadSource || '',
        leadChannel: rec.leadChannel || '',
        sourceChannel: rec.sourceChannel || '',
        pushTime: rec.pushTime || '',
        registerDate: rec.registerDate || '',
        reportTime: rec.reportTime || '',
        accidentTime: rec.accidentTime || '',
        leadTime: rec.leadTime || '',
        responseTime: rec.responseTime || '',
        responseDuration: rec.responseDuration || '',
        overtimePush: rec.overtimePush || '',
        sameDayPush: rec.sameDayPush || '',
        dayOrNight: rec.dayOrNight || '',
        directOrTransfer: rec.directOrTransfer || '',
        repairNature: rec.repairNature || '',
        liabilityType: rec.liabilityType || '',
        firstPushStore: rec.firstPushStore || '',
        recommendStore: rec.recommendStore || '',
        vin,
        plate,
        series: rec.series || '',
        model: rec.model || '',
        carAge: rec.carAge || '',
        ownerName: rec.ownerName || '',
        customerName: rec.customerName || '',
        contactName: rec.contactName || '',
        unknownPhone: rec.unknownPhone || '',
        claimAdvisor: rec.claimAdvisor || '',
        onsiteStaff: rec.onsiteStaff || '',
        accidentDistrict: rec.accidentDistrict || '',
        accidentAddress: rec.accidentAddress || '',
        accidentDesc: rec.accidentDesc || '',
        damageDesc: rec.damageDesc || '',
        damagePart: rec.damagePart || '',
        leadTag: rec.leadTag || '',
        invalidReason: rec.invalidReason || '',
        benefitTag: rec.benefitTag || '',
        insurer: rec.insurer || '',
        payMethod: rec.payMethod || '',
        estimatedAmount: rec.estimatedAmount ?? null,
        retentionAmount: rec.retentionAmount ?? null,
        assessedAmount: rec.assessedAmount ?? null,
        settledAmount: rec.settledAmount ?? null,
        partsFee: rec.partsFee ?? null,
        laborFee: rec.laborFee ?? null,
        lastVisitDate: rec.lastVisitDate || '',
        orderOpenTime: rec.orderOpenTime || '',
        orderStatus: rec.orderStatus || '',
        orderSettleTime: rec.orderSettleTime || '',
        firstFollower: rec.firstFollower || '',
        lastFollower: rec.lastFollower || '',
        currentOwner: rec.lastFollower || rec.firstFollower || payload.operator,
        rawStatus: rec.rawStatus || '待维修',
        followResult: rec.followResult || '',
        followContent: rec.followContent || '',
        follow1Time: rec.follow1Time || '',
        follow1Summary: rec.follow1Summary || '',
        follow1Record: rec.follow1Record || '',
        follow2Time: rec.follow2Time || '',
        follow2Summary: rec.follow2Summary || '',
        follow2Record: rec.follow2Record || '',
        follow3Time: rec.follow3Time || '',
        follow3Summary: rec.follow3Summary || '',
        follow3Record: rec.follow3Record || '',
        defeatReason: rec.defeatReason || '',
        defeatDetail: rec.defeatDetail || '',
        aiFailReason: rec.aiFailReason || '',
        lossDestination: rec.lossDestination || '',
        customerFeedback: rec.customerFeedback || '',
        isValidLead: rec.isValidLead || '',
        isBookedReturn: rec.isBookedReturn || '',
        isFollowOvertime: rec.isFollowOvertime || '',
        remark: rec.remark || '',
        screenshotFile: null,
        verifyStatus: null,
        uploadedBy: null,
        uploadedAt: null
      }

      pool.unshift(newLead)
      inserted += 1

      if (pendingReasons.length) {
        exceptions.push({
          row: idx + 2,
          leadId,
          vin,
          plate,
          field: !isValidVin(vin) ? 'VIN车架号' : '联系电话',
          reason: pendingReasons.join('；'),
          fieldKey: !isValidVin(vin) ? 'vin' : 'unknownPhone'
        })
      }
    })

    const batch: AccidentBatch = {
      id: batchId,
      collectMode: '原表导入',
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

  function fixException(batchId: string, excIndex: number, value: string): boolean {
    const batch = batches.value.find((b) => b.id === batchId)
    if (!batch) return false
    const exc = batch.exceptions[excIndex]
    if (!exc || !exc.fieldKey) return false
    const lead = leads.value.find((l) => l.id === exc.leadId)
    if (!lead) return false
    const clean = value.trim()
    if (!clean) return false
    if (exc.fieldKey === 'vin') {
      const upper = clean.toUpperCase()
      if (!isValidVin(upper)) return false
      lead.vin = upper
      exc.vin = upper
    } else if (exc.fieldKey === 'unknownPhone') {
      lead.unknownPhone = clean
    } else if (exc.fieldKey === 'insurer') {
      lead.insurer = clean
    }
    exc.fixedValue = clean
    const unresolved = batch.exceptions.filter((e) => e.leadId === exc.leadId && !e.fixedValue)
    if (!unresolved.length) lead.pending = null
    batch.pending = batch.exceptions.filter((e) => !e.fixedValue).length
    return true
  }

  function addFollowLog(payload: {
    leadId: string
    operator: string
    feedbackType: string
    content: string
    nextFollowAt: string
  }): boolean {
    const lead = leads.value.find((l) => l.id === payload.leadId)
    if (!lead) return false
    const time = nowText()
    if (!lead.crmFollowLogs) lead.crmFollowLogs = []
    lead.crmFollowLogs.unshift({
      id: `AFL-${Date.now().toString().slice(-6)}`,
      time,
      operator: payload.operator,
      type: 'follow',
      feedbackType: payload.feedbackType,
      content: payload.content,
      nextFollowAt: payload.nextFollowAt
    })
    lead.followResult = payload.feedbackType
    lead.followContent = payload.content
    lead.lastFollower = payload.operator
    const feedbackCode = useDictStore().optionCode('accident-feedback', payload.feedbackType)
    if (feedbackCode === '确认到店' || feedbackCode === '已安排拖车/取送') {
      lead.rawStatus = '待来店'
    } else if (feedbackCode === '拒绝到店' || feedbackCode === '异地出险/战败' || feedbackCode === '无效线索') {
      lead.rawStatus = '已战败'
      lead.defeatReason = payload.feedbackType
    } else {
      lead.rawStatus = '持续跟进'
    }
    return true
  }

  function reassignLead(payload: {
    leadId: string
    newOwner: string
    operator: string
    reason?: string
  }): boolean {
    const lead = leads.value.find((l) => l.id === payload.leadId)
    if (!lead || !payload.newOwner.trim()) return false
    const prev = lead.currentOwner || '未分配'
    const next = payload.newOwner.trim()
    lead.currentOwner = next
    if (!lead.crmFollowLogs) lead.crmFollowLogs = []
    lead.crmFollowLogs.unshift({
      id: `ARS-${Date.now().toString().slice(-6)}`,
      time: nowText(),
      operator: payload.operator,
      type: 'reassign',
      feedbackType: '转派',
      content: `负责人由「${prev}」转派给「${next}」${payload.reason ? `（${payload.reason}）` : ''}`,
      nextFollowAt: ''
    })
    return true
  }

  return {
    leads,
    batches,
    screenshotBatches,
    evaluateScreenshotRowIssues,
    confirmScreenshotRows,
    createScreenshotBatch,
    addRowToScreenshotBatch,
    importTemplateLeads,
    fixException,
    addFollowLog,
    reassignLead
  }
})
