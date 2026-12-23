<template>
  <div class="page">
    <!-- ==================== 列表视图 ==================== -->
    <template v-if="mode === 'list'">
      <div class="page-header">
        <div class="inline">
          <h1 class="page-title">车主车辆</h1>
          <span class="subtle desktop-only">{{ updated }}</span>
        </div>
        <div class="header-actions">
          <el-button v-if="auth.currentRole.canExport" icon="Upload" @click="exportCsv">导出</el-button>
          <el-button type="primary" icon="Plus" @click="openCreate">新建车辆</el-button>
        </div>
      </div>

      <section class="section-card">
        <el-tabs v-model="tab">
          <!-- 全部车辆 -->
          <el-tab-pane label="全部车辆" name="all">
            <div class="toolbar">
              <el-input
                v-model.trim="keyword"
                class="query"
                clearable
                prefix-icon="Search"
                aria-label="搜索车主车辆"
                placeholder="VIN 车架号、车牌号、车主姓名或手机号"
              />
              <el-select v-model="storeId" clearable placeholder="服务门店" class="store-select" aria-label="服务门店">
                <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
              </el-select>
              <el-select v-model="brand" clearable placeholder="车辆品牌" aria-label="车辆品牌">
                <el-option v-for="b in brandOptions" :key="b" :label="b" :value="b" />
              </el-select>
              <el-select v-model="relationStatus" clearable placeholder="人车关系状态" aria-label="人车关系状态">
                <el-option label="已核实" value="已核实" />
                <el-option label="待核" value="待核" />
              </el-select>
              <el-button @click="resetFilters">重置</el-button>
            </div>

            <el-table :data="pagedVehicles" row-key="id" empty-text="当前条件下没有车主车辆记录">
              <el-table-column label="VIN 车架号" min-width="174">
                <template #default="{ row }">
                  <button class="text-action mono" @click="openDetail(row)">
                    {{ row.vin || 'VIN 缺失' }}
                  </button>
                </template>
              </el-table-column>
              <el-table-column prop="plate" label="车牌号" min-width="102" />
              <el-table-column v-if="!narrow" label="品牌 / 车系 / 车型" min-width="200" show-overflow-tooltip>
                <template #default="{ row }">
                  {{ [row.brand, row.series, row.model].filter(Boolean).join(' · ') }}
                </template>
              </el-table-column>
              <el-table-column label="车主姓名" min-width="96">
                <template #default="{ row }">{{ row.ownerName || '—' }}</template>
              </el-table-column>
              <el-table-column v-if="!mobile" label="车主电话" min-width="124">
                <template #default="{ row }">{{ row.ownerPhone ? auth.formatPhone(row.ownerPhone) : '—' }}</template>
              </el-table-column>
              <el-table-column label="人车关系" width="96">
                <template #default="{ row }">
                  <span :class="{ 'danger-text': row.relationStatus === '待核' }">
                    {{ row.relationStatus }}
                  </span>
                </template>
              </el-table-column>
              <el-table-column v-if="!narrow" label="最近服务门店" min-width="148" show-overflow-tooltip>
                <template #default="{ row }">{{ storeName(row.serviceStoreId) }}</template>
              </el-table-column>
              <el-table-column label="工单数" align="right" width="76">
                <template #default="{ row }">{{ relatedOrders(row).length }}</template>
              </el-table-column>
              <el-table-column v-if="!narrow" prop="lastVisitDate" label="最近进厂" align="right" min-width="106">
                <template #default="{ row }">{{ row.lastVisitDate || '—' }}</template>
              </el-table-column>
              <el-table-column label="操作" width="108" align="right">
                <template #default="{ row }">
                  <button class="text-action" @click="openDetail(row)">详情</button>
                  <button class="text-action action-gap" @click="openEdit(row)">编辑</button>
                </template>
              </el-table-column>
            </el-table>
            <div class="table-footer">
              <span class="subtle">
                共 {{ filtered.length }} 台车辆 · 待核 {{ pendingRecords.length }} 条 · {{ auth.currentRole.scopeLabel }}
              </span>
              <el-pagination
                v-model:current-page="allPage"
                v-model:page-size="allPageSize"
                :total="filtered.length"
                :page-sizes="[10, 20, 50]"
                :layout="mobile ? 'prev, pager, next' : 'sizes, prev, pager, next, jumper'"
                size="small"
                background
              />
            </div>
          </el-tab-pane>

          <!-- 待核记录 -->
          <el-tab-pane :label="`待核记录 (${pendingRecords.length})`" name="pending">
            <el-table :data="pagedPending" row-key="id" empty-text="当前无待核记录">
              <el-table-column prop="plate" label="车牌号" min-width="102" />
              <el-table-column label="VIN 车架号" min-width="170">
                <template #default="{ row }">
                  <span v-if="row.vin" class="mono">{{ row.vin }}</span>
                  <span v-else class="danger-text">缺失</span>
                </template>
              </el-table-column>
              <el-table-column prop="pendingReason" label="待核原因" min-width="260" show-overflow-tooltip />
              <el-table-column prop="sourceSystem" label="来源系统" min-width="120" />
              <el-table-column label="服务门店" min-width="144" show-overflow-tooltip>
                <template #default="{ row }">{{ storeName(row.serviceStoreId) }}</template>
              </el-table-column>
              <el-table-column label="来源工单号" min-width="130">
                <template #default="{ row }">
                  <button v-if="row.latestOrderId" class="text-action" @click="goRepairOrder(row.latestOrderId)">
                    {{ row.latestOrderId }}
                  </button>
                  <span v-else>—</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="108" align="right">
                <template #default="{ row }">
                  <button class="text-action" @click="openDetail(row)">详情</button>
                  <button class="text-action action-gap" @click="openEdit(row)">编辑</button>
                </template>
              </el-table-column>
            </el-table>
            <div class="table-footer">
              <span class="subtle">共 {{ pendingRecords.length }} 条待核 · {{ auth.currentRole.scopeLabel }}</span>
              <el-pagination
                v-model:current-page="pendingPage"
                v-model:page-size="pendingPageSize"
                :total="pendingRecords.length"
                :page-sizes="[10, 20, 50]"
                :layout="mobile ? 'prev, pager, next' : 'sizes, prev, pager, next, jumper'"
                size="small"
                background
              />
            </div>
          </el-tab-pane>
        </el-tabs>
      </section>
    </template>

    <!-- ==================== 详情 / 新建 / 编辑全宽视图（参考 DMS 2.0 车辆详情） ==================== -->
    <template v-else>
      <div class="detail-topbar">
        <div class="breadcrumb">
          <span class="crumb-muted">售后维修</span>
          <span class="crumb-sep">&gt;</span>
          <button class="crumb-link" @click="backToList">车主车辆</button>
          <span class="crumb-sep">&gt;</span>
          <span class="crumb-current">{{ viewTitle }}</span>
        </div>
        <div class="header-actions">
          <template v-if="mode === 'detail'">
            <el-button type="primary" icon="Edit" @click="switchToEdit">编辑</el-button>
          </template>
          <template v-else>
            <el-button @click="cancelForm">取消</el-button>
            <el-button type="primary" @click="saveForm">保存</el-button>
          </template>
        </div>
      </div>

      <div v-if="mode === 'detail' && activeRecord?.relationStatus === '待核' && activeRecord.pendingReason" class="pending-banner">
        待核原因：{{ activeRecord.pendingReason }}
      </div>

      <div class="dms-stage" :style="mode === 'detail' ? watermarkStyle : undefined">
        <!-- 区块 1：基础信息 -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>基础信息</h2>
            <span v-if="mode === 'detail' && activeRecord" class="status" :class="activeRecord.relationStatus === '已核实' ? 'good' : 'danger'">
              {{ activeRecord.relationStatus }}
            </span>
          </div>

          <div class="form-grid">
            <div class="field-item">
              <label>车主名称</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.ownerName || '—' }}</div>
              <el-input v-else v-model.trim="form.ownerName" placeholder="原表缺失可留空" clearable />
            </div>

            <div class="field-item">
              <label>车主联系电话</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ displayPhone(activeRecord?.ownerPhone) }}</div>
              <el-input v-else v-model.trim="form.ownerPhone" placeholder="11 位手机号（不填送修人号码）" maxlength="11" clearable />
            </div>

            <div class="field-item">
              <label><i class="req">*</i> 车牌号</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.plate || '—' }}</div>
              <el-input v-else v-model.trim="form.plate" placeholder="如 鲁B·Y2233" clearable />
            </div>

            <div class="field-item">
              <label>VIN 车架号</label>
              <div v-if="mode === 'detail'" class="readonly-box mono" :class="{ 'is-missing': !activeRecord?.vin }">
                {{ activeRecord?.vin || '缺失（待核）' }}
              </div>
              <el-input v-else v-model.trim="form.vin" placeholder="17 位车架号（不含 I/O/Q）" maxlength="17" clearable />
            </div>

            <div class="field-item">
              <label><i class="req">*</i> 车辆品牌</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.brand || '—' }}</div>
              <el-select v-else v-model="form.brand" filterable allow-create placeholder="选择或输入品牌">
                <el-option v-for="b in allBrandCandidates" :key="b" :label="b" :value="b" />
              </el-select>
            </div>

            <div class="field-item">
              <label>车系</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.series || '—' }}</div>
              <el-input v-else v-model.trim="form.series" placeholder="原表无则留空" clearable />
            </div>

            <div class="field-item">
              <label>车型</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.model || '—' }}</div>
              <el-input v-else v-model.trim="form.model" placeholder="如 GL8 ES GT" clearable />
            </div>

            <div class="field-item">
              <label>人车关系状态</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.relationStatus || '—' }}</div>
              <el-select v-else v-model="form.relationStatus">
                <el-option label="已核实" value="已核实" />
                <el-option label="待核" value="待核" />
              </el-select>
            </div>

            <div class="field-item">
              <label>行驶里程</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeRecord?.mileage != null ? `${activeRecord.mileage.toLocaleString('zh-CN')} 公里` : '—' }}
              </div>
              <el-input-number v-else v-model="form.mileage" :min="0" :precision="1" :controls="false" placeholder="公里" style="width: 100%" />
            </div>

            <div class="field-item">
              <label>车型年</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.modelYear || '—' }}</div>
              <el-input v-else v-model.trim="form.modelYear" placeholder="如 2026" maxlength="4" clearable />
            </div>

            <div class="field-item">
              <label>车身颜色</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.color || '—' }}</div>
              <el-input v-else v-model.trim="form.color" placeholder="如 皓白" clearable />
            </div>

            <div class="field-item">
              <label>首次进厂日期</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.firstVisitDate || '—' }}</div>
              <el-date-picker v-else v-model="form.firstVisitDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </div>
          </div>
        </section>

        <!-- 区块 2：补充信息 -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>补充信息</h2>
          </div>

          <div class="form-grid">
            <div class="field-item">
              <label><i class="req">*</i> 最近服务门店</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord ? storeName(activeRecord.serviceStoreId) : '—' }}</div>
              <el-select v-else v-model="form.serviceStoreId" placeholder="请选择服务门店">
                <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
              </el-select>
            </div>

            <div class="field-item">
              <label>来源系统</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.sourceSystem || '—' }}</div>
              <el-input v-else v-model.trim="form.sourceSystem" placeholder="如 别克 DMS 2.0 / 手工录入" clearable />
            </div>

            <div class="field-item">
              <label>最近维修工单号</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                <button v-if="activeRecord?.latestOrderId" class="text-action" @click="goRepairOrder(activeRecord.latestOrderId)">
                  {{ activeRecord.latestOrderId }}
                </button>
                <span v-else>—</span>
              </div>
              <el-input v-else v-model.trim="form.latestOrderId" placeholder="关联来源工单号" clearable />
            </div>

            <div class="field-item">
              <label>上次接待 SA</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.lastAdvisor || '—' }}</div>
              <el-input v-else v-model.trim="form.lastAdvisor" placeholder="服务顾问姓名" clearable />
            </div>

            <div class="field-item">
              <label>上次进厂日期</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.lastVisitDate || '—' }}</div>
              <el-date-picker v-else v-model="form.lastVisitDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </div>

            <div class="field-item">
              <label>下次保养日期</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.nextMaintenanceDate || '—' }}</div>
              <el-date-picker v-else v-model="form.nextMaintenanceDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </div>

            <div class="field-item">
              <label>下次保养公里数</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeRecord?.nextMaintenanceMileage != null ? activeRecord.nextMaintenanceMileage.toLocaleString('zh-CN') : '—' }}
              </div>
              <el-input-number v-else v-model="form.nextMaintenanceMileage" :min="0" :controls="false" placeholder="公里数" style="width: 100%" />
            </div>

            <div class="field-item">
              <label>保险公司</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.insuranceCompany || '—' }}</div>
              <el-input v-else v-model.trim="form.insuranceCompany" placeholder="保险公司名称" clearable />
            </div>

            <div class="field-item">
              <label>保险结束日期</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.insuranceEndDate || '—' }}</div>
              <el-date-picker v-else v-model="form.insuranceEndDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </div>

            <div class="field-item span-3">
              <label>备注</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.remark || '—' }}</div>
              <el-input v-else v-model.trim="form.remark" placeholder="选填，勿记录身份证号等敏感信息" clearable />
            </div>

            <div v-if="mode !== 'detail' && form.relationStatus === '待核'" class="field-item span-4">
              <label>待核原因</label>
              <el-input v-model.trim="form.pendingReason" placeholder="请注明人车关系或 VIN 待核原因" clearable />
            </div>
          </div>
        </section>

        <!-- 区块 3：送修人信息（与车主严格独立） -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>送修人信息</h2>
          </div>

          <div class="form-grid">
            <div class="field-item">
              <label>送修人姓名</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.driverName || '—' }}</div>
              <el-input v-else v-model.trim="form.driverName" placeholder="送修人姓名" clearable />
            </div>

            <div class="field-item">
              <label>送修人性别</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.driverGender || '—' }}</div>
              <el-select v-else v-model="form.driverGender" clearable placeholder="请选择">
                <el-option label="男" value="男" />
                <el-option label="女" value="女" />
              </el-select>
            </div>

            <div class="field-item">
              <label>送修人手机</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ displayPhone(activeRecord?.driverPhone) }}</div>
              <el-input v-else v-model.trim="form.driverPhone" placeholder="11 位手机号" maxlength="11" clearable />
            </div>
          </div>
        </section>

        <!-- 区块 4：关联维修记录（详情态） -->
        <section v-if="mode === 'detail' && activeRecord" class="dms-card">
          <div class="dms-card-head">
            <h2>关联维修记录</h2>
            <span class="subtle">共 {{ activeRelatedOrders.length }} 条授权范围内记录</span>
          </div>

          <el-table :data="activeRelatedOrders" size="small" empty-text="暂无已导入的关联维修记录">
            <el-table-column label="维修工单号" min-width="132">
              <template #default="{ row }">
                <button class="text-action" @click="goRepairOrder(row.id)">{{ row.id }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="openedAt" label="开单时间" min-width="136" />
            <el-table-column label="服务门店" min-width="144" show-overflow-tooltip>
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column prop="sourceSystem" label="来源系统" min-width="116" />
            <el-table-column label="维修类型" min-width="110">
              <template #default="{ row }">{{ row.repairType }}<span v-if="row.repairSubType" class="subtle"> · {{ row.repairSubType }}</span></template>
            </el-table-column>
            <el-table-column label="送修人" min-width="150">
              <template #default="{ row }">
                {{ row.driverName || '—' }}
                <span v-if="row.driverPhone" class="subtle"> · {{ displayPhone(row.driverPhone) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="工单状态" width="90" />
            <el-table-column label="结算金额" align="right" min-width="106">
              <template #default="{ row }">
                {{ row.settleAmount === null ? '—' : auth.formatAmount(row.settleAmount) }}
              </template>
            </el-table-column>
          </el-table>
        </section>
      </div>

      <!-- 底部操作栏（参考 DMS 2.0 底部返回 + 敏感信息小眼睛） -->
      <div class="detail-footer">
        <template v-if="mode === 'detail'">
          <el-button @click="backToList">返回</el-button>
          <el-tooltip
            :content="revealPhone ? '隐藏完整手机号' : '查看完整手机号'"
            placement="top"
          >
            <el-button
              class="eye-btn"
              circle
              :icon="revealPhone ? 'Hide' : 'View'"
              aria-label="切换手机号明文显示"
              @click="toggleRevealPhone"
            />
          </el-tooltip>
        </template>
        <template v-else>
          <el-button @click="cancelForm">取消</el-button>
          <el-button type="primary" @click="saveForm">保存</el-button>
        </template>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { useViewport } from '@/layout/useViewport'
import { STORES } from '@/mock/orgData'
import { REPAIR_ORDERS } from '@/mock/repair'
import { VEHICLE_RECORDS, type RelationStatus, type VehicleRecord } from '@/mock/customer'
import { updated } from '@/mock/business'

const auth = useAuthStore()
const router = useRouter()
const { narrow, mobile } = useViewport()

type PageMode = 'list' | 'detail' | 'create' | 'edit'
const mode = ref<PageMode>('list')
const tab = ref<'all' | 'pending'>('all')
const records = ref<VehicleRecord[]>([...VEHICLE_RECORDS])

/* ---------- 授权范围 ---------- */
const scopeIds = computed(() => new Set(auth.authorizedStores.map((s) => s.id)))
const scopedRecords = computed(() => records.value.filter((r) => scopeIds.value.has(r.serviceStoreId)))
const pendingRecords = computed(() => scopedRecords.value.filter((r) => r.relationStatus === '待核'))

function storeName(id: string) {
  return STORES.find((s) => s.id === id)?.name ?? id
}

function relatedOrders(record: VehicleRecord) {
  return REPAIR_ORDERS.filter((o) => {
    if (!scopeIds.value.has(o.storeId)) return false
    if (record.vin && o.vin) return o.vin === record.vin
    return o.id === record.latestOrderId
  })
}

/* ---------- 筛选 ---------- */
const keyword = ref('')
const storeId = ref('')
const brand = ref('')
const relationStatus = ref<RelationStatus | ''>('')

const brandOptions = computed(() => [...new Set(scopedRecords.value.map((r) => r.brand))].sort())
const allBrandCandidates = ['别克', '福特', '极氪', '捷豹', '路虎', '腾势', '方程豹', '特斯拉', '上汽大众', '比亚迪', '奥迪']

const allPage = ref(1)
const allPageSize = ref(10)
const pendingPage = ref(1)
const pendingPageSize = ref(10)

const filtered = computed(() =>
  scopedRecords.value.filter((r) => {
    if (storeId.value && r.serviceStoreId !== storeId.value) return false
    if (brand.value && r.brand !== brand.value) return false
    if (relationStatus.value && r.relationStatus !== relationStatus.value) return false
    if (keyword.value) {
      const q = keyword.value.toUpperCase()
      const text = [r.vin ?? '', r.plate, r.ownerName ?? '', r.ownerPhone ?? ''].join(' ').toUpperCase()
      if (!text.includes(q)) return false
    }
    return true
  })
)

const pagedVehicles = computed(() => {
  const start = (allPage.value - 1) * allPageSize.value
  return filtered.value.slice(start, start + allPageSize.value)
})

const pagedPending = computed(() => {
  const start = (pendingPage.value - 1) * pendingPageSize.value
  return pendingRecords.value.slice(start, start + pendingPageSize.value)
})

watch([keyword, storeId, brand, relationStatus], () => {
  allPage.value = 1
})

function resetFilters() {
  keyword.value = ''
  storeId.value = ''
  brand.value = ''
  relationStatus.value = ''
  allPage.value = 1
}

/* ---------- 导出（受权限管控） ---------- */
function exportCsv() {
  if (!auth.currentRole.canExport) {
    ElMessage.warning('当前岗位无导出权限')
    return
  }
  const rows = tab.value === 'pending' ? pendingRecords.value : filtered.value
  if (!rows.length) {
    ElMessage.warning('当前列表没有可导出的数据')
    return
  }
  const headers = ['VIN车架号', '车牌号', '车辆品牌', '车系', '车型', '车主姓名', '车主联系电话', '人车关系状态', '待核原因', '来源系统', '服务门店', '最近维修工单号']
  const escapeCell = (v: string) => `"${v.replace(/"/g, '""')}"`
  const lines = [
    headers.map(escapeCell).join(','),
    ...rows.map((r) =>
      [
        r.vin ?? '',
        r.plate,
        r.brand,
        r.series ?? '',
        r.model,
        r.ownerName ?? '',
        r.ownerPhone ? auth.formatPhone(r.ownerPhone) : '',
        r.relationStatus,
        r.pendingReason ?? '',
        r.sourceSystem,
        storeName(r.serviceStoreId),
        r.latestOrderId
      ]
        .map(escapeCell)
        .join(',')
    )
  ]
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `车主车辆_${tab.value === 'pending' ? '待核_' : ''}20261223.csv`
  link.click()
  URL.revokeObjectURL(url)
  ElMessage.success(`已导出 ${rows.length} 条记录`)
}

/* ---------- 详情 / 新建 / 编辑 ---------- */
const activeId = ref<string | null>(null)
const previousMode = ref<'list' | 'detail'>('list')
const revealPhone = ref(false)

const activeRecord = computed(() => records.value.find((r) => r.id === activeId.value) ?? null)
const activeRelatedOrders = computed(() => (activeRecord.value ? relatedOrders(activeRecord.value) : []))

const viewTitle = computed(() => {
  if (mode.value === 'create') return '新建车辆'
  if (mode.value === 'edit') return '编辑车辆'
  return '车辆详情'
})

function emptyForm() {
  return {
    ownerName: '',
    ownerPhone: '',
    vin: '',
    plate: '',
    brand: '',
    series: '',
    model: '',
    modelYear: '',
    color: '',
    mileage: null as number | null,
    firstVisitDate: '',
    relationStatus: '已核实' as RelationStatus,
    pendingReason: '',
    sourceSystem: '手工录入',
    serviceStoreId: auth.authorizedStores[0]?.id ?? '',
    latestOrderId: '',
    lastVisitDate: '',
    lastAdvisor: '',
    nextMaintenanceDate: '',
    nextMaintenanceMileage: null as number | null,
    insuranceCompany: '',
    insuranceEndDate: '',
    remark: '',
    driverName: '',
    driverGender: '' as '' | '男' | '女',
    driverPhone: ''
  }
}

const form = reactive(emptyForm())

function fillForm(r: VehicleRecord) {
  Object.assign(form, {
    ownerName: r.ownerName ?? '',
    ownerPhone: r.ownerPhone ?? '',
    vin: r.vin ?? '',
    plate: r.plate,
    brand: r.brand,
    series: r.series ?? '',
    model: r.model,
    modelYear: r.modelYear ?? '',
    color: r.color ?? '',
    mileage: r.mileage,
    firstVisitDate: r.firstVisitDate ?? '',
    relationStatus: r.relationStatus,
    pendingReason: r.pendingReason ?? '',
    sourceSystem: r.sourceSystem,
    serviceStoreId: r.serviceStoreId,
    latestOrderId: r.latestOrderId,
    lastVisitDate: r.lastVisitDate ?? '',
    lastAdvisor: r.lastAdvisor ?? '',
    nextMaintenanceDate: r.nextMaintenanceDate ?? '',
    nextMaintenanceMileage: r.nextMaintenanceMileage,
    insuranceCompany: r.insuranceCompany ?? '',
    insuranceEndDate: r.insuranceEndDate ?? '',
    remark: r.remark ?? '',
    driverName: r.driverName ?? '',
    driverGender: r.driverGender ?? '',
    driverPhone: r.driverPhone ?? ''
  })
}

function openDetail(row: VehicleRecord) {
  activeId.value = row.id
  revealPhone.value = false
  mode.value = 'detail'
}

function openCreate() {
  activeId.value = null
  previousMode.value = 'list'
  Object.assign(form, emptyForm())
  mode.value = 'create'
}

function openEdit(row: VehicleRecord) {
  activeId.value = row.id
  previousMode.value = 'list'
  fillForm(row)
  mode.value = 'edit'
}

function switchToEdit() {
  if (!activeRecord.value) return
  previousMode.value = 'detail'
  fillForm(activeRecord.value)
  mode.value = 'edit'
}

function backToList() {
  mode.value = 'list'
  revealPhone.value = false
}

function cancelForm() {
  if (mode.value === 'edit' && previousMode.value === 'detail' && activeRecord.value) {
    mode.value = 'detail'
  } else {
    mode.value = 'list'
  }
}

function saveForm() {
  if (!form.plate) {
    ElMessage.warning('请填写车牌号')
    return
  }
  if (!form.brand) {
    ElMessage.warning('请选择或输入车辆品牌')
    return
  }
  if (!form.serviceStoreId) {
    ElMessage.warning('请选择服务门店')
    return
  }

  const normalizedVin = form.vin ? form.vin.toUpperCase() : ''
  if (normalizedVin && !/^[A-HJ-NPR-Z0-9]{17}$/.test(normalizedVin)) {
    ElMessage.warning('VIN 需为 17 位字母或数字（不含 I、O、Q）')
    return
  }

  const relation: RelationStatus = !normalizedVin ? '待核' : form.relationStatus
  const pendingReason =
    relation === '待核'
      ? form.pendingReason || (!normalizedVin ? 'VIN 车架号缺失，待核实补充' : '人车关系待核实')
      : null

  const payload: Omit<VehicleRecord, 'id'> = {
    ownerName: form.ownerName || null,
    ownerPhone: form.ownerPhone || null,
    vin: normalizedVin || null,
    plate: form.plate,
    brand: form.brand,
    series: form.series || null,
    model: form.model || '',
    modelYear: form.modelYear || null,
    color: form.color || null,
    mileage: form.mileage,
    firstVisitDate: form.firstVisitDate || null,
    relationStatus: relation,
    pendingReason,
    sourceSystem: form.sourceSystem || '手工录入',
    serviceStoreId: form.serviceStoreId,
    latestOrderId: form.latestOrderId || '',
    lastVisitDate: form.lastVisitDate || null,
    lastAdvisor: form.lastAdvisor || null,
    nextMaintenanceDate: form.nextMaintenanceDate || null,
    nextMaintenanceMileage: form.nextMaintenanceMileage,
    insuranceCompany: form.insuranceCompany || null,
    insuranceEndDate: form.insuranceEndDate || null,
    remark: form.remark || null,
    driverName: form.driverName || null,
    driverGender: form.driverGender || null,
    driverPhone: form.driverPhone || null
  }

  if (mode.value === 'create') {
    const newId = `VH-${String(records.value.length + 1).padStart(3, '0')}`
    records.value.unshift({ id: newId, ...payload })
    activeId.value = newId
    mode.value = 'detail'
    ElMessage.success('车辆档案已创建')
    return
  }

  if (mode.value === 'edit' && activeId.value) {
    const idx = records.value.findIndex((r) => r.id === activeId.value)
    if (idx !== -1) {
      records.value[idx] = { id: activeId.value, ...payload }
    }
    mode.value = 'detail'
    ElMessage.success('车辆档案已更新')
  }
}

/* ---------- 敏感信息小眼睛 & 跳转 ---------- */
function displayPhone(phone: string | null | undefined) {
  if (!phone) return '—'
  if (revealPhone.value && auth.currentRole.masking.phone === 'full') return phone
  return auth.formatPhone(phone)
}

function toggleRevealPhone() {
  if (auth.currentRole.masking.phone !== 'full') {
    ElMessage.info('当前岗位手机号按权限规则脱敏展示')
    return
  }
  revealPhone.value = !revealPhone.value
}

function goRepairOrder(orderId: string) {
  router.push({ path: '/repair', query: { q: orderId } })
}

/* ---------- 淡水印（参考 DMS 2.0） ---------- */
const watermarkStyle = computed(() => {
  const line1 = `${auth.userName} / ${auth.currentRole.name}`
  const line2 = '2026-12-23'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="140"><g transform="rotate(-18 130 70)" fill="rgba(15,23,42,0.045)" font-family="system-ui,sans-serif" font-size="12"><text x="36" y="64">${line1}</text><text x="36" y="82">${line2}</text></g></svg>`
  return {
    backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`,
    backgroundRepeat: 'repeat'
  }
})
</script>

<style scoped>
.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 16px;
  border-top: 1px solid var(--cd-border-subtle);
}

.toolbar .store-select {
  width: 170px;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
}

.action-gap {
  margin-left: 12px;
}

.danger-text {
  color: var(--el-color-danger);
}

/* ---------- 详情 / 表单全宽视图 ---------- */
.detail-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.crumb-muted {
  color: var(--cd-muted);
}

.crumb-sep {
  color: #cbd5e1;
}

.crumb-link {
  border: 0;
  background: transparent;
  padding: 0;
  color: var(--cd-link);
  cursor: pointer;
  font-size: 13px;
}

.crumb-link:hover {
  text-decoration: underline;
}

.crumb-current {
  color: var(--cd-text);
  font-weight: 600;
}

.pending-banner {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
}

.dms-stage {
  display: flex;
  flex-direction: column;
  gap: 14px;
  border-radius: 10px;
}

.dms-card {
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid var(--cd-border);
  border-radius: var(--cd-radius-card);
  padding: 16px 20px 20px;
  box-shadow: var(--cd-shadow-card);
}

.dms-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.dms-card-head h2 {
  position: relative;
  padding-left: 10px;
  font-size: 14.5px;
  font-weight: 650;
  color: var(--cd-text);
}

.dms-card-head h2::before {
  content: '';
  position: absolute;
  left: 0;
  top: 3px;
  bottom: 3px;
  width: 3px;
  border-radius: 2px;
  background: var(--el-color-primary);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px 20px;
}

.field-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.field-item.span-3 {
  grid-column: span 3;
}

.field-item.span-4 {
  grid-column: span 4;
}

.field-item label {
  font-size: 12.5px;
  color: var(--cd-muted);
  font-weight: 500;
}

.field-item .req {
  color: var(--el-color-danger);
  font-style: normal;
  margin-right: 2px;
}

.readonly-box {
  min-height: 34px;
  padding: 6px 11px;
  border-radius: 6px;
  background: #f1f4f9;
  border: 1px solid #e6ebf2;
  color: var(--cd-text);
  font-size: 13px;
  display: flex;
  align-items: center;
  line-height: 1.4;
  word-break: break-all;
}

.readonly-box.is-missing {
  color: #b91c1c;
  background: #fef2f2;
  border-color: #fecaca;
}

.detail-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 6px 0 12px;
}

.eye-btn {
  color: var(--cd-link);
  border-color: #dbe4f3;
}

@media (max-width: 1180px) {
  .form-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .field-item.span-3,
  .field-item.span-4 {
    grid-column: span 2;
  }
}

@media (max-width: 665px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .field-item.span-3,
  .field-item.span-4 {
    grid-column: span 1;
  }

  .dms-card {
    padding: 14px;
  }
}
</style>
