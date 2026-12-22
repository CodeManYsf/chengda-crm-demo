<template>
  <div class="layout-shell" :class="`terminal-${auth.terminal}`">
    <aside class="sidebar">
      <div class="brand-header">
        <div class="brand-logo">CD</div>
        <div>
          <div class="brand-name">成达汽车 CRM</div>
          <div class="brand-sub">
            {{ auth.terminal === 'wecom' ? '门店业务工作台' : '经营管理驾驶舱' }}
          </div>
        </div>
      </div>

      <el-menu :default-active="route.path" router class="side-menu">
        <el-menu-item
          v-for="item in auth.visibleMenus"
          :key="item.path"
          :index="item.path"
        >
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.title.replace('（两端只读）', '').replace('（含OCR）', '').replace('（售前/售后）', '') }}</span>
        </el-menu-item>
      </el-menu>
    </aside>

    <div class="right-area">
      <header class="topbar">
        <div class="topbar-left">
          <span class="org-crumb">{{ auth.currentRole.defaultOrg.displayName }}</span>
          <el-tag :type="auth.terminal === 'wecom' ? 'primary' : 'success'" size="small" effect="plain">
            {{ auth.terminal === 'wecom' ? '企微端' : '飞书端' }}
          </el-tag>
        </div>

        <div class="topbar-right">
          <el-select
            :model-value="auth.currentRoleCode"
            size="small"
            style="width: 190px"
            @change="handleRoleChange"
          >
            <el-option-group label="企微端角色">
              <el-option v-for="r in wecomRoles" :key="r.code" :label="r.name" :value="r.code" />
            </el-option-group>
            <el-option-group label="飞书端角色">
              <el-option v-for="r in feishuRoles" :key="r.code" :label="r.name" :value="r.code" />
            </el-option-group>
          </el-select>

          <el-dropdown trigger="click" @command="handleUserCommand">
            <span class="user-trigger">
              <el-avatar :size="28" style="background: #1677ff; font-size: 12px">
                {{ auth.userName.slice(0, 1) }}
              </el-avatar>
              <span class="user-trigger-name">{{ auth.userName }}</span>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="pwd">修改密码</el-dropdown-item>
                <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <main class="main-content">
        <router-view />
      </main>
    </div>

    <el-dialog v-model="pwdDialogVisible" title="修改密码" width="400px">
      <el-form label-width="80px" :model="pwdForm">
        <el-form-item label="手机号">
          <el-input :model-value="auth.userPhone" disabled />
        </el-form-item>
        <el-form-item label="原密码">
          <el-input v-model="pwdForm.oldPwd" type="password" show-password />
        </el-form-item>
        <el-form-item label="新密码">
          <el-input v-model="pwdForm.newPwd" type="password" show-password placeholder="至少 8 位" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="pwdDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitPwdChange">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ROLES } from '@/mock/orgData'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const wecomRoles = computed(() => ROLES.filter((r) => r.terminal === 'wecom'))
const feishuRoles = computed(() => ROLES.filter((r) => r.terminal === 'feishu'))

function handleRoleChange(roleCode: string) {
  auth.switchRole(roleCode)
  const allowed = auth.visibleMenus.map((m) => m.path)
  if (!allowed.includes(route.path)) {
    router.push(allowed[0] || '/dashboard/overview')
  }
}

function handleUserCommand(cmd: string) {
  if (cmd === 'pwd') {
    pwdDialogVisible.value = true
  } else if (cmd === 'logout') {
    auth.logout()
    router.push('/login')
  }
}

const pwdDialogVisible = ref(false)
const pwdForm = reactive({ oldPwd: '', newPwd: '' })

function submitPwdChange() {
  if (!pwdForm.newPwd || pwdForm.newPwd.length < 8) {
    ElMessage.warning('新密码至少需要 8 位')
    return
  }
  pwdDialogVisible.value = false
  pwdForm.oldPwd = ''
  pwdForm.newPwd = ''
  ElMessage.success('密码修改成功')
}
</script>

<style scoped>
.layout-shell {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  width: 224px;
  background: #ffffff;
  border-right: 1px solid var(--cd-border);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.brand-header {
  height: 58px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px;
  border-bottom: 1px solid #f1f5f9;
}

.brand-logo {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #1677ff;
  color: #fff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
}

.terminal-feishu .brand-logo {
  background: #00b42a;
}

.brand-name {
  font-size: 15px;
  font-weight: 700;
  color: #111827;
}

.brand-sub {
  font-size: 11px;
  color: #6b7280;
}

.side-menu {
  border-right: none;
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
}

.right-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.topbar {
  height: 58px;
  background: #ffffff;
  border-bottom: 1px solid var(--cd-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  flex-shrink: 0;
}

.topbar-left,
.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.org-crumb {
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
}

.user-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.user-trigger-name {
  font-size: 13px;
  color: #374151;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
}
</style>
