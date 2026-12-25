<template>
  <div class="page">
    <div class="page-header">
      <div class="title-block">
        <h1 class="page-title">组织架构</h1>
        <span class="subtle desktop-only">门店、团队与品牌主数据，以及权限变更记录</span>
      </div>
    </div>

    <section class="section-card">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="组织" name="orgs">
          <div class="toolbar">
            <el-input v-model.trim="orgKeyword" class="query" clearable prefix-icon="Search" placeholder="搜索组织名称、编号或品牌" />
            <el-checkbox v-model="orgPendingOnly">仅看待确认</el-checkbox>
            <el-button @click="orgKeyword = ''; orgPendingOnly = false">重置</el-button>
          </div>
          <el-table :data="filteredOrgs" border class="plain-table">
            <el-table-column prop="orgCode" label="编号" width="110" />
            <el-table-column prop="name" label="组织" min-width="130" />
            <el-table-column prop="orgType" label="类型" width="80" />
            <el-table-column prop="brandNames" label="品牌" min-width="140" show-overflow-tooltip />
            <el-table-column label="人数" width="80" align="right">
              <template #default="{ row }">{{ orgStaffCount(row.id) }}</template>
            </el-table-column>
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="row.pendingConfirm ? 'warning' : 'success'">
                  {{ row.pendingConfirm ? '待确认' : '正常' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="pendingNote" label="说明" min-width="240" show-overflow-tooltip />
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="品牌" name="brands">
          <el-table :data="rbac.brands" border class="plain-table">
            <el-table-column prop="brandCode" label="编号" width="110" />
            <el-table-column prop="name" label="品牌" width="120" />
            <el-table-column label="门店" min-width="280" show-overflow-tooltip>
              <template #default="{ row }">{{ brandStoreNames(row.id) }}</template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="90" />
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="操作日志" name="logs">
          <div class="toolbar">
            <el-input v-model.trim="logKeyword" class="query" clearable prefix-icon="Search" placeholder="搜索操作人、对象或详情" />
            <el-select v-model="logTypeFilter" clearable placeholder="操作类型">
              <el-option v-for="t in LOG_TYPES" :key="t" :label="t" :value="t" />
            </el-select>
            <el-button @click="logKeyword = logTypeFilter = ''">重置</el-button>
          </div>
          <el-table :data="filteredLogs" border class="plain-table" empty-text="暂无操作记录">
            <el-table-column prop="time" label="时间" width="150" />
            <el-table-column prop="operator" label="操作人" width="110" />
            <el-table-column prop="actionType" label="类型" width="120" />
            <el-table-column prop="targetName" label="对象" width="160" show-overflow-tooltip />
            <el-table-column prop="detail" label="详情" min-width="280" show-overflow-tooltip />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRbacStore } from '@/stores/rbac'

const rbac = useRbacStore()
const activeTab = ref('orgs')
const orgKeyword = ref('')
const orgPendingOnly = ref(false)
const logKeyword = ref('')
const logTypeFilter = ref('')
const LOG_TYPES = ['开通启用', '新增账号', '身份绑定', '分配授权', '撤销授权', '角色权限变更', '停用交接', '重置密码']

const filteredOrgs = computed(() => {
  const q = orgKeyword.value.toLowerCase()
  return rbac.orgs.filter((o) => {
    if (orgPendingOnly.value && !o.pendingConfirm) return false
    if (!q) return true
    return [o.orgCode, o.name, o.rawName, o.brandNames, o.pendingNote].join(' ').toLowerCase().includes(q)
  })
})

const filteredLogs = computed(() => {
  const q = logKeyword.value.toLowerCase()
  return rbac.auditLogs.filter((l) => {
    if (logTypeFilter.value && l.actionType !== logTypeFilter.value) return false
    if (!q) return true
    return [l.operator, l.targetName, l.detail, l.actionType].join(' ').toLowerCase().includes(q)
  })
})

function orgStaffCount(orgId: string) {
  let count = 0
  for (const acc of rbac.accounts) {
    if (acc.isBuiltInAdmin) continue
    count += acc.appointments.filter((a) => a.orgId === orgId).length
  }
  return count
}

function brandStoreNames(brandId: string) {
  return rbac.orgs
    .filter((o) => o.orgType === '门店' && o.brandIds.includes(brandId))
    .map((o) => o.name)
    .join('、') || '—'
}
</script>

<style scoped>
.title-block { display: flex; align-items: baseline; gap: 10px; }
.plain-table { width: 100%; }
.plain-table :deep(th .cell),
.plain-table :deep(td .cell) { white-space: nowrap; }
.section-card :deep(.el-tab-pane) { padding-bottom: 8px; }
</style>
