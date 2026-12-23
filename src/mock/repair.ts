export interface RepairProcess {
  no: string
  item: string
  repairType?: string // 工序级维修类型（腾势/方程豹每道工序可不同）
  settleObject?: string // 工序级结算对象（如自费维修、免费索赔、店端内部结算）
  status: string
  completed: boolean
  settleNo?: string | null
  repairAmount?: number | null
  received?: number | null
  settledAt?: string | null
  technician?: string | null
}

export interface RepairOrder {
  id: string // 维修工单号（保留前导零）
  storeId: string // 所属门店
  sourceSystem: string // 来源系统
  openedAt: string // 开单时间
  advisor: string // 服务顾问
  status: string // 工单状态（厂家原词）
  batchId: string
  pending: string | null // 待核原因，null 表示无需待核
  vin: string | null
  plate: string
  brand: string
  model: string
  mileage: number | null
  ownerName: string
  ownerPhone: string
  driverName: string
  driverPhone: string
  repairType: string
  repairSubType: string
  itemSummary: string
  processes: RepairProcess[]
  completed: boolean | null // 是否竣工（整单）
  completedAt: string | null
  settledAt: string | null
  paidOff: boolean | null // 是否结清
  delivered: boolean | null // 是否交车
  deliveredAt: string | null
  settleNo: string | null
  settleObject: string
  repairAmount: number | null // 维修金额
  settleAmount: number | null // 结算金额
  receivable: number | null // 应收金额
  received: number | null // 收款金额
  actualTotal: number | null // 实收维修总费用（福特专用）
}

export interface ImportException {
  row: number
  field: string
  reason: string
}

export interface RepairBatch {
  id: string
  template: string
  storeId: string
  file: string
  total: number
  ok: number
  dup: number
  pending: number
  time: string
  exceptions: ImportException[]
}

export const IMPORT_TEMPLATES = [
  '别克 DMS 2.0 维修结算明细',
  '腾势/方程豹 维修业务查询导出',
  '大众售后维修明细',
  '全能修开单导出'
]

const DEFAULTS = {
  sourceSystem: '别克 DMS 2.0',
  batchId: 'PB-20261222-01',
  pending: null,
  vin: null,
  mileage: null,
  driverName: '',
  driverPhone: '',
  repairSubType: '',
  itemSummary: '',
  processes: [] as RepairProcess[],
  completed: null,
  completedAt: null,
  settledAt: null,
  paidOff: null,
  delivered: null,
  deliveredAt: null,
  settleNo: null,
  settleObject: '自费维修',
  repairAmount: null,
  settleAmount: null,
  receivable: null,
  received: null,
  actualTotal: null
}

type Seed = Pick<
  RepairOrder,
  'id' | 'storeId' | 'openedAt' | 'status' | 'plate' | 'brand' | 'model' | 'advisor' | 'ownerName' | 'ownerPhone' | 'repairType'
> &
  Partial<RepairOrder>

function seed(p: Seed): RepairOrder {
  return { ...DEFAULTS, driverName: p.ownerName, driverPhone: p.ownerPhone, ...p } as RepairOrder
}

export const REPAIR_ORDERS: RepairOrder[] = [
  seed({
    id: 'TSQCSD016WRO261207003', storeId: 's-13', sourceSystem: '腾势售后系统', openedAt: '2026-12-07 09:18', status: '已结算', advisor: '刘志远',
    vin: 'LGXC76C49R0182934', plate: '鲁B·DJ6927', brand: '腾势', model: 'D9 DM-i 四驱尊荣型', mileage: 21450,
    ownerName: '周明', ownerPhone: '13969881203', repairType: '保养 / 维修', repairSubType: '',
    itemSummary: '常规保养（自费维修）、一般维修（免费索赔）',
    processes: [
      {
        no: 'TSQCSD016WRO26120700301',
        item: '常规保养',
        repairType: '常规保养',
        settleObject: '自费维修',
        status: '已结算',
        completed: true,
        settleNo: 'TSQCSD016WST2612070001',
        repairAmount: 160,
        received: 160,
        settledAt: '2026-12-07 16:24',
        technician: '钟博然'
      },
      {
        no: 'TSQCSD016WRO26120700302',
        item: '一般维修',
        repairType: '一般维修',
        settleObject: '免费索赔',
        status: '已结算',
        completed: true,
        settleNo: 'TSQCSD016WST2612070002',
        repairAmount: 318.5,
        received: 318.5,
        settledAt: '2026-12-07 12:32',
        technician: '钟博然'
      }
    ],
    completed: true, completedAt: null, settledAt: '2026-12-07 16:24', paidOff: true,
    settleNo: '见工序结算单', settleObject: '多结算对象（见工序）',
    batchId: 'PB-20261217-04'
  }),
  seed({
    id: 'ARO26122018', storeId: 's-1', openedAt: '2026-12-18 08:40', status: '在修', advisor: '李世通',
    vin: 'LSGUA84L0NE800412', plate: '鲁B·37D12', brand: '别克', model: 'GL8 ES 陆尊', mileage: 33000.5,
    ownerName: '徐佳', ownerPhone: '13805551234', driverName: '刘伟', driverPhone: '13805557777',
    repairType: '保养', repairSubType: '首保', itemSummary: '首保套餐',
    processes: [{ no: '0001', item: '首保套餐', status: '已派工', completed: false }],
    repairAmount: 690
  }),
  seed({
    id: 'ARO26122001', storeId: 's-1', openedAt: '2026-12-01 09:12', status: '已交车', advisor: '李世通',
    vin: 'LSGUA84L0NE126973', plate: '鲁B·Y2233', brand: '别克', model: 'GL8 ES GT', mileage: 23560.5,
    ownerName: '王海涛', ownerPhone: '13851990011', repairType: '保养', repairSubType: '常规保养',
    itemSummary: '机油及滤芯更换、空气滤芯更换',
    processes: [
      { no: '0001', item: '机油及滤芯更换', status: '已结算', completed: true },
      { no: '0002', item: '空气滤芯更换', status: '已结算', completed: true }
    ],
    completed: true, completedAt: '2026-12-01 16:30', settledAt: '2026-12-01 16:40', paidOff: true,
    delivered: true, deliveredAt: '2026-12-01 17:05', settleNo: 'JS2612010001',
    repairAmount: 1280, settleAmount: 1280, receivable: 1280, received: 1280, batchId: 'PB-20261222-01'
  }),
  seed({
    id: 'ARO26122002', storeId: 's-1', openedAt: '2026-12-03 10:40', status: '在修', advisor: '高磊',
    vin: 'LSGBS84L0NE302623', plate: '鲁B·8BQ623', brand: '别克', model: '全新一代君越 LUXURY', mileage: 41200,
    ownerName: '刘洋', ownerPhone: '13953121678', driverName: '刘小军', driverPhone: '13626680392',
    repairType: '事故', repairSubType: '事故车维修', itemSummary: '右前门钣金及喷漆',
    processes: [
      { no: '0001', item: '右前门钣金', status: '已派工', completed: false },
      { no: '0002', item: '右前门喷漆', status: '已派工', completed: false }
    ],
    settleObject: '保险理赔', repairAmount: 8600
  }),
  seed({
    id: 'ARO26122003', storeId: 's-1', openedAt: '2026-12-04 14:08', status: '待结算', advisor: '朱成霖',
    vin: null, plate: '鲁B·75L15', brand: '别克', model: 'ES GT', mileage: 15700,
    ownerName: '李晓', ownerPhone: '13780986214', repairType: '维修', repairSubType: '小修',
    itemSummary: '前制动片更换',
    processes: [{ no: '0001', item: '前制动片更换', status: '已竣工', completed: true }],
    completed: true, completedAt: '2026-12-05 11:20', repairAmount: 1950,
    pending: 'VIN 缺失，无法关联车辆，保留工单待核', batchId: 'PB-20261222-01'
  }),
  seed({
    id: 'ARO26122005', storeId: 's-2', openedAt: '2026-12-05 08:55', status: '已结算', advisor: '张晓峰',
    vin: 'LSGUA84L0NE555120', plate: '苏A·D7H21', brand: '别克', model: 'GL8 陆尊 豪华版', mileage: 58300,
    ownerName: '陈建国', ownerPhone: '13337778899', repairType: '保修', repairSubType: '质保内维修',
    itemSummary: '转向助力故障检修',
    processes: [{ no: '0001', item: '转向系统检测及修复', status: '已结算', completed: true }],
    completed: true, completedAt: '2026-12-05 15:10', settledAt: '2026-12-05 15:30', paidOff: true,
    settleNo: 'JS2612050006', settleObject: '免费索赔', repairAmount: 2380, settleAmount: 2380,
    receivable: 2380, received: 2380, batchId: 'PB-20261215-03'
  }),
  seed({
    id: 'ARO26122006', storeId: 's-5', sourceSystem: '大众售后系统', openedAt: '2026-12-06 16:02', status: '已交车', advisor: '王东',
    vin: 'LSVNV4A41N2061234', plate: '苏A·B3K71', brand: '上汽大众', model: '帕萨特 330TSI 豪华版', mileage: 36100,
    ownerName: '赵丽', ownerPhone: '13611223344', driverName: '赵伟', driverPhone: '13611223355',
    repairType: '保养', repairSubType: '二保', itemSummary: '二保套餐（机油、滤芯、刹车油）',
    processes: [{ no: '0001', item: '二保套餐', status: '已结算', completed: true }],
    completed: true, completedAt: '2026-12-06 15:40', settledAt: '2026-12-06 15:55', paidOff: true,
    delivered: true, deliveredAt: '2026-12-06 16:10', settleNo: 'JS2612060002',
    repairAmount: 860, settleAmount: 860, receivable: 860, received: 860, batchId: 'PB-20261222-01'
  }),
  seed({
    id: 'ARO26122008', storeId: 's-5', sourceSystem: '大众售后系统', openedAt: '2026-12-08 10:15', status: '在修', advisor: '王东',
    vin: 'LSVNV4A41N2071888', plate: '苏A·9Q025', brand: '上汽大众', model: '途观L 380TSI', mileage: 12800,
    ownerName: '', ownerPhone: '', driverName: '孙凯', driverPhone: '13901230987', repairType: '维修', repairSubType: '小修',
    itemSummary: '前保险杠异响检查',
    processes: [{ no: '0001', item: '前保险杠检查', status: '在修', completed: false }],
    pending: '原表车主姓名与联系电话缺失，未以送修人信息代填'
  }),
  seed({
    id: 'ARO26122010', storeId: 's-11', sourceSystem: '全能修开单', openedAt: '2026-12-10 09:30', status: '已交车', advisor: '周伟明',
    vin: 'LSVNV4A41N2099321', plate: '鲁B·T8062', brand: '比亚迪', model: '宋PLUS DM-i 冠军版', mileage: 19800,
    ownerName: '沈佳', ownerPhone: '13700876543', repairType: '维修', repairSubType: '',
    itemSummary: '刹车系统及轮胎更换',
    processes: [
      { no: '0001', item: '刹车片更换', status: '已结算', completed: true },
      { no: '0002', item: '轮胎更换 ×4', status: '已结算', completed: true }
    ],
    completed: true, completedAt: '2026-12-10 16:00', settledAt: '2026-12-10 16:25', paidOff: true,
    delivered: true, deliveredAt: '2026-12-10 16:40', settleNo: 'JS2612100001',
    repairAmount: 3260, settleAmount: 3260, receivable: 3260, received: 3260, batchId: 'PB-20261219-02'
  }),
  seed({
    id: 'ARO26122012', storeId: 's-11', sourceSystem: '全能修开单', openedAt: '2026-12-12 13:48', status: '待结算', advisor: '周伟明',
    vin: 'LFV3A28K9N3118760', plate: '鲁B·N6X55', brand: '奥迪', model: 'A6L 45TFSI', mileage: 41800.5,
    ownerName: '张建国', ownerPhone: '13900002222', driverName: '张伟', driverPhone: '13900003333',
    repairType: '维修', repairSubType: '', itemSummary: '发动机故障码诊断、节气门清洗',
    processes: [
      { no: '0001', item: '节气门清洗', status: '已竣工', completed: true },
      { no: '0002', item: '故障码诊断', status: '已派工', completed: false }
    ],
    repairAmount: 1580, batchId: 'PB-20261219-02'
  }),
  seed({
    id: 'ARO26122015', storeId: 's-2', openedAt: '2026-12-15 11:20', status: '已交车', advisor: '张晓峰',
    vin: 'LSGUA84L0NE777001', plate: '苏A·K2L09', brand: '别克', model: '昂科威 PLUS 25T', mileage: 6200,
    ownerName: '马云飞', ownerPhone: '13512345678', repairType: '索赔', repairSubType: '厂家索赔',
    itemSummary: '车门玻璃升降器更换',
    processes: [{ no: '0001', item: '车门玻璃升降器更换', status: '已结算', completed: true }],
    completed: true, completedAt: '2026-12-15 15:00', settledAt: '2026-12-16 09:10', paidOff: true,
    delivered: true, deliveredAt: '2026-12-16 10:00', settleNo: 'JS2612150009', settleObject: '免费索赔',
    repairAmount: 1120, settleAmount: 1120, receivable: 1120, received: 1120, batchId: 'PB-20261215-03'
  })
]

export const REPAIR_BATCHES: RepairBatch[] = [
  {
    id: 'PB-20261222-01', template: '别克 DMS 2.0 维修结算明细', storeId: 's-1', file: '12月维修结算明细_别克.xlsx',
    total: 186, ok: 179, dup: 4, pending: 3, time: '2026-12-22 14:20',
    exceptions: [
      { row: 8, field: 'VIN 车架号', reason: '缺失，关联车辆待核' },
      { row: 16, field: '所属门店', reason: '服务店码未匹配，暂存待核' },
      { row: 21, field: '车主联系电话', reason: '原表为空，不用送修人电话代填' }
    ]
  },
  {
    id: 'PB-20261219-02', template: '全能修开单导出', storeId: 's-11', file: '全能修12月开单明细.xlsx',
    total: 64, ok: 62, dup: 2, pending: 0, time: '2026-12-19 10:05', exceptions: []
  },
  {
    id: 'PB-20261217-04', template: '腾势/方程豹 维修业务查询导出', storeId: 's-13', file: '腾势维修业务查询导出_1217.xlsx',
    total: 693, ok: 681, dup: 0, pending: 0, time: '2026-12-17 10:20', exceptions: []
  },
  {
    id: 'PB-20261215-03', template: '别克 DMS 2.0 维修结算明细', storeId: 's-2', file: '经开店12月维修明细.xlsx',
    total: 92, ok: 90, dup: 1, pending: 1, time: '2026-12-15 17:30',
    exceptions: [{ row: 44, field: '开单时间', reason: '日期格式无法识别，留空待核' }]
  }
]
