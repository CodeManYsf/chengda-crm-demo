<template>
  <div class="page">
    <div class="page-header">
      <div class="title-block">
        <h1 class="page-title">客诉台账</h1>
        <span class="subtle desktop-only">12 月 24 日 21:30 更新</span>
      </div>
      <div class="header-actions">
        <el-button icon="Plus" @click="openCreate()">新建客诉</el-button>
        <el-button v-if="auth.canImportModule('/complaint')" type="primary" icon="DocumentAdd" @click="openImportDialog">
          导入客诉台账
        </el-button>
      </div>
    </div>

    <div class="kpi-strip">
      <div class="kpi-card">
        <span class="kpi-label">台账总数</span>
        <strong class="kpi-value">{{ scopedCases.length }}</strong>
        <span class="kpi-sub">有效投诉 {{ validCount }} · {{ auth.currentRole.scopeLabel }}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">未闭环</span>
        <strong class="kpi-value">{{ openCount }}</strong>
        <span class="kpi-sub">待受理 / 处理中 / 待审核 / 已退回</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">已闭环</span>
        <strong class="kpi-value">{{ closedCount }}</strong>
        <span class="kpi-sub">历史关闭事项不重新派单</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">待核</span>
        <strong class="kpi-value" :class="{ 'num-warn': pendingCount > 0 }">{{ pendingCount }}</strong>
        <span class="kpi-sub">门店不明或信息待核</span>
      </div>
    </div>

    <section class="section-card">
      <el-tabs v-model="activeTab">
        <el-tab-pane :label="`客诉台账 (${filteredCases.length})`" name="ledger">
          <div class="toolbar">
            <el-input v-model.trim="keyword" class="query" clearable prefix-icon="Search" placeholder="客诉编号、客户、电话、车牌、问题描述、处理人" />
            <el-select v-if="auth.authorizedStores.length > 1" v-model="storeFilter" clearable placeholder="所属门店" style="width: 132px">
              <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
            <el-select v-model="statusFilter" clearable placeholder="处理状态" style="width: 118px">
              <el-option v-for="st in COMPLAINT_STATUSES" :key="st" :label="st" :value="st" />
            </el-select>
            <el-select v-model="levelFilter" clearable placeholder="客诉等级" style="width: 120px">
              <el-option v-for="lv in levelOptions" :key="lv" :label="lv" :value="lv" />
            </el-select>
            <el-checkbox v-model="pendingOnly">仅看待核</el-checkbox>
            <el-button @click="resetFilters">重置</el-button>
          </div>

          <el-table :data="pagedCases" row-key="id" border class="ks-table" empty-text="当前条件下没有客诉记录">
            <el-table-column type="index" label="序号" width="64" align="center" fixed="left" :index="rowIndex" />
            <el-table-column label="客诉编号" width="140" fixed="left" show-overflow-tooltip>
              <template #default="{ row }">
                <button class="text-action mono" @click="openDetail(row)">{{ row.id }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="customerName" label="客户姓名" width="100" show-overflow-tooltip />
            <el-table-column label="联系电话" width="128">
              <template #default="{ row }">{{ displayPhone(row.phone) }}</template>
            </el-table-column>
            <el-table-column label="车牌号" width="108">
              <template #default="{ row }">
                <button v-if="row.plate" class="text-action" @click="goVehicle(row)">{{ row.plate }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="model" label="车型" width="100" show-overflow-tooltip />
            <el-table-column prop="brand" label="品牌" width="72" />
            <el-table-column prop="status" label="处理状态" width="92" />
            <el-table-column prop="complaintLevel" label="客诉等级" width="100" />
            <el-table-column prop="validComplaint" label="是否有效投诉" width="116" />
            <el-table-column prop="complaintType" label="客诉类型" width="220" show-overflow-tooltip />
            <el-table-column prop="problem" label="问题描述" min-width="220" show-overflow-tooltip />
            <el-table-column prop="feedbackAt" label="反馈时间" width="120" />
            <el-table-column prop="handler" label="处理人" width="88" show-overflow-tooltip />
            <el-table-column prop="department" label="处理部门" width="120" show-overflow-tooltip />
            <el-table-column label="待核" width="66">
              <template #default="{ row }">
                <span v-if="row.pending" class="pending-text">待核</span>
              </template>
            </el-table-column>
            <el-table-column label="所属门店" width="104" show-overflow-tooltip>
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column label="操作" width="148" align="right" fixed="right">
              <template #default="{ row }">
                <div class="row-actions">
                  <el-button size="small" @click="openDetail(row)">详情</el-button>
                  <el-button size="small" type="primary" plain @click="openDetail(row, true)">办理</el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>

          <div class="table-footer">
            <span class="subtle">共 {{ filteredCases.length }} 条 · {{ auth.currentRole.scopeLabel }}</span>
            <el-pagination
              v-model:current-page="page"
              v-model:page-size="pageSize"
              :page-sizes="[10, 20, 50]"
              :total="filteredCases.length"
              layout="sizes, prev, pager, next, jumper"
              small
            />
          </div>
        </el-tab-pane>

        <el-tab-pane :label="`导入批次 (${scopedBatches.length})`" name="batches">
          <el-table :data="scopedBatches" row-key="id" border class="ks-table" empty-text="当前范围没有导入批次">
            <el-table-column prop="id" label="批次号" width="176" />
            <el-table-column prop="file" label="文件" min-width="280" show-overflow-tooltip />
            <el-table-column label="所属门店" width="104">
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column prop="sourceSystem" label="来源系统" width="160" show-overflow-tooltip />
            <el-table-column prop="total" label="总数" width="70" align="right" />
            <el-table-column prop="inserted" label="新增" width="70" align="right" />
            <el-table-column prop="updated" label="更新" width="70" align="right" />
            <el-table-column prop="dup" label="重复" width="70" align="right" />
            <el-table-column label="待核" width="70" align="right">
              <template #default="{ row }">
                <span :class="{ 'pending-text': row.pending > 0 }">{{ row.pending }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="operator" label="操作人" width="88" />
            <el-table-column prop="time" label="时间" width="144" />
            <el-table-column label="操作" width="188" align="right" fixed="right">
              <template #default="{ row }">
                <div class="row-actions">
                  <el-button size="small" @click="filterByBatch(row.id)">查看</el-button>
                  <el-button v-if="row.exceptions.length" size="small" type="primary" plain @click="openBatchExceptions(row)">
                    核对({{ row.pending }})
                  </el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </section>

    <el-drawer v-model="detailVisible" :title="detailTitle" size="680px" destroy-on-close>
      <template v-if="currentCase">
        <div v-if="currentCase.pending" class="alert-box alert-danger">
          <strong>待核：</strong>{{ currentCase.pending }}
        </div>
        <div v-if="!ksStore.canHandle(currentCase)" class="alert-box">历史已关闭事项只查询，不重新派单。</div>

        <div v-if="ksStore.canHandle(currentCase)" class="follow-panel">
          <div class="follow-panel-head">
            <h3>办理与审核</h3>
            <div class="follow-panel-tabs">
              <button type="button" class="fp-tab" :class="{ active: handleTab === 'handle' }" @click="handleTab = 'handle'">记录处理</button>
              <button type="button" class="fp-tab" :class="{ active: handleTab === 'reassign' }" @click="handleTab = 'reassign'">转派</button>
              <button type="button" class="fp-tab" :class="{ active: handleTab === 'audit' }" @click="handleTab = 'audit'">提交与审核</button>
              <button type="button" class="fp-tab" :class="{ active: handleTab === 'grade' }" @click="handleTab = 'grade'">定级</button>
            </div>
          </div>

          <div v-if="handleTab === 'handle'" class="follow-form">
            <el-input v-model.trim="handleForm.solution" size="small" placeholder="处理方案" />
            <el-input v-model.trim="handleForm.content" type="textarea" :rows="2" size="small" placeholder="本次处理记录" />
            <div class="follow-form-actions">
              <el-button type="primary" size="small" :disabled="!handleForm.content" @click="submitHandle">保存处理</el-button>
            </div>
          </div>

          <div v-else-if="handleTab === 'reassign'" class="follow-form">
            <div class="follow-form-row">
              <el-select v-model="reassignForm.newHandler" filterable allow-create default-first-option size="small" placeholder="选择或输入处理人" style="width: 180px">
                <el-option v-for="name in handlerOptions" :key="name" :label="name" :value="name" />
              </el-select>
              <el-input v-model.trim="reassignForm.reason" size="small" placeholder="转派说明（选填）" style="flex: 1" />
              <el-button type="primary" size="small" :disabled="!reassignForm.newHandler" @click="submitReassign">确认转派</el-button>
            </div>
          </div>

          <div v-else-if="handleTab === 'audit'" class="follow-form">
            <el-input v-model.trim="auditForm.solution" size="small" placeholder="提交审核的处理方案" />
            <el-input v-model.trim="auditForm.customerOpinion" size="small" placeholder="客户意见（选填）" />
            <div class="follow-form-actions">
              <el-button size="small" :disabled="!auditForm.solution" @click="submitForAudit">提交处理结果</el-button>
            </div>
            <div v-if="currentCase.status === '待审核'" class="follow-form-row">
              <el-input v-model.trim="auditForm.closeBasis" size="small" placeholder="关闭依据（选填）" style="flex: 1" />
              <el-button type="primary" size="small" @click="submitAudit(true)">审核通过</el-button>
            </div>
            <div v-if="currentCase.status === '待审核'" class="follow-form-row">
              <el-input v-model.trim="auditForm.reason" size="small" placeholder="退回原因" style="flex: 1" />
              <el-button size="small" :disabled="!auditForm.reason" @click="submitAudit(false)">审核退回</el-button>
            </div>
          </div>

          <div v-else class="follow-form">
            <div class="follow-form-row">
              <el-select v-model="gradeForm.complaintLevel" size="small" filterable clearable placeholder="客诉等级" style="width: 160px">
                <el-option v-for="item in dict.enabledOptions('complaint-level')" :key="item" :label="item" :value="item" />
              </el-select>
              <el-select v-model="gradeForm.validComplaint" size="small" placeholder="是否有效投诉" style="width: 140px">
                <el-option label="是" value="是" />
                <el-option label="否" value="否" />
                <el-option label="待核" value="待核" />
              </el-select>
              <el-button type="primary" size="small" @click="submitGrade">保存定级</el-button>
            </div>
            <div class="follow-form-row">
              <el-select v-model="upgradeForm.escalated" size="small" placeholder="是否触发升级" clearable style="width: 140px">
                <el-option label="是" value="是" />
                <el-option label="否" value="否" />
              </el-select>
              <el-input v-model.trim="upgradeForm.escalateTo" size="small" placeholder="升级对象" style="width: 140px" />
              <el-input v-model.trim="upgradeForm.escalateReason" size="small" placeholder="升级原因" style="flex: 1" />
            </div>
            <div class="follow-form-row">
              <el-select v-model="upgradeForm.brandReview" size="small" placeholder="品牌总监审阅" clearable style="width: 140px">
                <el-option label="是" value="是" />
                <el-option label="否" value="否" />
              </el-select>
              <el-input v-model.trim="upgradeForm.brandReviewOpinion" size="small" placeholder="品牌总监审阅意见" style="flex: 1" />
              <el-select v-model="upgradeForm.presidentReview" size="small" placeholder="总裁审阅" clearable style="width: 120px">
                <el-option label="是" value="是" />
                <el-option label="否" value="否" />
              </el-select>
              <el-button size="small" @click="submitUpgrade">补录升级信息</el-button>
            </div>
          </div>

          <div v-if="currentCase.logs.length" class="follow-log-list">
            <div v-for="log in currentCase.logs" :key="log.id" class="follow-log-item">
              <div class="follow-log-meta">
                <span class="follow-log-tag" :class="log.type">{{ logLabel(log.type) }}</span>
                <strong>{{ log.operator }}</strong>
                <span class="subtle">{{ log.time }}</span>
              </div>
              <div class="follow-log-text">{{ log.content }}</div>
            </div>
          </div>
        </div>

        <div v-for="grp in detailGroups" :key="grp.title" class="detail-group">
          <div class="detail-group-head">
            <h3>{{ grp.title }}</h3>
          </div>
          <dl class="detail-dl">
            <div v-for="[k, v] in grp.rows" :key="k" class="detail-row">
              <dt>{{ k }}</dt>
              <dd>{{ v }}</dd>
            </div>
          </dl>
        </div>
      </template>
    </el-drawer>

    <el-dialog v-model="createVisible" title="新建客诉" width="640px" @closed="resetCreate">
      <el-form label-width="96px">
        <el-form-item label="所属门店" required>
          <el-select v-model="createForm.storeId" placeholder="请选择门店" style="width: 100%">
            <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="`${s.name}（${s.brandName}）`" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="反馈来源" required>
          <el-select v-model="createForm.feedbackSource" style="width: 100%">
            <el-option v-for="src in dict.enabledOptions('complaint-source')" :key="src" :label="src" :value="src" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="createForm.callbackId" label="关联回访">
          <el-input :model-value="createForm.callbackId" disabled />
        </el-form-item>
        <el-form-item label="问题描述" required>
          <el-input v-model.trim="createForm.problem" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="客户姓名">
          <el-input v-model.trim="createForm.customerName" />
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input v-model.trim="createForm.phone" />
        </el-form-item>
        <el-form-item label="车牌号">
          <el-input v-model.trim="createForm.plate" />
        </el-form-item>
        <el-form-item label="品牌">
          <el-input v-model.trim="createForm.brand" />
        </el-form-item>
        <el-form-item label="车型">
          <el-input v-model.trim="createForm.model" />
        </el-form-item>
        <el-form-item label="VIN">
          <el-input v-model.trim="createForm.vin" />
        </el-form-item>
        <el-form-item label="客诉类型">
          <el-select v-model="createForm.complaintType" filterable clearable placeholder="选择客诉类型" style="width: 100%">
            <el-option v-for="item in dict.enabledOptions('complaint-type')" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="客诉等级">
          <el-select v-model="createForm.complaintLevel" filterable clearable placeholder="选择客诉等级" style="width: 100%">
            <el-option v-for="item in dict.enabledOptions('complaint-level')" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" :disabled="!createForm.storeId || !createForm.feedbackSource || !createForm.problem" @click="submitCreate">
          保存
        </el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="importVisible" title="导入客诉台账" width="920px" @closed="resetImportState">
      <el-form label-width="84px">
        <el-form-item label="所属门店" required>
          <el-select v-model="importForm.storeId" placeholder="请选择门店" style="width: 100%">
            <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="`${s.name}（${s.brandName}）`" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="原表文件">
          <el-upload
            v-model:file-list="importFileList"
            drag
            :auto-upload="false"
            :limit="1"
            accept=".csv,.xlsx,.xls"
            :on-change="onImportFileChange"
            :on-remove="onImportFileRemove"
          >
            <el-icon class="upload-icon"><UploadFilled /></el-icon>
            <div class="upload-text">将原表拖到此处，或 <em>点击选择文件</em></div>
            <template #tip>
              <div class="upload-tip">演示环境解析 CSV。表头兼容月报、周报 26 列。周报与月报同一问题只计一次。</div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>

      <div v-if="importValidated" class="validate-box">
        <div class="matched-bar">
          <span class="subtle">已匹配 {{ importValidated.matchedFields }} 列</span>
          <span class="subtle">· {{ importValidated.fileName }}</span>
        </div>
        <div class="stat-tiles">
          <div><span>总行数</span><strong>{{ importValidated.total }}</strong></div>
          <div><span>新增入库</span><strong class="ok">{{ importValidated.added }}</strong></div>
          <div><span>更新入库</span><strong class="ok">{{ importValidated.updated }}</strong></div>
          <div><span>重复跳过</span><strong>{{ importValidated.dup }}</strong></div>
          <div><span>异常待核</span><strong class="num-wait">{{ importValidated.pending }}</strong></div>
        </div>
        <el-table v-if="importValidated.exceptions.length" :data="importValidated.exceptions" size="small" border max-height="220">
          <el-table-column prop="row" label="行号" width="64" />
          <el-table-column prop="plate" label="车牌号" width="108" />
          <el-table-column prop="field" label="字段" width="120" />
          <el-table-column prop="reason" label="异常说明" min-width="180" />
        </el-table>
      </div>

      <template #footer>
        <el-button @click="importVisible = false">取消</el-button>
        <el-button v-if="!importValidated" type="primary" :disabled="!canValidateImport" @click="runImportValidate">开始校验</el-button>
        <el-button v-else type="primary" @click="confirmImport">确认入库（{{ importValidated.records.length }} 条）</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="excVisible" :title="`批次异常核对 · ${activeExcBatch?.id || ''}`" width="720px" destroy-on-close>
      <el-table v-if="activeExcBatch" :data="activeExcBatch.exceptions" border size="small">
        <el-table-column prop="row" label="行号" width="64" />
        <el-table-column prop="caseId" label="客诉编号" width="140" />
        <el-table-column prop="plate" label="车牌" width="96" />
        <el-table-column prop="field" label="异常字段" width="110" />
        <el-table-column prop="reason" label="异常原因" min-width="180" />
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, type UploadFile, type UploadFiles } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import { useDictStore } from '@/stores/dict'
import { useComplaintStore } from '@/stores/complaint'
import { STORES } from '@/mock/orgData'
import {
  COMPLAINT_STATUSES,
  type ComplaintBatch,
  type ComplaintCase,
  type ComplaintLogType
} from '@/mock/complaint'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const dict = useDictStore()
const ksStore = useComplaintStore()

const activeTab = ref<'ledger' | 'batches'>('ledger')
const keyword = ref('')
const storeFilter = ref('')
const statusFilter = ref('')
const levelFilter = ref('')
const pendingOnly = ref(false)
const batchFilter = ref('')
const page = ref(1)
const pageSize = ref(10)

watch([keyword, storeFilter, statusFilter, levelFilter, pendingOnly, batchFilter, pageSize], () => {
  page.value = 1
})

function inScope(storeId: string) {
  if (!storeId) return auth.currentRole.scopeType === 'ALL'
  return auth.authorizedStores.some((s) => s.id === storeId)
}

const scopedCases = computed(() => ksStore.cases.filter((c) => inScope(c.storeId)))
const validCount = computed(() => scopedCases.value.filter((c) => c.validComplaint === '是').length)
const openCount = computed(() => scopedCases.value.filter((c) => ['待受理', '处理中', '待审核', '已退回'].includes(c.status)).length)
const closedCount = computed(() => scopedCases.value.filter((c) => c.status === '已闭环').length)
const pendingCount = computed(() => scopedCases.value.filter((c) => c.pending).length)
const levelOptions = computed(() => [...new Set(scopedCases.value.map((c) => c.complaintLevel).filter(Boolean))])

const filteredCases = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return scopedCases.value.filter((c) => {
    if (storeFilter.value && c.storeId !== storeFilter.value) return false
    if (statusFilter.value && c.status !== statusFilter.value) return false
    if (levelFilter.value && c.complaintLevel !== levelFilter.value) return false
    if (pendingOnly.value && !c.pending) return false
    if (batchFilter.value && c.batchId !== batchFilter.value) return false
    if (!q) return true
    return [c.id, c.customerName, c.phone, c.plate, c.problem, c.handler, c.department, c.complaintType].join(' ').toLowerCase().includes(q)
  })
})

const pagedCases = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredCases.value.slice(start, start + pageSize.value)
})

const scopedBatches = computed(() =>
  ksStore.batches.filter((b) => !b.storeId ? auth.currentRole.scopeType === 'ALL' : inScope(b.storeId))
)

function rowIndex(i: number) {
  return (page.value - 1) * pageSize.value + i + 1
}

function resetFilters() {
  keyword.value = ''
  storeFilter.value = ''
  statusFilter.value = ''
  levelFilter.value = ''
  pendingOnly.value = false
  batchFilter.value = ''
}

function storeName(storeId: string) {
  if (!storeId) return '门店待核'
  return STORES.find((s) => s.id === storeId)?.name || storeId
}

function displayPhone(phone: string) {
  if (!phone) return ''
  return auth.formatPhone(phone)
}

function goVehicle(row: ComplaintCase) {
  if (row.plate) router.push({ path: '/customer', query: { q: row.plate } })
}

function filterByBatch(batchId: string) {
  resetFilters()
  batchFilter.value = batchId
  activeTab.value = 'ledger'
}

const detailVisible = ref(false)
const currentId = ref('')
const currentCase = computed(() => ksStore.cases.find((c) => c.id === currentId.value) || null)
const detailTitle = computed(() => (currentCase.value ? `客诉详情 · ${currentCase.value.id}` : '客诉详情'))
const handleTab = ref<'handle' | 'reassign' | 'audit' | 'grade'>('handle')
const handleForm = ref({ content: '', solution: '' })
const reassignForm = ref({ newHandler: '', reason: '' })
const auditForm = ref({ solution: '', customerOpinion: '', closeBasis: '', reason: '' })
const gradeForm = ref({ complaintLevel: '', validComplaint: '待核' })
const upgradeForm = ref({ escalated: '', escalateTo: '', escalateReason: '', brandReview: '', brandReviewOpinion: '', presidentReview: '' })
const handlerOptions = computed(() => [...new Set(scopedCases.value.map((c) => c.handler).filter(Boolean))])

function openDetail(row: ComplaintCase, handling = false) {
  currentId.value = row.id
  handleTab.value = handling && ksStore.canHandle(row) ? 'handle' : 'handle'
  handleForm.value = { content: '', solution: row.solution }
  reassignForm.value = { newHandler: '', reason: '' }
  auditForm.value = { solution: row.solution, customerOpinion: row.customerOpinion, closeBasis: '', reason: '' }
  gradeForm.value = { complaintLevel: row.complaintLevel, validComplaint: row.validComplaint || '待核' }
  upgradeForm.value = {
    escalated: row.escalated,
    escalateTo: row.escalateTo,
    escalateReason: row.escalateReason,
    brandReview: row.brandReview,
    brandReviewOpinion: row.brandReviewOpinion,
    presidentReview: row.presidentReview
  }
  detailVisible.value = true
}

function submitHandle() {
  if (!currentCase.value) return
  const ok = ksStore.addHandle({
    id: currentCase.value.id,
    operator: auth.userName,
    content: handleForm.value.content,
    solution: handleForm.value.solution
  })
  if (!ok) return
  handleForm.value.content = ''
  ElMessage.success('已记录本次处理')
}

function submitReassign() {
  if (!currentCase.value) return
  const ok = ksStore.reassignCase({
    id: currentCase.value.id,
    newHandler: reassignForm.value.newHandler,
    operator: auth.userName,
    reason: reassignForm.value.reason
  })
  if (!ok) return
  reassignForm.value = { newHandler: '', reason: '' }
  ElMessage.success('已转派处理人')
}

function submitForAudit() {
  if (!currentCase.value) return
  const ok = ksStore.submitResult({
    id: currentCase.value.id,
    operator: auth.userName,
    solution: auditForm.value.solution,
    customerOpinion: auditForm.value.customerOpinion
  })
  if (!ok) return
  ElMessage.success('处理结果已提交审核，尚未关单')
}

function submitAudit(pass: boolean) {
  if (!currentCase.value) return
  const ok = ksStore.auditCase({
    id: currentCase.value.id,
    operator: auth.userName,
    pass,
    reason: auditForm.value.reason,
    closeBasis: auditForm.value.closeBasis
  })
  if (!ok) {
    ElMessage.warning(pass ? '当前状态不能审核关闭' : '退回原因必填')
    return
  }
  ElMessage.success(pass ? '已审核关闭' : '已退回')
}

function submitGrade() {
  if (!currentCase.value) return
  const ok = ksStore.gradeCase({
    id: currentCase.value.id,
    operator: auth.userName,
    complaintLevel: gradeForm.value.complaintLevel,
    validComplaint: gradeForm.value.validComplaint
  })
  if (!ok) return
  ElMessage.success('已保存定级')
}

function submitUpgrade() {
  if (!currentCase.value) return
  const ok = ksStore.saveUpgrade({
    id: currentCase.value.id,
    operator: auth.userName,
    ...upgradeForm.value
  })
  if (!ok) return
  ElMessage.success('已补录升级信息')
}

function logLabel(type: ComplaintLogType) {
  if (type === 'reassign') return '转派'
  if (type === 'submit') return '提交审核'
  if (type === 'audit') return '审核'
  if (type === 'grade') return '定级'
  return '处理'
}

const detailGroups = computed(() => {
  const c = currentCase.value
  if (!c) return []
  return [
    {
      title: '1. 问题与定级',
      rows: [
        ['问题描述', c.problem],
        ['客诉类型', c.complaintType],
        ['客诉等级', c.complaintLevel],
        ['是否有效投诉', c.validComplaint],
        ['来源满意度', c.sourceScore],
        ['客户意见', c.customerOpinion]
      ] as [string, string][]
    },
    {
      title: '2. 客户与车辆',
      rows: [
        ['客户姓名', c.customerName],
        ['联系电话', displayPhone(c.phone)],
        ['车牌号', c.plate],
        ['车型', c.model],
        ['品牌', c.brand],
        ['VIN', c.vin]
      ] as [string, string][]
    },
    {
      title: '3. 受理与处理',
      rows: [
        ['反馈来源', c.feedbackSource],
        ['反馈时间', c.feedbackAt],
        ['受理人', c.acceptor],
        ['处理人', c.handler],
        ['涉及岗位员工', c.involvedStaff],
        ['处理部门', c.department],
        ['处理方案', c.solution],
        ['根因分类', c.rootCause],
        ['是否管理问题', c.managementIssue],
        ['管理描述', c.managementDesc],
        ['闭环时效', c.closeSla]
      ] as [string, string][]
    },
    {
      title: '4. 升级与关闭',
      rows: [
        ['是否触发升级', c.escalated],
        ['升级对象', c.escalateTo],
        ['升级原因', c.escalateReason],
        ['是否需品牌总监审阅', c.brandReview],
        ['品牌总监审阅意见', c.brandReviewOpinion],
        ['是否需总裁审阅', c.presidentReview],
        ['关闭人', c.closer],
        ['关闭时间', c.closedAt],
        ['关闭依据', c.closeBasis]
      ] as [string, string][]
    },
    {
      title: '5. 关联与批次',
      rows: [
        ['关联回访', c.callbackId],
        ['关联维修工单', c.workOrderNo],
        ['来源原单号', c.sourceNo],
        ['来源系统', c.sourceSystem],
        ['来源文件', c.sourceFile],
        ['工作表', c.sourceSheet],
        ['原行号', c.sourceRow ? String(c.sourceRow) : ''],
        ['导入批次', c.batchId],
        ['所属门店', storeName(c.storeId)],
        ['待核原因', c.pending || '']
      ] as [string, string][]
    }
  ]
})

const createVisible = ref(false)
const createForm = ref({
  storeId: '',
  feedbackSource: '来电',
  callbackId: '',
  customerName: '',
  phone: '',
  plate: '',
  model: '',
  brand: '',
  vin: '',
  problem: '',
  complaintType: '',
  complaintLevel: ''
})

function resetCreate() {
  createForm.value = {
    storeId: '',
    feedbackSource: '来电',
    callbackId: '',
    customerName: '',
    phone: '',
    plate: '',
    model: '',
    brand: '',
    vin: '',
    problem: '',
    complaintType: '',
    complaintLevel: ''
  }
}

function openCreate(callbackId = '') {
  resetCreate()
  if (auth.authorizedStores.length === 1) createForm.value.storeId = auth.authorizedStores[0].id
  if (callbackId) {
    createForm.value.callbackId = callbackId
    createForm.value.feedbackSource = '回访转入'
  }
  createVisible.value = true
}

function submitCreate() {
  const created = ksStore.createCase({
    ...createForm.value,
    operator: auth.userName
  })
  if (!created) {
    ElMessage.warning('问题描述和反馈来源必填')
    return
  }
  createVisible.value = false
  activeTab.value = 'ledger'
  ElMessage.success(`已登记 ${created.id}`)
  openDetail(created, true)
}

function applyWorkbenchQuery() {
  const tab = typeof route.query.tab === 'string' ? route.query.tab : ''
  if (tab === 'batches' || tab === 'ledger') activeTab.value = tab
  const callbackId = typeof route.query.callbackId === 'string' ? route.query.callbackId : ''
  if (callbackId) {
    openCreate(callbackId)
    return
  }
  const id = typeof route.query.id === 'string' ? route.query.id : ''
  if (!id) return
  const row = ksStore.cases.find((item) => item.id === id)
  if (row) openDetail(row, true)
}

onMounted(applyWorkbenchQuery)
watch(() => [route.query.id, route.query.tab, route.query.callbackId], applyWorkbenchQuery)

const importVisible = ref(false)
const importForm = ref({ storeId: '' })
const importFileList = ref<UploadFiles>([])
const importRawFile = ref<File | null>(null)
const canValidateImport = computed(() => !!(importForm.value.storeId && importRawFile.value))
const importValidated = ref<{
  fileName: string
  matchedFields: number
  total: number
  added: number
  updated: number
  dup: number
  pending: number
  exceptions: { row: number; plate: string; field: string; reason: string }[]
  records: Partial<ComplaintCase>[]
} | null>(null)

watch(() => [importForm.value.storeId, importRawFile.value], () => {
  importValidated.value = null
})

function resetImportState() {
  importForm.value.storeId = ''
  importFileList.value = []
  importRawFile.value = null
  importValidated.value = null
}

function openImportDialog() {
  resetImportState()
  importVisible.value = true
}

function onImportFileChange(file: UploadFile, files: UploadFiles) {
  importFileList.value = files.slice(-1)
  importRawFile.value = file.raw ?? null
}

function onImportFileRemove() {
  importFileList.value = []
  importRawFile.value = null
}

function parseCsvLine(line: string): string[] {
  const out: string[] = []
  let cur = ''
  let quoted = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') {
        cur += '"'
        i += 1
      } else {
        quoted = !quoted
      }
    } else if (ch === ',' && !quoted) {
      out.push(cur.trim())
      cur = ''
    } else {
      cur += ch
    }
  }
  out.push(cur.trim())
  return out
}

function readFileText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(reader.error)
    reader.readAsText(file, 'utf-8')
  })
}

function normalizeHeader(h: string) {
  return h.replace(/\s+/g, '')
}

function pick(hdr: string[], cols: string[], names: string[]) {
  const normalized = hdr.map(normalizeHeader)
  for (const name of names) {
    const j = normalized.indexOf(normalizeHeader(name))
    if (j >= 0 && j < cols.length) return cols[j]
  }
  return ''
}

async function runImportValidate() {
  const file = importRawFile.value
  if (!file || !canValidateImport.value) return
  if (!file.name.toLowerCase().endsWith('.csv')) {
    ElMessage.info('纯前端演示目前只解析 CSV。请将客诉原表另存为 CSV 后再校验。')
    return
  }
  const text = (await readFileText(file)).replace(/^\uFEFF/, '')
  const lines = text.split(/\r?\n/).filter((l) => l.trim())
  const headerIndex = lines.findIndex((line) => normalizeHeader(line).includes('问题描述'))
  if (headerIndex < 0 || headerIndex === lines.length - 1) {
    ElMessage.warning('未识别到客诉明细表头')
    return
  }
  const hdr = parseCsvLine(lines[headerIndex])
  const records: Partial<ComplaintCase>[] = []
  for (let i = headerIndex + 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i])
    const get = (...names: string[]) => pick(hdr, cols, names)
    const problem = get('问题描述')
    if (!problem && !get('客户姓名', '车牌', '车牌号')) continue
    records.push({
      sourceNo: get('序号', '来源原单号'),
      feedbackAt: get('回访日期', '反馈时间').slice(0, 10),
      brand: get('品牌'),
      customerName: get('客户姓名'),
      phone: get('联系电话'),
      plate: get('车牌', '车牌号'),
      model: get('车型'),
      problem,
      complaintType: get('客诉类型'),
      complaintLevel: get('客诉等级'),
      sourceScore: get('满意度评分评星', '满意度', '来源满意度'),
      handler: get('处理人'),
      involvedStaff: get('涉及岗位员工'),
      department: get('处理部门品牌-地理-部门', '处理部门'),
      solution: get('处理方案'),
      status: get('处理状态'),
      sourceStatus: get('处理状态'),
      closeSla: get('闭环时效'),
      rootCause: get('根因分类'),
      managementIssue: get('是否管理问题'),
      managementDesc: get('管理描述'),
      escalated: get('是否触发升级'),
      escalateTo: get('升级对象'),
      escalateReason: get('升级原因'),
      brandReview: get('是否需品牌总监审阅'),
      brandReviewOpinion: get('品牌总监审阅意见'),
      presidentReview: get('是否需总裁审阅'),
      feedbackSource: '历史台账'
    })
  }
  const known = ['回访日期', '品牌', '客户姓名', '联系电话', '车牌', '车型', '问题描述', '客诉类型', '客诉等级', '处理人', '处理部门', '处理方案', '处理状态']
  const matchedFields = hdr.filter((h) => known.some((k) => normalizeHeader(h).includes(normalizeHeader(k)))).length
  if (matchedFields < 4) {
    ElMessage.warning('表头与客诉抱怨明细对不上')
    return
  }
  const preview = ksStore.importCases({
    file: file.name,
    storeId: importForm.value.storeId,
    sourceSystem: '集团客服客诉抱怨明细',
    operator: auth.userName,
    records,
    dryRun: true
  })
  importValidated.value = {
    fileName: file.name,
    matchedFields,
    total: preview.total,
    added: preview.inserted,
    updated: preview.updated,
    dup: preview.dup,
    pending: preview.pending,
    exceptions: preview.exceptions.map((e) => ({ row: e.row, plate: e.plate, field: e.field, reason: e.reason })),
    records
  }
}

function confirmImport() {
  if (!importValidated.value || !importRawFile.value) return
  const batch = ksStore.importCases({
    file: importRawFile.value.name,
    storeId: importForm.value.storeId,
    sourceSystem: '集团客服客诉抱怨明细',
    operator: auth.userName,
    records: importValidated.value.records
  })
  importVisible.value = false
  activeTab.value = 'batches'
  ElMessage.success(`已入库 ${batch.inserted} 条，重复跳过 ${batch.dup} 条`)
}

const excVisible = ref(false)
const activeExcBatch = ref<ComplaintBatch | null>(null)

function openBatchExceptions(batch: ComplaintBatch) {
  activeExcBatch.value = batch
  excVisible.value = true
}
</script>

<style scoped>
.title-block { display: flex; align-items: baseline; gap: 10px; }
.header-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.kpi-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.kpi-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.kpi-label { font-size: 12px; color: #6b7280; }
.kpi-value { font-size: 24px; line-height: 1.2; color: #111827; }
.kpi-sub { font-size: 12px; color: #9ca3af; }
.num-warn, .pending-text { color: #dc2626; }
.toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; }
.query { width: 320px; }
.ks-table :deep(th .cell),
.ks-table :deep(td .cell) { white-space: nowrap; }
.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px 12px;
  border-top: 1px solid #f1f5f9;
  flex-wrap: wrap;
  gap: 12px;
}
.alert-box {
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 12.5px;
  margin-bottom: 12px;
  line-height: 1.5;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #334155;
}
.alert-danger { background: #fef2f2; border-color: #fecaca; color: #991b1b; }
.follow-panel {
  margin-bottom: 18px;
  padding: 12px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}
.follow-panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
.follow-panel-head h3 { margin: 0; font-size: 13.5px; color: #0f172a; }
.follow-panel-tabs { display: flex; gap: 6px; flex-wrap: wrap; }
.fp-tab {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #475569;
  font-size: 12px;
  padding: 3px 10px;
  border-radius: 4px;
  cursor: pointer;
}
.fp-tab.active { border-color: #2563eb; background: #eff6ff; color: #2563eb; font-weight: 500; }
.follow-form { display: flex; flex-direction: column; gap: 8px; }
.follow-form-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.follow-form-actions { display: flex; justify-content: flex-end; }
.follow-log-list {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px dashed #cbd5e1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.follow-log-item { background: #fff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 10px; }
.follow-log-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 12px; margin-bottom: 4px; }
.follow-log-tag {
  display: inline-block;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 11px;
  background: #eff6ff;
  color: #2563eb;
}
.follow-log-tag.reassign { background: #fef3c7; color: #b45309; }
.follow-log-tag.audit { background: #dcfce7; color: #166534; }
.follow-log-text { font-size: 12.5px; color: #334155; line-height: 1.5; }
.detail-group { margin-bottom: 16px; }
.detail-group-head h3 { margin: 0 0 8px; font-size: 13.5px; }
.detail-dl { margin: 0; }
.detail-row {
  display: grid;
  grid-template-columns: 132px 1fr;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px solid #f1f5f9;
  font-size: 12.5px;
}
.detail-row dt { color: #64748b; }
.detail-row dd { margin: 0; color: #0f172a; word-break: break-all; }
.upload-tip { font-size: 12px; color: #64748b; margin-top: 4px; }
.validate-box { margin-top: 6px; border-top: 1px solid #e5e7eb; padding-top: 14px; }
.matched-bar { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.stat-tiles { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-bottom: 12px; }
.stat-tiles > div {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.stat-tiles span { font-size: 12px; color: #64748b; }
.stat-tiles strong { font-size: 18px; color: #0f172a; }
.stat-tiles .ok { color: #16a34a; }
.stat-tiles .num-wait { color: #dc2626; }
.text-action { border: none; background: none; padding: 0; color: #2563eb; cursor: pointer; font: inherit; }
@media (max-width: 1024px) {
  .kpi-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
