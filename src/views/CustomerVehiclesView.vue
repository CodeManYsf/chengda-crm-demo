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
          <el-button @click="resetFilters">重置</el-button>
        </div>

        <el-table :data="pagedVehicles" row-key="id" border class="vehicle-table" empty-text="当前条件下没有车主车辆记录">
          <el-table-column label="车牌号" min-width="118">
            <template #default="{ row }">
              <button class="text-action" @click="openDetail(row)">{{ row.plate || '—' }}</button>
            </template>
          </el-table-column>
          <el-table-column v-if="!narrow" label="品牌 / 车系 / 车型" min-width="200" show-overflow-tooltip>
            <template #default="{ row }">
              {{ [row.brand, row.series, row.model].filter(Boolean).join(' · ') }}
            </template>
          </el-table-column>
          <el-table-column label="车主姓名" min-width="92">
            <template #default="{ row }">{{ row.ownerName || '—' }}</template>
          </el-table-column>
          <el-table-column v-if="!mobile" label="车主电话" min-width="120">
            <template #default="{ row }">{{ row.ownerPhone ? auth.formatPhone(row.ownerPhone) : '' }}</template>
          </el-table-column>
          <el-table-column label="VIN 车架号" min-width="174">
            <template #default="{ row }">
              <span class="mono">{{ row.vin || '—' }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="!narrow" label="最新里程" align="right" min-width="122">
            <template #default="{ row }">
              {{ row.mileage != null ? `${row.mileage.toLocaleString('zh-CN')} km` : '—' }}
            </template>
          </el-table-column>
          <el-table-column v-if="!narrow" prop="lastVisitDate" label="最近进厂" align="right" min-width="112">
            <template #default="{ row }">{{ row.lastVisitDate || '—' }}</template>
          </el-table-column>
          <el-table-column v-if="!narrow" label="最近接待 SA" min-width="112">
            <template #default="{ row }">{{ row.lastAdvisor || '—' }}</template>
          </el-table-column>
          <el-table-column v-if="!narrow" label="最近服务门店" min-width="120" show-overflow-tooltip>
            <template #default="{ row }">{{ storeName(row.serviceStoreId) }}</template>
          </el-table-column>
          <el-table-column label="操作" width="108" align="right">
            <template #default="{ row }">
              <button class="text-action" @click="openDetail(row)">详情</button>
              <button class="text-action action-gap" @click="openEdit(row)">编辑</button>
            </template>
          </el-table-column>
        </el-table>
        <div class="table-footer">
          <span class="subtle">共 {{ filtered.length }} 条</span>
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
            <el-button v-if="mode === 'edit'" type="danger" plain @click="deleteVehicle">删除</el-button>
            <el-button @click="cancelForm">取消</el-button>
            <el-button type="primary" @click="saveForm">保存</el-button>
          </template>
        </div>
      </div>

      <div class="dms-stage" :style="mode === 'detail' ? watermarkStyle : undefined">
        <!-- 区块 1：车辆核心信息 -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>车辆核心信息</h2>
          </div>

          <div class="form-grid">
            <div class="field-item">
              <label><i class="req">*</i> 车牌号</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.plate || '—' }}</div>
              <el-input v-else v-model.trim="form.plate" placeholder="如 鲁B·Y2233" clearable />
            </div>

            <div class="field-item">
              <label>VIN 车架号</label>
              <div v-if="mode === 'detail'" class="readonly-box mono">{{ activeRecord?.vin || '—' }}</div>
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
              <el-input v-else v-model.trim="form.series" placeholder="如 GL8" clearable />
            </div>

            <div class="field-item">
              <label>车型</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.model || '—' }}</div>
              <el-input v-else v-model.trim="form.model" placeholder="如 GL8 ES GT" clearable />
            </div>

            <div class="field-item">
              <label>发动机号</label>
              <div v-if="mode === 'detail'" class="readonly-box mono">{{ activeRecord?.engineNo || '—' }}</div>
              <el-input v-else v-model.trim="form.engineNo" placeholder="原表发动机号" clearable />
            </div>

            <div class="field-item">
              <label>购车 / 销售日期</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.purchaseDate || '—' }}</div>
              <el-date-picker v-else v-model="form.purchaseDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </div>

            <div class="field-item">
              <label>最新行驶里程</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeRecord?.mileage != null ? `${activeRecord.mileage.toLocaleString('zh-CN')} 公里` : '—' }}
              </div>
              <el-input-number v-else v-model="form.mileage" :min="0" :precision="1" :controls="false" placeholder="公里" style="width: 100%" />
            </div>

            <div class="field-item">
              <label>年款</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.modelYear || '—' }}</div>
              <el-input v-else v-model.trim="form.modelYear" placeholder="如 2026" maxlength="4" clearable />
            </div>

            <div class="field-item">
              <label>车身颜色</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.color || '—' }}</div>
              <el-input v-else v-model.trim="form.color" placeholder="如 皓白" clearable />
            </div>
          </div>
        </section>

        <!-- 区块 2：车主与送修人信息（严格分开保存） -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>车主与送修人信息</h2>
          </div>

          <div class="form-grid">
            <div class="field-item">
              <label>车主姓名</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.ownerName || '—' }}</div>
              <el-input v-else v-model.trim="form.ownerName" placeholder="车主姓名或单位名称" clearable />
            </div>

            <div class="field-item">
              <label>车主联系电话</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ displayPhone(activeRecord?.ownerPhone) }}</div>
              <el-input v-else v-model.trim="form.ownerPhone" placeholder="11 位手机号（不填送修人号码）" maxlength="11" clearable />
            </div>

            <div class="field-item">
              <label>车主性质</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.ownerType || '—' }}</div>
              <el-select v-else v-model="form.ownerType" clearable filterable allow-create placeholder="选择或输入">
                <el-option label="私家车" value="私家车" />
                <el-option label="单位/对公" value="单位/对公" />
                <el-option label="租赁车" value="租赁车" />
                <el-option label="网约车" value="网约车" />
              </el-select>
            </div>

            <div class="field-item">
              <label>送修人姓名</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.driverName || '—' }}</div>
              <el-input v-else v-model.trim="form.driverName" placeholder="送修人姓名" clearable />
            </div>

            <div class="field-item">
              <label>送修人手机</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ displayPhone(activeRecord?.driverPhone) }}</div>
              <el-input v-else v-model.trim="form.driverPhone" placeholder="11 位手机号" maxlength="11" clearable />
            </div>
          </div>
        </section>

        <!-- 区块 3：维保与保险信息 -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>维保与保险信息</h2>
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
              <label>最近接待 SA</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.lastAdvisor || '—' }}</div>
              <el-input v-else v-model.trim="form.lastAdvisor" placeholder="服务顾问姓名" clearable />
            </div>

            <div class="field-item">
              <label>最近进厂日期</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.lastVisitDate || '—' }}</div>
              <el-date-picker v-else v-model="form.lastVisitDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </div>

            <div class="field-item">
              <label>首次进厂日期</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.firstVisitDate || '—' }}</div>
              <el-date-picker v-else v-model="form.firstVisitDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </div>

            <div class="field-item">
              <label>保险公司</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.insuranceCompany || '—' }}</div>
              <el-input v-else v-model.trim="form.insuranceCompany" placeholder="保险公司名称" clearable />
            </div>

            <div class="field-item">
              <label>保险到期日期</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.insuranceEndDate || '—' }}</div>
              <el-date-picker v-else v-model="form.insuranceEndDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </div>

            <div class="field-item span-2">
              <label>备注</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeRecord?.remark || '—' }}</div>
              <el-input v-else v-model.trim="form.remark" placeholder="选填，勿记录身份证号等敏感信息" clearable />
            </div>
          </div>
        </section>

        <!-- 区块 4：来源追溯 -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>来源追溯</h2>
          </div>

          <div class="form-grid">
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
            <el-table-column prop="repairType" label="维修类型" min-width="96" />
            <el-table-column label="车主" min-width="96">
              <template #default="{ row }">{{ row.ownerName }}</template>
            </el-table-column>
            <el-table-column label="车主电话" min-width="120">
              <template #default="{ row }">{{ row.ownerPhone ? auth.formatPhone(row.ownerPhone) : '' }}</template>
            </el-table-column>
            <el-table-column label="送修人" min-width="96">
              <template #default="{ row }">{{ row.driverName }}</template>
            </el-table-column>
            <el-table-column label="送修人电话" min-width="120">
              <template #default="{ row }">{{ row.driverPhone ? auth.formatPhone(row.driverPhone) : '' }}</template>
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

      <!-- 底部操作栏 -->
      <div class="detail-footer">
        <template v-if="mode === 'detail'">
          <el-button @click="backToList">返回</el-button>
        </template>
        <template v-else>
          <el-button v-if="mode === 'edit'" type="danger" plain @click="deleteVehicle">删除</el-button>
          <el-button @click="cancelForm">取消</el-button>
          <el-button type="primary" @click="saveForm">保存</el-button>
        </template>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { useCrmDataStore } from '@/stores/crmData'
import { useViewport } from '@/layout/useViewport'
import { STORES } from '@/mock/orgData'
import type { VehicleRecord } from '@/mock/customer'
import { updated } from '@/mock/business'

const auth = useAuthStore()
const crmData = useCrmDataStore()
const { vehicles: records, repairOrders } = storeToRefs(crmData)
const route = useRoute()
const router = useRouter()
const { narrow, mobile } = useViewport()

type PageMode = 'list' | 'detail' | 'create' | 'edit'
const mode = ref<PageMode>('list')

/* ---------- 授权范围 ---------- */
const scopeIds = computed(() => new Set(auth.authorizedStores.map((s) => s.id)))
const scopedRecords = computed(() => records.value.filter((r) => scopeIds.value.has(r.serviceStoreId)))

function storeName(id: string) {
  return STORES.find((s) => s.id === id)?.name ?? id
}

function relatedOrders(record: VehicleRecord) {
  return repairOrders.value.filter((o) => {
    if (!scopeIds.value.has(o.storeId)) return false
    if (record.vin && o.vin) return o.vin === record.vin
    if (record.plate && o.plate && record.plate === o.plate) return true
    return o.id === record.latestOrderId
  })
}

/* ---------- 筛选 ---------- */
const keyword = ref(typeof route.query.q === 'string' ? route.query.q : '')
const storeId = ref('')
const brand = ref('')

const brandOptions = computed(() => [...new Set(scopedRecords.value.map((r) => r.brand))].sort())
const allBrandCandidates = ['别克', '福特', '极氪', '捷豹', '路虎', '腾势', '方程豹', '特斯拉']

const allPage = ref(1)
const allPageSize = ref(10)

const filtered = computed(() =>
  scopedRecords.value.filter((r) => {
    if (storeId.value && r.serviceStoreId !== storeId.value) return false
    if (brand.value && r.brand !== brand.value) return false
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

watch([keyword, storeId, brand], () => {
  allPage.value = 1
})

watch(
  () => route.query.q,
  (q) => {
    if (typeof q === 'string' && q) {
      keyword.value = q
      mode.value = 'list'
    }
  }
)

function resetFilters() {
  keyword.value = ''
  storeId.value = ''
  brand.value = ''
  allPage.value = 1
}

/* ---------- 导出（受权限管控） ---------- */
function exportCsv() {
  if (!auth.currentRole.canExport) {
    ElMessage.warning('当前岗位无导出权限')
    return
  }
  const rows = filtered.value
  if (!rows.length) {
    ElMessage.warning('当前列表没有可导出的数据')
    return
  }
  const headers = [
    '车牌号',
    'VIN车架号',
    '车辆品牌',
    '车系',
    '车型',
    '发动机号',
    '购车/销售日期',
    '最新行驶里程(公里)',
    '年款',
    '车身颜色',
    '车主姓名',
    '车主联系电话',
    '车主性质',
    '送修人姓名',
    '送修人手机',
    '最近服务门店',
    '最近接待SA',
    '最近进厂日期',
    '首次进厂日期',
    '保险公司',
    '保险到期日期',
    '备注',
    '来源系统',
    '最近维修工单号'
  ]
  const escapeCell = (v: string) => `"${v.replace(/"/g, '""')}"`
  const lines = [
    headers.map(escapeCell).join(','),
    ...rows.map((r) =>
      [
        r.plate,
        r.vin ?? '',
        r.brand,
        r.series ?? '',
        r.model,
        r.engineNo ?? '',
        r.purchaseDate ?? '',
        r.mileage != null ? String(r.mileage) : '',
        r.modelYear ?? '',
        r.color ?? '',
        r.ownerName ?? '',
        r.ownerPhone ? auth.formatPhone(r.ownerPhone) : '',
        r.ownerType ?? '',
        r.driverName ?? '',
        r.driverPhone ? auth.formatPhone(r.driverPhone) : '',
        storeName(r.serviceStoreId),
        r.lastAdvisor ?? '',
        r.lastVisitDate ?? '',
        r.firstVisitDate ?? '',
        r.insuranceCompany ?? '',
        r.insuranceEndDate ?? '',
        r.remark ?? '',
        r.sourceSystem,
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
  link.download = '车主车辆_20261223.csv'
  link.click()
  URL.revokeObjectURL(url)
  ElMessage.success(`已导出 ${rows.length} 条记录`)
}

/* ---------- 详情 / 新建 / 编辑 ---------- */
const activeId = ref<string | null>(null)
const previousMode = ref<'list' | 'detail'>('list')

const activeRecord = computed(() => records.value.find((r) => r.id === activeId.value) ?? null)
const activeRelatedOrders = computed(() => (activeRecord.value ? relatedOrders(activeRecord.value) : []))

const viewTitle = computed(() => {
  if (mode.value === 'create') return '新建车辆'
  if (mode.value === 'edit') return '编辑车辆'
  return '车辆详情'
})

function emptyForm() {
  return {
    plate: '',
    vin: '',
    brand: '',
    series: '',
    model: '',
    engineNo: '',
    purchaseDate: '',
    mileage: null as number | null,
    modelYear: '',
    color: '',
    ownerName: '',
    ownerPhone: '',
    ownerType: '',
    driverName: '',
    driverPhone: '',
    serviceStoreId: auth.authorizedStores[0]?.id ?? '',
    lastAdvisor: '',
    lastVisitDate: '',
    firstVisitDate: '',
    insuranceCompany: '',
    insuranceEndDate: '',
    remark: '',
    sourceSystem: '手工录入',
    latestOrderId: ''
  }
}

const form = reactive(emptyForm())

function fillForm(r: VehicleRecord) {
  Object.assign(form, {
    plate: r.plate,
    vin: r.vin ?? '',
    brand: r.brand,
    series: r.series ?? '',
    model: r.model,
    engineNo: r.engineNo ?? '',
    purchaseDate: r.purchaseDate ?? '',
    mileage: r.mileage,
    modelYear: r.modelYear ?? '',
    color: r.color ?? '',
    ownerName: r.ownerName ?? '',
    ownerPhone: r.ownerPhone ?? '',
    ownerType: r.ownerType ?? '',
    driverName: r.driverName ?? '',
    driverPhone: r.driverPhone ?? '',
    serviceStoreId: r.serviceStoreId,
    lastAdvisor: r.lastAdvisor ?? '',
    lastVisitDate: r.lastVisitDate ?? '',
    firstVisitDate: r.firstVisitDate ?? '',
    insuranceCompany: r.insuranceCompany ?? '',
    insuranceEndDate: r.insuranceEndDate ?? '',
    remark: r.remark ?? '',
    sourceSystem: r.sourceSystem,
    latestOrderId: r.latestOrderId
  })
}

function openDetail(row: VehicleRecord) {
  activeId.value = row.id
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
  if (normalizedVin) {
    const dup = records.value.find((r) => r.vin === normalizedVin && r.id !== activeId.value)
    if (dup) {
      ElMessage.warning(`VIN ${normalizedVin} 已存在（车牌 ${dup.plate}），请勿重复新建`)
      return
    }
  }
  if (form.ownerPhone && !/^1\d{10}$/.test(form.ownerPhone)) {
    ElMessage.warning('车主联系电话需为 11 位手机号')
    return
  }
  if (form.driverPhone && !/^1\d{10}$/.test(form.driverPhone)) {
    ElMessage.warning('送修人手机需为 11 位手机号')
    return
  }
  if (form.modelYear && !/^\d{4}$/.test(form.modelYear)) {
    ElMessage.warning('车型年需为 4 位年份，如 2026')
    return
  }

  const payload: Omit<VehicleRecord, 'id'> = {
    plate: form.plate,
    vin: normalizedVin || null,
    brand: form.brand,
    series: form.series || null,
    model: form.model || '',
    engineNo: form.engineNo || null,
    purchaseDate: form.purchaseDate || null,
    mileage: form.mileage,
    modelYear: form.modelYear || null,
    color: form.color || null,
    ownerName: form.ownerName || null,
    ownerPhone: form.ownerPhone || null,
    ownerType: form.ownerType || null,
    driverName: form.driverName || null,
    driverPhone: form.driverPhone || null,
    serviceStoreId: form.serviceStoreId,
    lastAdvisor: form.lastAdvisor || null,
    lastVisitDate: form.lastVisitDate || null,
    firstVisitDate: form.firstVisitDate || null,
    insuranceCompany: form.insuranceCompany || null,
    insuranceEndDate: form.insuranceEndDate || null,
    remark: form.remark || null,
    sourceSystem: form.sourceSystem || '手工录入',
    latestOrderId: form.latestOrderId || ''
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

/* ---------- 删除（后续需接入角色权限控制） ---------- */
async function deleteVehicle() {
  if (!activeRecord.value) return
  const target = activeRecord.value
  try {
    await ElMessageBox.confirm(
      `确定删除车辆档案「${target.plate}${target.vin ? ` / ${target.vin}` : ''}」吗？删除后不可恢复。`,
      '删除车辆档案',
      { type: 'warning', confirmButtonText: '确认删除', cancelButtonText: '取消' }
    )
  } catch {
    return
  }
  records.value = records.value.filter((r) => r.id !== target.id)
  activeId.value = null
  mode.value = 'list'
  ElMessage.success('车辆档案已删除')
}

/* ---------- 手机号展示 & 跳转 ---------- */
function displayPhone(phone: string | null | undefined) {
  if (!phone) return '—'
  return auth.formatPhone(phone)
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

/* 列表单行显示：数值、日期、表头不换行，长文本（品牌车型）由 tooltip 截断 */
.vehicle-table :deep(th .cell),
.vehicle-table :deep(td .cell) {
  white-space: nowrap;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
}

.action-gap {
  margin-left: 12px;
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

.field-item.span-2 {
  grid-column: span 2;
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
