<template>
  <div class="layout-shell" :class="`terminal-${auth.terminal}`">
    <!-- 顶部演示控制条：现场给客户一键切角色/切双端 -->
    <div class="demo-switcher-bar">
      <div class="switcher-left">
        <el-tag :type="auth.terminal === 'wecom' ? 'primary' : 'success'" effect="dark" size="small">
          {{ auth.terminal === 'wecom' ? '企微端 · 门店与一线业务' : '飞书端 · 集团与品牌管理' }}
        </el-tag>
        <span class="switcher-label">演示角色切换：</span>
        <el-select
          :model-value="auth.currentRoleCode"
          size="small"
          style="width: 220px"
          @change="handleRoleChange"
        >
          <el-option-group label="企微端（门店 / 一线 / 超管）">
            <el-option
              v-for="r in wecomRoles"
              :key="r.code"
              :label="`${r.name} · ${r.defaultOrg.displayName}`"
              :value="r.code"
            />
          </el-option-group>
          <el-option-group label="飞书端（管理层 / 财务）">
            <el-option
              v-for="r in feishuRoles"
              :key="r.code"
              :label="`${r.name} · ${r.defaultOrg.displayName}`"
              :value="r.code"
            />
          </el-option-group>
        </el-select>

        <el-tooltip placement="bottom" :content="maskingSummary">
          <el-tag type="warning" effect="plain" size="small" style="cursor: help">
            数据范围：{{ auth.currentRole.scopeLabel }}
          </el-tag>
        </el-tooltip>
      </div>

      <div class="switcher-right">
        <el-switch
          v-model="auth.showP1Preview"
          size="small"
          inline-prompt
          active-text="显示P1预览"
          inactive-text="仅看P0年前"
        />
        <el-button link size="small" style="color: #fff" @click="pwdDialogVisible = true">
          修改密码
        </el-button>
        <el-button link size="small" style="color: #cbd5e1" @click="handleLogout">
          返回登录页
        </el-button>
      </div>
    </div>

    <div class="layout-body">
      <!-- 左侧导航栏 -->
      <aside class="sidebar">
        <div class="brand-header">
          <div class="brand-logo">CD</div>
          <div>
            <div class="brand-name">成达汽车 CRM</div>
            <div class="brand-sub">
              {{ auth.terminal === 'wecom' ? '企微工作台 · Demo' : '飞书经营驾驶舱 · Demo' }}
            </div>
          </div>
        </div>

        <el-menu
          :default-active="route.path"
          router
          class="side-menu"
        >
          <el-menu-item
            v-for="item in auth.visibleMenus"
            :key="item.path"
            :index="item.path"
          >
            <el-icon><component :is="item.icon" /></el-icon>
            <span class="menu-title-wrap">
              <span>{{ item.title }}</span>
              <span class="menu-badges">
                <el-tag
                  v-if="item.phase === 'P1'"
                  size="small"
                  type="info"
                  effect="plain"
                  class="mini-tag"
                >
                  P1
                </el-tag>
                <el-tag
                  v-else-if="item.pendingConfirm"
                  size="small"
                  type="warning"
                  effect="plain"
                  class="mini-tag"
                >
                  待确认
                </el-tag>
              </span>
            </span>
          </el-menu-item>
        </el-menu>

        <div class="sidebar-footer">
          <div class="user-card">
            <div class="user-name">{{ auth.userName }}</div>
            <div class="user-org">{{ auth.currentRole.defaultOrg.displayName }}</div>
            <div class="user-mask">
              脱敏策略：手机({{ auth.currentRole.masking.phone === 'full' ? '完整' : '脱敏' }}) /
              金额({{
                auth.currentRole.masking.amount === 'full'
                  ? '完整'
                  : auth.currentRole.masking.amount === 'pending_confirm'
                    ? '待确认'
                    : '脱敏'
              }})
            </div>
          </div>
        </div>
      </aside>

      <!-- 主内容区 -->
      <main class="main-content">
        <router-view />
      </main>
    </div>

    <!-- 自改密弹窗（登录与权限 P0：用户自改密，重置找超管） -->
    <el-dialog v-model="pwdDialogVisible" title="修改个人密码" width="420px">
      <el-alert
        type="info"
        :closable="false"
        style="margin-bottom: 14px"
        title="初始密码为手机号后 8 位；如忘记密码请联系超级管理员在账号管理中重置。"
      />
      <el-form label-width="88px" :model="pwdForm">
        <el-form-item label="当前手机号">
          <el-input :model-value="auth.userPhone" disabled />
        </el-form-item>
        <el-form-item label="原密码">
          <el-input v-model="pwdForm.oldPwd" type="password" show-password placeholder="默认手机号后8位" />
        </el-form-item>
        <el-form-item label="新密码">
          <el-input v-model="pwdForm.newPwd" type="password" show-password placeholder="至少8位字母或数字" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="pwdDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitPwdChange">确认修改</el-button>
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

const maskingSummary = computed(() => {
  const m = auth.currentRole.masking
  return `当前角色权限说明：${auth.currentRole.description}｜脱敏规则：手机=${m.phone}，金额=${m.amount}，客诉=${m.complaint}`
})

function handleRoleChange(roleCode: string) {
  auth.switchRole(roleCode)
  const allowed = auth.visibleMenus.map((m) => m.path)
  if (!allowed.includes(route.path)) {
    router.push(allowed[0] || '/dashboard/overview')
  }
  ElMessage.success(`已切换演示角色：${auth.currentRole.name}（${auth.terminal === 'wecom' ? '企微端' : '飞书端'}）`)
}

function handleLogout() {
  auth.logout()
  router.push('/login')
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
  ElMessage.success('密码修改成功（Demo 模拟）')
}
</script>

<style scoped>
.layout-shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.demo-switcher-bar {
  height: 44px;
  background: #0f172a;
  color: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  font-size: 13px;
  flex-shrink: 0;
}

.switcher-left,
.switcher-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.switcher-label {
  color: #94a3b8;
}

.layout-body {
  display: flex;
  flex: 1;
  min-height: 0;
}

.sidebar {
  width: 248px;
  background: #ffffff;
  border-right: 1px solid var(--cd-border);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.brand-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 16px 12px;
  border-bottom: 1px solid #f1f5f9;
}

.brand-logo {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: var(--cd-wecom-primary);
  color: #fff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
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

.menu-title-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 6px;
}

.mini-tag {
  height: 18px;
  line-height: 16px;
  padding: 0 5px;
  font-size: 10px;
}

.sidebar-footer {
  padding: 12px;
  border-top: 1px solid #f1f5f9;
}

.user-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  color: #1e293b;
}

.user-org {
  font-size: 12px;
  color: #64748b;
  margin-top: 2px;
}

.user-mask {
  font-size: 11px;
  color: #94a3b8;
  margin-top: 6px;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
}
</style>
