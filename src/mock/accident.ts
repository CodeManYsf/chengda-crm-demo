import { REAL_ACCIDENT_LEADS } from './realAccidentSeed'
import { isMaskedPhone, isValidVin, type CollectMode, type ScreenshotCaptureType, type VerifyStatus } from './solicitation'

export { isMaskedPhone, isValidVin }
export type { CollectMode, ScreenshotCaptureType, VerifyStatus }

export interface AccidentFollowLog {
  id: string
  time: string
  operator: string
  type: 'follow' | 'reassign'
  feedbackType: string
  content: string
  nextFollowAt: string
}

export interface AccidentLead {
  id: string
  storeId: string
  sourceSystem: string
  collectMode: CollectMode
  batchId: string
  pending: string | null

  // 1. 报案与渠道
  reportNo: string
  leadSource: string
  leadChannel: string
  sourceChannel: string
  pushTime: string
  registerDate: string
  reportTime: string
  accidentTime: string
  leadTime: string
  responseTime: string
  responseDuration: string
  overtimePush: string
  sameDayPush: string
  dayOrNight: string
  directOrTransfer: string
  repairNature: string
  liabilityType: string
  firstPushStore: string
  recommendStore: string

  // 2. 车辆与客户
  vin: string
  plate: string
  series: string
  model: string
  carAge: string
  ownerName: string
  customerName: string
  contactName: string
  unknownPhone: string
  claimAdvisor: string
  onsiteStaff: string

  // 3. 出险与受损
  accidentDistrict: string
  accidentAddress: string
  accidentDesc: string
  damageDesc: string
  damagePart: string
  leadTag: string
  invalidReason: string
  benefitTag: string

  // 4. 保司与金额/工单
  insurer: string
  payMethod: string
  estimatedAmount: number | null
  retentionAmount: number | null
  assessedAmount: number | null
  settledAmount: number | null
  partsFee: number | null
  laborFee: number | null
  lastVisitDate: string
  orderOpenTime: string
  orderStatus: string
  orderSettleTime: string

  // 5. 跟进与战败
  firstFollower: string
  lastFollower: string
  currentOwner: string
  rawStatus: string
  followResult: string
  followContent: string
  follow1Time: string
  follow1Summary: string
  follow1Record: string
  follow2Time: string
  follow2Summary: string
  follow2Record: string
  follow3Time: string
  follow3Summary: string
  follow3Record: string
  defeatReason: string
  defeatDetail: string
  aiFailReason: string
  lossDestination: string
  customerFeedback: string
  isValidLead: string
  isBookedReturn: string
  isFollowOvertime: string
  remark: string

  // 6. 截图追溯
  screenshotFile: string | null
  verifyStatus: VerifyStatus | null
  uploadedBy: string | null
  uploadedAt: string | null

  // CRM 在线跟进与转派轨迹
  crmFollowLogs?: AccidentFollowLog[]
}

export type AccidentFillFieldKey = 'vin' | 'unknownPhone' | 'insurer'

export interface AccidentException {
  row: number
  leadId: string
  vin: string
  plate: string
  field: string
  reason: string
  fieldKey?: AccidentFillFieldKey
  fixedValue?: string
}

export interface AccidentBatch {
  id: string
  collectMode: CollectMode
  file: string
  sourceSystem: string
  storeId: string
  total: number
  inserted: number
  updated: number
  dup: number
  pending: number
  operator: string
  time: string
  exceptions: AccidentException[]
}

export interface AccidentScreenshotRow {
  rowId: string
  imageIndex: number
  verifyStatus: VerifyStatus
  confirmedLeadId?: string
  issues: string[]

  vin: string
  plate: string
  series: string
  leadSource: string
  insurer: string
  repairNature: string
  customerName: string
  unknownPhone: string
  accidentDistrict: string
  accidentAddress: string
  rawStatus: string
  currentOwner: string
  remark: string
}

export interface AccidentScreenshotBatch {
  id: string
  title: string
  storeId: string
  sourceSystem: string
  captureType: ScreenshotCaptureType
  uploadedBy: string
  uploadedAt: string
  images: { name: string; url: string; captureType: ScreenshotCaptureType }[]
  rows: AccidentScreenshotRow[]
}

export const ACCIDENT_STATUSES = ['待维修', '待来店', '持续跟进', '已到店', '已回厂', '维修完成', '留修失败', '已战败']

export const ACCIDENT_FEEDBACK_TYPES = ['确认到店', '已安排拖车/取送', '持续跟进', '未接通', '拒绝到店', '异地出险/战败', '无效线索']

/** 严格对齐《成达汽车CRM-事故车线索导入模板-V0.1.xlsx》73 列顺序 */
export const ACCIDENT_TEMPLATE_HEADERS: string[] = [
  '报案号', '线索来源', '线索渠道', '来源渠道', '推送时间', '登记日期', '报案时间', '出险时间', '线索时间',
  '响应时间', '响应时效', '是否超时推送', '是否当日推送', '白天或夜间', '直推或流转', '维修性质', '责任类型',
  '首推门店', '推荐跟进门店', 'VIN', '车牌号', '车系', '车型', '车龄',
  '车主姓名', '客户姓名', '联系人姓名', '未标明联系电话', '理赔顾问', '出现场人员',
  '出险区县', '出险地址', '出险内容', '受损情况', '损失部位', '线索标签', '疑似无效原因', '权益标签',
  '保险公司', '付费方式', '预估维修金额', '留修金额', '核损金额', '结算金额', '配件费用', '工时费用',
  '末次进店日期', '开单时间', '工单状态', '结算时间',
  '首次跟进人', '末次跟进人员', '来源线索状态', '跟进结果', '跟进内容',
  '第1次跟进时间', '第1次跟进总结', '第1次跟进记录',
  '第2次跟进时间', '第2次跟进总结', '第2次跟进记录',
  '第3次跟进时间', '第3次跟进总结', '第3次跟进记录',
  '战败原因', '战败具体原因', 'AI失败原因', '流失去向', '顾客反馈',
  '线索是否有效', '是否预约回店', '跟进是否超时', '备注'
]

export const INITIAL_ACCIDENT_LEADS: AccidentLead[] = REAL_ACCIDENT_LEADS

export const INITIAL_ACCIDENT_BATCHES: AccidentBatch[] = [
  {
    id: 'IMP-ACC-BK-2612',
    collectMode: '原表导入',
    file: '事故车线索导入模板_v0.1_别克成唯达_2612.xlsx',
    sourceSystem: '别克 事故车推修平台',
    storeId: 's-1',
    total: REAL_ACCIDENT_LEADS.filter((l) => l.batchId === 'IMP-ACC-BK-2612').length,
    inserted: REAL_ACCIDENT_LEADS.filter((l) => l.batchId === 'IMP-ACC-BK-2612').length,
    updated: 0,
    dup: 0,
    pending: REAL_ACCIDENT_LEADS.filter((l) => l.batchId === 'IMP-ACC-BK-2612' && l.pending).length,
    operator: '孙倩倩',
    time: '2026-12-08 14:30',
    exceptions: REAL_ACCIDENT_LEADS
      .filter((l) => l.batchId === 'IMP-ACC-BK-2612' && l.pending)
      .map((l, idx) => ({
        row: idx + 2,
        leadId: l.id,
        vin: l.vin,
        plate: l.plate,
        field: !isValidVin(l.vin) ? 'VIN 车架号' : '联系电话',
        reason: l.pending || '',
        fieldKey: (!isValidVin(l.vin) ? 'vin' : 'unknownPhone') as AccidentFillFieldKey
      }))
  },
  {
    id: 'IMP-ACC-FD-2611',
    collectMode: '原表导入',
    file: '事故车线索导入模板_v0.1_福特成圆达_2611.xlsx',
    sourceSystem: '福特 推送信息登记表',
    storeId: 's-6',
    total: REAL_ACCIDENT_LEADS.filter((l) => l.batchId === 'IMP-ACC-FD-2611').length,
    inserted: REAL_ACCIDENT_LEADS.filter((l) => l.batchId === 'IMP-ACC-FD-2611').length,
    updated: 0,
    dup: 0,
    pending: REAL_ACCIDENT_LEADS.filter((l) => l.batchId === 'IMP-ACC-FD-2611' && l.pending).length,
    operator: '杨涛',
    time: '2026-11-15 17:10',
    exceptions: REAL_ACCIDENT_LEADS
      .filter((l) => l.batchId === 'IMP-ACC-FD-2611' && l.pending)
      .map((l, idx) => ({
        row: idx + 2,
        leadId: l.id,
        vin: l.vin,
        plate: l.plate,
        field: !isValidVin(l.vin) ? 'VIN 车架号' : '联系电话',
        reason: l.pending || '',
        fieldKey: (!isValidVin(l.vin) ? 'vin' : 'unknownPhone') as AccidentFillFieldKey
      }))
  },
  {
    id: 'IMP-ACC-TS-2612',
    collectMode: '原表导入',
    file: '事故车线索导入模板_v0.1_特斯拉SLM_2612.xlsx',
    sourceSystem: '特斯拉 SLM 事故线索',
    storeId: 's-2',
    total: REAL_ACCIDENT_LEADS.filter((l) => l.batchId === 'IMP-ACC-TS-2612').length,
    inserted: REAL_ACCIDENT_LEADS.filter((l) => l.batchId === 'IMP-ACC-TS-2612').length,
    updated: 0,
    dup: 0,
    pending: REAL_ACCIDENT_LEADS.filter((l) => l.batchId === 'IMP-ACC-TS-2612' && l.pending).length,
    operator: '陶仁磊',
    time: '2026-12-02 10:00',
    exceptions: []
  }
]

export const INITIAL_ACCIDENT_SCREENSHOT_BATCHES: AccidentScreenshotBatch[] = []
