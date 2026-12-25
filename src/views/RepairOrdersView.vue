<template>
  <div class="page">
    <div class="page-header">
      <div class="inline">
        <h1 class="page-title">维修工单</h1>
        <span class="subtle desktop-only">{{ updated }}</span>
      </div>
      <div class="header-actions">
        <el-button v-if="auth.currentRole.canExport" icon="Upload" @click="exportCsv">导出</el-button>
        <el-button v-if="auth.canImportModule('/repair')" type="primary" icon="Download" @click="openImport">
          导入维修原表
        </el-button>
      </div>
    </div>

    <section class="section-card">
      <el-tabs v-model="tab">
        <!-- 工单查询 -->
        <el-tab-pane label="工单查询" name="orders">
          <div class="toolbar order-filters">
            <div class="filter-time">
              <el-select v-model="timeType" class="time-type" aria-label="时间类型">
                <el-option label="开单日期" value="openedAt" />
                <el-option label="结算日期" value="settledAt" />
                <el-option label="交车日期" value="deliveredAt" />
              </el-select>
              <el-date-picker
                v-model="range"
                type="daterange"
                value-format="YYYY-MM-DD"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                class="range"
                aria-label="日期范围"
              />
            </div>
            <el-input
              v-model.trim="keyword"
              class="query"
              clearable
              prefix-icon="Search"
              aria-label="搜索工单"
              placeholder="工单号、车牌号、VIN、车主、送修人或电话"
            />
            <el-select v-model="storeId" clearable placeholder="全部门店" class="store-select" aria-label="门店">
              <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
            <el-button link type="primary" @click="expanded = !expanded">
              {{ expanded ? '收起筛选' : '更多筛选' }}
            </el-button>
            <el-button @click="resetFilters">重置</el-button>
          </div>

          <div v-if="expanded" class="toolbar more">
            <el-select v-model="status" clearable placeholder="工单状态" aria-label="工单状态">
              <el-option v-for="s in statusOptions" :key="s" :label="s" :value="s" />
            </el-select>
            <el-select v-model="sourceSystem" clearable placeholder="来源系统" aria-label="来源系统">
              <el-option v-for="src in sourceOptions" :key="src" :label="src" :value="src" />
            </el-select>
            <el-select v-model="brand" clearable placeholder="车辆品牌" aria-label="车辆品牌">
              <el-option v-for="b in brandOptions" :key="b" :label="b" :value="b" />
            </el-select>
            <el-select v-model="repairType" clearable placeholder="维修类型" aria-label="维修类型">
              <el-option v-for="t in repairTypeOptions" :key="t" :label="t" :value="t" />
            </el-select>
            <el-select v-model="advisor" clearable placeholder="服务顾问" aria-label="服务顾问">
              <el-option v-for="a in advisorOptions" :key="a" :label="a" :value="a" />
            </el-select>
            <el-checkbox v-model="pendingOnly">仅看待核工单</el-checkbox>
          </div>

          <el-table :data="pagedOrders" row-key="id" border class="order-table" empty-text="当前条件下没有维修工单">
            <!-- 1. 单据身份与状态 -->
            <el-table-column type="index" label="序号" width="64" align="center" fixed="left" :index="rowIndex" />
            <el-table-column label="维修工单号" width="192" fixed="left" show-overflow-tooltip>
              <template #default="{ row }">
                <button class="text-action mono" @click="openDetail(row)">{{ row.id }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="工单状态" width="88" />
            <!-- 2. 车与人 -->
            <el-table-column prop="plate" label="车牌号" width="108" />
            <el-table-column label="车主" width="88" show-overflow-tooltip>
              <template #default="{ row }">{{ row.ownerName }}</template>
            </el-table-column>
            <el-table-column label="车主电话" width="136">
              <template #default="{ row }">{{ row.ownerPhone ? auth.formatPhone(row.ownerPhone) : '' }}</template>
            </el-table-column>
            <el-table-column label="送修人" width="88" show-overflow-tooltip>
              <template #default="{ row }">{{ row.driverName }}</template>
            </el-table-column>
            <el-table-column label="送修人电话" width="136">
              <template #default="{ row }">{{ row.driverPhone ? auth.formatPhone(row.driverPhone) : '' }}</template>
            </el-table-column>
            <el-table-column label="品牌 / 车型" min-width="168" show-overflow-tooltip>
              <template #default="{ row }">{{ [row.brand, row.model].filter(Boolean).join(' · ') || '—' }}</template>
            </el-table-column>
            <el-table-column label="VIN" width="174" show-overflow-tooltip>
              <template #default="{ row }">
                <span class="mono">{{ row.vin || '—' }}</span>
              </template>
            </el-table-column>
            <!-- 3. 维修业务与费用 -->
            <el-table-column label="维修类型" min-width="130" sortable :sort-by="'repairType'">
              <template #default="{ row }">
                <span>{{ row.repairType }}</span>
                <span v-if="row.processes.length > 1" class="subtle proc-count">({{ row.processes.length }}工序)</span>
              </template>
            </el-table-column>
            <el-table-column prop="advisor" label="服务顾问" width="92" />
            <el-table-column label="维修金额" align="right" width="112" sortable :sort-by="'repairAmount'">
              <template #default="{ row }">
                <span v-if="hasMixedSettleObjects(row)" class="subtle">分工序结算</span>
                <span v-else>{{ row.repairAmount === null ? '—' : auth.formatAmount(row.repairAmount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="结算金额" align="right" width="112" sortable :sort-by="'settleAmount'">
              <template #default="{ row }">
                <span v-if="hasMixedSettleObjects(row)" class="subtle">分工序结算</span>
                <span v-else>{{ row.settleAmount === null ? '—' : auth.formatAmount(row.settleAmount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="收款金额" align="right" width="112" sortable :sort-by="'received'">
              <template #default="{ row }">
                <span v-if="hasMixedSettleObjects(row)" class="subtle">分工序结算</span>
                <span v-else>{{ row.received === null ? '—' : auth.formatAmount(row.received) }}</span>
              </template>
            </el-table-column>
            <!-- 4. 履约时间线 -->
            <el-table-column label="开单时间" width="146" sortable :sort-by="'openedAt'">
              <template #default="{ row }">{{ row.openedAt || '—' }}</template>
            </el-table-column>
            <el-table-column label="结算时间" width="146" sortable :sort-by="'settledAt'">
              <template #default="{ row }">{{ row.settledAt || '—' }}</template>
            </el-table-column>
            <el-table-column label="交车时间" width="146" sortable :sort-by="'deliveredAt'">
              <template #default="{ row }">{{ row.deliveredAt || '—' }}</template>
            </el-table-column>
            <!-- 5. 归属与追溯 -->
            <el-table-column label="所属门店" min-width="116" show-overflow-tooltip>
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column prop="sourceSystem" label="来源系统" width="118" show-overflow-tooltip />
          </el-table>
          <div class="table-footer">
            <span class="subtle">共 {{ filtered.length }} 条</span>
            <el-pagination
              v-model:current-page="orderPage"
              v-model:page-size="orderPageSize"
              :total="filtered.length"
              :page-sizes="[10, 20, 50]"
              :layout="mobile ? 'prev, pager, next' : 'sizes, prev, pager, next, jumper'"
              size="small"
              background
            />
          </div>
        </el-tab-pane>

        <!-- 导入批次与异常 -->
        <el-tab-pane label="导入批次" name="batches">
          <el-table :data="pagedBatches" empty-text="暂无导入批次">
            <el-table-column label="批次号" min-width="156">
              <template #default="{ row }">
                <button class="text-action mono" @click="openBatchOrders(row)">{{ row.id }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="template" label="识别来源" min-width="180" show-overflow-tooltip />
            <el-table-column label="所属门店" min-width="150" show-overflow-tooltip>
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column prop="file" label="文件名称" min-width="170" show-overflow-tooltip />
            <el-table-column prop="total" label="总行数" align="right" width="86" />
            <el-table-column prop="added" label="新增" align="right" width="78" />
            <el-table-column prop="updated" label="更新" align="right" width="78" />
            <el-table-column prop="dup" label="重复跳过" align="right" width="92" />
            <el-table-column label="异常待核" align="right" width="96">
              <template #default="{ row }">
                <span :class="{ 'num-wait': row.pending > 0 }">{{ row.pending }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="time" label="导入时间" align="right" min-width="140" />
            <el-table-column label="操作" width="112" align="right">
              <template #default="{ row }">
                <div class="row-actions">
                  <el-button v-if="row.exceptions.length > 0" size="small" type="primary" plain @click="openExceptions(row)">核对异常</el-button>
                  <span v-else class="subtle">无异常</span>
                </div>
              </template>
            </el-table-column>
          </el-table>
          <div class="table-footer">
            <span class="subtle">共 {{ scopedBatches.length }} 条</span>
            <el-pagination
              v-model:current-page="batchPage"
              v-model:page-size="batchPageSize"
              :total="scopedBatches.length"
              :page-sizes="[10, 20, 50]"
              :layout="mobile ? 'prev, pager, next' : 'sizes, prev, pager, next, jumper'"
              size="small"
              background
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </section>

    <!-- 工单详情：33 个维修字段按 6 组展示 -->
    <el-drawer v-model="detailVisible" :title="current?.id" size="680px" @closed="current = null">
      <template v-if="current">
        <div class="drawer-sub">
          <strong>{{ current.status }}</strong>
          <span class="subtle">{{ current.plate }} · {{ current.brand }} {{ current.model }}</span>
        </div>
        <div v-if="current.pending" class="pending-box">待核：{{ current.pending }}</div>

        <section v-for="group in groups" :key="group.title" class="detail-group">
          <h3 class="group-title">
            {{ group.title }}
            <span class="subtle">{{ group.fields.length }} 项</span>
          </h3>
          <div class="detail-grid">
            <div v-for="[label, value] in group.fields" :key="label" class="detail-cell">
              <span class="detail-label">{{ label }}</span>
              <span class="detail-value">{{ value }}</span>
            </div>
          </div>

          <div v-if="group.title === '维修内容' && current.processes.length > 0" class="process-block">
            <div class="process-title">工序明细（{{ current.processes.length }} 道）</div>
            <el-table :data="current.processes" size="small" border>
              <el-table-column prop="no" label="工序号" min-width="136" show-overflow-tooltip />
              <el-table-column label="工序类型 / 项目" min-width="126" show-overflow-tooltip>
                <template #default="{ row }">{{ row.repairType || row.item }}</template>
              </el-table-column>
              <el-table-column label="结算对象" min-width="104">
                <template #default="{ row }">{{ row.settleObject || current.settleObject || '—' }}</template>
              </el-table-column>
              <el-table-column prop="status" label="工序状态" width="84" />
              <el-table-column label="结算单号" min-width="136" show-overflow-tooltip>
                <template #default="{ row }">{{ row.settleNo || '—' }}</template>
              </el-table-column>
              <el-table-column label="维修金额" align="right" width="94">
                <template #default="{ row }">{{ row.repairAmount != null ? auth.formatAmount(row.repairAmount) : '—' }}</template>
              </el-table-column>
              <el-table-column label="收款金额" align="right" width="94">
                <template #default="{ row }">{{ row.received != null ? auth.formatAmount(row.received) : '—' }}</template>
              </el-table-column>
              <el-table-column label="工序结算时间" min-width="126">
                <template #default="{ row }">{{ row.settledAt || '—' }}</template>
              </el-table-column>
              <el-table-column label="技师" width="76">
                <template #default="{ row }">{{ row.technician || '—' }}</template>
              </el-table-column>
            </el-table>
          </div>
        </section>

        <section v-if="current.extraFields.length > 0" class="detail-group">
          <h3 class="group-title">
            来源扩展字段
            <span class="subtle">{{ current.extraFields.length }} 项 · {{ current.sourceSystem }}</span>
          </h3>
          <div class="detail-grid">
            <div v-for="item in current.extraFields" :key="item.label" class="detail-cell">
              <span class="detail-label">{{ item.label }}</span>
              <span class="detail-value">{{ item.value || '—' }}</span>
            </div>
          </div>
        </section>
      </template>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-drawer>

    <!-- 导入维修原表 -->
    <el-dialog v-model="importVisible" title="导入维修原表" width="920px" @closed="resetImport">
      <el-form label-width="84px">
        <el-form-item label="所属门店">
          <el-select v-model="importForm.storeId" placeholder="请选择门店" style="width: 100%">
            <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="原表文件">
          <el-upload
            v-model:file-list="fileList"
            class="import-upload"
            drag
            :auto-upload="false"
            :limit="1"
            accept=".xlsx,.xls,.csv"
            :on-change="onFileChange"
            :on-remove="onFileRemove"
          >
            <el-icon class="upload-icon"><UploadFilled /></el-icon>
            <div class="upload-text">将原表拖到此处，或 <em>点击选择文件</em></div>
            <template #tip>
              <div class="upload-tip">支持 .xlsx / .xls / .csv，上传后自动识别表头并匹配字段</div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>

      <div v-if="validated" class="validate-box">
        <div class="matched-bar">
          <span class="subtle">{{ sourceManual ? '手动指定来源' : '自动识别来源' }}</span>
          <el-select
            v-if="switchingSource"
            v-model="validated.detectedSource"
            size="small"
            class="source-switch"
            @change="onSourceChange"
          >
            <el-option v-for="t in IMPORT_TEMPLATE_NAMES" :key="t" :label="t" :value="t" />
          </el-select>
          <strong v-else>{{ validated.detectedSource }}</strong>
          <span class="subtle">· 已匹配 {{ validated.matchedFields }} 个字段</span>
          <el-button link type="primary" size="small" class="switch-btn" @click="switchingSource = !switchingSource">
            {{ switchingSource ? '完成' : '切换来源' }}
          </el-button>
        </div>
        <div class="stat-tiles">
          <div><span>总行数</span><strong>{{ validated.total }}</strong></div>
          <div><span>新增入库</span><strong class="ok">{{ validated.added }}</strong></div>
          <div><span>更新入库</span><strong class="ok">{{ validated.updated }}</strong></div>
          <div><span>重复跳过</span><strong>{{ validated.dup }}</strong></div>
          <div><span>异常待核</span><strong class="num-wait">{{ validated.exceptions.length }}</strong></div>
        </div>
        <el-table :data="validated.exceptions" size="small" border max-height="220" class="exception-table">
          <el-table-column prop="row" label="行号" width="64" />
          <el-table-column label="维修工单号" min-width="138" show-overflow-tooltip>
            <template #default="{ row }">{{ row.orderId || '—' }}</template>
          </el-table-column>
          <el-table-column label="VIN" min-width="168" show-overflow-tooltip>
            <template #default="{ row }">{{ row.vin || '—' }}</template>
          </el-table-column>
          <el-table-column label="车牌号" width="108">
            <template #default="{ row }">{{ row.plate || '—' }}</template>
          </el-table-column>
          <el-table-column prop="field" label="字段" width="120" />
          <el-table-column prop="reason" label="异常说明" min-width="180" />
          <el-table-column label="处理" min-width="180">
            <template #default="{ row }">{{ exceptionHandleText(row, false) }}</template>
          </el-table-column>
        </el-table>
      </div>

      <template #footer>
        <el-button @click="importVisible = false">取消</el-button>
        <el-button v-if="!validated" type="primary" :disabled="!canValidate" @click="runValidate">开始校验</el-button>
        <el-button v-else type="primary" @click="confirmImport">确认入库</el-button>
      </template>
    </el-dialog>

    <!-- 批次工单抽屉（留在导入批次 Tab，不跳页） -->
    <el-drawer v-model="batchDrawerVisible" :title="`批次工单 · ${activeBatch?.id ?? ''}`" size="760px" @closed="activeBatch = null">
      <template v-if="activeBatch">
        <div class="batch-meta">
          <span><strong>{{ activeBatch.template }}</strong></span>
          <span class="subtle">{{ storeName(activeBatch.storeId) }} · {{ activeBatch.file }}</span>
        </div>
        <div class="stat-tiles">
          <div><span>总行数</span><strong>{{ activeBatch.total }}</strong></div>
          <div><span>新增入库</span><strong class="ok">{{ activeBatch.added }}</strong></div>
          <div><span>更新入库</span><strong class="ok">{{ activeBatch.updated }}</strong></div>
          <div><span>重复跳过</span><strong>{{ activeBatch.dup }}</strong></div>
          <div><span>异常待核</span><strong class="num-wait">{{ activeBatch.pending }}</strong></div>
          <div v-if="activeBatch.merged"><span>工序行合并</span><strong>{{ activeBatch.merged }}</strong></div>
        </div>
        <el-table :data="activeBatchOrders" size="small" border empty-text="该批次暂无示例工单记录">
          <el-table-column label="维修工单号" min-width="170" show-overflow-tooltip>
            <template #default="{ row }">
              <button class="text-action mono" @click="openDetail(row)">{{ row.id }}</button>
            </template>
          </el-table-column>
          <el-table-column prop="plate" label="车牌号" width="96" />
          <el-table-column prop="repairType" label="维修类型" width="96" />
          <el-table-column prop="status" label="工单状态" width="84" />
          <el-table-column label="结算金额" align="right" width="102">
            <template #default="{ row }">
              <span v-if="hasMixedSettleObjects(row)" class="subtle">分工序结算</span>
              <span v-else>{{ row.settleAmount === null ? '—' : auth.formatAmount(row.settleAmount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="开单时间" min-width="136">
            <template #default="{ row }">{{ row.openedAt || '—' }}</template>
          </el-table-column>
        </el-table>
      </template>
      <template #footer>
        <el-button @click="batchDrawerVisible = false">关闭</el-button>
      </template>
    </el-drawer>

    <!-- 批次异常核对 -->
    <el-dialog v-model="exceptionVisible" :title="`异常核对 · ${exceptionBatch?.id ?? ''}`" width="1120px">
      <p class="subtle exception-tip">
        可定位到工单的异常支持在线补填，补填后工单即时生效；无法定位工单的异常需在原表更正后重新导入。
        改原表重导时，已有字段（含已补填字段）不会被旧表空值覆盖，有差异的有效值按差异更新。
      </p>
      <el-table :data="exceptionBatch?.exceptions ?? []" size="small" border empty-text="本批次无异常" class="exception-table">
        <el-table-column prop="row" label="行号" width="64" />
        <el-table-column label="维修工单号" min-width="138" show-overflow-tooltip>
          <template #default="{ row }">{{ row.orderId || '—' }}</template>
        </el-table-column>
        <el-table-column label="VIN" min-width="168" show-overflow-tooltip>
          <template #default="{ row }">{{ row.vin || '—' }}</template>
        </el-table-column>
        <el-table-column label="车牌号" width="108">
          <template #default="{ row }">{{ row.plate || '—' }}</template>
        </el-table-column>
        <el-table-column prop="field" label="字段" width="120" />
        <el-table-column prop="reason" label="异常说明" min-width="170" />
        <el-table-column label="处理" min-width="250">
          <template #default="{ row }">
            <span v-if="row.resolved" class="subtle">已补填 · {{ row.resolvedAt }}</span>
            <div v-else-if="row.orderId && row.fieldKey" class="fill-cell">
              <el-input
                v-model="fillDrafts[exceptionKey(row)]"
                size="small"
                :placeholder="fillHint(row)"
                :disabled="!auth.currentRole.canImport"
              />
              <el-button
                size="small"
                type="primary"
                :disabled="!auth.currentRole.canImport"
                @click="fillException(row)"
              >
                保存
              </el-button>
            </div>
            <span v-else class="subtle">{{ exceptionHandleText(row, true) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button type="primary" @click="exceptionVisible = false">知道了</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, type UploadFile, type UploadFiles } from 'element-plus'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { useDictStore } from '@/stores/dict'
import { useCrmDataStore } from '@/stores/crmData'
import { useViewport } from '@/layout/useViewport'
import { STORES } from '@/mock/orgData'
import {
  IMPORT_TEMPLATE_NAMES,
  REPAIR_BATCHES,
  detectImportSource,
  findImportTemplate,
  sourceHasProcess,
  type FillFieldKey,
  type ImportException,
  type RepairBatch,
  type RepairOrder
} from '@/mock/repair'
import { updated } from '@/mock/business'

const auth = useAuthStore()
const dict = useDictStore()
const crmData = useCrmDataStore()
const { repairOrders: orders } = storeToRefs(crmData)
const route = useRoute()
const { mobile } = useViewport()

const tab = ref(route.query.tab === 'batches' ? 'batches' : 'orders')
const batches = ref<RepairBatch[]>([...REPAIR_BATCHES])

/* ---------- 数据范围 ---------- */
const scopeIds = computed(() => new Set(auth.authorizedStores.map((s) => s.id)))
const scopedOrders = computed(() => orders.value.filter((o) => scopeIds.value.has(o.storeId)))
const scopedBatches = computed(() => batches.value.filter((b) => scopeIds.value.has(b.storeId)))

function storeName(id: string) {
  return STORES.find((s) => s.id === id)?.name ?? id
}

const uniq = (values: string[]) => [...new Set(values)].sort()
const statusOptions = computed(() => uniq(scopedOrders.value.map((o) => o.status)))
const sourceOptions = computed(() => uniq(scopedOrders.value.map((o) => o.sourceSystem)))
const brandOptions = computed(() => uniq(scopedOrders.value.map((o) => o.brand)))
const repairTypeOptions = computed(() =>
  uniq([
    ...dict.enabledOptions('repair-type'),
    ...scopedOrders.value.flatMap((o) => o.repairType.split('/').map((t) => t.trim()).filter(Boolean))
  ])
)
const advisorOptions = computed(() => uniq(scopedOrders.value.map((o) => o.advisor)))

function hasMixedSettleObjects(o: RepairOrder) {
  const objs = new Set(o.processes.map((p) => p.settleObject).filter(Boolean))
  return objs.size > 1
}

/* ---------- 查询与分页 ---------- */
const timeType = ref<'openedAt' | 'settledAt' | 'deliveredAt'>('openedAt')
const range = ref<string[] | null>(null)
const keyword = ref(typeof route.query.q === 'string' ? route.query.q : '')
const storeId = ref('')
const status = ref('')
const sourceSystem = ref('')
const brand = ref('')
const repairType = ref('')
const advisor = ref('')
const pendingOnly = ref(false)
const expanded = ref(false)

const orderPage = ref(1)
const orderPageSize = ref(10)
const batchPage = ref(1)
const batchPageSize = ref(10)

const filtered = computed(() =>
  scopedOrders.value.filter((o) => {
    if (range.value && range.value.length === 2) {
      const day = o[timeType.value]?.slice(0, 10)
      if (timeType.value === 'openedAt') {
        // 开单时间缺失的待核工单仍保留，避免按日期筛选后从列表消失
        if (day && (day < range.value[0] || day > range.value[1])) return false
      } else if (!day || day < range.value[0] || day > range.value[1]) {
        return false
      }
    }
    if (storeId.value && o.storeId !== storeId.value) return false
    if (status.value && o.status !== status.value) return false
    if (sourceSystem.value && o.sourceSystem !== sourceSystem.value) return false
    if (brand.value && o.brand !== brand.value) return false
    if (repairType.value && !o.repairType.split('/').map((t) => t.trim()).includes(repairType.value)) return false
    if (advisor.value && o.advisor !== advisor.value) return false
    if (pendingOnly.value && !o.pending) return false
    if (keyword.value) {
      const text = [o.id, o.plate, o.vin ?? '', o.ownerName, o.ownerPhone, o.driverName, o.driverPhone].join(' ').toUpperCase()
      if (!text.includes(keyword.value.toUpperCase())) return false
    }
    return true
  })
)

const pagedOrders = computed(() => {
  const start = (orderPage.value - 1) * orderPageSize.value
  return filtered.value.slice(start, start + orderPageSize.value)
})

function rowIndex(idx: number) {
  return (orderPage.value - 1) * orderPageSize.value + idx + 1
}

const pagedBatches = computed(() => {
  const start = (batchPage.value - 1) * batchPageSize.value
  return scopedBatches.value.slice(start, start + batchPageSize.value)
})

watch([timeType, range, keyword, storeId, status, sourceSystem, brand, repairType, advisor, pendingOnly], () => {
  orderPage.value = 1
})

function resetFilters() {
  timeType.value = 'openedAt'
  range.value = null
  keyword.value = ''
  storeId.value = ''
  status.value = ''
  sourceSystem.value = ''
  brand.value = ''
  repairType.value = ''
  advisor.value = ''
  pendingOnly.value = false
  orderPage.value = 1
}

/* ---------- 导出（受权限管控） ---------- */
function exportCsv() {
  if (!auth.currentRole.canExport) {
    ElMessage.warning('当前岗位无导出权限')
    return
  }
  const rows = filtered.value
  if (!rows.length) {
    ElMessage.warning('当前条件下没有可导出的维修工单')
    return
  }
  const headers = ['维修工单号', '工单状态', '待核原因', '车牌号', '车主姓名', '车主联系电话', '送修人', '车辆品牌', '车型', 'VIN车架号', '维修类型', '服务顾问', '维修金额', '结算金额', '收款金额', '开单时间', '结算时间', '交车时间', '所属门店', '来源系统']
  const escapeCell = (v: string) => `"${v.replace(/"/g, '""')}"`
  const fmtMoney = (o: RepairOrder, v: number | null) =>
    hasMixedSettleObjects(o) ? '分工序结算' : v === null ? '' : auth.formatAmount(v)
  const lines = [
    headers.map(escapeCell).join(','),
    ...rows.map((o) =>
      [
        o.id,
        o.status,
        o.pending ?? '',
        o.plate,
        o.ownerName || '',
        o.ownerPhone ? auth.formatPhone(o.ownerPhone) : '',
        o.driverName || '',
        o.brand,
        o.model,
        o.vin ?? '',
        o.repairType,
        o.advisor,
        fmtMoney(o, o.repairAmount),
        fmtMoney(o, o.settleAmount),
        fmtMoney(o, o.received),
        o.openedAt,
        o.settledAt ?? '',
        o.deliveredAt ?? '',
        storeName(o.storeId),
        o.sourceSystem
      ]
        .map(escapeCell)
        .join(',')
    )
  ]
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = '维修工单_20261223.csv'
  link.click()
  URL.revokeObjectURL(url)
  ElMessage.success(`已导出 ${rows.length} 条维修工单`)
}

/* ---------- 详情（33 字段） ---------- */
const detailVisible = ref(false)
const current = ref<RepairOrder | null>(null)

function openDetail(row: RepairOrder) {
  current.value = row
  detailVisible.value = true
}

const DASH = '—'
const yn = (v: boolean | null) => (v === null ? DASH : v ? '是' : '否')
const money = (v: number | null) => (v === null ? DASH : auth.formatAmount(v))
const orDash = (v: string | null) => v || DASH
const orderMoney = (o: RepairOrder, v: number | null) => (hasMixedSettleObjects(o) ? '分工序结算' : money(v))

const groups = computed(() => {
  const o = current.value
  if (!o) return []
  return [
    {
      title: '工单信息',
      fields: [
        ['所属门店', storeName(o.storeId)],
        ['来源系统', o.sourceSystem],
        ['维修工单号', o.id],
        ['开单时间', o.openedAt || DASH],
        ['服务顾问', o.advisor],
        ['工单状态', o.status]
      ] as [string, string][]
    },
    {
      title: '车辆信息',
      fields: [
        ['VIN 车架号', o.vin ?? '缺失（待核）'],
        ['车牌号', o.plate],
        ['车辆品牌', o.brand],
        ['车型', o.model],
        ['进厂里程', o.mileage === null ? DASH : `${o.mileage.toLocaleString('zh-CN')} 公里`]
      ] as [string, string][]
    },
    {
      title: '联系人',
      fields: [
        ['车主姓名', o.ownerName || DASH],
        ['车主联系电话', o.ownerPhone ? auth.formatPhone(o.ownerPhone) : DASH],
        ['送修人姓名', o.driverName || DASH],
        ['送修人手机', o.driverPhone ? auth.formatPhone(o.driverPhone) : DASH]
      ] as [string, string][]
    },
    {
      title: '维修内容',
      fields: [
        ['维修类型', o.repairType],
        ['维修细分', o.repairSubType || DASH],
        ['维修项目摘要', o.itemSummary || DASH],
        ...(o.processes.length > 0
          ? ([
              ['工序号', o.processes.map((p) => p.no).join('、')],
              ['工序状态', o.processes.map((p) => p.status).join('、')]
            ] as [string, string][])
          : [])
      ] as [string, string][]
    },
    {
      title: '维修进度',
      fields: [
        ['是否竣工', yn(o.completed)],
        ['竣工时间', orDash(o.completedAt)],
        ['结算时间', orDash(o.settledAt)],
        ['是否结清', yn(o.paidOff)],
        ['是否交车', yn(o.delivered)],
        ['交车时间', orDash(o.deliveredAt)]
      ] as [string, string][]
    },
    {
      title: '费用结算',
      fields: [
        ['结算单号', orDash(o.settleNo)],
        ['结算对象', o.settleObject],
        ['维修金额', orderMoney(o, o.repairAmount)],
        ['结算金额', orderMoney(o, o.settleAmount)],
        ['应收金额', money(o.receivable)],
        ['收款金额', orderMoney(o, o.received)],
        ...(o.actualTotal !== null || o.sourceSystem.includes('福特')
          ? ([['实收维修总费用', money(o.actualTotal)]] as [string, string][])
          : [])
      ] as [string, string][]
    }
  ]
})

/* ---------- 导入 ---------- */
const importVisible = ref(false)
const importForm = reactive({ storeId: '', file: '' })
const fileList = ref<UploadFiles>([])
const validated = ref<{
  detectedSource: string
  matchedFields: number
  total: number
  added: number
  updated: number
  dup: number
  exceptions: ImportException[]
} | null>(null)
const canValidate = computed(() => !!(importForm.storeId && importForm.file))
const switchingSource = ref(false)
const sourceManual = ref(false)

watch(
  () => [importForm.storeId, importForm.file],
  () => {
    validated.value = null
    switchingSource.value = false
    sourceManual.value = false
  }
)

function openImport() {
  resetImport()
  importVisible.value = true
}

function resetImport() {
  importForm.storeId = ''
  importForm.file = ''
  fileList.value = []
  validated.value = null
  switchingSource.value = false
  sourceManual.value = false
}

function detectSource(storeId: string, fileName: string) {
  const store = STORES.find((s) => s.id === storeId)
  return detectImportSource(store?.name ?? '', fileName, store?.brandName ?? '').name
}

function onSourceChange(source: string) {
  if (!validated.value) return
  validated.value.matchedFields = findImportTemplate(source)?.matchedFields ?? 25
  sourceManual.value = true
  switchingSource.value = false
}

function onFileChange(file: UploadFile, files: UploadFiles) {
  fileList.value = files.slice(-1)
  importForm.file = file.name
}

function onFileRemove() {
  importForm.file = ''
  fileList.value = []
}

function runValidate() {
  if (!canValidate.value) return
  if (/估价|结算单明细/.test(importForm.file)) {
    ElMessage.warning('当前文件不是维修工单原表，估价单或结算单明细需单独处理，不能按维修工单入库')
    return
  }
  const detectedSource = detectSource(importForm.storeId, importForm.file)
  const exceptions: ImportException[] = [
    { row: 12, orderId: 'ARO26122305', vin: null, plate: '鲁B·68E12', field: 'VIN 车架号', reason: '缺失，保留工单待核', fieldKey: 'vin' },
    { row: 27, orderId: null, vin: 'LSGUA84L0NE612340', plate: '鲁B·91A04', field: '所属门店', reason: '服务店码未匹配，暂存待核' },
    { row: 58, orderId: 'ARO26122319', vin: 'LSVNV4A41N2094451', plate: '鲁B·32M77', field: '车主联系电话', reason: '原表为空，不用送修人电话代填', fieldKey: 'ownerPhone' },
    { row: 93, orderId: 'ARO26122328', vin: 'LFV3A28K9N3188204', plate: '鲁B·45C19', field: '开单时间', reason: '日期格式无法识别，留空待核', fieldKey: 'openedAt' }
  ]
  validated.value = {
    detectedSource,
    matchedFields: findImportTemplate(detectedSource)?.matchedFields ?? 28,
    total: 128,
    added: 96,
    updated: 19,
    dup: 9,
    exceptions
  }
  switchingSource.value = false
  sourceManual.value = false
}

function confirmImport() {
  if (!validated.value) return
  const v = validated.value
  const seq = String(batches.value.length + 1).padStart(2, '0')
  const batchId = `PB-20261223-${seq}`
  const templateInfo = findImportTemplate(v.detectedSource)
  batches.value.unshift({
    id: batchId,
    template: v.detectedSource,
    storeId: importForm.storeId,
    file: importForm.file,
    total: v.total,
    added: v.added,
    updated: v.updated,
    dup: v.dup,
    pending: v.exceptions.length,
    merged: templateInfo?.hasProcess ? 4 : undefined,
    time: '2026-12-23 09:40',
    exceptions: v.exceptions.map((e) => ({ ...e }))
  })

  const sourceSystem = templateInfo?.sourceSystem ?? '别克 DMS 2.0'
  const keepProcess = sourceHasProcess(sourceSystem)
  const existingIds = new Set(orders.value.map((o) => `${o.storeId}|${o.id}`))

  const makeOrder = (id: string, extra: Partial<RepairOrder>): RepairOrder => ({
    id,
    storeId: importForm.storeId,
    sourceSystem,
    openedAt: '2026-12-23 09:38',
    advisor: '值班顾问',
    status: keepProcess ? '已开单' : '在修',
    batchId,
    pending: null,
    vin: null,
    plate: '',
    // 车辆品牌按原表取值；演示导入不拿门店代理品牌代填
    brand: '',
    model: '',
    mileage: null,
    ownerName: '',
    ownerPhone: '',
    driverName: '',
    driverPhone: '',
    repairType: '维修',
    repairSubType: '',
    itemSummary: '',
    processes: keepProcess
      ? [
          {
            no: `${id}01`,
            item: '待核工序',
            repairType: '一般维修',
            settleObject: '自费维修',
            status: '已开单',
            completed: false
          }
        ]
      : [],
    completed: null,
    completedAt: null,
    settledAt: null,
    paidOff: null,
    delivered: null,
    deliveredAt: null,
    settleNo: null,
    settleObject: '自费维修',
    repairAmount: null,
    settleAmount: null,
    receivable: null,
    received: null,
    actualTotal: null,
    extraFields: [],
    ...extra
  })

  const incoming: RepairOrder[] = [
    makeOrder(`IMP${seq}01`, { vin: 'LSGTSTA0000000001', plate: '鲁B·A1001' }),
    makeOrder(`IMP${seq}02`, { vin: 'LSGTSTA0000000002', plate: '鲁B·A1002' }),
    makeOrder('ARO26122305', {
      vin: null,
      plate: '鲁B·68E12',
      pending: 'VIN 缺失，无法关联车辆，保留工单待核'
    }),
    makeOrder('ARO26122319', {
      vin: 'LSVNV4A41N2094451',
      plate: '鲁B·32M77',
      ownerName: '待核车主',
      ownerPhone: '',
      pending: '原表车主联系电话缺失，未以送修人电话代填'
    }),
    makeOrder('ARO26122328', {
      vin: 'LFV3A28K9N3188204',
      plate: '鲁B·45C19',
      openedAt: '',
      pending: '开单时间格式无法识别，留空待核'
    })
  ]

  orders.value.unshift(...incoming.filter((o) => !existingIds.has(`${o.storeId}|${o.id}`)))

  importVisible.value = false
  tab.value = 'batches'
  ElMessage.success(`已导入 ${v.added + v.updated} 条工单（新增 ${v.added}，更新 ${v.updated}），${v.exceptions.length} 条待核`)
}

/* ---------- 批次工单与异常 ---------- */
const batchDrawerVisible = ref(false)
const activeBatch = ref<RepairBatch | null>(null)
const activeBatchOrders = computed(() =>
  activeBatch.value ? scopedOrders.value.filter((o) => o.batchId === activeBatch.value?.id) : []
)

function openBatchOrders(row: RepairBatch) {
  activeBatch.value = row
  batchDrawerVisible.value = true
}

const exceptionVisible = ref(false)
const exceptionBatch = ref<RepairBatch | null>(null)

function openExceptions(row: RepairBatch) {
  exceptionBatch.value = row
  exceptionVisible.value = true
}

/* 在线补填：仅开放可定位到工单的字段；补填后工单即时生效。重导时不覆盖已有字段，有差异的有效值按差异更新 */
const FILL_RULES: Record<FillFieldKey, { label: string; hint: string; test: (v: string) => boolean }> = {
  vin: { label: 'VIN', hint: '17 位 VIN 车架号', test: (v) => /^[A-HJ-NPR-Z0-9]{17}$/i.test(v) },
  ownerPhone: { label: '车主联系电话', hint: '11 位手机号', test: (v) => /^1\d{10}$/.test(v) },
  openedAt: { label: '开单时间', hint: 'YYYY-MM-DD HH:mm', test: (v) => /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(v) }
}
const fillDrafts = reactive<Record<string, string>>({})

function fillHint(exc: ImportException) {
  return exc.fieldKey ? FILL_RULES[exc.fieldKey].hint : ''
}

function exceptionHandleText(exc: ImportException, afterImport: boolean) {
  if (exc.resolved) return `已补填 · ${exc.resolvedAt ?? ''}`
  if (!exc.orderId) return '无法定位工单，需改原表重导'
  if (exc.fieldKey) {
    return afterImport ? '可在线补填，也可改原表重导' : '入库后可在线补填，也可改原表重导'
  }
  return '已定位工单，该字段请改原表重导'
}

function exceptionKey(exc: ImportException) {
  return `${exceptionBatch.value?.id}|${exc.row}|${exc.fieldKey}`
}

function fillException(exc: ImportException) {
  if (!exceptionBatch.value || !exc.orderId || !exc.fieldKey) return
  const rule = FILL_RULES[exc.fieldKey]
  const value = (fillDrafts[exceptionKey(exc)] ?? '').trim()
  if (!rule.test(value)) {
    ElMessage.warning(`${rule.label}格式不正确，请按「${rule.hint}」填写`)
    return
  }
  const order = orders.value.find(
    (o) => o.id === exc.orderId && o.storeId === exceptionBatch.value?.storeId
  )
  if (!order) {
    ElMessage.warning('未找到对应工单，请改原表重导')
    return
  }

  if (exc.fieldKey === 'vin') {
    order.vin = value.toUpperCase()
    exc.vin = order.vin
  } else if (exc.fieldKey === 'ownerPhone') order.ownerPhone = value
  else order.openedAt = value

  exc.resolved = true
  exc.resolvedAt = '2026-12-23 09:50'
  exceptionBatch.value.pending = exceptionBatch.value.exceptions.filter((e) => !e.resolved).length

  // 该工单在所有批次中已无未处理异常时，清除待核标记
  const stillOpen = batches.value.some((b) => b.exceptions.some((e) => !e.resolved && e.orderId === exc.orderId))
  if (!stillOpen) order.pending = null

  delete fillDrafts[exceptionKey(exc)]
  ElMessage.success(`已补填${rule.label}，工单已更新`)
}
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

.toolbar.more {
  border-top: 1px dashed var(--cd-border-subtle);
  background: #fcfdff;
}

.order-filters {
  gap: 8px;
}

.filter-time {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.filter-time .time-type {
  width: 112px;
}

.filter-time :deep(.range) {
  flex: 0 0 268px;
  width: 268px;
  max-width: 268px;
}

.order-filters .query {
  flex: 0 0 280px;
  width: 280px;
  max-width: 280px;
}

.order-filters .store-select {
  width: 168px;
}

.order-filters :deep(.el-select__wrapper),
.order-filters :deep(.el-input__wrapper),
.order-filters :deep(.el-range-editor) {
  min-height: 32px;
  height: 32px;
}

.toolbar.more :deep(.el-select) {
  width: 150px;
}

.proc-count {
  margin-left: 4px;
  font-size: 12px;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
}

.num-wait {
  color: #b45309;
  font-weight: 600;
}

.drawer-sub {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.pending-box {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 12.5px;
  margin-bottom: 6px;
}

.detail-group {
  margin-top: 18px;
}

.group-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13.5px;
  font-weight: 600;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--cd-border-subtle);
  margin-bottom: 4px;
}

.batch-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
  font-size: 13px;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 16px;
  padding-top: 8px;
}

.detail-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 6px 10px;
  background: #f8fafc;
  border-radius: 6px;
}

.detail-label {
  font-size: 11.5px;
  color: var(--cd-muted);
}

.detail-value {
  font-size: 13px;
  color: var(--cd-text);
  word-break: break-all;
}

@media (max-width: 665px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .stat-tiles {
    grid-template-columns: repeat(2, 1fr);
  }

  .filter-time,
  .filter-time .time-type,
  .filter-time :deep(.range),
  .order-filters .query,
  .order-filters .store-select {
    width: 100%;
    max-width: none;
    flex: 1 1 100%;
  }

  .filter-time {
    flex-wrap: wrap;
  }
}

.process-block {
  margin-top: 12px;
}

.process-title {
  font-size: 12.5px;
  font-weight: 600;
  margin-bottom: 8px;
}

.import-upload {
  width: 100%;
}

.upload-icon {
  font-size: 32px;
  color: var(--cd-link);
  margin: 6px 0;
}

.upload-text {
  font-size: 13px;
  color: var(--cd-text);
}

.upload-text em {
  color: var(--cd-link);
  font-style: normal;
}

.upload-tip {
  font-size: 12px;
  color: var(--cd-muted);
  margin-top: 4px;
}

.validate-box {
  margin-top: 6px;
  border-top: 1px solid var(--cd-border-subtle);
  padding-top: 14px;
}

.matched-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
  font-size: 13px;
}

.source-switch {
  width: 220px;
}

.switch-btn {
  margin-left: auto;
}

.stat-tiles {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
  margin-bottom: 12px;
}

.stat-tiles > div {
  background: var(--cd-pale);
  border: 1px solid var(--cd-border-subtle);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-tiles span {
  font-size: 12px;
  color: var(--cd-muted);
}

.stat-tiles strong {
  font-size: 18px;
  font-weight: 650;
}

.stat-tiles .ok {
  color: #077961;
}

.exception-tip {
  margin-bottom: 12px;
}

.fill-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.order-table :deep(th .cell),
.order-table :deep(td .cell) {
  white-space: nowrap;
}

.exception-table :deep(.el-table__cell .cell) {
  white-space: nowrap;
}
</style>
