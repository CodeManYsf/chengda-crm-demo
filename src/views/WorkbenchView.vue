<template>
  <div class="page">
    <div class="page-header">
      <div class="inline"><h1 class="page-title">工作台</h1><span class="subtle desktop-only">{{ updated }}</span></div>
      <div class="inline">
        <el-button v-if="auth.canVisit('/customer')" icon="Van" @click="router.push('/customer')">查车辆</el-button>
        <el-button v-if="auth.currentRole.canImport && auth.canVisit('/repair')" type="primary" icon="Upload"
          @click="router.push('/repair?tab=batches')">维修导入</el-button>
        <el-button v-else-if="auth.canVisit('/solicitation')" type="primary" @click="router.push('/solicitation')">招揽名单</el-button>
      </div>
    </div>
    <MetricStrip v-if="metrics.length" :items="metrics" />
    <section v-if="alerts.length || complaints.length" class="section-card">
      <el-tabs v-model="tab">
        <el-tab-pane v-if="alerts.length" name="alerts">
          <template #label>导入异常 <span class="count">{{ alerts.length }}</span></template>
          <el-table :data="alerts">
            <el-table-column label="来源" :width="mobile ? 77 : 125">
              <template #default="{row}"><span class="inline source"><el-icon><component :is="row.path === '/solicitation' ? 'Picture' : 'Document'" /></el-icon>{{ row.source }}</span></template>
            </el-table-column>
            <el-table-column v-if="!mobile" prop="file" label="文件名称" min-width="192" show-overflow-tooltip />
            <el-table-column prop="reason" label="异常说明" min-width="100" />
            <el-table-column v-if="!mobile" prop="time" label="导入时间" min-width="112" />
            <el-table-column label="操作" align="right" :width="mobile ? 82 : 120">
              <template #default="{row}">
                <button class="text-action" @click="detail = issueDetail(row)">{{ row.path === '/solicitation' ? '核对截图' : '核对原表' }}</button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane v-if="complaints.length" name="complaints">
          <template #label>未闭环客诉 <span class="count">{{ complaints.length }}</span></template>
          <BusinessTable :rows="complaints" subject="诉求摘要" @open="detail = $event" />
        </el-tab-pane>
      </el-tabs>
    </section>
    <section v-if="orders.length" class="section-card">
      <div class="section-head"><h2>最新维修工单</h2><button class="text-action" @click="router.push('/repair')">全部工单 <el-icon><Right /></el-icon></button></div>
      <BusinessTable order :rows="orders.slice(0, 3)" subject="维修类型" @open="detail = $event" />
    </section>
    <section v-else class="section-card">
      <div class="section-head"><h2>我的业务</h2><span class="subtle">{{ auth.currentRole.scopeLabel }}</span></div>
      <div class="toolbar">
        <el-button v-for="m in auth.visibleMenus.filter(m => m.path !== '/workbench')" :key="m.path" :icon="m.icon" @click="router.push(m.path)">{{ m.title }}</el-button>
      </div>
      <el-empty description="暂无本人名下的待核记录" />
    </section>
    <RecordDrawer :record="detail" @close="detail = undefined" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useBusiness, updated } from '@/mock/business'
import type { RecordDetail } from '@/types/crm'
import MetricStrip from '@/layout/MetricStrip.vue'
import BusinessTable from '@/layout/BusinessTable.vue'
import RecordDrawer from '@/layout/RecordDrawer.vue'
import { useViewport } from '@/layout/useViewport'

const router = useRouter()
const auth = useAuthStore()
const { mobile } = useViewport()
const { orders, complaints, alerts, issueDetail } = useBusiness()
const detail = ref<RecordDetail>()
const tab = ref(alerts.value.length ? 'alerts' : 'complaints')
const metrics = computed(() => {
  const items = []
  if (alerts.value.length) items.push({ label: '待核批次', value: alerts.value.length, icon: 'Files',
    note: '共 ' + alerts.value.reduce((total, a) => total + a.count, 0) + ' 处异常' })
  if (complaints.value.length) items.push({ label: '未闭环客诉', value: complaints.value.length,
    icon: 'ChatDotRound', note: complaints.value.filter(c => c.status === '待回复').length + ' 起待回复' })
  if (orders.value.length) items.push({ label: '本月维修工单', value: 918, note: '今日新增 ' + orders.value.length + ' 单', icon: 'Tools' })
  if (orders.value.length && auth.canVisit('/solicitation')) items.push({ label: '本月招揽名单', value: 316, note: '截图录入 48 条', icon: 'Postcard' })
  return items
})
</script>

<style scoped>
.count { margin-left: 7px; border-radius: 5px; font-size: 12px; background: var(--cd-pale); padding: 0 6px; line-height: 19px }
.is-active .count { background: var(--cd-tint) }
.source { gap: 6px; flex-wrap: nowrap }
.source .el-icon { font-size: 16px; width: 26px; height: 26px; border-radius: 5px; background: var(--cd-tint); color: var(--cd-link) }
@media(max-width: 400px) { .source .el-icon { display: none } }
</style>
