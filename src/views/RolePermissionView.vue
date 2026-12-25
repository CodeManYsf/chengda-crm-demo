<template>
  <div class="page">
    <div class="page-header">
      <div class="title-block">
        <h1 class="page-title">角色管理</h1>
        <span class="subtle desktop-only">角色配置企微与飞书共用，新建后先做功能授权再分配人员</span>
      </div>
    </div>

    <section class="section-card">
      <div class="toolbar">
        <el-button type="primary" icon="Plus" @click="openCreate">新建角色</el-button>
        <el-input v-model.trim="keyword" class="query" clearable placeholder="搜索角色名称、编码" />
      </div>
      <el-table :data="filteredRoles" border>
        <el-table-column label="角色名称" min-width="180">
          <template #default="{ row }">
            <div class="role-name">
              <strong>{{ row.name }}</strong>
              <span>{{ row.code }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="默认范围" width="110">
          <template #default="{ row }">{{ SCOPE_TYPE_LABELS[row.defaultScopeType] }}</template>
        </el-table-column>
        <el-table-column label="授权人数" width="90">
          <template #default="{ row }">{{ rbac.roleUserCount(row.code) }}</template>
        </el-table-column>
        <el-table-column prop="description" label="描述" min-width="220" show-overflow-tooltip />
        <el-table-column label="适用端" width="110">
          <template #default="{ row }">{{ terminalText(row.terminals) }}</template>
        </el-table-column>
        <el-table-column label="状态" width="120">
          <template #default="{ row }">
            <div class="status-cell">
              <span :class="row.status === '启用' ? 'on' : 'off'">{{ row.status }}</span>
              <el-switch
                :model-value="row.status === '启用'"
                :disabled="row.code === 'SYS_ADMIN'"
                @change="(v: boolean | string | number) => toggleStatus(row.code, Boolean(v))"
              />
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="268" align="right">
          <template #default="{ row }">
            <div class="row-actions">
              <el-button size="small" @click="openEdit(row.code)">编辑</el-button>
              <el-button size="small" @click="openMembers(row.code)">授权用户</el-button>
              <el-button size="small" type="primary" plain @click="openPerms(row.code)">功能授权</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </section>

    <el-dialog v-model="createVisible" title="新建角色" width="520px" align-center>
      <el-form label-width="88px">
        <el-form-item label="角色名称">
          <el-input v-model.trim="createForm.name" placeholder="例如 续保主管" />
        </el-form-item>
        <el-form-item label="角色编码">
          <el-input v-model.trim="createForm.code" placeholder="例如 RENEWAL_LEAD" @blur="createForm.code = createForm.code.toUpperCase()" />
        </el-form-item>
        <el-form-item label="默认范围">
          <el-select v-model="createForm.defaultScopeType" style="width: 100%">
            <el-option label="本人负责" value="SELF" />
            <el-option label="指定门店" value="STORE" />
            <el-option label="指定团队" value="TEAM" />
            <el-option label="指定品牌" value="BRAND" />
            <el-option label="集团全部" value="ALL" />
          </el-select>
        </el-form-item>
        <el-form-item label="适用端">
          <el-checkbox-group v-model="createForm.terminals">
            <el-checkbox label="wecom" value="wecom">企业微信</el-checkbox>
            <el-checkbox label="feishu" value="feishu">飞书</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="角色描述">
          <el-input v-model="createForm.description" type="textarea" :rows="3" placeholder="说明这个角色负责什么" />
        </el-form-item>
      </el-form>
      <p class="dialog-tip">保存后默认启用。菜单权限先全部关闭，敏感字段默认隐藏，随后可做功能授权和授权用户。</p>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" @click="saveCreate">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="editVisible" :title="`编辑角色 · ${activeRole?.name || ''}`" width="520px" align-center>
      <el-form v-if="activeRole" label-width="88px">
        <el-form-item label="角色名称">
          <el-input v-model.trim="editForm.name" />
        </el-form-item>
        <el-form-item label="角色编码">
          <el-input :model-value="activeRole.code" disabled />
        </el-form-item>
        <el-form-item label="角色描述">
          <el-input v-model="editForm.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="字段规则">
          <div class="field-rules">
            <div v-for="item in fieldRows" :key="item.label">
              <span>{{ item.label }}</span>
              <strong>{{ item.value }}</strong>
            </div>
            <p>敏感字段按固定角色执行，不提供逐字段勾选。</p>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editVisible = false">取消</el-button>
        <el-button type="primary" @click="saveEdit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="memberVisible" :title="`授权用户 · ${activeRole?.name || ''}`" width="760px" align-center>
      <p class="dialog-tip">左侧选择员工并确认授权范围，右侧为已授权人员。保存后立即生效。</p>
      <div class="member-grid">
        <div class="member-pane">
          <el-input v-model.trim="memberKeyword" clearable placeholder="搜索姓名、工号或手机号" />
          <div v-if="candidateAccounts.length" class="member-list">
            <button
              v-for="acc in candidateAccounts"
              :key="acc.id"
              type="button"
              class="member-item"
              :class="{ active: pendingAccountId === acc.id }"
              @click="selectCandidate(acc.id)"
            >
              <strong>{{ acc.name }}</strong>
              <span>{{ acc.employeeNo }} · {{ acc.status }}</span>
            </button>
          </div>
          <el-empty v-else description="未获取到可授权成员" :image-size="64" />
          <div v-if="pendingAccount" class="scope-box">
            <div class="scope-title">为 {{ pendingAccount.name }} 确认授权范围</div>
            <el-select v-model="grantForm.appointmentId" placeholder="对应任职" style="width: 100%">
              <el-option
                v-for="apt in pendingAccount.appointments"
                :key="apt.id"
                :label="`${apt.rawOrg} · ${apt.rawJob}`"
                :value="apt.id"
              />
            </el-select>
            <el-select v-model="grantForm.scopeType" style="width: 100%">
              <el-option label="本人负责" value="SELF" />
              <el-option label="指定门店" value="STORE" />
              <el-option label="指定团队" value="TEAM" />
              <el-option label="指定品牌" value="BRAND" />
              <el-option label="集团全部" value="ALL" />
            </el-select>
            <el-select v-if="grantForm.scopeType === 'BRAND'" v-model="grantForm.brandIds" multiple placeholder="选择品牌" style="width: 100%">
              <el-option v-for="b in rbac.brands" :key="b.id" :label="b.name" :value="b.id" />
            </el-select>
            <el-select v-if="grantForm.scopeType === 'TEAM'" v-model="grantForm.teamIds" multiple placeholder="选择团队" style="width: 100%">
              <el-option label="飞虎队" value="team-feihu" />
              <el-option label="集团客服" value="team-cs" />
            </el-select>
            <el-select
              v-if="['STORE', 'SELF', 'TEAM'].includes(grantForm.scopeType)"
              v-model="grantForm.storeIds"
              multiple
              filterable
              placeholder="选择门店"
              style="width: 100%"
            >
              <el-option v-for="s in STORES" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
            <el-button type="primary" @click="stageMember">加入右侧</el-button>
          </div>
        </div>
        <div class="member-pane">
          <div class="pane-title">已授权人员（{{ draftMembers.length }}）</div>
          <div v-if="draftMembers.length" class="member-list">
            <div v-for="item in draftMembers" :key="item.key" class="member-item static">
              <div>
                <strong>{{ item.name }}</strong>
                <span>{{ item.scopeText }}</span>
              </div>
              <el-button size="small" type="danger" plain @click="removeDraftMember(item.key)">移除</el-button>
            </div>
          </div>
          <el-empty v-else description="当前没有员工持有该角色" :image-size="64" />
        </div>
      </div>
      <template #footer>
        <el-button @click="memberVisible = false">取消</el-button>
        <el-button type="primary" @click="saveMembers">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="permVisible" :title="`功能授权 · ${activeRole?.name || ''}`" width="640px" align-center>
      <p class="dialog-tip">勾选一级菜单可同时勾选该组入口。查询、导入、办理分开授权，导出年前不开通。</p>
      <div class="perm-tree">
        <div v-for="group in groupedMenus" :key="group.moduleName" class="perm-group">
          <button type="button" class="perm-group-head" @click="toggleGroup(group.moduleName)">
            <el-checkbox
              :model-value="groupChecked(group.rows)"
              :indeterminate="groupPartial(group.rows)"
              @click.stop
              @change="(v: boolean | string | number) => setGroup(group.rows, Boolean(v))"
            />
            <span>{{ group.moduleName }}</span>
            <span class="fold">{{ collapsed[group.moduleName] ? '展开' : '收起' }}</span>
          </button>
          <div v-if="!collapsed[group.moduleName]" class="perm-children">
            <div v-for="row in group.rows" :key="row.path" class="perm-child">
              <el-checkbox
                :model-value="draftPerm(row.path).canQuery"
                @change="(v: boolean | string | number) => setDraft(row.path, 'canQuery', Boolean(v))"
              >
                {{ row.title }}
              </el-checkbox>
              <el-checkbox
                v-if="row.importSupported"
                :model-value="draftPerm(row.path).canImport"
                @change="(v: boolean | string | number) => setDraft(row.path, 'canImport', Boolean(v))"
              >
                导入
              </el-checkbox>
              <span v-else></span>
              <el-checkbox
                v-if="row.handleSupported"
                :model-value="draftPerm(row.path).canHandle"
                @change="(v: boolean | string | number) => setDraft(row.path, 'canHandle', Boolean(v))"
              >
                办理
              </el-checkbox>
              <span v-else></span>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="permVisible = false">取消</el-button>
        <el-button type="primary" @click="savePerms">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { MENU_CATALOG, SCOPE_TYPE_LABELS, type RoleMenuPermission } from '@/mock/rbac'
import { STORES } from '@/mock/orgData'
import { useRbacStore } from '@/stores/rbac'
import { useAuthStore } from '@/stores/auth'
import type { TerminalType } from '@/types/crm'
import type { RbacScopeType } from '@/mock/rbac'

const rbac = useRbacStore()
const auth = useAuthStore()

const keyword = ref('')
const activeRoleCode = ref('')
const createVisible = ref(false)
const editVisible = ref(false)
const memberVisible = ref(false)
const permVisible = ref(false)
const memberKeyword = ref('')
const pendingAccountId = ref('')
const draft = ref<RoleMenuPermission[]>([])
const collapsed = reactive<Record<string, boolean>>({})
const editForm = ref({ name: '', description: '' })
const createForm = ref({
  name: '',
  code: '',
  description: '',
  defaultScopeType: 'STORE' as RbacScopeType,
  terminals: ['wecom'] as TerminalType[]
})
const grantForm = ref({
  appointmentId: '',
  scopeType: 'STORE' as RbacScopeType,
  brandIds: [] as string[],
  storeIds: [] as string[],
  teamIds: [] as string[]
})

interface DraftMember {
  key: string
  accountId: string
  grantId?: string
  name: string
  scopeText: string
  pending?: {
    appointmentId: string
    scopeType: RbacScopeType
    brandIds: string[]
    storeIds: string[]
    teamIds: string[]
  }
}

const draftMembers = ref<DraftMember[]>([])
const removedGrantIds = ref<string[]>([])

const activeRole = computed(() => rbac.findRole(activeRoleCode.value) || null)

const filteredRoles = computed(() => {
  const q = keyword.value.toLowerCase()
  return rbac.roles.filter((role) => !q || `${role.name} ${role.code}`.toLowerCase().includes(q))
})

const groupedMenus = computed(() => {
  const map = new Map<string, typeof MENU_CATALOG>()
  for (const item of MENU_CATALOG) {
    if (!map.has(item.moduleName)) map.set(item.moduleName, [])
    map.get(item.moduleName)!.push(item)
  }
  return [...map.entries()].map(([moduleName, rows]) => ({ moduleName, rows }))
})

const fieldRows = computed(() => {
  const role = activeRole.value
  if (!role) return []
  return [
    { label: '客户 / 送修人电话', value: role.masking.phone },
    { label: '证件号码', value: role.masking.idCard },
    { label: '工单 / 维修金额', value: role.masking.repairAmount },
    { label: '结算 / 收入合计', value: role.masking.totalRevenue },
    { label: '客诉详情', value: role.masking.complaint }
  ]
})

const pendingAccount = computed(() => rbac.findAccountById(pendingAccountId.value) || null)

const candidateAccounts = computed(() => {
  const taken = new Set(draftMembers.value.map((m) => m.accountId))
  const q = memberKeyword.value.toLowerCase()
  return rbac.accounts.filter((acc) => {
    if (acc.status === '已停用' || taken.has(acc.id)) return false
    if (!q) return true
    return `${acc.name} ${acc.employeeNo} ${acc.phone}`.toLowerCase().includes(q)
  })
})

function terminalText(terms: TerminalType[]) {
  if (terms.includes('wecom') && terms.includes('feishu')) return '企微 / 飞书'
  return terms.includes('feishu') ? '飞书' : '企微'
}

function draftPerm(path: string): RoleMenuPermission {
  return draft.value.find((p) => p.menuPath === path) || { menuPath: path, canQuery: false, canImport: false, canHandle: false }
}

function setDraft(path: string, field: 'canQuery' | 'canImport' | 'canHandle', value: boolean) {
  const item = draft.value.find((p) => p.menuPath === path)
  const meta = MENU_CATALOG.find((m) => m.path === path)
  if (!item || !meta) return
  if (field === 'canQuery') {
    item.canQuery = value
    if (!value) {
      item.canImport = false
      item.canHandle = false
    }
  } else if (field === 'canImport' && meta.importSupported) {
    item.canImport = value
    if (value) item.canQuery = true
  } else if (field === 'canHandle' && meta.handleSupported) {
    item.canHandle = value
    if (value) item.canQuery = true
  }
}

function openCreate() {
  createForm.value = {
    name: '',
    code: '',
    description: '',
    defaultScopeType: 'STORE',
    terminals: ['wecom']
  }
  createVisible.value = true
}

function saveCreate() {
  const res = rbac.createRole(createForm.value, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  createVisible.value = false
  keyword.value = ''
  ElMessage.success(res.message)
}

function openEdit(code: string) {
  const role = rbac.findRole(code)
  if (!role) return
  activeRoleCode.value = code
  editForm.value = { name: role.name, description: role.description }
  editVisible.value = true
}

function saveEdit() {
  if (!activeRole.value) return
  const res = rbac.updateRoleProfile(activeRole.value.code, editForm.value, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  editVisible.value = false
  ElMessage.success(res.message)
}

function toggleStatus(code: string, enabled: boolean) {
  const res = rbac.setRoleStatus(code, enabled ? '启用' : '停用', auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  ElMessage.success(res.message)
}

function openMembers(code: string) {
  const role = rbac.findRole(code)
  if (!role) return
  if (role.status !== '启用') return ElMessage.warning('停用角色不能再授权，请先启用')
  activeRoleCode.value = code
  memberKeyword.value = ''
  pendingAccountId.value = ''
  removedGrantIds.value = []
  draftMembers.value = rbac.accounts.flatMap((acc) =>
    acc.grants
      .filter((g) => g.status === '生效' && g.roleCode === code)
      .map((g) => ({
        key: g.id,
        accountId: acc.id,
        grantId: g.id,
        name: acc.name,
        scopeText: rbac.resolveGrantStoreIds(g).scopeText
      }))
  )
  memberVisible.value = true
}

function selectCandidate(accountId: string) {
  const acc = rbac.findAccountById(accountId)
  const role = activeRole.value
  if (!acc || !role) return
  pendingAccountId.value = accountId
  const apt = acc.appointments[0]
  const scopeType = role.defaultScopeType === 'SYSTEM' ? 'ALL' : role.defaultScopeType
  grantForm.value = {
    appointmentId: apt?.id || '',
    scopeType,
    brandIds: [],
    storeIds: apt?.orgId.startsWith('s-') ? [apt.orgId] : [],
    teamIds: apt?.orgId.startsWith('team-') ? [apt.orgId] : []
  }
}

function stageMember() {
  const acc = pendingAccount.value
  if (!acc) return
  draftMembers.value.push({
    key: `pending-${acc.id}-${Date.now()}`,
    accountId: acc.id,
    name: acc.name,
    scopeText: '待保存',
    pending: { ...grantForm.value, brandIds: [...grantForm.value.brandIds], storeIds: [...grantForm.value.storeIds], teamIds: [...grantForm.value.teamIds] }
  })
  pendingAccountId.value = ''
}

function removeDraftMember(key: string) {
  const item = draftMembers.value.find((m) => m.key === key)
  if (item?.grantId) removedGrantIds.value.push(item.grantId)
  draftMembers.value = draftMembers.value.filter((m) => m.key !== key)
}

function saveMembers() {
  if (!activeRole.value) return
  for (const grantId of removedGrantIds.value) {
    const owner = rbac.accounts.find((acc) => acc.grants.some((g) => g.id === grantId))
    if (owner) rbac.revokeGrant(owner.id, grantId, auth.userName)
  }
  for (const item of draftMembers.value) {
    if (!item.pending) continue
    const res = rbac.addGrant(
      item.accountId,
      { ...item.pending, roleCode: activeRole.value.code },
      auth.userName
    )
    if (!res.ok) return ElMessage.warning(`${item.name}：${res.message}`)
  }
  memberVisible.value = false
  ElMessage.success(`已保存「${activeRole.value.name}」的授权用户`)
}

function openPerms(code: string) {
  const role = rbac.findRole(code)
  if (!role) return
  activeRoleCode.value = code
  draft.value = JSON.parse(JSON.stringify(role.menuPermissions))
  permVisible.value = true
}

function savePerms() {
  if (!activeRole.value) return
  const res = rbac.saveRoleMenuPermissions(activeRole.value.code, draft.value, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  permVisible.value = false
  ElMessage.success(res.message)
}

function toggleGroup(name: string) {
  collapsed[name] = !collapsed[name]
}

function groupChecked(rows: typeof MENU_CATALOG) {
  return rows.every((row) => draftPerm(row.path).canQuery)
}

function groupPartial(rows: typeof MENU_CATALOG) {
  const checked = rows.filter((row) => draftPerm(row.path).canQuery).length
  return checked > 0 && checked < rows.length
}

function setGroup(rows: typeof MENU_CATALOG, value: boolean) {
  for (const row of rows) setDraft(row.path, 'canQuery', value)
}
</script>

<style scoped>
.title-block { display: flex; align-items: baseline; gap: 10px; }
.role-name { display: flex; align-items: center; gap: 8px; }
.role-name span {
  font-size: 12px;
  color: var(--cd-muted);
  background: #f1f5f9;
  border-radius: 4px;
  padding: 0 6px;
}
.row-actions { display: flex; justify-content: flex-end; gap: 6px; white-space: nowrap; }
.row-actions :deep(.el-button + .el-button) { margin-left: 0; }
.status-cell { display: flex; align-items: center; gap: 8px; }
.status-cell .on { color: #077961; }
.status-cell .off { color: var(--cd-muted); }
.dialog-tip { margin-bottom: 12px; color: var(--cd-muted); font-size: 12px; }
.field-rules { display: flex; flex-direction: column; gap: 6px; width: 100%; }
.field-rules div { display: flex; justify-content: space-between; gap: 12px; font-size: 12px; }
.field-rules span { color: var(--cd-muted); }
.field-rules p { margin: 4px 0 0; color: var(--cd-muted); font-size: 12px; }
.member-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.member-pane {
  border: 1px solid var(--cd-border);
  border-radius: 8px;
  padding: 12px;
  min-height: 360px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.pane-title { font-size: 13px; font-weight: 600; }
.member-list { overflow: auto; flex: 1; min-height: 180px; max-height: 280px; display: flex; flex-direction: column; gap: 6px; }
.member-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid var(--cd-border-subtle);
  border-radius: 6px;
  text-align: left;
  background: #fff;
}
.member-item.active { border-color: #c9dbff; background: var(--cd-tint); }
.member-item strong { display: block; font-size: 13px; }
.member-item span { color: var(--cd-muted); font-size: 12px; }
.scope-box { display: flex; flex-direction: column; gap: 8px; }
.scope-title { font-size: 12px; color: var(--cd-muted); }
.perm-tree { max-height: 460px; overflow: auto; border: 1px solid var(--cd-border); border-radius: 8px; }
.perm-group + .perm-group { border-top: 1px solid var(--cd-border-subtle); }
.perm-group-head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  text-align: left;
  background: #f8fafc;
}
.fold { margin-left: auto; color: var(--cd-muted); font-size: 12px; }
.perm-children { padding: 4px 14px 10px 36px; }
.perm-child {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 64px 64px;
  align-items: center;
  min-height: 36px;
}
@media (max-width: 865px) {
  .member-grid { grid-template-columns: 1fr; }
}
</style>
