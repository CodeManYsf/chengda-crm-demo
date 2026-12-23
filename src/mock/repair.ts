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

/** 品牌/来源特有字段：不进入全店列表，仅在详情按来源展示 */
export interface RepairExtraField {
  label: string
  value: string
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
  extraFields: RepairExtraField[]
}

export type FillFieldKey = 'vin' | 'ownerPhone' | 'openedAt'

export interface ImportException {
  row: number
  orderId?: string | null // 原表维修工单号，为空时显示 —
  vin?: string | null // 原表 VIN，缺失时显示 —
  plate?: string // 原表车牌号，便于核对定位
  field: string
  reason: string
  fieldKey?: FillFieldKey // 支持在线补填的字段；未配置则需改原表重导
  resolved?: boolean // 已在线补填
  resolvedAt?: string
}

export interface RepairBatch {
  id: string
  template: string
  storeId: string
  file: string
  total: number
  added: number // 新增入库
  updated: number // 更新入库（状态或金额明确前进）
  dup: number // 完全一致，重复跳过
  pending: number // 异常待核（冲突或缺失）
  merged?: number // 腾势/方程豹工序行合并为工单的行数
  time: string
  exceptions: ImportException[]
}

export interface ImportTemplate {
  name: string
  sourceSystem: string
  matchedFields: number
  hasProcess: boolean
  fileHints: string[]
}

export const IMPORT_TEMPLATES: ImportTemplate[] = [
  { name: '腾势/方程豹 维修业务查询导出', sourceSystem: '腾势售后系统', matchedFields: 31, hasProcess: true, fileHints: ['腾势', '方程豹', 'fcbsd', 'tsqcsd'] },
  { name: '福特 维修业务查询', sourceSystem: '福特售后系统', matchedFields: 30, hasProcess: false, fileHints: ['福特', '维修业务查询-'] },
  { name: '别克 DMS 维修业务查询', sourceSystem: '别克 DMS 2.0', matchedFields: 28, hasProcess: false, fileHints: ['别克', 'dytzsp', 'dytzsp_维修'] },
  { name: '极氪 服务工单信息表', sourceSystem: '极氪售后系统', matchedFields: 27, hasProcess: false, fileHints: ['极氪', '服务工单'] },
  { name: '特斯拉 维修工单', sourceSystem: '特斯拉售后系统', matchedFields: 24, hasProcess: false, fileHints: ['特斯拉', '维修工单_'] },
  { name: '大众售后维修明细', sourceSystem: '大众售后系统', matchedFields: 26, hasProcess: false, fileHints: ['大众'] },
  { name: '全能修开单导出', sourceSystem: '全能修开单', matchedFields: 24, hasProcess: false, fileHints: ['全能修'] }
]

export const IMPORT_TEMPLATE_NAMES = IMPORT_TEMPLATES.map((t) => t.name)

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
  actualTotal: null,
  extraFields: [] as RepairExtraField[]
}

type Seed = Pick<
  RepairOrder,
  'id' | 'storeId' | 'openedAt' | 'status' | 'plate' | 'brand' | 'model' | 'advisor' | 'ownerName' | 'ownerPhone' | 'repairType'
> &
  Partial<RepairOrder>

function seed(p: Seed): RepairOrder {
  // 车主与送修人分别保存：未提供送修人时留空，不用车主代填
  return { ...DEFAULTS, ...p } as RepairOrder
}

export const REPAIR_ORDERS: RepairOrder[] = [
  seed({
    id: 'TSQCSD016WRO261207003', storeId: 's-13', sourceSystem: '腾势售后系统', openedAt: '2026-12-07 09:18', status: '已结算', advisor: '刘志远',
    vin: 'LGXC76C49R0182934', plate: '鲁B·DJ6927', brand: '腾势', model: 'D9 DM-i 四驱尊荣型', mileage: 21450,
    ownerName: '周明', ownerPhone: '', driverName: '周明', driverPhone: '13969881203',
    repairType: '保养 / 维修', repairSubType: '',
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
    batchId: 'PB-20261217-04',
    extraFields: [
      { label: '服务店代码', value: 'TSQCSD016W' },
      { label: '进厂电里程', value: '21450' },
      { label: '进厂油里程', value: '0' },
      { label: '交车状态（原值）', value: '否' },
      { label: '顾客姓名（原列）', value: '周明' }
    ]
  }),
  seed({
    id: 'ARO26122018', storeId: 's-1', openedAt: '2026-12-18 08:40', status: '在修', advisor: '李世通',
    vin: 'LSGUA84L0NE800412', plate: '鲁B·37D12', brand: '别克', model: 'GL8 ES 陆尊', mileage: 33000.5,
    ownerName: '徐佳', ownerPhone: '13805551234', driverName: '刘伟', driverPhone: '13805557777',
    repairType: '保养', repairSubType: '首保', itemSummary: '首保套餐',
    repairAmount: 690, batchId: 'PB-20261222-01',
    extraFields: [
      { label: '工单类型（原值）', value: '保养' },
      { label: '维修类型（原值）', value: '首保' },
      { label: '保险公司', value: '客户自费' }
    ]
  }),
  seed({
    id: 'ARO26122001', storeId: 's-1', openedAt: '2026-12-01 09:12', status: '已交车', advisor: '李世通',
    vin: 'LSGUA84L0NE126973', plate: '鲁B·Y2233', brand: '别克', model: 'GL8 ES GT', mileage: 23560.5,
    ownerName: '王海涛', ownerPhone: '13851990011', driverName: '王海涛', driverPhone: '13851990011',
    repairType: '保养', repairSubType: '常规保养',
    itemSummary: '机油及滤芯更换、空气滤芯更换',
    completed: true, completedAt: '2026-12-01 16:30', settledAt: '2026-12-01 16:40', paidOff: true,
    delivered: true, deliveredAt: '2026-12-01 17:05', settleNo: 'JS2612010001',
    repairAmount: 1280, settleAmount: 1280, receivable: 1280, received: 1280, batchId: 'PB-20261222-01',
    extraFields: [
      { label: '工单类型（原值）', value: '保养' },
      { label: '维修类型（原值）', value: '常规保养' },
      { label: '结清日期', value: '2026-12-01 16:42' },
      { label: '预估金额', value: '1280' }
    ]
  }),
  seed({
    id: 'ARO26122002', storeId: 's-1', openedAt: '2026-12-03 10:40', status: '在修', advisor: '高磊',
    vin: 'LSGBS84L0NE302623', plate: '鲁B·8BQ623', brand: '别克', model: '全新一代君越 LUXURY', mileage: 41200,
    ownerName: '刘洋', ownerPhone: '13953121678', driverName: '刘小军', driverPhone: '13626680392',
    repairType: '事故', repairSubType: '事故车维修', itemSummary: '右前门钣金及喷漆',
    settleObject: '保险理赔', repairAmount: 8600, batchId: 'PB-20261222-01',
    extraFields: [
      { label: '工单类型（原值）', value: '事故' },
      { label: '维修类型（原值）', value: '事故车（保险无送修）' },
      { label: '保险公司', value: '平安保险公司' },
      { label: '预估金额', value: '9000' }
    ]
  }),
  seed({
    id: 'ARO26122003', storeId: 's-1', openedAt: '2026-12-04 14:08', status: '待结算', advisor: '朱成霖',
    vin: null, plate: '鲁B·75L15', brand: '别克', model: 'ES GT', mileage: 15700,
    ownerName: '李晓', ownerPhone: '13780986214', driverName: '李晓', driverPhone: '',
    repairType: '维修', repairSubType: '小修',
    itemSummary: '前制动片更换',
    completed: true, completedAt: '2026-12-05 11:20', repairAmount: 1950,
    pending: 'VIN 缺失，无法关联车辆，保留工单待核', batchId: 'PB-20261222-01'
  }),
  seed({
    id: 'ARO26122019', storeId: 's-1', openedAt: '2026-12-19 09:05', status: '在修', advisor: '李世通',
    vin: 'LSGPC54L0NE610228', plate: '鲁B·56K82', brand: '别克', model: '昂科威 PLUS', mileage: 18600,
    ownerName: '周倩', ownerPhone: '', driverName: '周倩', driverPhone: '13700001111',
    repairType: '维修', repairSubType: '小修', itemSummary: '空调不制冷检查',
    repairAmount: 420, batchId: 'PB-20261222-01',
    pending: '原表车主联系电话缺失，未以送修人电话代填'
  }),
  seed({
    id: 'ARO26122005', storeId: 's-2', openedAt: '2026-12-05 08:55', status: '已结算', advisor: '张晓峰',
    vin: 'LSGUA84L0NE555120', plate: '苏A·D7H21', brand: '别克', model: 'GL8 陆尊 豪华版', mileage: 58300,
    ownerName: '陈建国', ownerPhone: '13337778899', driverName: '陈建国', driverPhone: '13337778899',
    repairType: '保修', repairSubType: '质保内维修',
    itemSummary: '转向助力故障检修',
    completed: true, completedAt: '2026-12-05 15:10', settledAt: '2026-12-05 15:30', paidOff: true,
    settleNo: 'JS2612050006', settleObject: '免费索赔', repairAmount: 2380, settleAmount: 2380,
    receivable: 2380, received: 2380, batchId: 'PB-20261215-03'
  }),
  seed({
    id: 'ARO26121511', storeId: 's-2', openedAt: '', status: '在修', advisor: '张晓峰',
    vin: 'LSGUA84L0NE441902', plate: '苏A·M8310', brand: '别克', model: '英朗', mileage: 27400,
    ownerName: '孙浩', ownerPhone: '13622223333', driverName: '孙浩', driverPhone: '13622223333',
    repairType: '保养', repairSubType: '常规保养', itemSummary: '常规保养',
    repairAmount: 560, batchId: 'PB-20261215-03',
    pending: '开单时间格式无法识别，留空待核'
  }),
  seed({
    id: 'ARO26122006', storeId: 's-5', sourceSystem: '大众售后系统', openedAt: '2026-12-06 16:02', status: '已交车', advisor: '王东',
    vin: 'LSVNV4A41N2061234', plate: '苏A·B3K71', brand: '上汽大众', model: '帕萨特 330TSI 豪华版', mileage: 36100,
    ownerName: '赵丽', ownerPhone: '13611223344', driverName: '赵伟', driverPhone: '13611223355',
    repairType: '保养', repairSubType: '二保', itemSummary: '二保套餐（机油、滤芯、刹车油）',
    completed: true, completedAt: '2026-12-06 15:40', settledAt: '2026-12-06 15:55', paidOff: true,
    delivered: true, deliveredAt: '2026-12-06 16:10', settleNo: 'JS2612060002',
    repairAmount: 860, settleAmount: 860, receivable: 860, received: 860, batchId: 'PB-20261220-05'
  }),
  seed({
    id: 'ARO26122008', storeId: 's-5', sourceSystem: '大众售后系统', openedAt: '2026-12-08 10:15', status: '在修', advisor: '王东',
    vin: 'LSVNV4A41N2071888', plate: '苏A·9Q025', brand: '上汽大众', model: '途观L 380TSI', mileage: 12800,
    ownerName: '', ownerPhone: '', driverName: '孙凯', driverPhone: '13901230987', repairType: '维修', repairSubType: '小修',
    itemSummary: '前保险杠异响检查',
    pending: '原表车主信息缺失，未以送修人信息代填', batchId: 'PB-20261220-05'
  }),
  seed({
    id: 'ARO26122010', storeId: 's-11', sourceSystem: '全能修开单', openedAt: '2026-12-10 09:30', status: '已交车', advisor: '周伟明',
    vin: 'LSVNV4A41N2099321', plate: '鲁B·T8062', brand: '比亚迪', model: '宋PLUS DM-i 冠军版', mileage: 19800,
    ownerName: '沈佳', ownerPhone: '13700876543', driverName: '沈佳', driverPhone: '13700876543',
    repairType: '维修', repairSubType: '',
    itemSummary: '刹车片更换、轮胎更换 ×4',
    completed: true, completedAt: '2026-12-10 16:00', settledAt: '2026-12-10 16:25', paidOff: true,
    delivered: true, deliveredAt: '2026-12-10 16:40', settleNo: 'JS2612100001',
    repairAmount: 3260, settleAmount: 3260, receivable: 3260, received: 3260, batchId: 'PB-20261219-02'
  }),
  seed({
    id: 'ARO26122012', storeId: 's-11', sourceSystem: '全能修开单', openedAt: '2026-12-12 13:48', status: '待结算', advisor: '周伟明',
    vin: 'LFV3A28K9N3118760', plate: '鲁B·N6X55', brand: '奥迪', model: 'A6L 45TFSI', mileage: 41800.5,
    ownerName: '张建国', ownerPhone: '13900002222', driverName: '张伟', driverPhone: '13900003333',
    repairType: '维修', repairSubType: '', itemSummary: '发动机故障码诊断、节气门清洗',
    repairAmount: 1580, batchId: 'PB-20261219-02'
  }),
  seed({
    id: 'ARO26122015', storeId: 's-2', openedAt: '2026-12-15 11:20', status: '已交车', advisor: '张晓峰',
    vin: 'LSGUA84L0NE777001', plate: '苏A·K2L09', brand: '别克', model: '昂科威 PLUS 25T', mileage: 6200,
    ownerName: '马云飞', ownerPhone: '13512345678', driverName: '马云飞', driverPhone: '13512345678',
    repairType: '索赔', repairSubType: '厂家索赔',
    itemSummary: '车门玻璃升降器更换',
    completed: true, completedAt: '2026-12-15 15:00', settledAt: '2026-12-16 09:10', paidOff: true,
    delivered: true, deliveredAt: '2026-12-16 10:00', settleNo: 'JS2612150009', settleObject: '免费索赔',
    repairAmount: 1120, settleAmount: 1120, receivable: 1120, received: 1120, batchId: 'PB-20261215-03'
  }),
  seed({
    id: 'RO2612010001', storeId: 's-14', sourceSystem: '福特售后系统', openedAt: '2026-12-01 08:18', status: '已结算', advisor: '赵琥',
    vin: 'LVSHFCAF7SH002583', plate: '鲁B·9J917', brand: '长安福特', model: '全新福特探险者 MCA 2.3T', mileage: 3602,
    ownerName: '赵军', ownerPhone: '', driverName: '赵军', driverPhone: '13800001001',
    repairType: '待分类', repairSubType: '一般维修', itemSummary: '加装踏板',
    completed: true, completedAt: '2026-12-01 10:59', settledAt: '2026-12-01 11:00', paidOff: false,
    delivered: false, settleNo: null, settleObject: '自费维修',
    repairAmount: 3604, settleAmount: null, receivable: 3604, received: 3604, actualTotal: 3604,
    batchId: 'PB-20261221-06',
    extraFields: [
      { label: '环检单号', value: 'HJ2612010002' },
      { label: '厂牌（原值）', value: '长安福特' },
      { label: '维修类型（原值）', value: '一般维修' },
      { label: '交车标识（原值）', value: '未交车' },
      { label: '应收维修总费用', value: '3604' },
      { label: '维修技师', value: '徐希文' }
    ]
  })
]

export const REPAIR_BATCHES: RepairBatch[] = [
  {
    id: 'PB-20261222-01', template: '别克 DMS 维修业务查询', storeId: 's-1', file: '12月维修业务查询_别克.xlsx',
    total: 186, added: 152, updated: 27, dup: 4, pending: 3, time: '2026-12-22 14:20',
    exceptions: [
      { row: 8, orderId: 'ARO26122003', vin: null, plate: '鲁B·75L15', field: 'VIN 车架号', reason: '缺失，关联车辆待核', fieldKey: 'vin' },
      { row: 16, orderId: 'ARO26122019', vin: 'LSGPC54L0NE610228', plate: '鲁B·56K82', field: '车主联系电话', reason: '原表为空，不用送修人电话代填', fieldKey: 'ownerPhone' },
      { row: 21, orderId: null, vin: 'LSGUA84L0NE800412', plate: '鲁B·37D12', field: '所属门店', reason: '服务店码未匹配，暂存待核' }
    ]
  },
  {
    id: 'PB-20261221-06', template: '福特 维修业务查询', storeId: 's-14', file: '维修业务查询-20261209.xlsx',
    total: 92, added: 88, updated: 3, dup: 1, pending: 0, time: '2026-12-21 11:10', exceptions: []
  },
  {
    id: 'PB-20261220-05', template: '大众售后维修明细', storeId: 's-5', file: '大众城西店12月维修明细.xlsx',
    total: 74, added: 60, updated: 11, dup: 2, pending: 1, time: '2026-12-20 16:40',
    exceptions: [
      { row: 19, orderId: 'ARO26122008', vin: 'LSVNV4A41N2071888', plate: '苏A·9Q025', field: '车主姓名', reason: '原表车主为空，不用送修人代填' }
    ]
  },
  {
    id: 'PB-20261219-02', template: '全能修开单导出', storeId: 's-11', file: '全能修12月开单明细.xlsx',
    total: 64, added: 50, updated: 12, dup: 2, pending: 0, time: '2026-12-19 10:05', exceptions: []
  },
  {
    id: 'PB-20261217-04', template: '腾势/方程豹 维修业务查询导出', storeId: 's-13', file: '腾势维修业务查询导出_1217.xlsx',
    total: 693, added: 681, updated: 0, dup: 0, pending: 0, merged: 12, time: '2026-12-17 10:20', exceptions: []
  },
  {
    id: 'PB-20261215-03', template: '别克 DMS 维修业务查询', storeId: 's-2', file: '经开店12月维修明细.xlsx',
    total: 92, added: 80, updated: 10, dup: 1, pending: 1, time: '2026-12-15 17:30',
    exceptions: [{ row: 44, orderId: 'ARO26121511', vin: 'LSGUA84L0NE441902', plate: '苏A·M8310', field: '开单时间', reason: '日期格式无法识别，留空待核', fieldKey: 'openedAt' }]
  }
]

export function findImportTemplate(name: string) {
  return IMPORT_TEMPLATES.find((t) => t.name === name)
}

export function sourceHasProcess(sourceSystem: string) {
  return sourceSystem.includes('腾势') || sourceSystem.includes('方程豹')
}

export function detectImportSource(storeName: string, fileName: string, isFullService: boolean) {
  const file = fileName.toLowerCase()
  const byFile = IMPORT_TEMPLATES.find((t) => t.fileHints.some((h) => file.includes(h.toLowerCase())))
  if (byFile) return byFile
  if (isFullService) return IMPORT_TEMPLATES.find((t) => t.name === '全能修开单导出')!
  if (storeName.includes('腾势') || storeName.includes('方程豹')) {
    return IMPORT_TEMPLATES.find((t) => t.name === '腾势/方程豹 维修业务查询导出')!
  }
  if (storeName.includes('福特')) return IMPORT_TEMPLATES.find((t) => t.name === '福特 维修业务查询')!
  if (storeName.includes('极氪')) return IMPORT_TEMPLATES.find((t) => t.name === '极氪 服务工单信息表')!
  if (storeName.includes('特斯拉')) return IMPORT_TEMPLATES.find((t) => t.name === '特斯拉 维修工单')!
  if (storeName.includes('大众')) return IMPORT_TEMPLATES.find((t) => t.name === '大众售后维修明细')!
  return IMPORT_TEMPLATES.find((t) => t.name === '别克 DMS 维修业务查询')!
}
