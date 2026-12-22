import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import type { RecordDetail } from '@/types/crm'

export const updated = '12 月 22 日 14:35 更新'

export const issues = [
  { path: '/repair', source: '维修', file: '12 月维修结算明细.xlsx', count: 3, reason: '3 行缺少车架号', time: '今天 14:20', note: '第 8、16、21 行缺少 VIN，暂不关联车主与车辆。请核对来源系统，更正原表后重新导入。' },
  { path: '/solicitation', source: '招揽', file: '厂家招揽名单截图.png', count: 2, reason: '2 个号码识别不清', time: '今天 11:05', note: '截图第 2、5 条记录的手机号无法完整辨认，请与原图核对。未确认前暂不录入。' },
  { path: '/renewal', source: '续保', file: '1 月续保名单.xlsx', count: 1, reason: '1 行到期日格式异常', time: '昨天 17:40', note: '第 13 行的保险到期日无法识别，请核对原表并确认日期。' }
]

const samples = [
  ['鲁B·7K218','别克 GL8','王海涛','李晓','机电保养','已结算',1280,'14:32','机油及滤芯更换','陈宁'],
  ['鲁B·5M602','别克 昂科威','周静','周静','钣喷维修','维修中',null,'13:56','右前门修复','魏东'],
  ['鲁B·A9031','别克 君越','陈宇','陈宇','机电维修','待结算',null,'13:12','制动系统检测','陈宁'],
  ['鲁B·35D12','别克 昂科威','许晴','许晴','机电保养','已结算',860,'11:48','常规保养','李凯'],
  ['鲁B·T8062','别克 GL8','孙凯','孙凯','钣喷维修','已结算',3260,'10:20','后保险杠喷漆','魏东'],
  ['鲁B·69P20','别克 君威','林洋','林洋','机电保养','维修中',null,'09:35','更换空气滤芯','陈宁'],
  ['鲁B·8E530','别克 昂科旗','赵阳','徐佳','机电维修','已结算',2400,'09:12','前减震器更换','李凯'],
  ['鲁B·22N75','别克 威朗','韩雪','韩雪','机电保养','已结算',730,'08:50','常规保养','李凯']
] as const

export interface BusinessRow {
  id: string
  plate: string
  subject: string
  status: string
  time: string
  detail: RecordDetail
  advisor?: string
  amount?: string
}

export const statusClass = (value: string) => {
  if (['已结算','已接通','已出单','已核实','已完成'].includes(value)) return 'good'
  if (['待结算','待回复','待核','未接通','未反馈'].includes(value)) return 'wait'
  return 'active-state'
}

// 同一批示例供工作台和业务清单使用，明细与列表共用展示值。
export function useBusiness() {
  const auth = useAuthStore()
  const store = computed(() => auth.authorizedStores.find(s => s.id === 's-1'))
  const canSeeSample = computed(() => !!store.value && auth.currentRole.scopeType !== 'SELF')
  const orders = computed<BusinessRow[]>(() => {
    if (!auth.canVisit('/repair') || !canSeeSample.value) return []
    return samples.map(([plate, model, owner, driver, subject, status, total, time, item, advisor], i) => {
      const serial = String(137 - i).padStart(4, '0')
      const id = 'WX-1222-' + serial
      const amount = total === null ? '—' : auth.formatAmount(total)
      return { id, plate, subject, status, advisor, amount, time, detail: {
        title: '维修工单详情',
        fields: { 工单号: id, 车牌号: plate, 车型: model, VIN: 'LSGUA84L0NE20' + serial,
          车主: owner, 送修人: driver, 服务顾问: advisor, 维修项目: item, 工单状态: status,
          结算金额: total === null ? '尚未结算' : amount, 更新时间: '12 月 22 日 ' + time },
        note: '厂家售后系统 · ' + store.value!.name
      } }
    })
  })
  const complaints = computed<BusinessRow[]>(() => {
    if (!auth.canVisit('/complaint') || !canSeeSample.value) return []
    return [
      ['保养等待时间过长','跟进中','今天 14:02','13851990011'],
      ['结算明细需解释','待回复','今天 12:26','13913882204']
    ].map(([subject,status,time,phone], i) => {
      const id = 'KS-1222-0' + (i + 1)
      const plate = samples[i][0]
      const fields: RecordDetail['fields'] = { 记录编号: id, 车牌号: plate, 诉求摘要: subject, 来源状态: status, 更新时间: time }
      if (auth.currentRole.masking.complaint === 'full') fields.客户手机 = auth.formatPhone(phone)
      return { id, plate, subject, status, time, detail: { title: '客诉记录', fields, note: '来源于门店客诉台账，展示原平台处理状态。' } }
    })
  })
  const alerts = computed(() => issues.filter(issue =>
    canSeeSample.value && auth.currentRole.canImport && auth.canVisit(issue.path)))
  function issueDetail(row: typeof issues[number]): RecordDetail {
    return { title: '导入异常核对', fields: { 来源业务: row.source, 文件名称: row.file, 导入时间: row.time, 异常说明: row.reason, 门店: store.value?.name ?? '—' }, note: row.note }
  }
  return { orders, complaints, alerts, issueDetail, canSeeSample, store }
}
