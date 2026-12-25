<template>
  <div class="page workbench">
    <el-alert
      v-if="wb.isReviewMode"
      type="warning"
      :closable="false"
      show-icon
      title="当前是评审视角，待办按员工姓名匹配。请用已启用员工账号登录，查看本人真实任务。"
    />

    <div class="metric-grid">
      <article v-for="card in metricCards" :key="card.label" class="metric-card">
        <span class="metric-label">{{ card.label }}</span>
        <strong class="metric-value" :class="{ muted: card.value === '未接入' }">{{ card.value }}</strong>
        <span class="metric-note">{{ card.note }}</span>
      </article>
    </div>

    <div class="main-grid" :class="{ single: !showImportPanel }">
    <section class="section-card task-panel">
      <div class="section-head">
        <h2>跟进任务</h2>
        <label v-if="wb.canSeeTeam" class="self-toggle">
          <span>只看自己</span>
          <el-switch v-model="onlySelf" />
        </label>
      </div>
      <div class="chip-row">
        <button
          v-for="chip in taskChips"
          :key="chip.key"
          class="chip"
          :class="{ active: bucketFilter === chip.key }"
          @click="selectBucket(chip.key)"
        >
          {{ chip.label }} {{ chip.value }}
        </button>
      </div>
      <div v-if="filteredTasks.length" class="task-list">
        <div class="task-head">
          <span>客户</span>
          <span>业务</span>
          <span>状态</span>
          <span>计划时间</span>
          <span></span>
        </div>
        <div class="task-body">
          <button v-for="row in filteredTasks" :key="row.module + row.id" class="task-row" @click="openTask(row)">
            <span class="task-customer">{{ row.customer }}</span>
            <span>{{ row.module }}</span>
            <span><em class="status" :class="statusClass(row)">{{ row.status }}</em></span>
            <span :class="{ overdue: row.bucket === '已超期' }">{{ planText(row) }}</span>
            <span class="text-action">{{ row.bucket === '今日已完成' ? '查看' : '去处理' }}</span>
          </button>
        </div>
      </div>
      <div v-else class="empty-block">
        <strong>当前没有任务</strong>
        <p>「{{ chipLabel }}」下暂无跟进任务。</p>
      </div>
    </section>

    <section v-if="showImportPanel" class="section-card import-panel">
      <div class="section-head">
        <h2>导入待核</h2>
        <span class="subtle">{{ importPendingTotal }} 条待核</span>
      </div>
      <div class="import-list">
        <div class="import-head">
          <span>业务</span>
          <span>批次</span>
          <span>待核</span>
          <span></span>
        </div>
        <button v-for="row in importGroups" :key="row.key" class="import-row" @click="openImportGroup(row)">
          <span>{{ row.module }}</span>
          <span>{{ row.batches }}</span>
          <span>{{ row.pending }}</span>
          <span class="text-action">去核对</span>
        </button>
      </div>
    </section>
    </div>

    <div class="bottom-grid" :class="{ single: !auth.canVisit('/complaint') }">
      <section class="section-card">
        <div class="section-head">
          <h2>今日预约</h2>
          <span class="subtle">未接入</span>
        </div>
        <div class="empty-block compact top">
          <strong>预约数据未接入</strong>
          <p>当前没有可用的到店预约日期，接入后会显示在这里。</p>
        </div>
      </section>

      <section v-if="auth.canVisit('/complaint')" class="section-card">
        <div class="section-head">
          <h2>未闭环投诉</h2>
          <button class="text-action" @click="router.push('/complaint')">查看全部</button>
        </div>
        <div v-if="openComplaints.length" class="complaint-list">
          <div class="complaint-head">
            <span>客户</span>
            <span>状态</span>
          </div>
          <button v-for="row in openComplaints" :key="row.id" class="complaint-row" @click="openTask(row)">
            <span>{{ row.customer }}</span>
            <span><em class="status wait">{{ row.status }}</em></span>
          </button>
        </div>
        <div v-else class="empty-block compact top">
          <strong>当前没有未闭环投诉</strong>
          <p>授权范围内的客诉都已闭环，或还没有客诉记录。</p>
        </div>
      </section>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useWorkbenchStore, type WorkbenchBucket, type WorkbenchTask } from '@/stores/workbench'

const router = useRouter()
const auth = useAuthStore()
const wb = useWorkbenchStore()

const onlySelf = ref(false)
const bucketFilter = ref<WorkbenchBucket>('今日待办')

const scopedTasks = computed(() => {
  const name = auth.userName
  return wb.allTasks.filter((task) => {
    if (!wb.canSeeTeam || onlySelf.value) return task.owner === name
    return true
  })
})

const todayTodo = computed(() => scopedTasks.value.filter((t) => t.bucket === '今日待办').length)
const overdueCount = computed(() => scopedTasks.value.filter((t) => t.bucket === '已超期').length)
const undoneCount = computed(() => scopedTasks.value.filter((t) => t.bucket === '未到期').length)
const doneToday = computed(() => scopedTasks.value.filter((t) => t.bucket === '今日已完成').length)
const shouldHandle = computed(() => todayTodo.value + overdueCount.value + doneToday.value)
const finishRate = computed(() => (shouldHandle.value ? Math.round((doneToday.value / shouldHandle.value) * 100) : 0))
const openComplaints = computed(() =>
  scopedTasks.value.filter((t) => t.module === '客诉' && t.bucket !== '今日已完成')
)

const metricCards = computed(() => [
  { label: '今日待办任务', value: String(todayTodo.value), note: '计划日为今天' },
  { label: '今日到店预约', value: '未接入', note: '待到店' },
  {
    label: '在途客诉',
    value: auth.canVisit('/complaint') ? String(openComplaints.value.length) : '未接入',
    note: '未闭环'
  },
  { label: '今日完成率', value: `${finishRate.value}%`, note: `今日完成 ${doneToday.value} / 应处理 ${shouldHandle.value}` }
])

const taskChips = computed(() => [
  { key: '今日待办' as const, label: '今日待办', value: todayTodo.value },
  { key: '已超期' as const, label: '已超期', value: overdueCount.value },
  { key: '未到期' as const, label: '未到期', value: undoneCount.value },
  { key: '今日已完成' as const, label: '已完成', value: doneToday.value }
])

const importGroups = computed(() => {
  const groups = new Map<string, { key: string; module: string; path: string; query: Record<string, string>; batches: number; pending: number }>()
  for (const alert of wb.importAlerts) {
    const key = `${alert.module}|${alert.path}|${alert.query.tab || ''}`
    const current = groups.get(key)
    if (current) {
      current.batches += 1
      current.pending += alert.pending
    } else {
      groups.set(key, {
        key,
        module: alert.module,
        path: alert.path,
        query: alert.query,
        batches: 1,
        pending: alert.pending
      })
    }
  }
  return [...groups.values()]
})
const importPendingTotal = computed(() => importGroups.value.reduce((sum, row) => sum + row.pending, 0))
const showImportPanel = computed(() => wb.canShowImport && importGroups.value.length > 0)

const filteredTasks = computed(() => scopedTasks.value.filter((task) => task.bucket === bucketFilter.value))
const chipLabel = computed(() => taskChips.value.find((chip) => chip.key === bucketFilter.value)?.label || '今日待办')

function selectBucket(bucket: WorkbenchBucket) {
  bucketFilter.value = bucket
}

function planText(row: WorkbenchTask) {
  if (row.bucket === '今日已完成') return row.doneAt || '今日'
  return row.planAt || '未排期'
}

function statusClass(row: WorkbenchTask) {
  if (row.bucket === '已超期') return 'danger'
  if (row.bucket === '今日已完成') return 'good'
  return 'wait'
}

function openTask(row: WorkbenchTask) {
  router.push({ path: row.path, query: { id: row.id } })
}

function openImportGroup(row: { path: string; query: Record<string, string> }) {
  router.push({ path: row.path, query: row.query })
}
</script>

<style scoped>
.workbench {
  gap: 14px;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.metric-card {
  background: var(--cd-card);
  border: 1px solid var(--cd-border);
  border-radius: var(--cd-radius);
  box-shadow: var(--cd-shadow-sm);
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.metric-label,
.metric-note {
  color: var(--cd-muted);
  font-size: 12px;
}

.metric-value {
  font-size: 28px;
  line-height: 1.15;
  font-weight: 650;
  color: #215ed4;
}

.metric-value.muted {
  font-size: 20px;
  color: var(--cd-muted);
}

.self-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--cd-muted);
  font-size: 12px;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 18px 0;
}

.chip {
  border: 1px solid var(--cd-border);
  background: #fff;
  color: var(--cd-muted);
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
}

.chip.active {
  border-color: #c9dbff;
  background: var(--cd-tint);
  color: #1d5bd6;
  font-weight: 600;
}

.task-list,
.complaint-list {
  padding: 8px 0 4px;
}

.task-head,
.task-row,
.complaint-head,
.complaint-row {
  display: grid;
  align-items: center;
  gap: 12px;
  padding: 10px 18px;
}

.task-head,
.complaint-head {
  color: var(--cd-muted);
  font-size: 12px;
}

.main-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(280px, 0.9fr);
  gap: 12px;
  align-items: stretch;
}

.main-grid.single {
  grid-template-columns: 1fr;
}

.task-panel,
.import-panel {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.complaint-list {
  padding: 8px 0 4px;
}

.task-list {
  display: flex;
  flex-direction: column;
  max-height: 420px;
  min-height: 0;
}

.task-head {
  flex: none;
  background: #fff;
  border-bottom: 1px solid var(--cd-border-subtle);
}

.task-body {
  overflow: auto;
  min-height: 0;
}

.task-head,
.task-row {
  grid-template-columns: minmax(0, 1.4fr) 64px 88px 88px 64px;
}

.task-head span:last-child,
.task-row span:last-child,
.import-head span:last-child,
.import-row span:last-child {
  text-align: right;
}

.complaint-head,
.complaint-row {
  grid-template-columns: minmax(0, 1fr) 120px;
}

.task-row,
.complaint-row {
  width: 100%;
  text-align: left;
  border-top: 1px solid var(--cd-border-subtle);
}

.task-row:hover,
.complaint-row:hover {
  background: #f8fbff;
}

.task-customer {
  font-weight: 550;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.empty-block {
  min-height: 220px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: var(--cd-muted);
  text-align: center;
  padding: 24px 18px;
}

.empty-block.compact {
  min-height: 0;
}

.empty-block.top {
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
  padding: 16px 18px 18px;
}

.empty-block strong {
  color: var(--cd-text);
  font-size: 14px;
}

.empty-block p {
  font-size: 12px;
}

.bottom-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.bottom-grid.single {
  grid-template-columns: 1fr;
}

.import-list {
  padding: 8px 0 4px;
}

.import-head,
.import-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 48px 48px 64px;
  align-items: center;
  gap: 12px;
  padding: 10px 18px;
}

.import-head {
  color: var(--cd-muted);
  font-size: 12px;
}

.import-row {
  width: 100%;
  text-align: left;
  border-top: 1px solid var(--cd-border-subtle);
}

.import-row:hover {
  background: #f8fbff;
}

.overdue {
  color: #dc2626;
}

.status {
  font-style: normal;
}

@media (max-width: 865px) {
  .metric-grid,
  .main-grid,
  .bottom-grid {
    grid-template-columns: 1fr;
  }

  .task-head,
  .task-row {
    grid-template-columns: minmax(0, 1fr) 64px 72px;
  }

  .task-head span:nth-child(4),
  .task-row span:nth-child(4),
  .task-head span:nth-child(5),
  .task-row span:nth-child(5) {
    display: none;
  }
}
</style>
