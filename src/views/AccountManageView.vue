<template>
  <div>
    <div class="page-header">
      <div>
        <h2 class="page-title">账号与角色管理</h2>
      </div>
      <el-button type="primary" @click="ElMessage.success('已打开新增账号表单')">+ 新增账号</el-button>
    </div>

    <div class="section-card">
      <el-table :data="accounts" border stripe>
        <el-table-column prop="name" label="姓名" width="110" />
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="storeName" label="所属组织 / 门店" min-width="160" />
        <el-table-column label="登录端" width="90">
          <template #default="{ row }">
            <el-tag size="small" :type="row.terminal === 'wecom' ? 'primary' : 'success'">
              {{ row.terminal === 'wecom' ? '企微端' : '飞书端' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="岗位角色" min-width="190">
          <template #default="{ row }">
            <el-tag v-for="r in row.roles" :key="r" size="small" effect="plain" style="margin-right: 6px">
              {{ r }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag size="small" :type="row.status === 'active' ? 'success' : 'info'">
              {{ row.status === 'active' ? '启用' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="resetPwd(row)">重置密码</el-button>
            <el-button
              v-if="row.status === 'active'"
              link
              type="danger"
              size="small"
              @click="openDisableDialog(row)"
            >
              停用并交接
            </el-button>
            <el-button v-else link type="success" size="small" @click="row.status = 'active'">启用</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="disableDialogVisible" title="停用账号与业务交接" width="500px">
      <div v-if="targetAccount">
        <div class="handover-summary">
          <div><strong>{{ targetAccount.name }}</strong>（{{ targetAccount.storeName }}）名下未闭环任务：</div>
          <div class="handover-tags">
            <el-tag size="small">招揽 {{ targetAccount.pendingTasks.solicitation }} 条</el-tag>
            <el-tag size="small" type="success">续保 {{ targetAccount.pendingTasks.renewal }} 条</el-tag>
            <el-tag size="small" type="warning">内访 {{ targetAccount.pendingTasks.callback }} 条</el-tag>
            <el-tag size="small" type="danger">客诉 {{ targetAccount.pendingTasks.complaint }} 条</el-tag>
          </div>
        </div>

        <el-form label-width="100px" style="margin-top: 16px">
          <el-form-item label="交接方式">
            <el-radio-group v-model="handoverMode">
              <el-radio value="all">整包交接</el-radio>
              <el-radio value="byModule">按模块交接</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item v-if="handoverMode === 'all'" label="接手人">
            <el-select v-model="handoverTargetAll" placeholder="请选择接手人" style="width: 100%">
              <el-option v-for="c in activeColleagues" :key="c.id" :label="`${c.name}（${c.storeName}）`" :value="c.id" />
            </el-select>
          </el-form-item>

          <template v-else>
            <el-form-item label="招揽/续保">
              <el-select v-model="handoverModuleA" placeholder="选择接手人" style="width: 100%">
                <el-option v-for="c in activeColleagues" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
            </el-form-item>
            <el-form-item label="内访/客诉">
              <el-select v-model="handoverModuleB" placeholder="选择接手人" style="width: 100%">
                <el-option v-for="c in activeColleagues" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
            </el-form-item>
          </template>
        </el-form>
      </div>

      <template #footer>
        <el-button @click="disableDialogVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmDisable">确认交接并停用</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { DEMO_ACCOUNTS } from '@/mock/orgData'
import type { DemoAccount } from '@/types/crm'

const accounts = ref<DemoAccount[]>(JSON.parse(JSON.stringify(DEMO_ACCOUNTS)))

const disableDialogVisible = ref(false)
const targetAccount = ref<DemoAccount | null>(null)
const handoverMode = ref<'all' | 'byModule'>('all')
const handoverTargetAll = ref('')
const handoverModuleA = ref('')
const handoverModuleB = ref('')

const activeColleagues = computed(() =>
  accounts.value.filter((a) => a.status === 'active' && a.id !== targetAccount.value?.id)
)

function resetPwd(row: DemoAccount) {
  ElMessage.success(`已将 ${row.name} 的密码重置为手机号后 8 位`)
}

function openDisableDialog(row: DemoAccount) {
  targetAccount.value = row
  handoverMode.value = 'all'
  handoverTargetAll.value = ''
  handoverModuleA.value = ''
  handoverModuleB.value = ''
  disableDialogVisible.value = true
}

function confirmDisable() {
  if (!targetAccount.value) return
  if (handoverMode.value === 'all' && !handoverTargetAll.value) {
    ElMessage.warning('请选择接手人')
    return
  }
  targetAccount.value.status = 'disabled'
  targetAccount.value.pendingTasks = { solicitation: 0, renewal: 0, callback: 0, complaint: 0 }
  disableDialogVisible.value = false
  ElMessage.success(`已完成交接并停用 ${targetAccount.value.name}`)
}
</script>

<style scoped>
.handover-summary {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 12px;
  font-size: 13px;
}

.handover-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 8px;
}
</style>
