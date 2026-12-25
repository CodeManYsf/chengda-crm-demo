<template>
  <div class="page">
    <div class="page-header">
      <div class="title-block">
        <h1 class="page-title">品牌管理</h1>
        <span class="subtle desktop-only">代理品牌、门店与团队归属，待确认项保留原说明</span>
      </div>
      <el-button v-if="activeTab === 'brands'" type="primary" icon="Plus" @click="openCreate">新增品牌</el-button>
    </div>

    <section class="section-card">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="品牌" name="brands">
          <el-table :data="rbac.brands" border class="plain-table">
            <el-table-column prop="brandCode" label="编号" width="110" />
            <el-table-column prop="name" label="品牌" width="120" />
            <el-table-column label="门店" min-width="280" show-overflow-tooltip>
              <template #default="{ row }">{{ brandStoreNames(row.id) }}</template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="90" />
            <el-table-column label="操作" width="200" align="right">
              <template #default="{ row }">
                <div class="row-actions">
                  <el-button size="small" type="primary" plain @click="openBrandStores(row.id)">查看门店</el-button>
                  <el-button
                    size="small"
                    :type="row.status === '启用' ? 'danger' : 'primary'"
                    plain
                    @click="toggleBrand(row.id, row.status)"
                  >
                    {{ row.status === '启用' ? '停用' : '启用' }}
                  </el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="组织" name="orgs">
          <div class="toolbar">
            <el-input v-model.trim="orgKeyword" class="query" clearable placeholder="搜索组织名称、编号或品牌" />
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
            <el-table-column label="操作" width="100" align="right">
              <template #default="{ row }">
                <div class="row-actions">
                  <el-button size="small" @click="openOrg(row)">查看</el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </section>

    <el-dialog v-model="createVisible" title="新增品牌" width="420px" align-center>
      <el-form label-width="80px">
        <el-form-item label="品牌名称" required>
          <el-input v-model.trim="createName" maxlength="20" placeholder="请输入品牌名称" @keyup.enter="submitCreate" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" :disabled="!createName" @click="submitCreate">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" :title="detailTitle" width="520px" align-center>
      <el-descriptions v-if="detailOrg" :column="1" border>
        <el-descriptions-item label="编号">{{ detailOrg.orgCode }}</el-descriptions-item>
        <el-descriptions-item label="组织">{{ detailOrg.name }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ detailOrg.orgType }}</el-descriptions-item>
        <el-descriptions-item label="品牌">{{ detailOrg.brandNames || '—' }}</el-descriptions-item>
        <el-descriptions-item label="人数">{{ orgStaffCount(detailOrg.id) }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ detailOrg.pendingConfirm ? '待确认' : '正常' }}</el-descriptions-item>
        <el-descriptions-item label="说明">{{ detailOrg.pendingNote || '—' }}</el-descriptions-item>
      </el-descriptions>
      <el-table v-else :data="brandStores" border>
        <el-table-column prop="orgCode" label="编号" width="110" />
        <el-table-column prop="name" label="门店" min-width="140" />
        <el-table-column prop="brandNames" label="品牌" min-width="140" />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">{{ row.pendingConfirm ? '待确认' : '正常' }}</template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useRbacStore } from '@/stores/rbac'
import { useAuthStore } from '@/stores/auth'
import { useDictStore } from '@/stores/dict'
import type { OrgUnitRecord } from '@/mock/rbac'

const rbac = useRbacStore()
const auth = useAuthStore()
const dict = useDictStore()
const activeTab = ref('brands')
const createVisible = ref(false)
const createName = ref('')
const orgKeyword = ref('')
const orgPendingOnly = ref(false)
const detailVisible = ref(false)
const detailTitle = ref('')
const detailOrg = ref<OrgUnitRecord | null>(null)
const brandStores = ref<OrgUnitRecord[]>([])

const filteredOrgs = computed(() => {
  const q = orgKeyword.value.toLowerCase()
  return rbac.orgs.filter((o) => {
    if (orgPendingOnly.value && !o.pendingConfirm) return false
    if (!q) return true
    return [o.orgCode, o.name, o.rawName, o.brandNames, o.pendingNote].join(' ').toLowerCase().includes(q)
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

function openBrandStores(brandId: string) {
  const brand = rbac.brands.find((b) => b.id === brandId)
  detailOrg.value = null
  brandStores.value = rbac.orgs.filter((o) => o.orgType === '门店' && o.brandIds.includes(brandId))
  detailTitle.value = `${brand?.name || '品牌'} · 下属门店`
  detailVisible.value = true
}

function openCreate() {
  createName.value = ''
  createVisible.value = true
}

function submitCreate() {
  const res = rbac.addBrand(createName.value, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  const brandField = dict.findField('customer-brand')
  if (res.brand && brandField && !brandField.options.some((item) => item.label === res.brand!.name)) {
    dict.addOption('customer-brand', res.brand.name, auth.userName)
  }
  createVisible.value = false
  ElMessage.success(res.message)
}

function toggleBrand(brandId: string, status: '启用' | '停用') {
  const res = rbac.setBrandStatus(brandId, status === '启用' ? '停用' : '启用', auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  ElMessage.success(res.message)
}

function openOrg(row: OrgUnitRecord) {
  detailOrg.value = row
  brandStores.value = []
  detailTitle.value = row.name
  detailVisible.value = true
}
</script>

<style scoped>
.title-block { display: flex; align-items: baseline; gap: 10px; }
.plain-table { width: 100%; }
.plain-table :deep(th .cell),
.plain-table :deep(td .cell) { white-space: nowrap; }
.section-card :deep(.el-tab-pane) { padding-bottom: 8px; }
</style>
