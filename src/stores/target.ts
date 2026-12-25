import { defineStore } from 'pinia'
import { ref } from 'vue'
import { STORES } from '@/mock/orgData'
import { useRbacStore } from '@/stores/rbac'

export const TARGET_PERIOD = '2026-12'

export interface StoreTarget {
  storeId: string
  period: string
  output: number | null
  intake: number | null
  solicitationRate: number | null
  renewalRate: number | null
}

function seedTargets(): StoreTarget[] {
  return STORES.map((store) => ({
    storeId: store.id,
    period: TARGET_PERIOD,
    output: store.monthlyTarget || null,
    intake: null,
    solicitationRate: null,
    renewalRate: null
  }))
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

export const useTargetStore = defineStore('target', () => {
  const rows = ref<StoreTarget[]>(clone(seedTargets()))

  function find(storeId: string, period = TARGET_PERIOD) {
    return rows.value.find((item) => item.storeId === storeId && item.period === period)
  }

  function outputTarget(storeId: string, period = TARGET_PERIOD) {
    return find(storeId, period)?.output || 0
  }

  function save(
    storeId: string,
    payload: Pick<StoreTarget, 'output' | 'intake' | 'solicitationRate' | 'renewalRate'>,
    operator: string,
    period = TARGET_PERIOD
  ) {
    const row = find(storeId, period)
    const store = STORES.find((item) => item.id === storeId)
    if (!row || !store) return { ok: false, message: '门店目标不存在' }
    const values = [payload.output, payload.intake, payload.solicitationRate, payload.renewalRate]
    if (values.some((value) => value !== null && (Number.isNaN(value) || value < 0))) {
      return { ok: false, message: '指标值不能为负数' }
    }
    if (payload.solicitationRate !== null && payload.solicitationRate > 100) {
      return { ok: false, message: '招揽到店率不能超过 100%' }
    }
    if (payload.renewalRate !== null && payload.renewalRate > 100) {
      return { ok: false, message: '续保率不能超过 100%' }
    }
    row.output = payload.output
    row.intake = payload.intake
    row.solicitationRate = payload.solicitationRate
    row.renewalRate = payload.renewalRate
    useRbacStore().auditLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-6)}`,
      time: new Date().toISOString().slice(0, 16).replace('T', ' '),
      operator,
      actionType: '目标变更',
      targetName: store.name,
      detail: `保存 ${period} 经营指标：产值 ${payload.output ?? '未设定'} 万元，进厂 ${payload.intake ?? '未设定'} 台，招揽到店率 ${payload.solicitationRate ?? '未设定'}%，续保率 ${payload.renewalRate ?? '未设定'}%`
    })
    return { ok: true, message: `已保存「${store.name}」的目标` }
  }

  return {
    rows,
    find,
    outputTarget,
    save
  }
})
