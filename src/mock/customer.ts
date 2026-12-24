import { REAL_VEHICLE_RECORDS } from './realSeedData'

export interface VehicleRecord {
  id: string
  // 车辆核心信息（字段清单 R20–R24 + 维修原表高频字段）
  plate: string
  vin: string | null
  brand: string
  series: string | null
  model: string
  engineNo: string | null
  purchaseDate: string | null
  mileage: number | null
  modelYear: string | null
  color: string | null
  // 车主与送修人信息（字段清单 R18–R19、R42–R43；两者严格分开）
  ownerName: string | null
  ownerPhone: string | null
  ownerType: string | null
  driverName: string | null
  driverPhone: string | null
  // 维保与保险信息（来自维修原表，无值留空）
  serviceStoreId: string
  lastAdvisor: string | null
  lastVisitDate: string | null
  firstVisitDate: string | null
  insuranceCompany: string | null
  insuranceEndDate: string | null
  remark: string | null
  // 来源追溯（字段清单 R26–R28）
  sourceSystem: string
  latestOrderId: string
}

export const VEHICLE_RECORDS: VehicleRecord[] = REAL_VEHICLE_RECORDS
