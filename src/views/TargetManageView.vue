<template>
  <div class="page">
    <div class="page-header">
      <div class="title-block">
        <h1 class="page-title">目标维护</h1>
        <span class="subtle desktop-only">按门店设定本期经营指标值。保存后，经营总览按售后产值目标计算达成</span>
      </div>
      <span class="subtle">统计周期 · 2026 年 12 月</span>
    </div>

    <section class="section-card">
      <div class="toolbar">
        <el-select v-model="storeId" clearable placeholder="全部门店" class="store-select" aria-label="选择门店">
          <el-option v-for="item in auth.authorizedStores" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
        <el-button @click="storeId = ''">重置</el-button>
      </div>

      <el-table :data="tableRows" border empty-text="当前范围内没有可维护的门店">
        <el-table-column prop="name" label="门店" min-width="120" />
        <el-table-column prop="brandName" label="品牌" min-width="110" />
        <el-table-column label="售后产值（万元）" min-width="150">
          <template #default="{ row }">
            <el-input-number
              v-if="canEdit"
              v-model="row.draft.output"
              :min="0"
              :precision="1"
              :controls="false"
              :value-on-clear="null"
              placeholder="未设定"
            />
            <span v-else>{{ display(row.draft.output) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="进厂台次" min-width="130">
          <template #default="{ row }">
            <el-input-number
              v-if="canEdit"
              v-model="row.draft.intake"
              :min="0"
              :precision="0"
              :controls="false"
              :value-on-clear="null"
              placeholder="未设定"
            />
            <span v-else>{{ display(row.draft.intake) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="招揽到店率（%）" min-width="150">
          <template #default="{ row }">
            <el-input-number
              v-if="canEdit"
              v-model="row.draft.solicitationRate"
              :min="0"
              :max="100"
              :precision="1"
              :controls="false"
              :value-on-clear="null"
              placeholder="未设定"
            />
            <span v-else>{{ display(row.draft.solicitationRate) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="续保率（%）" min-width="130">
          <template #default="{ row }">
            <el-input-number
              v-if="canEdit"
              v-model="row.draft.renewalRate"
              :min="0"
              :max="100"
              :precision="1"
              :controls="false"
              :value-on-clear="null"
              placeholder="未设定"
            />
            <span v-else>{{ display(row.draft.renewalRate) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="canEdit" label="操作" width="100" align="right">
          <template #default="{ row }">
            <div class="row-actions">
              <el-button size="small" type="primary" plain @click="saveRow(row)">保存</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <p class="footer-note">进厂台次、招揽到店率和续保率尚未配置目标，可在此补录。未设定的指标不参与达成计算。</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { useTargetStore, type StoreTarget } from '@/stores/target'

const auth = useAuthStore()
const target = useTargetStore()
const storeId = ref('')
const canEdit = computed(() => auth.currentRole.canEditTarget)
const drafts = reactive<Record<string, Pick<StoreTarget, 'output' | 'intake' | 'solicitationRate' | 'renewalRate'>>>({})

function syncDrafts() {
  for (const store of auth.authorizedStores) {
    const row = target.find(store.id)
    drafts[store.id] = {
      output: row?.output ?? null,
      intake: row?.intake ?? null,
      solicitationRate: row?.solicitationRate ?? null,
      renewalRate: row?.renewalRate ?? null
    }
  }
}

watch(() => auth.authorizedStores.map((item) => item.id).join(','), syncDrafts, { immediate: true })

const tableRows = computed(() =>
  auth.authorizedStores
    .filter((store) => !storeId.value || store.id === storeId.value)
    .map((store) => ({
      id: store.id,
      name: store.name,
      brandName: store.brandName,
      draft: drafts[store.id]
    }))
)

function display(value: number | null | undefined) {
  return value === null || value === undefined ? '未设定' : String(value)
}

function saveRow(row: { id: string; draft: Pick<StoreTarget, 'output' | 'intake' | 'solicitationRate' | 'renewalRate'> }) {
  const res = target.save(row.id, row.draft, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  ElMessage.success(res.message)
}
</script>

<style scoped>
.title-block { display: flex; align-items: baseline; gap: 10px; }
.store-select { width: 180px; }
.footer-note { margin: 12px 0 0; color: var(--cd-muted); font-size: 12px; }
:deep(.el-input-number) { width: 100%; }
</style>
