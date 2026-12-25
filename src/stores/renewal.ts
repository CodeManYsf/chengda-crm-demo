import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  INITIAL_RENEWAL_BATCHES,
  INITIAL_RENEWAL_LEADS,
  INITIAL_RENEWAL_SCREENSHOT_BATCHES,
  isMaskedPhone,
  isValidVin,
  type RenewalBatch,
  type RenewalLead,
  type RenewalScreenshotBatch,
  type RenewalScreenshotRow,
  type ScreenshotCaptureType
} from '@/mock/renewal'
import { useDictStore } from '@/stores/dict'

function nowText(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

export const useRenewalStore = defineStore('renewal', () => {
  const leads = ref<RenewalLead[]>(clone(INITIAL_RENEWAL_LEADS))
  const batches = ref<RenewalBatch[]>(clone(INITIAL_RENEWAL_BATCHES))
  const screenshotBatches = ref<RenewalScreenshotBatch[]>(clone(INITIAL_RENEWAL_SCREENSHOT_BATCHES))

  function evaluateScreenshotRowIssues(row: RenewalScreenshotRow): string[] {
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
    if (row.customerName && row.customerName.includes('*')) {
      issues.push('客户姓名已脱敏')
    }
    return issues
  }

  function confirmScreenshotRows(batchId: string, rowIds: string[], operator: string): { inserted: number; pending: number } {
    const sBatch = screenshotBatches.value.find((b) => b.id === batchId)
    if (!sBatch) return { inserted: 0, pending: 0 }

    const targetRows = sBatch.rows.filter((r) => rowIds.includes(r.rowId) && r.verifyStatus !== '已确认')
    if (!targetRows.length) return { inserted: 0, pending: 0 }

    const time = nowText()
    const newLeads: RenewalLead[] = []
    const exceptions: RenewalBatch['exceptions'] = []

    targetRows.forEach((row, idx) => {
      const issues = evaluateScreenshotRowIssues(row)
      row.issues = issues
      const leadId = `XB-SCR-${String(leads.value.length + newLeads.length + 1).padStart(4, '0')}`
      const img = sBatch.images[row.imageIndex] || sBatch.images[0]

      const lead: RenewalLead = {
        id: leadId,
        storeId: sBatch.storeId,
        sourceSystem: sBatch.sourceSystem,
        collectMode: '截图识别',
        batchId: sBatch.id,
        pending: issues.length ? issues.join('；') : null,
        rawSource: sBatch.sourceSystem,
        situationNote: '',
        renewalType: row.renewalType || '待续保',
        rawStatus: row.rawStatus || '待跟进',
        vin: row.vin.trim().toUpperCase(),
        vehicleBrand: row.vehicleBrand.trim(),
        series: row.series.trim(),
        model: '',
        plate: row.plate.trim(),
        engineNo: '',
        customerType: '',
        ownerName: '',
        insuredName: '',
        customerName: row.customerName.trim(),
        contactName: '',
        contactMobile: '',
        unknownPhone: row.unknownPhone.trim(),
        customerNature: '',
        idType: '',
        idNoPoa: '',
        idNoDp: '',
        idNo: '',
        address: '',
        salesConsultant: '',
        salesDate: '',
        archiveDate: '',
        handleDate: '',
        policyStartDate: '',
        policyEndDate: row.policyEndDate.trim(),
        compulsoryStartDate: '',
        compulsoryEndDate: '',
        commercialStartDate: '',
        commercialEndDate: '',
        insurer: row.insurer.trim(),
        lastInsurer: '',
        commercialFee: null,
        compulsoryFee: null,
        vehicleTax: null,
        driverAccidentFee: null,
        invoiceTotal: null,
        actualPaidFee: null,
        commercialRefund: null,
        driverRefund: null,
        rebateTotal: null,
        insuranceDiscount: null,
        driverDiscount: null,
        commercialProfit: null,
        driverProfit: null,
        profitTotal: null,
        gift: '',
        unitCount: null,
        cardAmount: null,
        receivedAmount: null,
        customerDiscount: null,
        totalPremium: null,
        newCarPrice: null,
        loanInstitution: '',
        thirdPartyCoverage: '',
        currentOwner: row.currentOwner.trim() || operator,
        issuer: '',
        nextFollowAt: '',
        feedbackType: '',
        feedback: '',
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
          field: !isValidVin(lead.vin) ? 'VIN 车架号' : '联系方式',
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
  }): RenewalScreenshotBatch {
    const id = `SCR-REN-${Date.now().toString().slice(-6)}`
    const uploadedAt = nowText()
    const rows: RenewalScreenshotRow[] = payload.images.map((_, idx) => {
      const r: RenewalScreenshotRow = {
        rowId: `${id}-r${idx + 1}`,
        imageIndex: idx,
        verifyStatus: '待核对',
        issues: [],
        vin: '',
        plate: '',
        vehicleBrand: payload.sourceSystem.includes('腾势') ? '腾势' : payload.sourceSystem.includes('方程豹') ? '方程豹' : '',
        series: '',
        renewalType: '续转续',
        rawStatus: '可出单',
        customerName: '',
        unknownPhone: '',
        insurer: '',
        policyEndDate: '',
        currentOwner: payload.uploadedBy,
        remark: ''
      }
      r.issues = evaluateScreenshotRowIssues(r)
      return r
    })

    const batch: RenewalScreenshotBatch = {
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

  function addRowToScreenshotBatch(batchId: string, imageIndex: number): RenewalScreenshotRow | null {
    const sBatch = screenshotBatches.value.find((b) => b.id === batchId)
    if (!sBatch) return null
    const r: RenewalScreenshotRow = {
      rowId: `${batchId}-r${sBatch.rows.length + 1}-${Date.now().toString().slice(-3)}`,
      imageIndex,
      verifyStatus: '待核对',
      issues: [],
      vin: '',
      plate: '',
      vehicleBrand: sBatch.sourceSystem.includes('腾势') ? '腾势' : sBatch.sourceSystem.includes('方程豹') ? '方程豹' : '',
      series: '',
      renewalType: '续转续',
      rawStatus: '可出单',
      customerName: '',
      unknownPhone: '',
      insurer: '',
      policyEndDate: '',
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
    records: Partial<RenewalLead>[]
    dryRun?: boolean
  }): RenewalBatch {
    const batchId = `IMP-REN-${Date.now().toString().slice(-6)}`
    const time = nowText()
    let inserted = 0
    let updated = 0
    let dup = 0
    const exceptions: RenewalBatch['exceptions'] = []
    const pool: RenewalLead[] = payload.dryRun ? clone(leads.value) : leads.value

    payload.records.forEach((rec, idx) => {
      const vin = (rec.vin || '').trim().toUpperCase()
      const endDate = (rec.policyEndDate || rec.commercialEndDate || rec.compulsoryEndDate || '').trim()

      // 去重：同门店 + 同 VIN + 同终保日期（或同保司）
      const existing = pool.find((l) => {
        if (!vin || l.storeId !== payload.storeId || l.vin !== vin) return false
        if (endDate && l.policyEndDate && l.policyEndDate === endDate) return true
        if (!endDate && !l.policyEndDate && l.insurer === (rec.insurer || '')) return true
        return false
      })

      if (existing) {
        if ((rec.insurer && rec.insurer !== existing.insurer) || (rec.totalPremium !== undefined && rec.totalPremium !== existing.totalPremium)) {
          if (rec.insurer) existing.insurer = rec.insurer
          if (rec.totalPremium !== undefined) existing.totalPremium = rec.totalPremium
          if (rec.remark) existing.remark = rec.remark
          updated += 1
        } else {
          dup += 1
        }
        return
      }

      const pendingReasons: string[] = []
      if (!isValidVin(vin)) pendingReasons.push(vin ? `VIN格式异常（${vin}）` : 'VIN缺失')

      const leadId = `XB-IMP-${String(pool.length + inserted + 1).padStart(4, '0')}`
      const newLead: RenewalLead = {
        id: leadId,
        storeId: payload.storeId,
        sourceSystem: payload.sourceSystem,
        collectMode: '原表导入',
        batchId,
        pending: pendingReasons.length ? pendingReasons.join('；') : null,
        rawSource: rec.rawSource || '',
        situationNote: rec.situationNote || '',
        renewalType: rec.renewalType || '待续保',
        rawStatus: rec.rawStatus || '待跟进',
        vin,
        vehicleBrand: rec.vehicleBrand || '',
        series: rec.series || '',
        model: rec.model || '',
        plate: rec.plate || '',
        engineNo: rec.engineNo || '',
        customerType: rec.customerType || '',
        ownerName: rec.ownerName || '',
        insuredName: rec.insuredName || '',
        customerName: rec.customerName || '',
        contactName: rec.contactName || '',
        contactMobile: rec.contactMobile || '',
        unknownPhone: rec.unknownPhone || '',
        customerNature: rec.customerNature || '',
        idType: rec.idType || '',
        idNoPoa: rec.idNoPoa || '',
        idNoDp: rec.idNoDp || '',
        idNo: rec.idNo || '',
        address: rec.address || '',
        salesConsultant: rec.salesConsultant || '',
        salesDate: rec.salesDate || '',
        archiveDate: rec.archiveDate || '',
        handleDate: rec.handleDate || '',
        policyStartDate: rec.policyStartDate || '',
        policyEndDate: endDate,
        compulsoryStartDate: rec.compulsoryStartDate || '',
        compulsoryEndDate: rec.compulsoryEndDate || '',
        commercialStartDate: rec.commercialStartDate || '',
        commercialEndDate: rec.commercialEndDate || '',
        insurer: rec.insurer || '',
        lastInsurer: rec.lastInsurer || '',
        commercialFee: rec.commercialFee ?? null,
        compulsoryFee: rec.compulsoryFee ?? null,
        vehicleTax: rec.vehicleTax ?? null,
        driverAccidentFee: rec.driverAccidentFee ?? null,
        invoiceTotal: rec.invoiceTotal ?? null,
        actualPaidFee: rec.actualPaidFee ?? null,
        commercialRefund: rec.commercialRefund ?? null,
        driverRefund: rec.driverRefund ?? null,
        rebateTotal: rec.rebateTotal ?? null,
        insuranceDiscount: rec.insuranceDiscount ?? null,
        driverDiscount: rec.driverDiscount ?? null,
        commercialProfit: rec.commercialProfit ?? null,
        driverProfit: rec.driverProfit ?? null,
        profitTotal: rec.profitTotal ?? null,
        gift: rec.gift || '',
        unitCount: rec.unitCount ?? null,
        cardAmount: rec.cardAmount ?? null,
        receivedAmount: rec.receivedAmount ?? null,
        customerDiscount: rec.customerDiscount ?? null,
        totalPremium: rec.totalPremium ?? null,
        newCarPrice: rec.newCarPrice ?? null,
        loanInstitution: rec.loanInstitution || '',
        thirdPartyCoverage: rec.thirdPartyCoverage || '',
        currentOwner: rec.currentOwner || rec.issuer || payload.operator,
        issuer: rec.issuer || '',
        nextFollowAt: '',
        feedbackType: '',
        feedback: '',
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
          plate: newLead.plate,
          field: 'VIN车架号',
          reason: pendingReasons.join('；'),
          fieldKey: 'vin'
        })
      }
    })

    const batch: RenewalBatch = {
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
    } else if (exc.fieldKey === 'insurer') {
      lead.insurer = clean
    } else if (exc.fieldKey === 'unknownPhone') {
      lead.unknownPhone = clean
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
      id: `RFL-${Date.now().toString().slice(-6)}`,
      time,
      operator: payload.operator,
      type: 'follow',
      feedbackType: payload.feedbackType,
      content: payload.content,
      nextFollowAt: payload.nextFollowAt
    })
    lead.feedbackType = payload.feedbackType
    lead.feedback = payload.content
    if (payload.nextFollowAt) lead.nextFollowAt = payload.nextFollowAt
    const feedbackCode = useDictStore().optionCode('renewal-feedback', payload.feedbackType)
    lead.rawStatus = feedbackCode === '已预约出单'
      ? '已预约'
      : feedbackCode === '战败' || feedbackCode === '已在外续保'
        ? '已战败'
        : '跟进中'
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
      id: `RRS-${Date.now().toString().slice(-6)}`,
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
