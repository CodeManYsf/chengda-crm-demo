<template>
  <div class="page" v-if="menu">
    <div class="page-header">
      <div class="inline">
        <h1 class="page-title">{{ menu.title }}</h1>
        <span class="subtle desktop-only">{{ updated }}</span>
      </div>
      <el-button v-if="batches.length && tab !== 'batches'" icon="Files" @click="tab = 'batches'">
        查看导入批次
      </el-button>
    </div>

    <section v-if="subject" class="section-card">
      <el-tabs v-model="tab">
        <el-tab-pane :label="isOrder ? '工单查询' : '记录查询'" name="records">
          <div class="toolbar">
            <el-input
              v-model.trim="query"
              class="query"
              clearable
              prefix-icon="Search"
              aria-label="搜索记录"
              :placeholder="isOrder ? '工单号、车牌号或 VIN' : '输入编号、车牌或关键词'"
            />
            <el-select v-model="state" clearable placeholder="全部状态" aria-label="状态筛选">
              <el-option v-for="status in statuses" :key="status" :value="status" :label="status" />
            </el-select>
            <el-button @click="query = state = ''">重置</el-button>
          </div>
          <BusinessTable :order="isOrder" :subject="subject" :rows="filtered" @open="detail = $event" />
          <div class="footer-note">共 {{ filtered.length }} 条记录 · {{ auth.currentRole.scopeLabel }}</div>
        </el-tab-pane>

        <el-tab-pane v-if="batches.length" label="导入批次" name="batches">
          <el-table :data="batches">
            <el-table-column prop="file" label="文件名称" min-width="160" />
            <el-table-column v-if="!mobile" prop="time" label="导入时间" width="160" />
            <el-table-column prop="reason" label="异常说明" min-width="180" />
            <el-table-column label="操作" width="90" align="right">
              <template #default="{ row }">
                <div class="row-actions">
                  <el-button size="small" type="primary" plain @click="detail = issueDetail(row)">核对</el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
          <div class="footer-note">点击行尾「核对」可查看当前批次异常明细</div>
        </el-tab-pane>
      </el-tabs>
    </section>

    <section v-else class="section-card">
      <div class="section-head">
        <h2>{{ auth.currentRole.defaultOrg.displayName }}</h2>
        <span class="subtle">{{ updated }}</span>
      </div>
      <el-empty :description="preview" />
      <div class="footer-note">{{ auth.currentRole.scopeLabel }}</div>
    </section>

    <RecordDrawer :record="detail" @close="detail = undefined" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useBusiness, updated, type BusinessRow } from '@/mock/business'
import type { RecordDetail } from '@/types/crm'
import BusinessTable from '@/layout/BusinessTable.vue'
import RecordDrawer from '@/layout/RecordDrawer.vue'
import { useViewport } from '@/layout/useViewport'

const auth = useAuthStore()
const route = useRoute()
const { mobile } = useViewport()
const { orders, complaints, alerts, issueDetail } = useBusiness()
const menu = computed(() => auth.visibleMenus.find((m) => m.path === route.path))
const key = String(route.meta.key)
const isOrder = key === 'repair'
const batches = computed(() => alerts.value.filter((a) => a.path === route.path))
const tab = ref(route.query.tab === 'batches' && batches.value.length ? 'batches' : 'records')
const detail = ref<RecordDetail>()
const query = ref('')
const state = ref('')

const subjects: Record<string, string> = {
  repair: '维修类型',
  customer: '车主',
  complaint: '诉求摘要',
  solicitation: '招揽项目',
  renewal: '保险到期日',
  callback: '回访类型',
  accident: '线索来源'
}
const subject = subjects[key]

const notices: Record<string, string> = {
  saOrder: '仅全能修门店服务顾问可开立全能修维修工单',
  target: '暂无已配置的目标与预警阈值数据',
  aftersales: '暂无机电与钣喷分类产值数据',
  warfare: '暂无招揽与续保战力统计数据',
  service: '暂无回访与客诉统计数据',
  accidentDash: '当前门店暂未接入事故线索和保司送修数据',
  aiChat: '暂未启用经营分析问答服务',
  aiCall: '暂无已授权的回访或客诉录音'
}
const preview = notices[key] || '暂无可展示的数据'

const rows = computed<BusinessRow[]>(() => {
  if (isOrder) return orders.value
  if (key === 'complaint') return complaints.value
  if (key === 'customer')
    return orders.value.map((o) => ({
      id: o.id,
      plate: o.plate,
      subject: String(o.detail.fields.车主),
      status: '已核实',
      time: o.time,
      detail: {
        title: '车主车辆详情',
        fields: {
          车牌号: o.plate,
          VIN: o.detail.fields.VIN,
          车型: o.detail.fields.车型,
          车主: o.detail.fields.车主,
          送修人: o.detail.fields.送修人,
          来源工单: o.id
        },
        note: o.detail.note
      }
    }))
  return []
})

const statuses = computed(() => [...new Set(rows.value.map((row) => row.status))])
const filtered = computed(() =>
  rows.value.filter((row) => {
    if (state.value && row.status !== state.value) return false
    const values = [row.id, row.plate, row.subject, ...Object.values(row.detail.fields)]
    return values.some((value) => String(value ?? '').toLowerCase().includes(query.value.toLowerCase()))
  })
)
</script>
