<template>
  <div class="page">
    <div class="page-header">
      <div class="title-block">
        <h1 class="page-title">内访管理</h1>
        <span class="subtle desktop-only">12 月 24 日 18:10 更新</span>
      </div>
      <div class="header-actions">
        <el-button v-if="auth.canImportModule('/callback')" type="primary" icon="DocumentAdd" @click="openImportDialog">
          导入内访原表
        </el-button>
      </div>
    </div>

    <div class="kpi-strip">
      <div class="kpi-card">
        <span class="kpi-label">{{ kpiKind }}回访任务</span>
        <strong class="kpi-value">{{ scopedTasks.length }}</strong>
        <span class="kpi-sub">{{ auth.currentRole.scopeLabel }}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">待回访 / 回访中</span>
        <strong class="kpi-value">{{ openCount }}</strong>
        <span class="kpi-sub">尚未完成电话回访</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">已完成</span>
        <strong class="kpi-value">{{ doneCount }}</strong>
        <span class="kpi-sub">满分率 {{ fullRate }}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">异常号码 / 待核</span>
        <strong class="kpi-value" :class="{ 'num-warn': pendingCount > 0 }">{{ pendingCount }}</strong>
        <span class="kpi-sub">异常 {{ exceptionCount }} · 待核 {{ pendingCount }}</span>
      </div>
    </div>

    <section class="section-card">
      <el-tabs v-model="activeTab">
        <el-tab-pane :label="`售后回访 (${afterCount})`" name="after">
          <div class="toolbar">
            <el-input v-model.trim="keyword" class="query" clearable prefix-icon="Search" placeholder="回访编号、车牌、VIN、送修人、车主、电话、工单号" />
            <el-select v-if="auth.authorizedStores.length > 1" v-model="storeFilter" clearable placeholder="所属门店" style="width: 132px">
              <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
            <el-select v-model="statusFilter" clearable placeholder="任务状态" style="width: 118px">
              <el-option v-for="st in CALLBACK_STATUSES" :key="st" :label="st" :value="st" />
            </el-select>
            <el-checkbox v-model="pendingOnly">仅看待核</el-checkbox>
            <el-button @click="resetFilters">重置</el-button>
          </div>

          <el-table :data="pagedTasks" row-key="id" border class="cb-table" empty-text="当前条件下没有售后回访">
            <el-table-column type="index" label="序号" width="64" align="center" fixed="left" :index="rowIndex" />
            <el-table-column label="回访编号" width="128" fixed="left" show-overflow-tooltip>
              <template #default="{ row }">
                <button class="text-action mono" @click="openDetail(row)">{{ row.id }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="senderName" label="送修人" width="110" show-overflow-tooltip />
            <el-table-column label="送修人手机" width="148" show-overflow-tooltip>
              <template #default="{ row }">{{ displayPhone(row.senderPhone) }}</template>
            </el-table-column>
            <el-table-column label="车牌号" width="108">
              <template #default="{ row }">
                <button v-if="row.plate" class="text-action" @click="goVehicle(row)">{{ row.plate }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="series" label="车系" width="120" show-overflow-tooltip />
            <el-table-column prop="taskStatus" label="任务状态" width="92" />
            <el-table-column prop="lastContactResult" label="最近联系结果" width="116" show-overflow-tooltip />
            <el-table-column prop="satisfactionScore" label="满意度分值" width="100" />
            <el-table-column prop="fullScore" label="是否满分" width="88" />
            <el-table-column prop="serviceAdvisor" label="服务顾问" width="96" show-overflow-tooltip />
            <el-table-column prop="repairType" label="维修类型" width="140" show-overflow-tooltip />
            <el-table-column prop="repairDeliveryDate" label="交车日期" width="156" show-overflow-tooltip />
            <el-table-column prop="lastContactAt" label="最近联系时间" width="156" show-overflow-tooltip />
            <el-table-column prop="currentOwner" label="负责人" width="88" show-overflow-tooltip />
            <el-table-column prop="exceptionType" label="异常类型" width="100" show-overflow-tooltip />
            <el-table-column prop="exempt" label="是否免访" width="88" />
            <el-table-column prop="workOrderNo" label="来源工单号" width="168" show-overflow-tooltip />
            <el-table-column label="VIN" width="188" show-overflow-tooltip>
              <template #default="{ row }">
                <span class="mono" :class="{ 'pending-text': row.vin && !isValidVin(row.vin) }">{{ row.vin }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="ownerName" label="车主姓名" width="140" show-overflow-tooltip />
            <el-table-column label="车主电话" width="168" show-overflow-tooltip>
              <template #default="{ row }">{{ displayPhone(row.ownerPhone) }}</template>
            </el-table-column>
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
                  <el-button size="small" type="primary" plain @click="openDetail(row, 'callback')">回访</el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane :label="`售前回访 (${preCount})`" name="pre">
          <div class="toolbar">
            <el-input v-model.trim="keyword" class="query" clearable prefix-icon="Search" placeholder="回访编号、客户、电话、车牌、VIN、交付单号" />
            <el-select v-if="auth.authorizedStores.length > 1" v-model="storeFilter" clearable placeholder="所属门店" style="width: 132px">
              <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
            <el-select v-model="statusFilter" clearable placeholder="任务状态" style="width: 118px">
              <el-option v-for="st in CALLBACK_STATUSES" :key="st" :label="st" :value="st" />
            </el-select>
            <el-checkbox v-model="pendingOnly">仅看待核</el-checkbox>
            <el-button @click="resetFilters">重置</el-button>
          </div>

          <el-table :data="pagedTasks" row-key="id" border class="cb-table" empty-text="当前条件下没有售前回访">
            <el-table-column type="index" label="序号" width="64" align="center" fixed="left" :index="rowIndex" />
            <el-table-column label="回访编号" width="128" fixed="left" show-overflow-tooltip>
              <template #default="{ row }">
                <button class="text-action mono" @click="openDetail(row)">{{ row.id }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="customerName" label="客户姓名" width="160" show-overflow-tooltip />
            <el-table-column label="联系电话" width="128" show-overflow-tooltip>
              <template #default="{ row }">{{ displayPhone(row.contactPhone) }}</template>
            </el-table-column>
            <el-table-column label="车牌号" width="108">
              <template #default="{ row }">
                <button v-if="row.plate" class="text-action" @click="goVehicle(row)">{{ row.plate }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="series" label="车系" width="140" show-overflow-tooltip />
            <el-table-column prop="taskStatus" label="任务状态" width="92" />
            <el-table-column prop="lastContactResult" label="最近联系结果" width="116" show-overflow-tooltip />
            <el-table-column prop="satisfactionScore" label="满意度分值" width="100" />
            <el-table-column prop="fullScore" label="是否满分" width="88" />
            <el-table-column prop="salesAdvisor" label="销售顾问" width="96" show-overflow-tooltip />
            <el-table-column prop="delivered" label="是否交车" width="92" />
            <el-table-column prop="deliveryConfirmDate" label="交车确认日期" width="156" show-overflow-tooltip />
            <el-table-column prop="invoiceDate" label="开票日期" width="120" show-overflow-tooltip />
            <el-table-column prop="lastContactAt" label="最近联系时间" width="156" show-overflow-tooltip />
            <el-table-column prop="currentOwner" label="负责人" width="88" show-overflow-tooltip />
            <el-table-column prop="surveyResult" label="厂家问卷" width="100" show-overflow-tooltip />
            <el-table-column prop="deliveryNo" label="来源交付单号" width="176" show-overflow-tooltip />
            <el-table-column label="VIN" width="188" show-overflow-tooltip>
              <template #default="{ row }">
                <span class="mono" :class="{ 'pending-text': row.vin && !isValidVin(row.vin) }">{{ row.vin }}</span>
              </template>
            </el-table-column>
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
                  <el-button size="small" type="primary" plain @click="openDetail(row, 'callback')">回访</el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane :label="`导入批次 (${scopedBatches.length})`" name="batches">
          <el-table :data="scopedBatches" row-key="id" border class="cb-table" empty-text="当前范围没有导入批次">
            <el-table-column prop="id" label="批次号" width="176" />
            <el-table-column prop="kind" label="回访类型" width="88" />
            <el-table-column prop="file" label="文件" min-width="240" show-overflow-tooltip />
            <el-table-column label="所属门店" width="104">
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column prop="sourceSystem" label="来源系统" width="140" show-overflow-tooltip />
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
                  <el-button size="small" @click="filterByBatch(row)">查看</el-button>
                  <el-button v-if="row.exceptions.length" size="small" type="primary" plain @click="openBatchExceptions(row)">
                    核对({{ row.pending }})
                  </el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>

      <div v-if="activeTab !== 'batches'" class="table-footer">
        <span class="subtle">共 {{ filteredTasks.length }} 条 · {{ auth.currentRole.scopeLabel }}</span>
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50]"
          :total="filteredTasks.length"
          layout="sizes, prev, pager, next, jumper"
          small
        />
      </div>
    </section>

    <el-drawer v-model="detailVisible" :title="detailTitle" size="680px" destroy-on-close>
      <template v-if="currentTask">
        <div v-if="currentTask.pending" class="alert-box alert-danger">
          <strong>待核：</strong>{{ currentTask.pending }}
        </div>

        <div class="follow-panel">
          <div class="follow-panel-head">
            <h3>在线回访与转派</h3>
            <div class="follow-panel-tabs">
              <button type="button" class="fp-tab" :class="{ active: followTab === 'callback' }" @click="followTab = 'callback'">登记回访</button>
              <button type="button" class="fp-tab" :class="{ active: followTab === 'reassign' }" @click="followTab = 'reassign'">派单 / 转派</button>
            </div>
          </div>

          <div v-if="followTab === 'callback'" class="follow-form">
            <div class="follow-form-row">
              <el-select v-model="callbackForm.contactResult" placeholder="联系结果" size="small" style="width: 140px" @change="onContactResultChange">
                <el-option v-for="item in contactOptions" :key="item" :label="item" :value="item" />
              </el-select>
              <el-input v-model.trim="callbackForm.satisfactionScore" size="small" placeholder="满意度分值" style="width: 120px" :disabled="!scoreEnabled" />
              <el-select v-model="callbackForm.fullScore" placeholder="是否满分" size="small" style="width: 110px" :disabled="!scoreEnabled" clearable>
                <el-option label="是" value="是" />
                <el-option label="否" value="否" />
              </el-select>
              <el-select v-model="callbackForm.exceptionType" placeholder="异常类型" size="small" style="width: 120px" clearable>
                <el-option v-for="item in dict.enabledOptions('callback-exception')" :key="item" :label="item" :value="item" />
              </el-select>
            </div>
            <div class="follow-form-row">
              <el-select v-model="callbackForm.verifyResult" placeholder="异常核实结果" size="small" style="width: 150px" clearable>
                <el-option v-for="item in dict.enabledOptions('callback-verify')" :key="item" :label="item" :value="item" />
              </el-select>
              <el-checkbox v-if="currentTask.kind === '售后'" v-model="callbackForm.exempt">标为免访</el-checkbox>
              <el-input v-if="currentTask.kind === '售后' && callbackForm.exempt" v-model.trim="callbackForm.exemptReason" size="small" placeholder="免访原因" style="flex: 1" />
            </div>
            <el-input v-model.trim="callbackForm.feedback" type="textarea" :rows="2" size="small" placeholder="客户反馈" />
            <div class="follow-form-actions">
              <el-button type="primary" size="small" :disabled="!callbackForm.contactResult || (callbackForm.exempt && !callbackForm.exemptReason)" @click="submitCallback">
                提交回访
              </el-button>
            </div>
          </div>

          <div v-else class="follow-form">
            <div class="follow-form-row">
              <el-select v-model="reassignForm.newOwner" filterable allow-create default-first-option size="small" placeholder="选择或输入新负责人" style="width: 180px">
                <el-option v-for="name in ownerOptions" :key="name" :label="name" :value="name" />
              </el-select>
              <el-input v-model.trim="reassignForm.reason" size="small" placeholder="转派说明（选填）" style="flex: 1" />
              <el-button type="primary" size="small" :disabled="!reassignForm.newOwner" @click="submitReassign">确认转派</el-button>
            </div>
          </div>

          <div class="complaint-row">
            <span v-if="currentTask.needComplaint" class="subtle">已标记需转客诉 · {{ currentTask.id }}</span>
            <button v-else type="button" class="text-action" @click="submitComplaintMark">标记需转客诉</button>
            <button type="button" class="text-action" @click="goComplaint">前往客诉台账</button>
          </div>

          <div v-if="currentTask.logs.length" class="follow-log-list">
            <div v-for="log in currentTask.logs" :key="log.id" class="follow-log-item">
              <div class="follow-log-meta">
                <span class="follow-log-tag" :class="log.type">{{ logLabel(log) }}</span>
                <strong>{{ log.operator }}</strong>
                <span class="subtle">{{ log.time }}</span>
              </div>
              <div class="follow-log-text">{{ log.content || log.contactResult }}</div>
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

    <el-dialog v-model="importVisible" title="导入内访原表" width="920px" @closed="resetImportState">
      <el-form label-width="84px">
        <el-form-item label="回访类型" required>
          <el-radio-group v-model="importForm.kind">
            <el-radio value="售后">售后回访</el-radio>
            <el-radio value="售前">售前回访</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="所属门店" required>
          <el-select v-model="importForm.storeId" placeholder="请选择门店" style="width: 100%">
            <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="`${s.name}（${s.brandName}）`" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="原表文件">
          <el-upload
            v-model:file-list="importFileList"
            class="import-upload"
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
              <div class="upload-tip">先选售前或售后，再校验入库。演示环境解析 CSV，表头需能对上该类型原表或字段清单列名。</div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>

      <div v-if="importValidated" class="validate-box">
        <div class="matched-bar">
          <span class="subtle">{{ importForm.kind }} · 已匹配 {{ importValidated.matchedFields }} 列</span>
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
          <el-table-column prop="vin" label="VIN" min-width="168" show-overflow-tooltip />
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

    <el-dialog v-model="excVisible" :title="`批次异常核对 · ${activeExcBatch?.id || ''}`" width="760px" destroy-on-close>
      <el-table v-if="activeExcBatch" :data="activeExcBatch.exceptions" border size="small">
        <el-table-column prop="row" label="行号" width="64" />
        <el-table-column prop="taskId" label="回访编号" width="120" />
        <el-table-column prop="plate" label="车牌" width="96" />
        <el-table-column prop="field" label="异常字段" width="110" />
        <el-table-column prop="reason" label="异常原因" min-width="200" />
        <el-table-column label="处理" width="120" align="right">
          <template #default="{ row, $index }">
            <span v-if="row.fixedValue" class="status-text">已补：{{ row.fixedValue }}</span>
            <button v-else-if="row.fieldKey && auth.currentRole.canImport" class="text-action" @click="openFixPrompt($index, row)">在线补填</button>
            <span v-else class="subtle">需核对原值</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, type UploadFile, type UploadFiles } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import { useCallbackStore } from '@/stores/callback'
import { useDictStore } from '@/stores/dict'
import { STORES } from '@/mock/orgData'
import {
  CALLBACK_STATUSES,
  isValidVin,
  type CallbackBatch,
  type CallbackException,
  type CallbackKind,
  type CallbackLog,
  type CallbackTask
} from '@/mock/callback'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const cbStore = useCallbackStore()
const dict = useDictStore()

const activeTab = ref<'after' | 'pre' | 'batches'>('after')
const kpiKind = ref<'售后' | '售前'>('售后')
const keyword = ref('')
const storeFilter = ref('')
const statusFilter = ref('')
const pendingOnly = ref(false)
const batchFilter = ref('')
const page = ref(1)
const pageSize = ref(10)

watch(activeTab, (tab) => {
  if (tab === 'after') kpiKind.value = '售后'
  if (tab === 'pre') kpiKind.value = '售前'
  page.value = 1
})

watch([keyword, storeFilter, statusFilter, pendingOnly, batchFilter, pageSize], () => {
  page.value = 1
})

function inScope(storeId: string) {
  if (!storeId) return auth.currentRole.scopeType === 'ALL'
  return auth.authorizedStores.some((s) => s.id === storeId)
}

const scopedAll = computed(() => cbStore.tasks.filter((t) => inScope(t.storeId)))
const scopedTasks = computed(() => scopedAll.value.filter((t) => t.kind === kpiKind.value))
const afterCount = computed(() => scopedAll.value.filter((t) => t.kind === '售后').length)
const preCount = computed(() => scopedAll.value.filter((t) => t.kind === '售前').length)
const openCount = computed(() => scopedTasks.value.filter((t) => t.taskStatus === '待回访' || t.taskStatus === '回访中').length)
const doneTasks = computed(() => scopedTasks.value.filter((t) => t.taskStatus === '已完成'))
const doneCount = computed(() => doneTasks.value.length)
const fullRate = computed(() => {
  const scored = doneTasks.value.filter((t) => t.fullScore === '是' || t.fullScore === '否')
  if (!scored.length) return '—'
  const full = scored.filter((t) => t.fullScore === '是').length
  return `${Math.round((full / scored.length) * 100)}%`
})
const pendingCount = computed(() => scopedTasks.value.filter((t) => t.pending).length)
const exceptionCount = computed(() => scopedTasks.value.filter((t) => t.exceptionType || (t.pending || '').includes('电话')).length)

const listKind = computed<CallbackKind>(() => (activeTab.value === 'pre' ? '售前' : '售后'))

const filteredTasks = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return scopedAll.value.filter((t) => {
    if (t.kind !== listKind.value) return false
    if (storeFilter.value && t.storeId !== storeFilter.value) return false
    if (statusFilter.value && t.taskStatus !== statusFilter.value) return false
    if (pendingOnly.value && !t.pending) return false
    if (batchFilter.value && t.batchId !== batchFilter.value) return false
    if (!q) return true
    const blob = [
      t.id, t.plate, t.vin, t.customerName, t.contactPhone, t.senderName, t.senderPhone,
      t.ownerName, t.ownerPhone, t.workOrderNo, t.deliveryNo, t.salesAdvisor, t.serviceAdvisor
    ].join(' ').toLowerCase()
    return blob.includes(q)
  })
})

const pagedTasks = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredTasks.value.slice(start, start + pageSize.value)
})

const scopedBatches = computed(() => cbStore.batches.filter((b) => inScope(b.storeId)))

function rowIndex(i: number) {
  return (page.value - 1) * pageSize.value + i + 1
}

function resetFilters() {
  keyword.value = ''
  storeFilter.value = ''
  statusFilter.value = ''
  pendingOnly.value = false
  batchFilter.value = ''
}

function storeName(storeId: string) {
  if (!storeId) return '门店待核'
  return STORES.find((s) => s.id === storeId)?.name || storeId
}

function displayPhone(phone: string) {
  if (!phone) return ''
  if (phone.includes('*') || phone.includes('+')) return phone
  return auth.formatPhone(phone)
}

function goVehicle(row: CallbackTask) {
  const q = isValidVin(row.vin) ? row.vin : row.plate
  if (q) router.push({ path: '/customer', query: { q } })
}

function filterByBatch(batch: CallbackBatch) {
  resetFilters()
  batchFilter.value = batch.id
  activeTab.value = batch.kind === '售前' ? 'pre' : 'after'
}

const detailVisible = ref(false)
const currentId = ref('')
const currentTask = computed(() => cbStore.tasks.find((t) => t.id === currentId.value) || null)
const detailTitle = computed(() => (currentTask.value ? `内访详情 · ${currentTask.value.id}` : '内访详情'))
const followTab = ref<'callback' | 'reassign'>('callback')
const callbackForm = ref({
  contactResult: '',
  satisfactionScore: '',
  fullScore: '',
  exceptionType: '',
  verifyResult: '',
  feedback: '',
  exempt: false,
  exemptReason: ''
})
const reassignForm = ref({ newOwner: '', reason: '' })
const scoreEnabled = computed(() =>
  dict.optionCode(currentTask.value?.kind === '售后' ? 'callback-after-contact' : 'callback-pre-contact', callbackForm.value.contactResult) === '接通'
)
const contactOptions = computed(() =>
  dict.enabledOptions(currentTask.value?.kind === '售后' ? 'callback-after-contact' : 'callback-pre-contact')
)
const ownerOptions = computed(() => [...new Set(scopedAll.value.map((t) => t.currentOwner).filter(Boolean))])

function openDetail(task: CallbackTask, tab: 'callback' | 'reassign' = 'callback') {
  currentId.value = task.id
  followTab.value = tab
  callbackForm.value = {
    contactResult: '',
    satisfactionScore: '',
    fullScore: '',
    exceptionType: '',
    verifyResult: '',
    feedback: '',
    exempt: false,
    exemptReason: ''
  }
  reassignForm.value = { newOwner: '', reason: '' }
  detailVisible.value = true
}

function onContactResultChange() {
  if (callbackForm.value.contactResult !== '接通') {
    callbackForm.value.satisfactionScore = ''
    callbackForm.value.fullScore = ''
  }
}

function submitCallback() {
  if (!currentTask.value) return
  const ok = cbStore.registerCallback({
    taskId: currentTask.value.id,
    operator: auth.userName,
    contactResult: callbackForm.value.contactResult,
    satisfactionScore: callbackForm.value.satisfactionScore,
    fullScore: callbackForm.value.fullScore,
    exceptionType: callbackForm.value.exceptionType,
    verifyResult: callbackForm.value.verifyResult,
    feedback: callbackForm.value.feedback,
    exempt: callbackForm.value.exempt,
    exemptReason: callbackForm.value.exemptReason
  })
  if (!ok) return
  callbackForm.value = {
    contactResult: '',
    satisfactionScore: '',
    fullScore: '',
    exceptionType: '',
    verifyResult: '',
    feedback: '',
    exempt: false,
    exemptReason: ''
  }
  ElMessage.success('已登记本次回访')
}

function submitReassign() {
  if (!currentTask.value || !reassignForm.value.newOwner) return
  cbStore.reassignTask({
    taskId: currentTask.value.id,
    newOwner: reassignForm.value.newOwner,
    operator: auth.userName,
    reason: reassignForm.value.reason
  })
  reassignForm.value = { newOwner: '', reason: '' }
  ElMessage.success('已转派负责人')
}

function submitComplaintMark() {
  if (!currentTask.value) return
  cbStore.markComplaint(currentTask.value.id, auth.userName)
  ElMessage.success('已标记需转客诉，未在内访模块建单')
}

function goComplaint() {
  const callbackId = currentTask.value?.id
  router.push(callbackId ? { path: '/complaint', query: { callbackId } } : '/complaint')
}

function logLabel(log: CallbackLog) {
  if (log.type === 'reassign') return '转派'
  if (log.type === 'complaint') return '转客诉'
  return log.contactResult || '回访'
}

function dash(v: string | number | null | undefined) {
  if (v === null || v === undefined || v === '') return ''
  return String(v)
}

const detailGroups = computed(() => {
  const t = currentTask.value
  if (!t) return []
  const ph = (p: string) => displayPhone(p)
  if (t.kind === '售后') {
    return [
      {
        title: '1. 回访结果与异常',
        rows: [
          ['任务状态', t.taskStatus],
          ['最近联系结果', t.lastContactResult],
          ['最近联系时间', t.lastContactAt],
          ['拨打次数', dash(t.callCount)],
          ['满意度分值', t.satisfactionScore],
          ['满意度类型', t.satisfactionType],
          ['是否满分', t.fullScore],
          ['不满意类型', t.unsatisfiedType],
          ['异常类型', t.exceptionType],
          ['无法联系原因', t.unreachableReason],
          ['客户反馈', t.feedback],
          ['厂家问卷', t.surveyResult],
          ['负责人', t.currentOwner],
          ['回访备注', t.remark]
        ] as [string, string][]
      },
      {
        title: '2. 维修关联信息',
        rows: [
          ['来源工单号', t.workOrderNo],
          ['工序号', t.processNo],
          ['开单日期', t.orderOpenTime],
          ['交车日期', t.repairDeliveryDate],
          ['结算时间', t.settleTime],
          ['维修类型', t.repairType],
          ['维修项目摘要', t.repairItems],
          ['服务顾问', t.serviceAdvisor],
          ['维修技师', t.technician],
          ['起算日期', t.startDate]
        ] as [string, string][]
      },
      {
        title: '3. 车辆与客户',
        rows: [
          ['车牌号', t.plate],
          ['车系', t.series],
          ['车型', t.model],
          ['车辆品牌', t.vehicleBrand],
          ['VIN', t.vin],
          ['车主姓名', t.ownerName],
          ['车主电话', ph(t.ownerPhone)],
          ['来源联系电话', ph(t.sourcePhone)],
          ['送修人', t.senderName],
          ['送修人手机', ph(t.senderPhone)]
        ] as [string, string][]
      },
      {
        title: '4. 免访与核对',
        rows: [
          ['是否免访', t.exempt],
          ['免访原因', t.exemptReason],
          ['待核原因', t.pending || ''],
          ['需转客诉', t.needComplaint ? '是' : '']
        ] as [string, string][]
      },
      {
        title: '5. 来源与批次',
        rows: [
          ['所属门店', storeName(t.storeId)],
          ['来源系统', t.sourceSystem],
          ['来源文件', t.sourceFile],
          ['工作表', t.sourceSheet],
          ['原行号', String(t.sourceRow || '')],
          ['导入批次', t.batchId]
        ] as [string, string][]
      }
    ]
  }
  return [
    {
      title: '1. 回访结果与问卷',
      rows: [
        ['任务状态', t.taskStatus],
        ['最近联系结果', t.lastContactResult],
        ['最近联系时间', t.lastContactAt],
        ['拨打次数', dash(t.callCount)],
        ['满意度分值', t.satisfactionScore],
        ['满意度量表', t.satisfactionScale],
        ['是否满分', t.fullScore],
        ['客户反馈', t.feedback],
        ['厂家问卷', t.surveyResult],
        ['问卷摘要', t.questionnaireSummary],
        ['负责人', t.currentOwner],
        ['回访备注', t.remark]
      ] as [string, string][]
    },
    {
      title: '2. 交付信息',
      rows: [
        ['来源交付单号', t.deliveryNo],
        ['是否交车', t.delivered],
        ['开票日期', t.invoiceDate],
        ['交车确认日期', t.deliveryConfirmDate],
        ['出库日期', t.outboundDate],
        ['起算日期', t.startDate],
        ['销售顾问', t.salesAdvisor]
      ] as [string, string][]
    },
    {
      title: '3. 车辆与客户',
      rows: [
        ['客户姓名', t.customerName],
        ['联系电话', ph(t.contactPhone)],
        ['车主电话', ph(t.ownerPhone)],
        ['送修人', t.senderName],
        ['送修人电话', ph(t.senderPhone)],
        ['车牌号', t.plate],
        ['车系', t.series],
        ['车型', t.model],
        ['车辆品牌', t.vehicleBrand],
        ['VIN', t.vin]
      ] as [string, string][]
    },
    {
      title: '4. 核对信息',
      rows: [
        ['待核原因', t.pending || ''],
        ['需转客诉', t.needComplaint ? '是' : '']
      ] as [string, string][]
    },
    {
      title: '5. 来源与批次',
      rows: [
        ['所属门店', storeName(t.storeId)],
        ['来源系统', t.sourceSystem],
        ['来源文件', t.sourceFile],
        ['工作表', t.sourceSheet],
        ['原行号', String(t.sourceRow || '')],
        ['导入批次', t.batchId]
      ] as [string, string][]
    }
  ]
})

const importVisible = ref(false)
const importForm = ref<{ kind: CallbackKind; storeId: string }>({ kind: '售后', storeId: '' })
const importFileList = ref<UploadFiles>([])
const importRawFile = ref<File | null>(null)
const canValidateImport = computed(() => !!(importForm.value.storeId && importRawFile.value && importForm.value.kind))
const importValidated = ref<{
  fileName: string
  matchedFields: number
  total: number
  added: number
  updated: number
  dup: number
  pending: number
  exceptions: { row: number; vin: string; plate: string; field: string; reason: string }[]
  records: Partial<CallbackTask>[]
} | null>(null)

watch(() => [importForm.value.kind, importForm.value.storeId, importRawFile.value], () => {
  importValidated.value = null
})

function resetImportState() {
  importForm.value = { kind: '售后', storeId: '' }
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

function pick(hdr: string[], cols: string[], names: string[]) {
  for (const name of names) {
    const j = hdr.indexOf(name)
    if (j >= 0 && j < cols.length) return cols[j]
  }
  return ''
}

async function runImportValidate() {
  const file = importRawFile.value
  if (!file || !canValidateImport.value) return
  if (!file.name.toLowerCase().endsWith('.csv')) {
    ElMessage.info('纯前端演示目前只解析 CSV。请将原表另存为 CSV 后再校验。')
    return
  }
  const text = (await readFileText(file)).replace(/^\uFEFF/, '')
  const lines = text.split(/\r?\n/).filter((l) => l.trim())
  if (lines.length < 2) {
    ElMessage.warning('文件中未识别到数据行')
    return
  }
  const hdr = parseCsvLine(lines[0])
  const kind = importForm.value.kind
  const records: Partial<CallbackTask>[] = []
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i])
    const get = (...names: string[]) => pick(hdr, cols, names)
    if (kind === '售前') {
      records.push({
        deliveryNo: get('来源交付单号', '单据编码'),
        vin: get('VIN', 'VIN车架号'),
        plate: get('车牌号'),
        series: get('车系', '车系名称'),
        model: get('车型', '车型名称', '配置', '配置名称'),
        customerName: get('客户姓名', '客户', '车主姓名', '发票名称'),
        contactPhone: get('联系电话', '手机号', '车主电话'),
        ownerPhone: get('车主电话'),
        senderName: get('送修人'),
        senderPhone: get('送修人电话'),
        salesAdvisor: get('销售顾问'),
        delivered: get('是否交车', '交车状态'),
        invoiceDate: get('开票日期', '发票日期', '开票时间'),
        deliveryConfirmDate: get('交车确认日期', '交车日期'),
        outboundDate: get('出库日期'),
        brand: get('品牌'),
        taskStatus: get('任务状态'),
        lastContactAt: get('最近联系时间', '回访日期', '电话回访时间', '回访日期1'),
        lastContactResult: get('最近联系结果'),
        satisfactionScore: get('满意度分值', '满意度', 'Q1 NPS'),
        fullScore: get('是否满分'),
        feedback: get('客户反馈', '回访记录'),
        surveyResult: get('厂家问卷', '微客服问卷'),
        questionnaireSummary: get('问卷摘要'),
        remark: get('回访备注', '备注'),
        currentOwner: get('负责人', '当前负责人')
      })
    } else {
      records.push({
        workOrderNo: get('来源工单号', '工单号'),
        processNo: get('工序号'),
        vin: get('VIN', 'VIN车架号', 'VIN(车架号)'),
        plate: get('车牌号'),
        series: get('车系'),
        model: get('车型', '车型名称'),
        brand: get('品牌'),
        vehicleBrand: get('车辆品牌', '品牌'),
        ownerName: get('车主姓名', '车主'),
        ownerPhone: get('车主电话', '车主联系电话'),
        senderName: get('送修人', '送修人姓名', '客户'),
        senderPhone: get('送修人手机', '送修人手机号', '手机号', '手机'),
        serviceAdvisor: get('服务顾问', '业务接待'),
        technician: get('维修技师'),
        repairType: get('维修类型'),
        repairItems: get('维修项目', '维修项目摘要'),
        orderOpenTime: get('开单日期'),
        repairDeliveryDate: get('交车日期'),
        settleTime: get('结算时间'),
        taskStatus: get('任务状态'),
        lastContactAt: get('最近联系时间', '回访日期', '电话回访时间'),
        lastContactResult: get('最近联系结果'),
        satisfactionScore: get('满意度分值', '满意度类型', '回访/NPS'),
        satisfactionType: get('满意度类型'),
        fullScore: get('是否满分'),
        feedback: get('客户反馈'),
        surveyResult: get('厂家问卷'),
        exempt: get('是否免访'),
        exemptReason: get('免访原因'),
        exceptionType: get('异常类型'),
        unreachableReason: get('无法联系原因'),
        remark: get('回访备注', '备注'),
        currentOwner: get('负责人', '跟踪员', '当前负责人')
      })
    }
  }

  const known = kind === '售前'
    ? ['客户姓名', '客户', '车主姓名', '发票名称', '联系电话', '手机号', 'VIN', '销售顾问', '开票日期', '发票日期', '交车确认日期', '单据编码']
    : ['车牌号', '工单号', '来源工单号', 'VIN', '送修人', '送修人姓名', '客户', '手机号', '手机', '服务顾问', '维修类型', '交车日期', '开单日期']
  const matchedFields = hdr.filter((h) => known.includes(h)).length
  if (matchedFields < 2) {
    ElMessage.warning('表头与当前回访类型对不上，请确认选择了售前或售后')
    return
  }

  const preview = cbStore.importTasks({
    file: file.name,
    kind,
    storeId: importForm.value.storeId,
    sourceSystem: kind === '售前' ? '售前内访原表' : '售后内访原表',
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
    exceptions: preview.exceptions.map((e) => ({ row: e.row, vin: e.vin, plate: e.plate, field: e.field, reason: e.reason })),
    records
  }
}

function confirmImport() {
  if (!importValidated.value || !importRawFile.value) return
  const batch = cbStore.importTasks({
    file: importRawFile.value.name,
    kind: importForm.value.kind,
    storeId: importForm.value.storeId,
    sourceSystem: importForm.value.kind === '售前' ? '售前内访原表' : '售后内访原表',
    operator: auth.userName,
    records: importValidated.value.records
  })
  importVisible.value = false
  activeTab.value = 'batches'
  ElMessage.success(`已入库 ${batch.inserted} 条，更新 ${batch.updated} 条，待核 ${batch.pending} 条`)
}

const excVisible = ref(false)
const activeExcBatch = ref<CallbackBatch | null>(null)

function openBatchExceptions(batch: CallbackBatch) {
  activeExcBatch.value = batch
  excVisible.value = true
}

async function openFixPrompt(index: number, exc: CallbackException) {
  if (!activeExcBatch.value || !exc.fieldKey) return
  const { value } = await ElMessageBox.prompt('补填后仍保留原批次记录', `在线补填 · ${exc.field}`, {
    inputPlaceholder: exc.fieldKey === 'vin' ? '17 位 VIN' : '补填内容',
    confirmButtonText: '保存',
    cancelButtonText: '取消'
  })
  const ok = cbStore.fixException(activeExcBatch.value.id, index, value)
  if (!ok) {
    ElMessage.warning('补填未通过校验')
    return
  }
  ElMessage.success('已补填')
}

function applyWorkbenchQuery() {
  const tab = typeof route.query.tab === 'string' ? route.query.tab : ''
  if (tab === 'batches' || tab === 'pre' || tab === 'after') activeTab.value = tab
  const id = typeof route.query.id === 'string' ? route.query.id : ''
  if (!id) return
  const task = cbStore.tasks.find((item) => item.id === id)
  if (!task) return
  activeTab.value = task.kind === '售前' ? 'pre' : 'after'
  openDetail(task, 'callback')
}

onMounted(applyWorkbenchQuery)
watch(() => [route.query.id, route.query.tab], applyWorkbenchQuery)
</script>

<style scoped>
.title-block {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.header-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.kpi-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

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

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.query { width: 320px; }

.cb-table :deep(th .cell),
.cb-table :deep(td .cell) {
  white-space: nowrap;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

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
}

.alert-danger {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
}

.follow-panel {
  margin-bottom: 18px;
  padding: 12px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.follow-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.follow-panel-head h3 {
  margin: 0;
  font-size: 13.5px;
  color: #0f172a;
}

.follow-panel-tabs { display: flex; gap: 6px; }

.fp-tab {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #475569;
  font-size: 12px;
  padding: 3px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.fp-tab.active {
  border-color: #2563eb;
  background: #eff6ff;
  color: #2563eb;
  font-weight: 500;
}

.follow-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.follow-form-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.follow-form-actions { display: flex; justify-content: flex-end; }

.complaint-row {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

.follow-log-list {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px dashed #cbd5e1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.follow-log-item {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 8px 10px;
}

.follow-log-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 12px;
  margin-bottom: 4px;
}

.follow-log-tag {
  display: inline-block;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 11px;
  background: #eff6ff;
  color: #2563eb;
}

.follow-log-tag.reassign { background: #fef3c7; color: #b45309; }
.follow-log-tag.complaint { background: #fee2e2; color: #b91c1c; }

.follow-log-text { font-size: 12.5px; color: #334155; line-height: 1.5; }

.detail-group { margin-bottom: 16px; }
.detail-group-head h3 { margin: 0 0 8px; font-size: 13.5px; }
.detail-dl { margin: 0; }
.detail-row {
  display: grid;
  grid-template-columns: 112px 1fr;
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
.stat-tiles {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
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
.status-text { font-size: 12px; color: #16a34a; }

.text-action {
  border: none;
  background: none;
  padding: 0;
  color: #2563eb;
  cursor: pointer;
  font: inherit;
}

@media (max-width: 1024px) {
  .kpi-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
