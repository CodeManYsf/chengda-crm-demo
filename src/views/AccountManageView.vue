<template>
  <div class="page">
    <div class="page-header">
      <div class="title-block">
        <h1 class="page-title">人员管理</h1>
        <span class="subtle desktop-only">开通账号、绑定身份、分配角色与门店范围</span>
      </div>
      <div class="header-actions">
        <el-button type="primary" icon="Plus" @click="openCreateDialog">新增账号</el-button>
      </div>
    </div>

    <section class="section-card">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="人员" name="staff">
      <div class="toolbar">
        <el-input
          v-model.trim="query"
          class="query"
          prefix-icon="Search"
          clearable
          placeholder="姓名、编号、手机号、组织或角色"
        />
        <el-select v-model="statusFilter" clearable placeholder="账号状态">
          <el-option label="已启用" value="已启用" />
          <el-option label="待启用" value="待启用" />
          <el-option label="已停用" value="已停用" />
        </el-select>
        <el-select v-model="orgFilter" clearable filterable placeholder="所属组织">
          <el-option v-for="o in rbac.orgs" :key="o.id" :label="o.name" :value="o.id" />
        </el-select>
        <el-checkbox v-model="dualOnly">兼岗</el-checkbox>
        <el-checkbox v-model="pendingOnly">待核</el-checkbox>
        <el-button @click="resetFilters">重置</el-button>
      </div>

      <el-table :data="pagedAccounts" row-key="id" border class="acc-table" empty-text="没有符合条件的账号">
        <el-table-column prop="employeeNo" label="编号" width="88" />
        <el-table-column label="姓名" width="110" show-overflow-tooltip>
          <template #default="{ row }">
            <button class="text-action" @click="openDrawer(row)">{{ row.name }}</button>
          </template>
        </el-table-column>
        <el-table-column prop="phone" label="手机号" width="124" />
        <el-table-column label="所属组织" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">{{ uniqueOrgNames(row) }}</template>
        </el-table-column>
        <el-table-column label="岗位" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">{{ uniqueRawJobs(row) }}</template>
        </el-table-column>
        <el-table-column label="角色" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span :class="{ muted: activeRoleSummary(row) === '未授权' }">{{ activeRoleSummary(row) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="92" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="statusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="292" align="right" :fixed="mobile ? false : 'right'">
          <template #default="{ row }">
            <div class="row-actions">
              <el-button size="small" @click="openDrawer(row, row.status === '待启用' ? 'grants' : 'base')">
                {{ row.status === '待启用' ? '开通' : '编辑' }}
              </el-button>
              <el-button size="small" type="primary" plain :disabled="row.isBuiltInAdmin" @click="openGrantFor(row)">授权</el-button>
              <el-button size="small" @click="confirmReset(row)">重置密码</el-button>
              <el-button v-if="row.status === '已启用' && !row.isBuiltInAdmin" size="small" @click="openDisableDialog(row)">停用</el-button>
              <el-button v-if="row.status === '已停用'" size="small" @click="handleEnable(row)">重新开通</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="table-footer">
        <span class="subtle">共 {{ filteredAccounts.length }} 个账号</span>
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[15, 30, 50]"
          :total="filteredAccounts.length"
          layout="sizes, prev, pager, next"
          small
        />
      </div>
        </el-tab-pane>
        <el-tab-pane label="操作日志" name="logs">
          <div class="toolbar">
            <el-input v-model.trim="logKeyword" class="query" clearable placeholder="搜索操作人、对象或详情" />
            <el-select v-model="logTypeFilter" clearable placeholder="操作类型">
              <el-option v-for="t in LOG_TYPES" :key="t" :label="t" :value="t" />
            </el-select>
            <el-button @click="logKeyword = ''; logTypeFilter = ''">重置</el-button>
          </div>
          <el-table :data="filteredLogs" border empty-text="暂无操作记录">
            <el-table-column prop="time" label="时间" width="150" />
            <el-table-column prop="operator" label="操作人" width="110" />
            <el-table-column prop="actionType" label="类型" width="120" />
            <el-table-column prop="targetName" label="对象" width="160" show-overflow-tooltip />
            <el-table-column prop="detail" label="详情" min-width="280" show-overflow-tooltip />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </section>

    <el-drawer v-model="drawerVisible" size="680px" title="账号详情">
      <div v-if="activeAcc" class="detail">
        <div class="detail-hero">
          <div>
            <div class="detail-hero-title">
              <strong>{{ activeAcc.name }}</strong>
              <el-tag size="small" :type="statusType(activeAcc.status)">{{ activeAcc.status }}</el-tag>
              <el-tag v-if="activeAcc.isDualOrg" size="small" type="warning">兼岗</el-tag>
              <el-tag v-if="activeAcc.hasPendingJob || activeAcc.hasPendingOrg" size="small" type="warning">待核</el-tag>
            </div>
            <div class="detail-hero-meta">{{ activeAcc.employeeNo }} · {{ activeAcc.phone }} · {{ uniqueOrgNames(activeAcc) }}</div>
          </div>
        </div>

        <section class="detail-block">
          <div class="block-title">基本信息</div>
          <el-form label-width="88px" class="bind-form">
            <el-form-item label="企业微信">
              <el-switch :model-value="activeAcc.wecomBound" @change="(v: boolean | string | number) => onBindChange('wecom', Boolean(v))" />
            </el-form-item>
            <el-form-item label="飞书">
              <el-switch :model-value="activeAcc.feishuBound" @change="(v: boolean | string | number) => onBindChange('feishu', Boolean(v))" />
            </el-form-item>
          </el-form>
          <el-table :data="activeAcc.appointments" border class="plain-table">
            <el-table-column prop="rawOrg" label="任职组织" min-width="120" />
            <el-table-column prop="rawJob" label="岗位" min-width="120" />
            <el-table-column prop="rawBrand" label="品牌" width="120" />
            <el-table-column label="建议角色" min-width="110">
              <template #default="{ row }">{{ row.suggestedRoleCode ? roleNameByCode(row.suggestedRoleCode) : '待核' }}</template>
            </el-table-column>
          </el-table>
          <p v-if="activeAcc.remark" class="remark">备注：{{ activeAcc.remark }}</p>
        </section>

        <section class="detail-block">
          <div class="block-head">
            <div class="block-title">角色授权</div>
            <el-button type="primary" size="small" :disabled="activeAcc.isBuiltInAdmin" @click="openGrantDialog">分配角色</el-button>
          </div>
          <el-table :data="activeAcc.grants" border class="plain-table" empty-text="尚未分配角色，开通前需先授权">
            <el-table-column label="角色" width="120">
              <template #default="{ row }">{{ roleNameByCode(row.roleCode) }}</template>
            </el-table-column>
            <el-table-column label="数据范围" min-width="180" show-overflow-tooltip>
              <template #default="{ row }">{{ rbac.resolveGrantStoreIds(row).scopeText }}</template>
            </el-table-column>
            <el-table-column label="状态" width="80" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="row.status === '生效' ? 'success' : 'info'">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="88" align="right">
              <template #default="{ row }">
                <div class="row-actions">
                  <el-button
                    v-if="row.status === '生效' && !activeAcc.isBuiltInAdmin"
                    size="small"
                    @click="handleRevokeGrant(row.id)"
                  >撤销</el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </section>

        <section class="detail-block">
          <div class="block-title">生效权限</div>
          <div v-if="!drawerEffective || !drawerEffective.isEnabled || !drawerEffective.activeGrants.length" class="empty-box">
            开通并完成角色授权后，这里显示该账号可进入的菜单。
          </div>
          <el-table v-else :data="drawerEffective.menus" border class="plain-table">
            <el-table-column prop="menuTitle" label="菜单" width="130" />
            <el-table-column label="查询" width="70" align="center">
              <template #default="{ row }">{{ row.canQuery ? '是' : '—' }}</template>
            </el-table-column>
            <el-table-column label="导入" width="70" align="center">
              <template #default="{ row }">{{ row.canImport ? '是' : '—' }}</template>
            </el-table-column>
            <el-table-column label="来源" min-width="200" show-overflow-tooltip>
              <template #default="{ row }">{{ row.querySources.join('；') }}</template>
            </el-table-column>
          </el-table>
        </section>
      </div>
      <template #footer>
        <div v-if="activeAcc" class="drawer-footer">
          <el-button @click="confirmReset(activeAcc)">重置密码</el-button>
          <el-button v-if="activeAcc.status !== '已启用'" type="primary" @click="handleEnable(activeAcc)">开通账号</el-button>
          <el-button v-else-if="!activeAcc.isBuiltInAdmin" type="danger" plain @click="openDisableDialog(activeAcc)">停用账号</el-button>
        </div>
      </template>
    </el-drawer>

    <el-dialog v-model="grantVisible" title="分配角色" width="480px" align-center>
      <el-form v-if="activeAcc" label-width="88px" label-position="right">
        <el-form-item label="对应任职">
          <el-select v-model="grantForm.appointmentId" style="width: 100%">
            <el-option
              v-for="apt in activeAcc.appointments"
              :key="apt.id"
              :label="`${apt.rawOrg} · ${apt.rawJob}`"
              :value="apt.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="grantForm.roleCode" placeholder="选择固定角色" style="width: 100%" @change="onGrantRoleChange">
            <el-option v-for="r in rbac.roles.filter((role) => role.status === '启用')" :key="r.code" :label="r.name" :value="r.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="数据范围">
          <el-select v-model="grantForm.scopeType" style="width: 100%">
            <el-option label="本人负责" value="SELF" />
            <el-option label="指定门店" value="STORE" />
            <el-option label="指定团队" value="TEAM" />
            <el-option label="指定品牌" value="BRAND" />
            <el-option label="集团全部" value="ALL" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="grantForm.scopeType === 'BRAND'" label="品牌">
          <el-select v-model="grantForm.brandIds" multiple placeholder="选择品牌" style="width: 100%">
            <el-option v-for="b in rbac.brands" :key="b.id" :label="b.name" :value="b.id" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="grantForm.scopeType === 'TEAM'" label="团队">
          <el-select v-model="grantForm.teamIds" multiple placeholder="选择团队" style="width: 100%">
            <el-option label="飞虎队" value="team-feihu" />
            <el-option label="集团客服" value="team-cs" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="['STORE', 'SELF', 'TEAM'].includes(grantForm.scopeType)" :label="grantForm.scopeType === 'TEAM' ? '覆盖门店' : '门店'">
          <el-select v-model="grantForm.storeIds" multiple filterable placeholder="选择门店" style="width: 100%">
            <el-option v-for="s in STORES" :key="s.id" :label="s.name" :value="s.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="grantVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAddGrant">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="createVisible" title="新增账号" width="480px">
      <el-form label-width="88px">
        <el-form-item label="姓名" required>
          <el-input v-model.trim="createForm.name" placeholder="员工姓名" />
        </el-form-item>
        <el-form-item label="手机号" required>
          <el-input v-model.trim="createForm.phone" placeholder="11 位手机号" />
        </el-form-item>
        <el-form-item label="所属组织" required>
          <el-select v-model="createForm.orgId" filterable style="width: 100%">
            <el-option v-for="o in rbac.orgs" :key="o.id" :label="o.name" :value="o.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="岗位">
          <el-input v-model.trim="createForm.rawJob" placeholder="如 售后内勤、机电SA" />
        </el-form-item>
        <el-form-item label="身份绑定">
          <el-checkbox v-model="createForm.wecomBound">企业微信</el-checkbox>
          <el-checkbox v-model="createForm.feishuBound">飞书</el-checkbox>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model.trim="createForm.remark" placeholder="选填" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" @click="submitCreate">创建</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="disableVisible" title="停用账号" width="520px">
      <div v-if="targetDisableAcc && disableSummary">
        <p class="disable-lead">停用后，{{ targetDisableAcc.name }} 将无法登录。未完结业务需要指定接收人。</p>
        <div class="handover-tags">
          <span>招揽 {{ disableSummary.solicitation }}</span>
          <span>续保 {{ disableSummary.renewal }}</span>
          <span>内访 {{ disableSummary.callback }}</span>
          <span>客诉 {{ disableSummary.complaint }}</span>
        </div>
        <el-form v-if="disableSummary.total > 0" label-width="88px" style="margin-top: 16px">
          <el-form-item label="交接方式">
            <el-radio-group v-model="handoverMode">
              <el-radio value="all">全部交给一人</el-radio>
              <el-radio value="byModule">按模块交接</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="handoverMode === 'all'" label="接收人">
            <el-select v-model="handoverTargetAll" filterable placeholder="选择接收人" style="width: 100%">
              <el-option v-for="c in activeColleagues" :key="c.id" :label="`${c.name}（${uniqueOrgNames(c)}）`" :value="c.id" />
            </el-select>
          </el-form-item>
          <template v-else>
            <el-form-item v-if="disableSummary.solicitation > 0" label="招揽">
              <el-select v-model="handoverTargets.solicitation" filterable style="width: 100%">
                <el-option v-for="c in activeColleagues" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
            </el-form-item>
            <el-form-item v-if="disableSummary.renewal > 0" label="续保">
              <el-select v-model="handoverTargets.renewal" filterable style="width: 100%">
                <el-option v-for="c in activeColleagues" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
            </el-form-item>
            <el-form-item v-if="disableSummary.callback > 0" label="内访">
              <el-select v-model="handoverTargets.callback" filterable style="width: 100%">
                <el-option v-for="c in activeColleagues" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
            </el-form-item>
            <el-form-item v-if="disableSummary.complaint > 0" label="客诉">
              <el-select v-model="handoverTargets.complaint" filterable style="width: 100%">
                <el-option v-for="c in activeColleagues" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
            </el-form-item>
          </template>
        </el-form>
      </div>
      <template #footer>
        <el-button @click="disableVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmDisable">确认停用</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { STORES } from '@/mock/orgData'
import { type AccountStatus, type RbacScopeType, type StaffAccount } from '@/mock/rbac'
import { useRbacStore, type PendingBusinessSummary } from '@/stores/rbac'
import { useAuthStore } from '@/stores/auth'
import { useViewport } from '@/layout/useViewport'

const rbac = useRbacStore()
const auth = useAuthStore()
const { mobile } = useViewport()

const query = ref('')
const statusFilter = ref('')
const orgFilter = ref('')
const dualOnly = ref(false)
const pendingOnly = ref(false)
const page = ref(1)
const pageSize = ref(15)

const filteredAccounts = computed(() => {
  const q = query.value.toLowerCase()
  return rbac.accounts.filter((a) => {
    if (statusFilter.value && a.status !== statusFilter.value) return false
    if (dualOnly.value && !a.isDualOrg) return false
    if (pendingOnly.value && !a.hasPendingJob && !a.hasPendingOrg) return false
    if (orgFilter.value && !a.appointments.some((apt) => apt.orgId === orgFilter.value)) return false
    if (!q) return true
    const haystack = [
      a.employeeNo, a.name, a.phone, a.remark,
      ...a.appointments.map((apt) => `${apt.rawOrg} ${apt.rawJob}`),
      ...a.grants.filter((g) => g.status === '生效').map((g) => roleNameByCode(g.roleCode))
    ].join(' ').toLowerCase()
    return haystack.includes(q)
  })
})

watch([query, statusFilter, orgFilter, dualOnly, pendingOnly], () => { page.value = 1 })

const pagedAccounts = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredAccounts.value.slice(start, start + pageSize.value)
})

function resetFilters() {
  query.value = ''
  statusFilter.value = ''
  orgFilter.value = ''
  dualOnly.value = false
  pendingOnly.value = false
}

function statusType(status: AccountStatus) {
  if (status === '已启用') return 'success'
  if (status === '待启用') return 'warning'
  return 'info'
}
function roleNameByCode(code: string) { return rbac.findRole(code)?.name || code }
function uniqueOrgNames(acc: StaffAccount) { return [...new Set(acc.appointments.map((a) => a.rawOrg))].join('、') }
function uniqueRawJobs(acc: StaffAccount) { return [...new Set(acc.appointments.map((a) => a.rawJob))].join('、') }
function activeRoleSummary(acc: StaffAccount) {
  const names = [...new Set(acc.grants.filter((g) => g.status === '生效').map((g) => roleNameByCode(g.roleCode)))]
  return names.length ? names.join('、') : '未授权'
}

const activeTab = ref('staff')
const logKeyword = ref('')
const logTypeFilter = ref('')
const LOG_TYPES = ['开通启用', '新增账号', '身份绑定', '分配授权', '撤销授权', '角色权限变更', '停用交接', '重置密码', '字典变更', '品牌变更', '目标变更']
const filteredLogs = computed(() => {
  const q = logKeyword.value.toLowerCase()
  return rbac.auditLogs.filter((l) => {
    if (logTypeFilter.value && l.actionType !== logTypeFilter.value) return false
    if (!q) return true
    return [l.operator, l.targetName, l.detail, l.actionType].join(' ').toLowerCase().includes(q)
  })
})

const drawerVisible = ref(false)
const activeAccId = ref('')
const activeAcc = computed(() => (activeAccId.value ? rbac.findAccountById(activeAccId.value) || null : null))
const drawerEffective = computed(() => (activeAccId.value ? rbac.computeEffectivePermissions(activeAccId.value) : null))

const grantVisible = ref(false)
const grantForm = ref({
  appointmentId: '',
  roleCode: '',
  scopeType: 'STORE' as RbacScopeType,
  brandIds: [] as string[],
  storeIds: [] as string[],
  teamIds: [] as string[]
})

function openDrawer(acc: StaffAccount, _tab = 'base') {
  activeAccId.value = acc.id
  drawerVisible.value = true
}

function openGrantFor(acc: StaffAccount) {
  activeAccId.value = acc.id
  openGrantDialog()
}

function openGrantDialog() {
  if (!activeAcc.value) return
  const firstApt = activeAcc.value.appointments[0]
  grantForm.value = {
    appointmentId: firstApt?.id || '',
    roleCode: firstApt?.suggestedRoleCode || '',
    scopeType: firstApt?.orgId.startsWith('team-') ? 'TEAM' : 'STORE',
    brandIds: [],
    storeIds: firstApt?.orgId.startsWith('s-') ? [firstApt.orgId] : [],
    teamIds: firstApt?.orgId.startsWith('team-') ? [firstApt.orgId] : []
  }
  if (grantForm.value.roleCode) onGrantRoleChange(grantForm.value.roleCode)
  grantVisible.value = true
}

function onGrantRoleChange(code: string) {
  const r = rbac.findRole(code)
  if (!r) return
  grantForm.value.scopeType = r.defaultScopeType === 'SYSTEM' ? 'ALL' : r.defaultScopeType
}

function submitAddGrant() {
  if (!activeAcc.value) return
  const res = rbac.addGrant(activeAcc.value.id, grantForm.value, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  ElMessage.success(res.message)
  grantVisible.value = false
}

async function handleRevokeGrant(grantId: string) {
  if (!activeAcc.value) return
  try {
    await ElMessageBox.confirm('撤销后该项授权立即失效，其他授权继续有效。', '撤销授权', {
      confirmButtonText: '撤销',
      cancelButtonText: '取消',
      type: 'warning'
    })
  } catch { return }
  rbac.revokeGrant(activeAcc.value.id, grantId, auth.userName)
  ElMessage.success('已撤销该项授权')
}

function onBindChange(term: 'wecom' | 'feishu', bound: boolean) {
  if (!activeAcc.value) return
  rbac.bindIdentity(activeAcc.value.id, term, bound, auth.userName)
}

function onRowCommand(cmd: string, acc: StaffAccount) {
  if (cmd === 'enable') handleEnable(acc)
  if (cmd === 'disable') openDisableDialog(acc)
  if (cmd === 'reset') confirmReset(acc)
}

function handleEnable(acc: StaffAccount) {
  const hasGrant = acc.grants.some((g) => g.status === '生效')
  if (!hasGrant) {
    openDrawer(acc, 'grants')
    ElMessage.warning('请先分配角色和数据范围，再开通账号')
    return
  }
  const res = rbac.enableAccount(acc.id, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  ElMessage.success(res.message)
}

async function confirmReset(acc: StaffAccount) {
  try {
    await ElMessageBox.confirm(`将 ${acc.name} 的密码重置为手机号后 8 位。`, '重置密码', {
      confirmButtonText: '重置',
      cancelButtonText: '取消'
    })
  } catch { return }
  rbac.resetPassword(acc.id, auth.userName)
  ElMessage.success('密码已重置')
}

const createVisible = ref(false)
const createForm = ref({
  name: '', phone: '', orgId: 's-1', rawJob: '', remark: '', wecomBound: true, feishuBound: false, enableNow: false
})

function openCreateDialog() {
  createForm.value = { name: '', phone: '', orgId: 's-1', rawJob: '', remark: '', wecomBound: true, feishuBound: false, enableNow: false }
  createVisible.value = true
}

function submitCreate() {
  const res = rbac.createAccount(createForm.value, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  createVisible.value = false
  ElMessage.success(res.message)
  if (res.account) openDrawer(res.account, 'grants')
}

const disableVisible = ref(false)
const targetDisableAcc = ref<StaffAccount | null>(null)
const disableSummary = ref<PendingBusinessSummary | null>(null)
const handoverMode = ref<'all' | 'byModule'>('all')
const handoverTargetAll = ref('')
const handoverTargets = ref({ solicitation: '', renewal: '', callback: '', complaint: '' })
const activeColleagues = computed(() =>
  rbac.accounts.filter((a) => a.status === '已启用' && a.id !== targetDisableAcc.value?.id && !a.isBuiltInAdmin)
)

function openDisableDialog(acc: StaffAccount) {
  targetDisableAcc.value = acc
  disableSummary.value = rbac.getPendingBusinessSummary(acc)
  handoverMode.value = 'all'
  handoverTargetAll.value = ''
  handoverTargets.value = { solicitation: '', renewal: '', callback: '', complaint: '' }
  disableVisible.value = true
}

function confirmDisable() {
  if (!targetDisableAcc.value) return
  const res = rbac.disableAccountWithHandover(
    targetDisableAcc.value.id,
    { mode: handoverMode.value, targetAllId: handoverTargetAll.value, targets: handoverTargets.value },
    auth.userName
  )
  if (!res.ok) return ElMessage.warning(res.message)
  disableVisible.value = false
  ElMessage.success(res.message)
}
</script>

<style scoped>
.title-block { display: flex; align-items: baseline; gap: 10px; }
.header-actions { display: flex; gap: 8px; }
.muted { color: var(--cd-muted); }
.more-btn { margin-left: 12px; }
.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 18px;
  gap: 12px;
  border-top: 1px solid var(--cd-border-subtle);
}
.acc-table :deep(th .cell),
.acc-table :deep(td .cell) { white-space: nowrap; }
.detail { display: flex; flex-direction: column; gap: 20px; }
.detail-hero { padding-bottom: 4px; }
.detail-hero-title { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.detail-hero-title strong { font-size: 16px; }
.detail-hero-meta { margin-top: 6px; color: var(--cd-muted); font-size: 12px; }
.detail-block { display: flex; flex-direction: column; gap: 10px; }
.bind-form { display: grid; grid-template-columns: 1fr 1fr; }
.bind-form :deep(.el-form-item) { margin-bottom: 0; }
.block-title { font-size: 13px; font-weight: 600; }
.block-head { display: flex; justify-content: space-between; align-items: center; min-height: 28px; }
.remark, .empty-box, .disable-lead { color: var(--cd-muted); font-size: 13px; line-height: 1.6; }
.empty-box { padding: 14px 16px; background: var(--cd-pale); border: 1px solid var(--cd-border); border-radius: 6px; }
.drawer-footer { display: flex; justify-content: flex-end; gap: 8px; }
.danger { color: #dc2626; }
.handover-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.handover-tags span {
  padding: 4px 8px; border-radius: 6px; background: #f8fafc; border: 1px solid var(--cd-border); font-size: 12px;
}
.plain-table { width: 100%; }
</style>
