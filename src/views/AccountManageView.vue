<template>
  <div>
    <div class="page-header">
      <div>
        <h2 class="page-title">
          基础账号与角色授权
          <el-tag size="small" type="primary">P0 登录与权限</el-tag>
        </h2>
        <p class="page-subtitle">
          14 个固定角色（兼岗直接合并权限，不做多任职切换）｜支持密码重置为手机号后 8 位、账号停用时按模块/整包轻量交接
        </p>
      </div>
      <el-button type="primary" @click="ElMessage.info('Demo：新建账号默认密码为手机号后 8 位')">
        + 新增账号
      </el-button>
    </div>

    <div class="section-card">
      <el-table :data="accounts" border stripe>
        <el-table-column prop="name" label="姓名" width="110" />
        <el-table-column prop="phone" label="手机号（登录账号）" width="150" />
        <el-table-column prop="storeName" label="所属组织 / 门店" min-width="160" />
        <el-table-column label="登录端" width="90">
          <template #default="{ row }">
            <el-tag size="small" :type="row.terminal === 'wecom' ? 'primary' : 'success'">
              {{ row.terminal === 'wecom' ? '企微端' : '飞书端' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="岗位角色（兼岗合并生效）" min-width="200">
          <template #default="{ row }">
            <el-tag v-for="r in row.roles" :key="r" size="small" effect="plain" style="margin-right: 6px">
              {{ r }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag size="small" :type="row.status === 'active' ? 'success' : 'info'">
              {{ row.status === 'active' ? '在职启用' : '已停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="210" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="resetPwd(row)">
              重置密码
            </el-button>
            <el-button
              v-if="row.status === 'active'"
              link
              type="danger"
              size="small"
              @click="openDisableDialog(row)"
            >
              停用并交接
            </el-button>
            <el-button v-else link type="success" size="small" @click="row.status = 'active'">
              重新启用
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 账号停用轻量交接弹窗（P0 明确需求） -->
    <el-dialog v-model="disableDialogVisible" title="停用账号 · 轻量业务交接" width="520px">
      <div v-if="targetAccount">
        <el-alert
          type="warning"
          :closable="false"
          style="margin-bottom: 14px"
          :title="`即将停用【${targetAccount.name}】（${targetAccount.storeName}），请先完成未结案任务交接。`"
        />

        <div class="handover-summary">
          <div>名下未闭环任务：</div>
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
              <el-radio value="all">整包一键交接</el-radio>
              <el-radio value="byModule">按模块分别指定交接人</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item v-if="handoverMode === 'all'" label="接手人">
            <el-select v-model="handoverTargetAll" placeholder="请选择同门店在职同事" style="width: 100%">
              <el-option v-for="c in activeColleagues" :key="c.id" :label="`${c.name}（${c.storeName}）`" :value="c.id" />
            </el-select>
          </el-form-item>

          <template v-else>
            <el-form-item label="招揽/续保接手">
              <el-select v-model="handoverModuleA" placeholder="选择接手人" style="width: 100%">
                <el-option v-for="c in activeColleagues" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
            </el-form-item>
            <el-form-item label="内访/客诉接手">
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
  ElMessage.success(`已将【${row.name}】密码重置为手机号后 8 位（${row.phone.slice(-8)}）`)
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
    ElMessage.warning('请选择整包交接接手人')
    return
  }
  targetAccount.value.status = 'disabled'
  targetAccount.value.pendingTasks = { solicitation: 0, renewal: 0, callback: 0, complaint: 0 }
  disableDialogVisible.value = false
  ElMessage.success(`已完成业务交接并停用账号【${targetAccount.value.name}】`)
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
