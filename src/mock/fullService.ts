export type FullServiceStatus = '在修' | '已竣工' | '待结算' | '已结算' | '已交车' | '已作废'

export const FULL_SERVICE_STATUS_STEPS: Exclude<FullServiceStatus, '已作废'>[] = [
  '在修',
  '已竣工',
  '待结算',
  '已结算',
  '已交车'
]

export const FULL_SERVICE_REPAIR_TYPES = [
  '维修',
  '保养',
  '事故',
  '装潢',
  '索赔',
  '保修',
  '钣喷',
  '售前维修',
  '待分类'
]

export const FULL_SERVICE_SETTLE_OBJECTS = [
  '自费维修',
  '保险理赔',
  '店端内部结算',
  '免费索赔',
  '商城结算',
  '厂端权益'
]

export interface OrderCorrectionChange {
  field: string
  oldValue: string
  newValue: string
}

export interface OrderCorrectionLog {
  id: string
  operatedAt: string
  operator: string
  reason: string
  changes: OrderCorrectionChange[]
}

export interface OrderVoidInfo {
  voidedAt: string
  operator: string
  reason: string
}

export interface FullServiceOrder {
  // 1. 单据与归属（R29–R34）
  id: string // QNX + YYYYMMDD + 4位流水
  storeId: string
  sourceSystem: '全能修开单'
  openedAt: string
  advisor: string
  status: FullServiceStatus

  // 2. 车辆信息（R35–R39）
  vehicleId: string | null // 关联车主车辆档案 ID
  plate: string
  vin: string | null
  brand: string
  series: string | null
  model: string
  mileage: number | null

  // 3. 车主与送修人（R40–R43，严格分开保存）
  ownerName: string
  ownerPhone: string
  driverName: string
  driverPhone: string

  // 4. 维修内容与接待记录（R44–R46 + F12 接待记录）
  repairType: string
  repairSubType: string
  insuranceCompany: string // 承保/理赔保险公司（事故/理赔场景）
  receptionNote: string // 客户描述 / 接待记录
  itemSummary: string
  technician: string
  expectedDeliveryAt: string | null

  // 5. 进度与费用结算（R49–R60，支持工时/材料/附加分项汇总）
  completed: boolean | null
  completedAt: string | null
  settledAt: string | null
  paidOff: boolean | null
  delivered: boolean | null
  deliveredAt: string | null
  settleNo: string | null
  settleObject: string
  laborAmount: number | null // 工时费
  materialAmount: number | null // 维修材料费
  extraAmount: number | null // 附加项目费
  repairAmount: number | null
  settleAmount: number | null
  receivable: number | null
  received: number | null

  // 6. 更正与作废留痕（F12 专属）
  corrections: OrderCorrectionLog[]
  voidInfo: OrderVoidInfo | null
}

/**
 * 初始演示数据：门店严格取自《成达集团CRM名单.xlsx》，车型取自各品牌真实原表，
 * 覆盖 在修 / 已竣工 / 待结算 / 已结算 / 已交车 / 已作废 全状态以便客户评审。
 */
export const INITIAL_FULL_SERVICE_ORDERS: FullServiceOrder[] = [
  {
    id: 'QNX202612230001',
    storeId: 's-2',
    sourceSystem: '全能修开单',
    openedAt: '2026-12-23 09:15',
    advisor: '周伟明',
    status: '在修',
    vehicleId: 'VH-008',
    plate: '鲁P·872UE',
    vin: 'LSGKE54H9HW165503',
    brand: '别克',
    series: '全新英朗',
    model: '全新英朗 VALUE',
    mileage: 21450,
    ownerName: '沈佳',
    ownerPhone: '13700876543',
    driverName: '沈佳',
    driverPhone: '13700876543',
    repairType: '保养',
    repairSubType: '常规保养',
    insuranceCompany: '平安产险',
    receptionNote: '客户反映怠速略抖，要求做 2 万公里常规保养并顺检节气门与火花塞；车身左后翼子板已有轻微划痕已环检签字。',
    itemSummary: '更换全合成机油机滤、空气滤芯、节气门清洗',
    technician: '王强',
    expectedDeliveryAt: '2026-12-23 15:00',
    completed: false,
    completedAt: null,
    settledAt: null,
    paidOff: false,
    delivered: false,
    deliveredAt: null,
    settleNo: null,
    settleObject: '自费维修',
    laborAmount: 320,
    materialAmount: 660,
    extraAmount: 0,
    repairAmount: 980,
    settleAmount: null,
    receivable: null,
    received: null,
    corrections: [],
    voidInfo: null
  },
  {
    id: 'QNX202612220003',
    storeId: 's-6',
    sourceSystem: '全能修开单',
    openedAt: '2026-12-22 10:40',
    advisor: '赵琥',
    status: '已竣工',
    vehicleId: 'VH-006',
    plate: '鲁U·5369U',
    vin: 'LVSHFCFC1PH725612',
    brand: '长安福特',
    series: '锐界L',
    model: '锐界L',
    mileage: 36820,
    ownerName: '赵丽',
    ownerPhone: '13611223344',
    driverName: '赵伟',
    driverPhone: '13611223355',
    repairType: '维修',
    repairSubType: '底盘异响排查',
    insuranceCompany: '国寿财险',
    receptionNote: '客户反馈过减速带右前悬架异响；试车确认右前平衡杆胶套老化。',
    itemSummary: '更换右前平衡杆胶套及连杆、四轮定位',
    technician: '刘洋',
    expectedDeliveryAt: '2026-12-22 17:30',
    completed: true,
    completedAt: '2026-12-22 16:10',
    settledAt: null,
    paidOff: false,
    delivered: false,
    deliveredAt: null,
    settleNo: null,
    settleObject: '自费维修',
    laborAmount: 580,
    materialAmount: 780,
    extraAmount: 100,
    repairAmount: 1460,
    settleAmount: null,
    receivable: null,
    received: null,
    corrections: [
      {
        id: 'COR-001',
        operatedAt: '2026-12-22 14:20',
        operator: '赵琥',
        reason: '拆检后追加四轮定位项目，经客户电话确认增项',
        changes: [
          {
            field: '维修项目摘要',
            oldValue: '更换右前平衡杆胶套及连杆',
            newValue: '更换右前平衡杆胶套及连杆、四轮定位'
          },
          { field: '维修金额', oldValue: '1160', newValue: '1460' }
        ]
      }
    ],
    voidInfo: null
  },
  {
    id: 'QNX202612220002',
    storeId: 's-1',
    sourceSystem: '全能修开单',
    openedAt: '2026-12-22 08:55',
    advisor: '李世通',
    status: '待结算',
    vehicleId: 'VH-001',
    plate: '鲁B·Y2233',
    vin: 'LSGUA84L0NE126973',
    brand: '别克',
    series: 'GL8 陆尊燃油版',
    model: 'GL8 ES GT',
    mileage: 24100,
    ownerName: '王海涛',
    ownerPhone: '13851990011',
    driverName: '王海涛',
    driverPhone: '13851990011',
    repairType: '钣喷',
    repairSubType: '局部喷漆',
    insuranceCompany: '中国人保',
    receptionNote: '后保险杠右侧擦伤约 15cm，无结构损伤，客户要求走自费快喷。',
    itemSummary: '后保险杠拆装修复及喷漆、全车外观清洗',
    technician: '孙鹏',
    expectedDeliveryAt: '2026-12-23 12:00',
    completed: true,
    completedAt: '2026-12-22 17:45',
    settledAt: null,
    paidOff: false,
    delivered: false,
    deliveredAt: null,
    settleNo: null,
    settleObject: '自费维修',
    laborAmount: 950,
    materialAmount: 900,
    extraAmount: 0,
    repairAmount: 1850,
    settleAmount: null,
    receivable: 1850,
    received: null,
    corrections: [],
    voidInfo: null
  },
  {
    id: 'QNX202612210002',
    storeId: 's-6',
    sourceSystem: '全能修开单',
    openedAt: '2026-12-21 13:20',
    advisor: '陈晓',
    status: '已结算',
    vehicleId: 'VH-007',
    plate: '鲁B·195YF',
    vin: 'LVSHJCAL7FE286339',
    brand: '长安福特',
    series: '翼虎',
    model: '翼虎 15款 1.5AT',
    mileage: 13200,
    ownerName: '',
    ownerPhone: '',
    driverName: '孙凯',
    driverPhone: '13901230987',
    repairType: '事故',
    repairSubType: '保险定损维修',
    insuranceCompany: '平安产险',
    receptionNote: '前保险杠与左前大灯碰撞受损，已对接平安定损员核价通过。',
    itemSummary: '更换左前大灯总成、前保险杠修复喷漆、雷达校准',
    technician: '张伟',
    expectedDeliveryAt: '2026-12-22 18:00',
    completed: true,
    completedAt: '2026-12-22 11:30',
    settledAt: '2026-12-22 14:05',
    paidOff: true,
    delivered: false,
    deliveredAt: null,
    settleNo: 'JSQNX2026122201',
    settleObject: '保险理赔',
    laborAmount: 1280,
    materialAmount: 3200,
    extraAmount: 200,
    repairAmount: 4680,
    settleAmount: 4520,
    receivable: 4520,
    received: 4520,
    corrections: [],
    voidInfo: null
  },
  {
    id: 'QNX202612200001',
    storeId: 's-2',
    sourceSystem: '全能修开单',
    openedAt: '2026-12-20 09:05',
    advisor: '周伟明',
    status: '已交车',
    vehicleId: 'VH-005',
    plate: '苏A·D7H21',
    vin: 'LSGUA84L0NE555120',
    brand: '别克',
    series: 'GL8 陆尊',
    model: 'GL8 陆尊 豪华版',
    mileage: 58950,
    ownerName: '陈建国',
    ownerPhone: '13337778899',
    driverName: '陈建国',
    driverPhone: '13337778899',
    repairType: '维修',
    repairSubType: '制动系统养护',
    insuranceCompany: '太平洋产险',
    receptionNote: '6 万公里检查发现前后刹车片磨损至报警线，客户确认同步更换并换刹车油。',
    itemSummary: '更换前后刹车片、更换制动液、制动管路排气检查',
    technician: '王强',
    expectedDeliveryAt: '2026-12-20 15:30',
    completed: true,
    completedAt: '2026-12-20 14:15',
    settledAt: '2026-12-20 14:40',
    paidOff: true,
    delivered: true,
    deliveredAt: '2026-12-20 15:05',
    settleNo: 'JSQNX2026122001',
    settleObject: '自费维修',
    laborAmount: 680,
    materialAmount: 1700,
    extraAmount: 0,
    repairAmount: 2380,
    settleAmount: 2260,
    receivable: 2260,
    received: 2260,
    corrections: [],
    voidInfo: null
  },
  {
    id: 'QNX202612190001',
    storeId: 's-2',
    sourceSystem: '全能修开单',
    openedAt: '2026-12-19 16:12',
    advisor: '周伟明',
    status: '已作废',
    vehicleId: 'VH-010',
    plate: '苏A·K2L09',
    vin: 'LSGUA84L0NE777001',
    brand: '别克',
    series: '昂科威PLUS',
    model: '昂科威PLUS 652T',
    mileage: 6200,
    ownerName: '马云飞',
    ownerPhone: '13512345678',
    driverName: '马云飞',
    driverPhone: '13512345678',
    repairType: '保养',
    repairSubType: '首保',
    insuranceCompany: '',
    receptionNote: '误录为全能修单，实际该车享受厂家免费首保，需改回别克 DMS 开单。',
    itemSummary: '首保机油机滤更换',
    technician: '',
    expectedDeliveryAt: null,
    completed: false,
    completedAt: null,
    settledAt: null,
    paidOff: false,
    delivered: false,
    deliveredAt: null,
    settleNo: null,
    settleObject: '免费索赔',
    laborAmount: 0,
    materialAmount: 0,
    extraAmount: 0,
    repairAmount: 0,
    settleAmount: null,
    receivable: null,
    received: null,
    corrections: [],
    voidInfo: {
      voidedAt: '2026-12-19 16:28',
      operator: '周伟明',
      reason: '该车属别克厂家免费首保，应走厂家 DMS 开单，全能修误建作废'
    }
  }
]
