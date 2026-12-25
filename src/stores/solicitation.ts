import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  INITIAL_SCREENSHOT_BATCHES,
  INITIAL_SOLICITATION_BATCHES,
  INITIAL_SOLICITATION_LEADS,
  isMaskedPhone,
  isValidVin,
  type ScreenshotCaptureType,
  type ScreenshotVerifyBatch,
  type ScreenshotVerifyRow,
  type SolFillFieldKey,
  type SolicitationBatch,
  type SolicitationLead
} from '@/mock/solicitation'

function nowText() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export const useSolicitationStore = defineStore('solicitation', () => {
  const leads = ref<SolicitationLead[]>(structuredClone(INITIAL_SOLICITATION_LEADS))
  const batches = ref<SolicitationBatch[]>(structuredClone(INITIAL_SOLICITATION_BATCHES))
  const screenshotBatches = ref<ScreenshotVerifyBatch[]>(structuredClone(INITIAL_SCREENSHOT_BATCHES))

  function evaluateScreenshotRowIssues(row: ScreenshotVerifyRow): string[] {
    const issues: string[] = []
    const vin = row.vin.trim().toUpperCase()
    if (!vin) {
      issues.push('缺少 17 位 VIN，确认后将标记待核')
    } else if (!isValidVin(vin)) {
      issues.push(`VIN 格式不完整（${row.vin}，不足17位或含非法字符），请对照详情截图补全或带待核入库`)
    }
    if (isMaskedPhone(row.contactMobile) || isMaskedPhone(row.ownerMobile) || isMaskedPhone(row.senderMobile)) {
      issues.push('号码含脱敏星号，入库原样保留且不可用于拨号')
    }
    if (row.customerName.includes('*') || row.plate.includes('*') || row.plate.includes('...')) {
      issues.push('客户姓名或车牌含脱敏/截断，建议对照详情页核对')
    }
    if (row.campaignName.includes('...')) {
      issues.push('活动名称被截断，建议补全完整名称')
    }
    return issues
  }

  function confirmScreenshotRows(batchId: string, rowIds: string[], operator: string): { created: number; pendingCount: number } {
    const sb = screenshotBatches.value.find((b) => b.id === batchId)
    if (!sb) return { created: 0, pendingCount: 0 }

    const targetRows = sb.rows.filter((r) => rowIds.includes(r.rowId) && r.verifyStatus !== '已确认')
    if (!targetRows.length) return { created: 0, pendingCount: 0 }

    const time = nowText()
    const newLeads: SolicitationLead[] = []
    let pendingCount = 0

    for (const row of targetRows) {
      const vin = row.vin.trim().toUpperCase()
      const pendingReasons: string[] = []
      if (!isValidVin(vin)) {
        pendingReasons.push(vin ? `截图VIN不完整（${row.vin}），待补全17位VIN` : '截图缺失VIN')
      }
      if (isMaskedPhone(row.contactMobile) || isMaskedPhone(row.ownerMobile)) {
        pendingReasons.push('截图号码已脱敏，原样保留且不可拨号')
      }
      if (pendingReasons.length) pendingCount += 1

      const leadId = `ZL-SCR-${String(leads.value.length + newLeads.length + 1).padStart(4, '0')}`
      const img = sb.images[row.imageIndex] || sb.images[0]
      const tags = row.tagsText
        .split(/[、,，/]/)
        .map((t) => t.trim())
        .filter(Boolean)

      const lead: SolicitationLead = {
        id: leadId,
        storeId: sb.storeId,
        sourceSystem: sb.sourceSystem,
        collectMode: '截图识别',
        batchId: sb.id,
        pending: pendingReasons.length ? pendingReasons.join('；') : null,
        leadRef: '',
        opportunityRef: '',
        campaignRef: '',
        campaignName: row.campaignName.trim(),
        scene: row.scene.trim(),
        origin: row.origin.trim(),
        sourceCreatedAt: '',
        expiresAt: '',
        assessed: '',
        category: row.category || '待分类',
        tags,
        vin,
        vehicleBrand: row.vehicleBrand.trim(),
        series: row.series.trim(),
        model: row.model.trim(),
        plate: row.plate.trim(),
        customerName: row.customerName.trim(),
        ownerName: row.ownerName.trim(),
        senderName: row.senderName.trim(),
        contactMobile: row.contactMobile.trim(),
        ownerMobile: row.ownerMobile.trim(),
        ownerTel: '',
        senderMobile: row.senderMobile.trim(),
        ownerMobileMasked: isMaskedPhone(row.ownerMobile),
        lastServiceAt: '',
        lastServiceKm: null,
        maintenanceItems: [],
        initialStore: '',
        initialStoreCode: '',
        followStore: row.followStore.trim(),
        followStoreCode: '',
        dealer: '',
        assigneeRaw: row.assigneeRaw.trim(),
        assigneeRef: '',
        currentOwner: row.assigneeRaw.trim(),
        rawStatus: row.rawStatus.trim(),
        lastFollowAt: '',
        followCount: null,
        nextFollowAt: '',
        feedback: '',
        feedbackType: '',
        followNote: row.followNote.trim(),
        inviteRaw: '',
        contactType: '',
        rejectReason: '',
        failureReason: '',
        returned: '',
        localReturn: '',
        noShowReason: '',
        sourceOpenedAt: '',
        screenshotFile: img?.url || null,
        verifyStatus: '已确认',
        uploadedBy: sb.uploadedBy || operator,
        uploadedAt: sb.uploadedAt || time,
        callLogs: [],
        extraFields: [
          { label: '截图类型', value: img?.captureType || sb.captureType },
          { label: '截图文件名', value: img?.name || '' },
          { label: '核对确认人', value: operator },
          { label: '核对确认时间', value: time }
        ].filter((x) => x.value)
      }

      row.verifyStatus = '已确认'
      row.confirmedLeadId = leadId
      row.issues = evaluateScreenshotRowIssues(row)
      newLeads.push(lead)
    }

    leads.value = [...newLeads, ...leads.value]

    // 同步写入或更新导入批次
    const existingBatch = batches.value.find((b) => b.id === sb.id)
    const newExceptions = newLeads
      .filter((l) => l.pending)
      .map((l, idx) => ({
        row: idx + 1,
        leadId: l.id,
        vin: l.vin,
        plate: l.plate,
        field: !isValidVin(l.vin) ? 'VIN车架号' : '脱敏号码',
        reason: l.pending || '',
        fieldKey: (!isValidVin(l.vin) ? 'vin' : undefined) as SolFillFieldKey | undefined
      }))

    if (existingBatch) {
      existingBatch.total += newLeads.length
      existingBatch.inserted += newLeads.length
      existingBatch.pending += pendingCount
      existingBatch.exceptions.push(...newExceptions)
      existingBatch.time = time
      existingBatch.operator = operator
    } else {
      batches.value.unshift({
        id: sb.id,
        collectMode: '截图识别',
        file: sb.images.map((i) => i.name).join('、'),
        sourceSystem: sb.sourceSystem,
        storeId: sb.storeId,
        total: newLeads.length,
        inserted: newLeads.length,
        updated: 0,
        dup: 0,
        pending: pendingCount,
        operator,
        time,
        exceptions: newExceptions
      })
    }

    return { created: newLeads.length, pendingCount }
  }

  function createScreenshotBatch(payload: {
    storeId: string
    sourceSystem: string
    captureType: ScreenshotCaptureType
    uploadedBy: string
    images: { name: string; url: string; captureType: ScreenshotCaptureType }[]
  }): ScreenshotVerifyBatch {
    const id = `SCR-${Date.now().toString().slice(-6)}`
    const time = nowText()
    const isDetail = payload.captureType === '详情截图'
    const brandGuess = payload.sourceSystem.includes('腾势')
      ? '腾势'
      : payload.sourceSystem.includes('方程豹')
        ? '方程豹'
        : ''

    // 为每张上传的截图生成 1 条待人工核对的空草稿（零虚构，由核对人对照原图填录/确认）
    const rows: ScreenshotVerifyRow[] = payload.images.map((img, idx) => ({
      rowId: `${id}-R${idx + 1}`,
      imageIndex: idx,
      verifyStatus: '待核对',
      issues: [
        isDetail
          ? '详情截图待人工核对：请对照左图确认 17 位 VIN、客户/车主信息与招揽活动'
          : '列表截图待人工核对：请对照左图录入可见行；若 VIN 被截断可先带待核入库或补传详情截图'
      ],
      vin: '',
      plate: '',
      vehicleBrand: brandGuess,
      series: '',
      model: '',
      campaignName: '',
      scene: '',
      origin: '厂家',
      category: '待分类',
      tagsText: '',
      customerName: '',
      ownerName: '',
      ownerMobile: '',
      senderName: '',
      senderMobile: '',
      contactMobile: '',
      followStore: '',
      assigneeRaw: '',
      rawStatus: '待跟进',
      followNote: ''
    }))

    const batch: ScreenshotVerifyBatch = {
      id,
      title: `${payload.sourceSystem} · ${payload.captureType}（${payload.images.length}张）`,
      storeId: payload.storeId,
      sourceSystem: payload.sourceSystem,
      captureType: payload.captureType,
      uploadedBy: payload.uploadedBy,
      uploadedAt: time,
      images: payload.images,
      rows
    }
    screenshotBatches.value.unshift(batch)
    return batch
  }

  function addRowToScreenshotBatch(batchId: string, imageIndex: number) {
    const sb = screenshotBatches.value.find((b) => b.id === batchId)
    if (!sb) return
    const row: ScreenshotVerifyRow = {
      rowId: `${batchId}-R${Date.now().toString().slice(-4)}`,
      imageIndex,
      verifyStatus: '待核对',
      issues: ['手工新增识别行：请对照左侧原图核对并补全信息'],
      vin: '',
      plate: '',
      vehicleBrand: sb.sourceSystem.includes('方程豹') ? '方程豹' : sb.sourceSystem.includes('腾势') ? '腾势' : '',
      series: '',
      model: '',
      campaignName: '',
      scene: '',
      origin: '厂家',
      category: '待分类',
      tagsText: '',
      customerName: '',
      ownerName: '',
      ownerMobile: '',
      senderName: '',
      senderMobile: '',
      contactMobile: '',
      followStore: '',
      assigneeRaw: '',
      rawStatus: '待跟进',
      followNote: ''
    }
    sb.rows.push(row)
  }

  function importTemplateLeads(payload: {
    file: string
    storeId: string
    sourceSystem: string
    operator: string
    records: Partial<SolicitationLead>[]
    /** 仅校验预览：在副本上按同样规则计算新增/更新/重复/待核，不写入台账与批次 */
    dryRun?: boolean
  }): SolicitationBatch {
    const batchId = `IMP-SOL-${Date.now().toString().slice(-6)}`
    const time = nowText()
    let inserted = 0
    let updated = 0
    let dup = 0
    const exceptions: SolicitationBatch['exceptions'] = []
    const pool: SolicitationLead[] = payload.dryRun
      ? (JSON.parse(JSON.stringify(leads.value)) as SolicitationLead[])
      : leads.value

    payload.records.forEach((rec, idx) => {
      const vin = (rec.vin || '').trim().toUpperCase()
      const leadRef = (rec.leadRef || '').trim()
      const campRef = (rec.campaignRef || '').trim()

      // 去重判断：极氪线索ID -> 活动编号+VIN -> 同门店同VIN同分类
      const existing = pool.find((l) => {
        if (leadRef && l.leadRef && l.leadRef === leadRef) return true
        if (campRef && vin && l.campaignRef === campRef && l.vin === vin) return true
        if (!leadRef && !campRef && vin && l.storeId === payload.storeId && l.vin === vin && l.category === (rec.category || '待分类')) return true
        return false
      })

      if (existing) {
        if ((rec.rawStatus && rec.rawStatus !== existing.rawStatus) || (rec.feedbackType && rec.feedbackType !== existing.feedbackType)) {
          if (rec.rawStatus) existing.rawStatus = rec.rawStatus
          if (rec.feedbackType) existing.feedbackType = rec.feedbackType
          if (rec.feedback) existing.feedback = rec.feedback
          if (rec.returned) existing.returned = rec.returned
          updated += 1
        } else {
          dup += 1
        }
        return
      }

      const pendingReasons: string[] = []
      if (!isValidVin(vin)) pendingReasons.push(vin ? `VIN格式异常（${vin}）` : 'VIN缺失')
      if ((rec.vehicleBrand || '').startsWith('OEM')) pendingReasons.push(`未知品牌编码（${rec.vehicleBrand}）`)

      const leadId = `ZL-IMP-${String(pool.length + inserted + 1).padStart(4, '0')}`
      const newLead: SolicitationLead = {
        id: leadId,
        storeId: payload.storeId,
        sourceSystem: payload.sourceSystem,
        collectMode: '原表导入',
        batchId,
        pending: pendingReasons.length ? pendingReasons.join('；') : null,
        leadRef,
        opportunityRef: rec.opportunityRef || '',
        campaignRef: campRef,
        campaignName: rec.campaignName || '',
        scene: rec.scene || '',
        origin: rec.origin || '',
        sourceCreatedAt: rec.sourceCreatedAt || '',
        expiresAt: rec.expiresAt || '',
        assessed: rec.assessed || '',
        category: rec.category || '待分类',
        tags: rec.tags || [],
        vin,
        vehicleBrand: rec.vehicleBrand || '',
        series: rec.series || '',
        model: rec.model || '',
        plate: rec.plate || '',
        customerName: rec.customerName || '',
        ownerName: rec.ownerName || '',
        senderName: rec.senderName || '',
        contactMobile: rec.contactMobile || '',
        ownerMobile: rec.ownerMobile || '',
        ownerTel: rec.ownerTel || '',
        senderMobile: rec.senderMobile || '',
        ownerMobileMasked: isMaskedPhone(rec.ownerMobile),
        lastServiceAt: rec.lastServiceAt || '',
        lastServiceKm: rec.lastServiceKm ?? null,
        maintenanceItems: rec.maintenanceItems || [],
        initialStore: rec.initialStore || '',
        initialStoreCode: rec.initialStoreCode || '',
        followStore: rec.followStore || '',
        followStoreCode: rec.followStoreCode || '',
        dealer: rec.dealer || '',
        assigneeRaw: rec.assigneeRaw || '',
        assigneeRef: rec.assigneeRef || '',
        currentOwner: rec.currentOwner || rec.assigneeRaw || '',
        rawStatus: rec.rawStatus || '',
        lastFollowAt: rec.lastFollowAt || '',
        followCount: rec.followCount ?? null,
        nextFollowAt: rec.nextFollowAt || '',
        feedback: rec.feedback || '',
        feedbackType: rec.feedbackType || '',
        followNote: rec.followNote || '',
        inviteRaw: rec.inviteRaw || '',
        contactType: rec.contactType || '',
        rejectReason: rec.rejectReason || '',
        failureReason: rec.failureReason || '',
        returned: rec.returned || '',
        localReturn: rec.localReturn || '',
        noShowReason: rec.noShowReason || '',
        sourceOpenedAt: rec.sourceOpenedAt || '',
        screenshotFile: null,
        verifyStatus: null,
        uploadedBy: null,
        uploadedAt: null,
        callLogs: [],
        extraFields: rec.extraFields || []
      }

      pool.unshift(newLead)
      inserted += 1

      if (pendingReasons.length) {
        exceptions.push({
          row: idx + 2,
          leadId,
          vin,
          plate: newLead.plate,
          field: !isValidVin(vin) ? 'VIN车架号' : '车辆品牌',
          reason: pendingReasons.join('；'),
          fieldKey: !isValidVin(vin) ? 'vin' : 'vehicleBrand'
        })
      }
    })

    const batch: SolicitationBatch = {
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

    if (exc.fieldKey === 'vin') {
      lead.vin = value.trim().toUpperCase()
      exc.vin = lead.vin
    } else if (exc.fieldKey === 'vehicleBrand') {
      lead.vehicleBrand = value.trim()
    } else if (exc.fieldKey === 'contactMobile') {
      lead.contactMobile = value.trim()
    }

    exc.fixedValue = value.trim()
    const unresolved = batch.exceptions.filter((e) => e.leadId === exc.leadId && !e.fixedValue)
    if (!unresolved.length) {
      lead.pending = null
    }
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
      id: `FL-${Date.now().toString().slice(-6)}`,
      time,
      operator: payload.operator,
      type: 'follow',
      feedbackType: payload.feedbackType,
      content: payload.content,
      nextFollowAt: payload.nextFollowAt
    })
    lead.feedbackType = payload.feedbackType
    lead.feedback = payload.content
    lead.lastFollowAt = time
    lead.followCount = (lead.followCount ?? 0) + 1
    if (payload.nextFollowAt) lead.nextFollowAt = payload.nextFollowAt
    lead.rawStatus = payload.feedbackType === '战败' ? '已战败' : payload.feedbackType === '成功邀约' ? '已邀约' : '跟进中'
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
    const prev = lead.currentOwner || lead.assigneeRaw || '未分配'
    const next = payload.newOwner.trim()
    lead.currentOwner = next
    if (!lead.crmFollowLogs) lead.crmFollowLogs = []
    lead.crmFollowLogs.unshift({
      id: `RS-${Date.now().toString().slice(-6)}`,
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
