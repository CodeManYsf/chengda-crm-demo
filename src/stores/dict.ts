import { defineStore } from 'pinia'
import { ref } from 'vue'
import { INITIAL_DICT_FIELDS, type DictField, type DictOption } from '@/mock/dicts'
import { useRbacStore } from '@/stores/rbac'
import { useCrmDataStore } from '@/stores/crmData'
import { useSolicitationStore } from '@/stores/solicitation'
import { useRenewalStore } from '@/stores/renewal'
import { useAccidentStore } from '@/stores/accident'
import { useCallbackStore } from '@/stores/callback'
import { useComplaintStore } from '@/stores/complaint'

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

export const useDictStore = defineStore('dict', () => {
  const fields = ref<DictField[]>(clone(INITIAL_DICT_FIELDS))

  function findField(id: string) {
    return fields.value.find((item) => item.id === id)
  }

  function optionCode(fieldId: string, label: string) {
    return findField(fieldId)?.options.find((item) => item.label === label)?.code || label
  }

  function replaceText(value: string, oldLabel: string, newLabel: string) {
    if (value === oldLabel) return newLabel
    if (!value.includes('/')) return value
    return value
      .split('/')
      .map((part) => (part.trim() === oldLabel ? newLabel : part.trim()))
      .join('/')
  }

  function cascadeRename(fieldId: string, oldLabel: string, newLabel: string) {
    const crm = useCrmDataStore()
    if (fieldId === 'customer-brand') {
      crm.vehicles.forEach((row) => { row.brand = replaceText(row.brand, oldLabel, newLabel) })
      crm.fullServiceOrders.forEach((row) => { row.brand = replaceText(row.brand, oldLabel, newLabel) })
      crm.repairOrders.forEach((row) => { row.brand = replaceText(row.brand, oldLabel, newLabel) })
    }
    if (fieldId === 'customer-owner-type') {
      crm.vehicles.forEach((row) => {
        if (row.ownerType) row.ownerType = replaceText(row.ownerType, oldLabel, newLabel)
      })
    }
    if (fieldId === 'repair-type') {
      crm.fullServiceOrders.forEach((row) => { row.repairType = replaceText(row.repairType, oldLabel, newLabel) })
      crm.repairOrders.forEach((row) => { row.repairType = replaceText(row.repairType, oldLabel, newLabel) })
    }
    if (fieldId === 'repair-settle') {
      crm.fullServiceOrders.forEach((row) => { row.settleObject = replaceText(row.settleObject, oldLabel, newLabel) })
    }
    if (fieldId === 'solicitation-category' || fieldId === 'solicitation-feedback' || fieldId === 'solicitation-tag') {
      useSolicitationStore().leads.forEach((row) => {
        if (fieldId === 'solicitation-category') row.category = replaceText(row.category, oldLabel, newLabel)
        if (fieldId === 'solicitation-feedback') row.feedbackType = replaceText(row.feedbackType, oldLabel, newLabel)
        if (fieldId === 'solicitation-tag') row.tags = row.tags.map((tag) => replaceText(tag, oldLabel, newLabel))
      })
    }
    if (fieldId === 'renewal-type' || fieldId === 'renewal-feedback') {
      useRenewalStore().leads.forEach((row) => {
        if (fieldId === 'renewal-type') row.renewalType = replaceText(row.renewalType, oldLabel, newLabel)
        if (fieldId === 'renewal-feedback') row.feedbackType = replaceText(row.feedbackType, oldLabel, newLabel)
      })
    }
    if (fieldId === 'accident-feedback') {
      useAccidentStore().leads.forEach((row) => {
        row.followResult = replaceText(row.followResult, oldLabel, newLabel)
      })
    }
    if (fieldId === 'callback-pre-contact' || fieldId === 'callback-after-contact' || fieldId === 'callback-exception' || fieldId === 'callback-verify') {
      useCallbackStore().tasks.forEach((row) => {
        if (fieldId === 'callback-pre-contact' || fieldId === 'callback-after-contact') {
          row.lastContactResult = replaceText(row.lastContactResult, oldLabel, newLabel)
        }
        if (fieldId === 'callback-exception') row.exceptionType = replaceText(row.exceptionType, oldLabel, newLabel)
        row.logs.forEach((log) => {
          if (fieldId === 'callback-pre-contact' || fieldId === 'callback-after-contact') {
            log.contactResult = replaceText(log.contactResult, oldLabel, newLabel)
          }
          if (fieldId === 'callback-exception') log.exceptionType = replaceText(log.exceptionType, oldLabel, newLabel)
          if (fieldId === 'callback-verify') log.verifyResult = replaceText(log.verifyResult, oldLabel, newLabel)
        })
      })
    }
    if (fieldId === 'complaint-source' || fieldId === 'complaint-type' || fieldId === 'complaint-level') {
      useComplaintStore().cases.forEach((row) => {
        if (fieldId === 'complaint-source') row.feedbackSource = replaceText(row.feedbackSource, oldLabel, newLabel)
        if (fieldId === 'complaint-type') row.complaintType = replaceText(row.complaintType, oldLabel, newLabel)
        if (fieldId === 'complaint-level') row.complaintLevel = replaceText(row.complaintLevel, oldLabel, newLabel)
      })
    }
  }

  function enabledOptions(id: string) {
    return (findField(id)?.options || [])
      .filter((item) => item.status === '启用')
      .slice()
      .sort((a, b) => a.sort - b.sort)
      .map((item) => item.label)
  }

  function resort(field: DictField) {
    field.options
      .slice()
      .sort((a, b) => a.sort - b.sort)
      .forEach((item, index) => {
        item.sort = index + 1
      })
  }

  function addOption(fieldId: string, label: string, operator: string) {
    const field = findField(fieldId)
    const name = label.trim()
    if (!field) return { ok: false, message: '字段不存在' }
    if (field.locked) return { ok: false, message: '系统状态不能新增选项' }
    if (!name) return { ok: false, message: '请填写选项名称' }
    if (field.options.some((item) => item.label === name)) return { ok: false, message: '选项已存在' }
    field.options.push({
      id: `${field.id}-${Date.now().toString().slice(-6)}`,
      code: name,
      label: name,
      sort: field.options.length + 1,
      status: '启用'
    })
    useRbacStore().auditLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-6)}`,
      time: new Date().toISOString().slice(0, 16).replace('T', ' '),
      operator,
      actionType: '字典变更',
      targetName: `${field.module} · ${field.name}`,
      detail: `新增选项「${name}」`
    })
    return { ok: true, message: `已新增「${name}」` }
  }

  function renameOption(fieldId: string, optionId: string, label: string, operator: string) {
    const field = findField(fieldId)
    const option = field?.options.find((item) => item.id === optionId)
    const name = label.trim()
    if (!field || !option) return { ok: false, message: '选项不存在' }
    if (field.locked) return { ok: false, message: '系统状态不能重命名' }
    if (!name) return { ok: false, message: '请填写选项名称' }
    if (field.options.some((item) => item.id !== optionId && item.label === name)) {
      return { ok: false, message: '选项已存在' }
    }
    const old = option.label
    option.label = name
    cascadeRename(fieldId, old, name)
    useRbacStore().auditLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-6)}`,
      time: new Date().toISOString().slice(0, 16).replace('T', ' '),
      operator,
      actionType: '字典变更',
      targetName: `${field.module} · ${field.name}`,
      detail: `将「${old}」重命名为「${name}」`
    })
    return { ok: true, message: '已重命名' }
  }

  function moveOption(fieldId: string, optionId: string, direction: -1 | 1, operator: string) {
    const field = findField(fieldId)
    if (!field) return { ok: false, message: '字段不存在' }
    if (field.locked) return { ok: false, message: '系统状态不能调整顺序' }
    const ordered = field.options.slice().sort((a, b) => a.sort - b.sort)
    const index = ordered.findIndex((item) => item.id === optionId)
    const target = index + direction
    if (index < 0 || target < 0 || target >= ordered.length) return { ok: false, message: '已经到边界' }
    const current = ordered[index]
    const swap = ordered[target]
    const sort = current.sort
    current.sort = swap.sort
    swap.sort = sort
    resort(field)
    useRbacStore().auditLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-6)}`,
      time: new Date().toISOString().slice(0, 16).replace('T', ' '),
      operator,
      actionType: '字典变更',
      targetName: `${field.module} · ${field.name}`,
      detail: `调整「${current.label}」顺序`
    })
    return { ok: true, message: '已调整顺序' }
  }

  function setOptionStatus(fieldId: string, optionId: string, status: DictOption['status'], operator: string) {
    const field = findField(fieldId)
    const option = field?.options.find((item) => item.id === optionId)
    if (!field || !option) return { ok: false, message: '选项不存在' }
    if (field.locked) return { ok: false, message: '系统状态不能停用' }
    option.status = status
    useRbacStore().auditLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-6)}`,
      time: new Date().toISOString().slice(0, 16).replace('T', ' '),
      operator,
      actionType: '字典变更',
      targetName: `${field.module} · ${field.name}`,
      detail: `${status === '停用' ? '停用' : '启用'}选项「${option.label}」`
    })
    return { ok: true, message: `已${status}「${option.label}」` }
  }

  return {
    fields,
    findField,
    enabledOptions,
    optionCode,
    addOption,
    renameOption,
    moveOption,
    setOptionStatus
  }
})
