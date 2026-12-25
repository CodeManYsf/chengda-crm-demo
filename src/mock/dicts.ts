import { ACCIDENT_FEEDBACK_TYPES, ACCIDENT_STATUSES } from './accident'
import { CALLBACK_STATUSES, EXCEPTION_TYPES, PRE_CONTACT_RESULTS, VERIFY_RESULTS } from './callback'
import { COMPLAINT_STATUSES } from './complaint'
import { FULL_SERVICE_REPAIR_TYPES, FULL_SERVICE_SETTLE_OBJECTS, FULL_SERVICE_STATUS_STEPS } from './fullService'
import { RENEWAL_FEEDBACK_TYPES, RENEWAL_TYPES } from './renewal'
import { FEEDBACK_TYPES, SOLICITATION_CATEGORIES, SOLICITATION_TAGS } from './solicitation'
import { FEEDBACK_SOURCES } from './complaint'

export type DictModule = '车主车辆' | '维修' | '招揽' | '续保' | '事故' | '内访' | '客诉'

export interface DictOption {
  id: string
  code: string
  label: string
  sort: number
  status: '启用' | '停用'
}

export interface DictField {
  id: string
  module: DictModule
  name: string
  locked: boolean
  options: DictOption[]
}

function optionsOf(prefix: string, labels: string[]): DictOption[] {
  return labels.map((label, index) => ({
    id: `${prefix}-${index + 1}`,
    code: label,
    label,
    sort: index + 1,
    status: '启用' as const
  }))
}

export const DICT_MODULES: DictModule[] = ['车主车辆', '维修', '招揽', '续保', '事故', '内访', '客诉']

const VEHICLE_BRANDS = ['别克', '长安福特', '通用车型', '福特中国', '极氪', '特斯拉', '腾势', '福特', '方程豹', '路虎', '捷豹']
const OWNER_TYPES = ['企业', '私人', '家用', '商务']
const COMPLAINT_TYPES = [
  '服务类-政策权益-出保',
  '产品类-维修质量-一次未修好',
  '产品类-价格收费-维修报价高于预期',
  '产品类-车辆质保&措施-维修换件争议',
  '服务类-交车流程-交车后出现新问题【与本次维修项目不同】',
  '服务类-服务度-政策解释认知分歧',
  '产品类-故障处理-空调系统',
  '环境设施类-洗车服务',
  '产品类-车辆功能-智能驾驶系统/ota升级',
  '产品类-诊断结论争议-结论无数据支撑',
  '服务类-服务度-需求响应',
  '服务类-维保效率-维修时长',
  '环境设施类-洗车服务-内饰清洁',
  '服务类-交车流程-等候配件',
  '服务类-服务度-服务态度',
  '产品类-故障处理-灯罩进水',
  '产品类-故障处理-电量衰减',
  '产品类-维修质量-钣喷质量',
  '产品类-车辆质保&措施-保险定损争议',
  '服务类-接待时效',
  '服务类-交车流程-交付确认',
  '产品类-诊断结论争议-方案不认可',
  '产品类-故障处理-方向跑偏',
  '产品类-车辆功能-空调',
  '产品类-价格收费-收费项目解释说明',
  '产品类-故障处理-中控屏问题',
  '产品类-故障处理-异响',
  '服务类-服务度-群咨询回访响应不及时',
  '第三方造成-三方加装-加装排班',
  '服务类-配件供应-出库确认',
  '第三方造成-三方代驾-车内异味',
  '产品类-车辆质保&措施-质保争议',
  '服务类-服务度-接车服务',
  '产品类-配件供应-到件通知',
  '产品类-配件供应-订货',
  '第三方造成-三方代驾-接单等候',
  '服务类-接待时效-等候时间',
  '产品类-车辆功能-疲劳驾驶提醒',
  '服务类-交车流程-交付时长'
]

export const INITIAL_DICT_FIELDS: DictField[] = [
  {
    id: 'customer-brand',
    module: '车主车辆',
    name: '车辆品牌',
    locked: false,
    options: optionsOf('customer-brand', VEHICLE_BRANDS)
  },
  {
    id: 'customer-owner-type',
    module: '车主车辆',
    name: '车主类型',
    locked: false,
    options: optionsOf('customer-owner-type', OWNER_TYPES)
  },
  {
    id: 'repair-type',
    module: '维修',
    name: '维修类型',
    locked: false,
    options: optionsOf('repair-type', FULL_SERVICE_REPAIR_TYPES)
  },
  {
    id: 'repair-settle',
    module: '维修',
    name: '结算对象',
    locked: false,
    options: optionsOf('repair-settle', FULL_SERVICE_SETTLE_OBJECTS)
  },
  {
    id: 'repair-status',
    module: '维修',
    name: '工单状态',
    locked: true,
    options: optionsOf('repair-status', [...FULL_SERVICE_STATUS_STEPS, '已作废'])
  },
  {
    id: 'solicitation-category',
    module: '招揽',
    name: '招揽主分类',
    locked: false,
    options: optionsOf('solicitation-category', SOLICITATION_CATEGORIES)
  },
  {
    id: 'solicitation-feedback',
    module: '招揽',
    name: '跟进反馈',
    locked: false,
    options: optionsOf('solicitation-feedback', FEEDBACK_TYPES)
  },
  {
    id: 'solicitation-tag',
    module: '招揽',
    name: '招揽标签',
    locked: false,
    options: optionsOf('solicitation-tag', SOLICITATION_TAGS)
  },
  {
    id: 'solicitation-status',
    module: '招揽',
    name: '线索状态',
    locked: true,
    options: optionsOf('solicitation-status', ['待分配', '待跟进', '跟进中', '已完成', '已关闭', '待核'])
  },
  {
    id: 'solicitation-arrival',
    module: '招揽',
    name: '到店状态',
    locked: true,
    options: optionsOf('solicitation-arrival', ['已到本店', '已到其他店', '已回厂（门店未知）', '未到店', '未知', '待核'])
  },
  {
    id: 'renewal-type',
    module: '续保',
    name: '续保类型',
    locked: false,
    options: optionsOf('renewal-type', RENEWAL_TYPES)
  },
  {
    id: 'renewal-feedback',
    module: '续保',
    name: '跟进反馈',
    locked: false,
    options: optionsOf('renewal-feedback', RENEWAL_FEEDBACK_TYPES)
  },
  {
    id: 'renewal-status',
    module: '续保',
    name: '线索状态',
    locked: true,
    options: optionsOf('renewal-status', ['未到期', '待分配', '待跟进', '跟进中', '已成交', '战败', '已关闭', '待核'])
  },
  {
    id: 'accident-feedback',
    module: '事故',
    name: '跟进反馈',
    locked: false,
    options: optionsOf('accident-feedback', ACCIDENT_FEEDBACK_TYPES)
  },
  {
    id: 'accident-status',
    module: '事故',
    name: '线索状态',
    locked: true,
    options: optionsOf('accident-status', ACCIDENT_STATUSES)
  },
  {
    id: 'callback-pre-contact',
    module: '内访',
    name: '售前联系结果',
    locked: false,
    options: optionsOf('callback-pre-contact', PRE_CONTACT_RESULTS)
  },
  {
    id: 'callback-after-contact',
    module: '内访',
    name: '售后联系结果',
    locked: false,
    options: optionsOf('callback-after-contact', [...PRE_CONTACT_RESULTS, '在修未完工'])
  },
  {
    id: 'callback-exception',
    module: '内访',
    name: '异常类型',
    locked: false,
    options: optionsOf('callback-exception', EXCEPTION_TYPES)
  },
  {
    id: 'callback-verify',
    module: '内访',
    name: '号码核实结果',
    locked: false,
    options: optionsOf('callback-verify', VERIFY_RESULTS)
  },
  {
    id: 'callback-status',
    module: '内访',
    name: '回访状态',
    locked: true,
    options: optionsOf('callback-status', CALLBACK_STATUSES)
  },
  {
    id: 'complaint-source',
    module: '客诉',
    name: '反馈来源',
    locked: false,
    options: optionsOf('complaint-source', ['历史台账', ...FEEDBACK_SOURCES])
  },
  {
    id: 'complaint-type',
    module: '客诉',
    name: '客诉类型',
    locked: false,
    options: optionsOf('complaint-type', COMPLAINT_TYPES)
  },
  {
    id: 'complaint-level',
    module: '客诉',
    name: '客诉等级',
    locked: false,
    options: optionsOf('complaint-level', ['抱怨', '三级-一般'])
  },
  {
    id: 'complaint-status',
    module: '客诉',
    name: '处理状态',
    locked: true,
    options: optionsOf('complaint-status', COMPLAINT_STATUSES)
  }
]
