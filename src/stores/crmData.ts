import { defineStore } from 'pinia'
import { ref } from 'vue'
import { VEHICLE_RECORDS, type VehicleRecord } from '@/mock/customer'
import { REPAIR_ORDERS, type RepairOrder } from '@/mock/repair'
import {
  INITIAL_FULL_SERVICE_ORDERS,
  type FullServiceOrder,
  type FullServiceStatus,
  type OrderCorrectionChange
} from '@/mock/fullService'

function toRepairOrder(o: FullServiceOrder): RepairOrder {
  const extraFields = []
  if (o.receptionNote) extraFields.push({ label: '接待记录 / 客户描述', value: o.receptionNote })
  if (o.insuranceCompany) extraFields.push({ label: '保险公司', value: o.insuranceCompany })
  if (o.technician) extraFields.push({ label: '主修技师', value: o.technician })
  if (o.expectedDeliveryAt) extraFields.push({ label: '预计交车时间', value: o.expectedDeliveryAt })
  if (o.voidInfo) extraFields.push({ label: '作废原因', value: `${o.voidInfo.reason}（${o.voidInfo.operator} ${o.voidInfo.voidedAt}）` })
  return {
    id: o.id,
    storeId: o.storeId,
    sourceSystem: '全能修开单',
    openedAt: o.openedAt,
    advisor: o.advisor,
    status: o.status,
    batchId: 'SA-DIRECT',
    pending: null,
    vin: o.vin,
    plate: o.plate,
    brand: o.brand,
    model: o.model || o.series || '',
    mileage: o.mileage,
    ownerName: o.ownerName,
    ownerPhone: o.ownerPhone,
    driverName: o.driverName,
    driverPhone: o.driverPhone,
    repairType: o.repairType,
    repairSubType: o.repairSubType,
    itemSummary: o.itemSummary,
    processes: [],
    completed: o.completed,
    completedAt: o.completedAt,
    settledAt: o.settledAt,
    paidOff: o.paidOff,
    delivered: o.delivered,
    deliveredAt: o.deliveredAt,
    settleNo: o.settleNo,
    settleObject: o.settleObject,
    repairAmount: o.repairAmount,
    settleAmount: o.settleAmount,
    receivable: o.receivable,
    received: o.received,
    actualTotal: null,
    extraFields
  }
}

function nowMinute() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

const CORRECTION_FIELD_LABELS: Array<[keyof FullServiceOrder, string]> = [
  ['storeId', '所属门店'],
  ['advisor', '服务顾问'],
  ['openedAt', '开单时间'],
  ['plate', '车牌号'],
  ['vin', 'VIN车架号'],
  ['brand', '车辆品牌'],
  ['series', '车系'],
  ['model', '车型'],
  ['mileage', '进厂里程'],
  ['ownerName', '车主姓名'],
  ['ownerPhone', '车主联系电话'],
  ['driverName', '送修人姓名'],
  ['driverPhone', '送修人手机'],
  ['repairType', '维修类型'],
  ['repairSubType', '维修细分'],
  ['insuranceCompany', '保险公司'],
  ['receptionNote', '接待记录'],
  ['itemSummary', '维修项目摘要'],
  ['technician', '维修技师'],
  ['expectedDeliveryAt', '预计交车时间'],
  ['settleObject', '结算对象'],
  ['settleNo', '结算单号'],
  ['laborAmount', '工时费'],
  ['materialAmount', '维修材料费'],
  ['extraAmount', '附加项目费'],
  ['repairAmount', '维修金额'],
  ['settleAmount', '结算金额'],
  ['receivable', '应收金额'],
  ['received', '收款金额']
]

export const useCrmDataStore = defineStore('crmData', () => {
  const vehicles = ref<VehicleRecord[]>(VEHICLE_RECORDS.map((v) => ({ ...v })))
  const fullServiceOrders = ref<FullServiceOrder[]>(
    INITIAL_FULL_SERVICE_ORDERS.map((o) => ({
      ...o,
      corrections: o.corrections.map((c) => ({ ...c, changes: c.changes.map((x) => ({ ...x })) })),
      voidInfo: o.voidInfo ? { ...o.voidInfo } : null
    }))
  )
  const repairOrders = ref<RepairOrder[]>([
    ...INITIAL_FULL_SERVICE_ORDERS.map(toRepairOrder),
    ...REPAIR_ORDERS.map((o) => ({ ...o }))
  ])

  function syncToRepairOrders(order: FullServiceOrder) {
    const projected = toRepairOrder(order)
    const idx = repairOrders.value.findIndex((r) => r.id === order.id)
    if (idx >= 0) {
      repairOrders.value[idx] = projected
    } else {
      repairOrders.value.unshift(projected)
    }
  }

  function generateFullServiceId(openedAt: string) {
    const datePart = (openedAt.slice(0, 10) || '2026-12-24').replace(/-/g, '')
    const prefix = `QNX${datePart}`
    let maxSeq = 0
    for (const o of fullServiceOrders.value) {
      if (o.id.startsWith(prefix)) {
        const seq = Number(o.id.slice(prefix.length))
        if (!Number.isNaN(seq) && seq > maxSeq) maxSeq = seq
      }
    }
    return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`
  }

  function createFullServiceOrder(
    draft: Omit<FullServiceOrder, 'id' | 'sourceSystem' | 'status' | 'corrections' | 'voidInfo' | 'completed' | 'completedAt' | 'settledAt' | 'paidOff' | 'delivered' | 'deliveredAt' | 'settleNo' | 'settleAmount' | 'receivable' | 'received'>
  ): { order: FullServiceOrder; vehicleCreated: boolean } {
    const id = generateFullServiceId(draft.openedAt)
    const visitDate = draft.openedAt.slice(0, 10)

    // 尝试匹配已有车辆档案（优先指定 vehicleId，再按 VIN 或车牌匹配）
    let matched: VehicleRecord | undefined
    if (draft.vehicleId) {
      matched = vehicles.value.find((v) => v.id === draft.vehicleId)
    }
    if (!matched && draft.vin) {
      matched = vehicles.value.find((v) => v.vin && v.vin.toUpperCase() === draft.vin!.toUpperCase())
    }
    if (!matched && draft.plate) {
      matched = vehicles.value.find((v) => v.plate.toUpperCase() === draft.plate.toUpperCase())
    }

    let vehicleCreated = false
    let vehicleId: string

    if (matched) {
      vehicleId = matched.id
      matched.serviceStoreId = draft.storeId
      matched.lastAdvisor = draft.advisor || matched.lastAdvisor
      matched.lastVisitDate = visitDate || matched.lastVisitDate
      matched.latestOrderId = id
      if (draft.mileage != null && (matched.mileage == null || draft.mileage > matched.mileage)) {
        matched.mileage = draft.mileage
      }
      if (!matched.vin && draft.vin) matched.vin = draft.vin
      if (!matched.ownerName && draft.ownerName) matched.ownerName = draft.ownerName
      if (!matched.ownerPhone && draft.ownerPhone) matched.ownerPhone = draft.ownerPhone
      if (draft.driverName) matched.driverName = draft.driverName
      if (draft.driverPhone) matched.driverPhone = draft.driverPhone
    } else {
      vehicleCreated = true
      vehicleId = `VH-${String(vehicles.value.length + 1).padStart(3, '0')}`
      vehicles.value.unshift({
        id: vehicleId,
        plate: draft.plate,
        vin: draft.vin || null,
        brand: draft.brand,
        series: draft.series || null,
        model: draft.model || '',
        engineNo: null,
        purchaseDate: null,
        mileage: draft.mileage,
        modelYear: null,
        color: null,
        ownerName: draft.ownerName || null,
        ownerPhone: draft.ownerPhone || null,
        ownerType: null,
        driverName: draft.driverName || null,
        driverPhone: draft.driverPhone || null,
        serviceStoreId: draft.storeId,
        lastAdvisor: draft.advisor || null,
        lastVisitDate: visitDate || null,
        firstVisitDate: visitDate || null,
        insuranceCompany: null,
        insuranceEndDate: null,
        remark: null,
        sourceSystem: '全能修开单',
        latestOrderId: id
      })
    }

    const order: FullServiceOrder = {
      ...draft,
      id,
      vehicleId,
      sourceSystem: '全能修开单',
      status: '在修',
      completed: false,
      completedAt: null,
      settledAt: null,
      paidOff: false,
      delivered: false,
      deliveredAt: null,
      settleNo: null,
      settleAmount: null,
      receivable: null,
      received: null,
      corrections: [],
      voidInfo: null
    }

    fullServiceOrders.value.unshift(order)
    syncToRepairOrders(order)
    return { order, vehicleCreated }
  }

  function advanceFullServiceStatus(
    orderId: string,
    nextStatus: Exclude<FullServiceStatus, '在修' | '已作废'>,
    patch: Partial<FullServiceOrder> = {}
  ) {
    const order = fullServiceOrders.value.find((o) => o.id === orderId)
    if (!order || order.status === '已作废') return null
    Object.assign(order, patch, { status: nextStatus })
    if (nextStatus === '已竣工') {
      order.completed = true
      order.completedAt = patch.completedAt || order.completedAt || nowMinute()
    } else if (nextStatus === '已结算') {
      order.settledAt = patch.settledAt || order.settledAt || nowMinute()
    } else if (nextStatus === '已交车') {
      order.delivered = true
      order.deliveredAt = patch.deliveredAt || order.deliveredAt || nowMinute()
    }
    syncToRepairOrders(order)
    return order
  }

  function correctFullServiceOrder(
    orderId: string,
    updates: Partial<FullServiceOrder>,
    reason: string,
    operator: string,
    formatStore?: (id: string) => string
  ) {
    const order = fullServiceOrders.value.find((o) => o.id === orderId)
    if (!order || order.status === '已作废') return null

    const changes: OrderCorrectionChange[] = []
    for (const [key, label] of CORRECTION_FIELD_LABELS) {
      if (!(key in updates)) continue
      const prev = order[key]
      const next = updates[key]
      const prevStr = prev === null || prev === undefined || prev === '' ? '空' : String(prev)
      const nextStr = next === null || next === undefined || next === '' ? '空' : String(next)
      if (prevStr !== nextStr) {
        const displayPrev = key === 'storeId' && formatStore && prev ? formatStore(String(prev)) : prevStr
        const displayNext = key === 'storeId' && formatStore && next ? formatStore(String(next)) : nextStr
        changes.push({ field: label, oldValue: displayPrev, newValue: displayNext })
      }
    }

    if (!changes.length) return { order, changed: false }

    Object.assign(order, updates)
    order.corrections.unshift({
      id: `COR-${String(order.corrections.length + 1).padStart(3, '0')}`,
      operatedAt: nowMinute(),
      operator,
      reason,
      changes
    })

    // 若本次更正调高了里程，同步回写关联车辆
    if (order.vehicleId && order.mileage != null) {
      const v = vehicles.value.find((item) => item.id === order.vehicleId)
      if (v && (v.mileage == null || order.mileage > v.mileage)) {
        v.mileage = order.mileage
      }
    }

    syncToRepairOrders(order)
    return { order, changed: true }
  }

  function voidFullServiceOrder(orderId: string, reason: string, operator: string) {
    const order = fullServiceOrders.value.find((o) => o.id === orderId)
    if (!order || order.status === '已作废' || order.status === '已交车') return null
    order.status = '已作废'
    order.voidInfo = {
      voidedAt: nowMinute(),
      operator,
      reason
    }
    syncToRepairOrders(order)
    return order
  }

  return {
    vehicles,
    repairOrders,
    fullServiceOrders,
    generateFullServiceId,
    createFullServiceOrder,
    advanceFullServiceStatus,
    correctFullServiceOrder,
    voidFullServiceOrder
  }
})
