import { defineStore } from 'pinia'
import { computed } from 'vue'
import { STORES } from '@/mock/orgData'
import { REPAIR_BATCHES } from '@/mock/repair'
import { useAccidentStore } from '@/stores/accident'
import { useAuthStore } from '@/stores/auth'
import { useCallbackStore } from '@/stores/callback'
import { useComplaintStore } from '@/stores/complaint'
import { useRenewalStore } from '@/stores/renewal'
import { useSolicitationStore } from '@/stores/solicitation'

export type WorkbenchBucket = '今日待办' | '已超期' | '未到期' | '今日已完成'
export type WorkbenchModule = '招揽' | '续保' | '事故' | '回访' | '客诉'

export interface WorkbenchTask {
  id: string
  module: WorkbenchModule
  path: string
  storeId: string
  storeName: string
  customer: string
  plate: string
  status: string
  owner: string
  planAt: string
  planDay: string
  doneAt: string
  bucket: WorkbenchBucket
  summary: string
}

export interface WorkbenchImportAlert {
  id: string
  module: string
  path: string
  query: Record<string, string>
  storeId: string
  storeName: string
  file: string
  pending: number
  reason: string
  time: string
}

const MANAGER_ROLE_CODES = new Set([
  'SYS_ADMIN',
  'GROUP_EXEC',
  'GROUP_FINANCE',
  'GROUP_OPS',
  'BRAND_MANAGER',
  'STORE_MANAGER',
  'CS_MANAGER',
  'RENEWAL_MANAGER'
])

const SOLICITATION_CLOSED = new Set(['已完成', '成功跟进', '已战败'])
const RENEWAL_CLOSED = new Set(['已出单'])
const ACCIDENT_OPEN = new Set(['待来店', '待维修', '持续跟进'])
const CALLBACK_OPEN = new Set(['待回访', '回访中', '待核'])
const CALLBACK_DONE = new Set(['已完成', '免访', '禁联'])

function todayText() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function dayOf(value: string) {
  const m = (value || '').trim().match(/^(\d{4}-\d{2}-\d{2})/)
  return m ? m[1] : ''
}

function storeNameOf(storeId: string) {
  if (!storeId) return '门店待核'
  return STORES.find((s) => s.id === storeId)?.name || storeId
}

function latestLogNext(logs?: { nextFollowAt?: string }[]) {
  if (!logs?.length) return ''
  for (const log of logs) {
    if (log.nextFollowAt) return log.nextFollowAt
  }
  return ''
}

function latestLogTime(logs?: { time?: string }[]) {
  return logs?.[0]?.time || ''
}

function bucketOf(open: boolean, planDay: string, doneDay: string, today: string): WorkbenchBucket | null {
  if (!open) {
    return doneDay === today ? '今日已完成' : null
  }
  if (!planDay) return '今日待办'
  if (planDay < today) return '已超期'
  if (planDay === today) return '今日待办'
  return '未到期'
}

export const useWorkbenchStore = defineStore('workbench', () => {
  const auth = useAuthStore()
  const solStore = useSolicitationStore()
  const renStore = useRenewalStore()
  const accStore = useAccidentStore()
  const cbStore = useCallbackStore()
  const ksStore = useComplaintStore()

  const today = computed(() => todayText())
  const authorizedIds = computed(() => new Set(auth.authorizedStores.map((s) => s.id)))
  const isReviewMode = computed(() => !auth.activeAccountId)
  const canSeeTeam = computed(() => {
    const grants = auth.effectivePermissions?.activeGrants
    if (grants?.length) return grants.some((g) => MANAGER_ROLE_CODES.has(g.roleCode))
    return MANAGER_ROLE_CODES.has(auth.currentRole.code)
  })

  function inStoreScope(storeId: string, emptyOnlyAll: boolean) {
    if (!storeId) return emptyOnlyAll ? auth.currentRole.scopeType === 'ALL' : authorizedIds.value.size > 0
    return authorizedIds.value.has(storeId)
  }

  const allTasks = computed<WorkbenchTask[]>(() => {
    const rows: WorkbenchTask[] = []
    const day = today.value

    if (auth.canVisit('/solicitation')) {
      for (const lead of solStore.leads) {
        if (!inStoreScope(lead.storeId, false)) continue
        const open = !SOLICITATION_CLOSED.has(lead.rawStatus)
        const planAt = lead.nextFollowAt || latestLogNext(lead.crmFollowLogs)
        const doneAt = lead.lastFollowAt || latestLogTime(lead.crmFollowLogs)
        const bucket = bucketOf(open, dayOf(planAt), dayOf(doneAt), day)
        if (!bucket) continue
        rows.push({
          id: lead.id,
          module: '招揽',
          path: '/solicitation',
          storeId: lead.storeId,
          storeName: storeNameOf(lead.storeId),
          customer: lead.customerName || lead.ownerName || lead.senderName || '客户待核',
          plate: lead.plate || '—',
          status: lead.rawStatus || '未跟进',
          owner: lead.currentOwner || '',
          planAt,
          planDay: dayOf(planAt),
          doneAt,
          bucket,
          summary: lead.campaignName || lead.category || lead.scene || '招揽跟进'
        })
      }
    }

    if (auth.canVisit('/renewal')) {
      for (const lead of renStore.leads) {
        if (!inStoreScope(lead.storeId, false)) continue
        const open = !RENEWAL_CLOSED.has(lead.rawStatus)
        const planAt = lead.nextFollowAt || latestLogNext(lead.crmFollowLogs)
        const doneAt = latestLogTime(lead.crmFollowLogs)
        const bucket = bucketOf(open, dayOf(planAt), dayOf(doneAt), day)
        if (!bucket) continue
        rows.push({
          id: lead.id,
          module: '续保',
          path: '/renewal',
          storeId: lead.storeId,
          storeName: storeNameOf(lead.storeId),
          customer: lead.customerName || lead.ownerName || '客户待核',
          plate: lead.plate || '—',
          status: lead.rawStatus || '待跟进',
          owner: lead.currentOwner || '',
          planAt,
          planDay: dayOf(planAt),
          doneAt,
          bucket,
          summary: lead.renewalType || '续保跟进'
        })
      }
    }

    if (auth.canVisit('/accident')) {
      for (const lead of accStore.leads) {
        if (!inStoreScope(lead.storeId, false)) continue
        const open = ACCIDENT_OPEN.has(lead.rawStatus)
        const planAt = latestLogNext(lead.crmFollowLogs)
        const doneAt = latestLogTime(lead.crmFollowLogs)
        const bucket = bucketOf(open, dayOf(planAt), dayOf(doneAt), day)
        if (!bucket) continue
        rows.push({
          id: lead.id,
          module: '事故',
          path: '/accident',
          storeId: lead.storeId,
          storeName: storeNameOf(lead.storeId),
          customer: lead.customerName || lead.ownerName || lead.contactName || '客户待核',
          plate: lead.plate || '—',
          status: lead.rawStatus,
          owner: lead.currentOwner || '',
          planAt,
          planDay: dayOf(planAt),
          doneAt,
          bucket,
          summary: lead.repairNature || lead.leadSource || '事故跟进'
        })
      }
    }

    if (auth.canVisit('/callback')) {
      for (const task of cbStore.tasks) {
        if (!inStoreScope(task.storeId, true)) continue
        const open = CALLBACK_OPEN.has(task.taskStatus)
        const done = CALLBACK_DONE.has(task.taskStatus)
        if (!open && !done) continue
        const doneAt = task.lastContactAt
        const bucket = bucketOf(open, '', dayOf(doneAt), day)
        if (!bucket) continue
        rows.push({
          id: task.id,
          module: '回访',
          path: '/callback',
          storeId: task.storeId,
          storeName: storeNameOf(task.storeId),
          customer: task.customerName || task.ownerName || task.senderName || '客户待核',
          plate: task.plate || '—',
          status: task.taskStatus,
          owner: task.currentOwner || '',
          planAt: '',
          planDay: '',
          doneAt,
          bucket,
          summary: `${task.kind}回访`
        })
      }
    }

    if (auth.canVisit('/complaint')) {
      for (const item of ksStore.cases) {
        if (!inStoreScope(item.storeId, true)) continue
        const open = item.status !== '已闭环'
        const doneAt = item.closedAt
        const bucket = bucketOf(open, '', dayOf(doneAt), day)
        if (!bucket) continue
        rows.push({
          id: item.id,
          module: '客诉',
          path: '/complaint',
          storeId: item.storeId,
          storeName: storeNameOf(item.storeId),
          customer: item.customerName || '客户待核',
          plate: item.plate || '—',
          status: item.status,
          owner: item.handler || '',
          planAt: '',
          planDay: '',
          doneAt,
          bucket,
          summary: item.problem || item.complaintType || '客诉办理'
        })
      }
    }

    const order: Record<WorkbenchBucket, number> = { 已超期: 0, 今日待办: 1, 未到期: 2, 今日已完成: 3 }
    return rows.sort((a, b) => {
      const bucketDiff = order[a.bucket] - order[b.bucket]
      if (bucketDiff) return bucketDiff
      return (a.planDay || '9999').localeCompare(b.planDay || '9999')
    })
  })

  const importAlerts = computed<WorkbenchImportAlert[]>(() => {
    const rows: WorkbenchImportAlert[] = []

    function pushBatch(
      module: string,
      path: string,
      batch: { id: string; storeId: string; file: string; pending: number; time: string },
      tab = 'batches'
    ) {
      if (!auth.canImportModule(path, batch.storeId || undefined)) return
      if (!batch.storeId && auth.currentRole.scopeType !== 'ALL') return
      if (batch.storeId && !authorizedIds.value.has(batch.storeId) && auth.currentRole.scopeType !== 'ALL') return
      if (batch.pending <= 0) return
      rows.push({
        id: batch.id,
        module,
        path,
        query: { tab },
        storeId: batch.storeId,
        storeName: storeNameOf(batch.storeId),
        file: batch.file,
        pending: batch.pending,
        reason: `${batch.pending} 条待核`,
        time: batch.time || '—'
      })
    }

    if (auth.canVisit('/solicitation')) {
      for (const batch of solStore.batches) pushBatch('招揽', '/solicitation', batch)
      for (const batch of solStore.screenshotBatches) {
        if (!authorizedIds.value.has(batch.storeId)) continue
        if (!auth.canImportModule('/solicitation', batch.storeId) && auth.currentRole.code !== 'SOLICITATION_SPECIALIST') continue
        const pending = batch.rows.filter((r) => r.verifyStatus !== '已确认').length
        if (!pending) continue
        rows.push({
          id: batch.id,
          module: '招揽截图',
          path: '/solicitation',
          query: { tab: 'screenshot' },
          storeId: batch.storeId,
          storeName: storeNameOf(batch.storeId),
          file: batch.title,
          pending,
          reason: `${pending} 条待核对`,
          time: batch.uploadedAt
        })
      }
    }

    if (auth.canVisit('/renewal')) {
      for (const batch of renStore.batches) pushBatch('续保', '/renewal', batch)
      for (const batch of renStore.screenshotBatches) {
        if (!authorizedIds.value.has(batch.storeId)) continue
        if (!auth.canImportModule('/renewal', batch.storeId)) continue
        const pending = batch.rows.filter((r) => r.verifyStatus !== '已确认').length
        if (!pending) continue
        rows.push({
          id: batch.id,
          module: '续保截图',
          path: '/renewal',
          query: { tab: 'screenshot' },
          storeId: batch.storeId,
          storeName: storeNameOf(batch.storeId),
          file: batch.title,
          pending,
          reason: `${pending} 条待核对`,
          time: batch.uploadedAt
        })
      }
    }

    if (auth.canVisit('/accident')) {
      for (const batch of accStore.batches) pushBatch('事故', '/accident', batch)
    }

    if (auth.canVisit('/callback')) {
      for (const batch of cbStore.batches) pushBatch('回访', '/callback', batch)
    }

    if (auth.canVisit('/complaint')) {
      for (const batch of ksStore.batches) pushBatch('客诉', '/complaint', batch)
    }

    if (auth.canVisit('/repair') && auth.canImportModule('/repair')) {
      for (const batch of REPAIR_BATCHES) {
        if (batch.storeId && !authorizedIds.value.has(batch.storeId) && auth.currentRole.scopeType !== 'ALL') continue
        if (batch.pending <= 0) continue
        rows.push({
          id: batch.id,
          module: '维修',
          path: '/repair',
          query: { tab: 'batches' },
          storeId: batch.storeId,
          storeName: storeNameOf(batch.storeId),
          file: batch.file,
          pending: batch.pending,
          reason: batch.exceptions[0]?.reason || `${batch.pending} 条待核`,
          time: batch.time
        })
      }
    }

    return rows
  })

  const canShowImport = computed(() => {
    return (
      auth.canImportModule('/repair') ||
      auth.canImportModule('/solicitation') ||
      auth.canImportModule('/renewal') ||
      auth.canImportModule('/accident') ||
      auth.canImportModule('/callback') ||
      auth.canImportModule('/complaint') ||
      auth.currentRole.code === 'SOLICITATION_SPECIALIST'
    )
  })

  return {
    today,
    isReviewMode,
    canSeeTeam,
    allTasks,
    importAlerts,
    canShowImport
  }
})
