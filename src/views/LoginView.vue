<template>
  <main class="login-page">
    <div class="login-panel">
      <section class="brand-panel">
        <div class="wordmark">
          <img class="brand-logo" src="../chengda-logo.png" alt="成达集团 CHENGDA GROUP" />
          <p class="brand-slogan">CRM 客户经营与售后协同平台</p>
        </div>

        <div class="brand-foot">
          <span class="caption">CHENGDA GROUP</span>
          <span class="foot-meta">多门店 · 多品牌统一业务平台</span>
        </div>
      </section>

      <section class="login-form">
        <div class="form-head">
          <h2>欢迎登录</h2>
          <p class="form-sub">请使用企业身份或员工账号登录系统</p>
        </div>

        <div class="login-tabs" role="tablist" aria-label="登录方式">
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'wecom'"
            class="login-tab"
            :class="{ active: activeTab === 'wecom' }"
            @click="activeTab = 'wecom'"
          >
            <!-- 企业微信官方风格：蓝色气泡 + 五彩圆点 -->
            <svg class="tab-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#267EF0"
                d="M12 2.5C6.48 2.5 2 6.53 2 11.5c0 2.55 1.18 4.85 3.08 6.49-.16 1.18-.62 2.34-1.31 3.16-.18.21-.01.53.26.48 1.66-.3 3.18-.9 4.28-1.58 1.16.3 2.4.45 3.69.45 5.52 0 10-4.03 10-9S17.52 2.5 12 2.5Z"
              />
              <circle cx="12" cy="7.5" r="1.45" fill="#FFFFFF" />
              <circle cx="15.8" cy="10.25" r="1.45" fill="#4CD964" />
              <circle cx="14.35" cy="14.75" r="1.45" fill="#FFCC00" />
              <circle cx="9.65" cy="14.75" r="1.45" fill="#FF8F1F" />
              <circle cx="8.2" cy="10.25" r="1.45" fill="#8CC5FF" />
            </svg>
            企业微信
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'feishu'"
            class="login-tab"
            :class="{ active: activeTab === 'feishu' }"
            @click="activeTab = 'feishu'"
          >
            <!-- 飞书三色飞鸟 -->
            <svg class="tab-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#00D6B9" d="M6.2 3.2h8.5c.8 0 1.4.4 1.8 1.1l2.4 4.7-6.3 4.6L6.2 3.2Z" />
              <path fill="#133C9A" d="M11.6 13.6 18.8 9c1.2-.7 2.5-.5 3.2.2-1.2 2.8-3.5 5.6-6.9 7.6l-3.5-3.2Z" />
              <path fill="#3370FF" d="M3.6 7.5c2.7 3.1 5.9 5.5 10.6 7.4 1.4.6 3.1.5 4.4-.2-2.6 3.5-6.6 5.9-11.1 5.9-1.6 0-3.1-.3-4.3-.9V8.1c0-.6.1-.9.4-.6Z" />
            </svg>
            飞书登录
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'account'"
            class="login-tab"
            :class="{ active: activeTab === 'account' }"
            @click="activeTab = 'account'"
          >
            <svg class="tab-icon account" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-3.87 0-7 2.01-7 4.5V20h14v-1.5c0-2.49-3.13-4.5-7-4.5Z"
              />
            </svg>
            账号登录
          </button>
        </div>

        <div v-if="activeTab !== 'account'" class="qr-panel">
          <button
            type="button"
            class="qr-card"
            :class="activeTab"
            @click="openSso(activeTab)"
          >
            <svg class="qr-svg" viewBox="0 0 120 120" aria-hidden="true">
              <rect width="120" height="120" rx="6" fill="#ffffff" />
              <!-- 三个定位角 -->
              <rect x="8" y="8" width="30" height="30" rx="3" fill="none" stroke="#1e293b" stroke-width="5" />
              <rect x="16" y="16" width="14" height="14" rx="1.5" fill="#1e293b" />
              <rect x="82" y="8" width="30" height="30" rx="3" fill="none" stroke="#1e293b" stroke-width="5" />
              <rect x="90" y="16" width="14" height="14" rx="1.5" fill="#1e293b" />
              <rect x="8" y="82" width="30" height="30" rx="3" fill="none" stroke="#1e293b" stroke-width="5" />
              <rect x="16" y="90" width="14" height="14" rx="1.5" fill="#1e293b" />
              <!-- 数据点阵 -->
              <g fill="#1e293b">
                <rect x="46" y="8" width="6" height="6" />
                <rect x="58" y="8" width="6" height="6" />
                <rect x="70" y="8" width="6" height="6" />
                <rect x="46" y="20" width="6" height="12" />
                <rect x="58" y="18" width="6" height="6" />
                <rect x="68" y="20" width="8" height="6" />
                <rect x="46" y="34" width="12" height="6" />
                <rect x="64" y="32" width="12" height="6" />
                <rect x="8" y="46" width="6" height="12" />
                <rect x="20" y="46" width="12" height="6" />
                <rect x="34" y="52" width="6" height="12" />
                <rect x="14" y="64" width="12" height="6" />
                <rect x="28" y="70" width="12" height="6" />
                <rect x="82" y="46" width="12" height="6" />
                <rect x="100" y="46" width="12" height="6" />
                <rect x="88" y="58" width="6" height="12" />
                <rect x="100" y="58" width="12" height="6" />
                <rect x="82" y="70" width="14" height="6" />
                <rect x="104" y="70" width="8" height="12" />
                <rect x="46" y="82" width="12" height="6" />
                <rect x="64" y="82" width="12" height="6" />
                <rect x="82" y="84" width="6" height="12" />
                <rect x="94" y="84" width="18" height="6" />
                <rect x="46" y="94" width="6" height="18" />
                <rect x="58" y="94" width="12" height="6" />
                <rect x="74" y="94" width="6" height="12" />
                <rect x="88" y="96" width="12" height="6" />
                <rect x="58" y="106" width="18" height="6" />
                <rect x="82" y="106" width="12" height="6" />
                <rect x="100" y="100" width="12" height="12" />
              </g>
            </svg>
            <span class="qr-center-badge">
              <svg v-if="activeTab === 'wecom'" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#267EF0"
                  d="M12 2.5C6.48 2.5 2 6.53 2 11.5c0 2.55 1.18 4.85 3.08 6.49-.16 1.18-.62 2.34-1.31 3.16-.18.21-.01.53.26.48 1.66-.3 3.18-.9 4.28-1.58 1.16.3 2.4.45 3.69.45 5.52 0 10-4.03 10-9S17.52 2.5 12 2.5Z"
                />
                <circle cx="12" cy="7.5" r="1.45" fill="#FFFFFF" />
                <circle cx="15.8" cy="10.25" r="1.45" fill="#4CD964" />
                <circle cx="14.35" cy="14.75" r="1.45" fill="#FFCC00" />
                <circle cx="9.65" cy="14.75" r="1.45" fill="#FF8F1F" />
                <circle cx="8.2" cy="10.25" r="1.45" fill="#8CC5FF" />
              </svg>
              <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#00D6B9" d="M6.2 3.2h8.5c.8 0 1.4.4 1.8 1.1l2.4 4.7-6.3 4.6L6.2 3.2Z" />
                <path fill="#133C9A" d="M11.6 13.6 18.8 9c1.2-.7 2.5-.5 3.2.2-1.2 2.8-3.5 5.6-6.9 7.6l-3.5-3.2Z" />
                <path fill="#3370FF" d="M3.6 7.5c2.7 3.1 5.9 5.5 10.6 7.4 1.4.6 3.1.5 4.4-.2-2.6 3.5-6.6 5.9-11.1 5.9-1.6 0-3.1-.3-4.3-.9V8.1c0-.6.1-.9.4-.6Z" />
              </svg>
            </span>
          </button>

          <p class="qr-title">
            请使用「{{ activeTab === 'wecom' ? '企业微信' : '飞书' }}」扫一扫登录
          </p>
          <p class="qr-desc">
            {{ activeTab === 'wecom' ? '已接入企业通讯录，扫码自动识别门店与岗位权限' : '支持飞书组织架构免密登录与待办通知同步' }}
          </p>

          <el-button
            type="primary"
            class="qr-action-btn"
            :class="activeTab"
            @click="openSso(activeTab)"
          >
            {{ activeTab === 'wecom' ? '企业微信授权登录' : '飞书授权登录' }}
          </el-button>
        </div>

        <el-form v-else label-position="top" size="large" class="account-form" @submit.prevent="login">
          <el-form-item label="手机号">
            <el-input
              v-model.trim="phone"
              prefix-icon="Iphone"
              autocomplete="off"
              inputmode="tel"
              placeholder="请输入 11 位手机号"
            />
          </el-form-item>
          <el-form-item label="密码">
            <el-input
              v-model="password"
              prefix-icon="Lock"
              type="password"
              show-password
              autocomplete="off"
              placeholder="请输入密码"
            />
          </el-form-item>
          <div class="account-meta">
            <el-checkbox v-model="rememberMe">记住账号</el-checkbox>
            <span class="reset-hint">忘记密码请联系系统管理员重置</span>
          </div>
          <el-button type="primary" native-type="submit" class="submit-btn">登 录</el-button>
        </el-form>

        <p class="copyright">© 2026 成达集团 · 内部业务系统</p>
      </section>
    </div>

    <!-- 企业免登身份选择弹窗 -->
    <el-dialog
      v-model="ssoDialogVisible"
      :title="ssoTerminal === 'wecom' ? '企业微信授权登录' : '飞书授权登录'"
      width="460px"
    >
      <p class="sso-dialog-tip">
        请选择已绑定{{ ssoTerminal === 'wecom' ? '企业微信' : '飞书' }}的员工身份（未绑定或已停用账号无法登录）：
      </p>
      <div class="sso-role-list">
        <button
          v-for="acc in boundAccounts"
          :key="acc.id"
          class="sso-role-item"
          @click="enterWithAccount(acc.id)"
        >
          <div>
            <div class="sso-role-name">{{ acc.name }}（{{ acc.employeeNo }}）</div>
            <div class="sso-role-org">{{ accountOrgText(acc) }} · {{ accountRoleText(acc) }}</div>
          </div>
          <el-icon><ArrowRight /></el-icon>
        </button>
        <el-empty v-if="!boundAccounts.length" description="当前没有已绑定且已启用的账号" :image-size="64" />
      </div>
    </el-dialog>

  </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { useRbacStore } from '@/stores/rbac'
import type { TerminalType } from '@/types/crm'
import type { StaffAccount } from '@/mock/rbac'

const router = useRouter()
const auth = useAuthStore()
const rbac = useRbacStore()
const phone = ref('13812345678')
const password = ref('12345678')
const rememberMe = ref(true)

const activeTab = ref<'wecom' | 'feishu' | 'account'>('wecom')
const ssoDialogVisible = ref(false)
const ssoTerminal = ref<TerminalType>('wecom')

const boundAccounts = computed(() =>
  rbac.accounts.filter((a) => {
    if (a.status !== '已启用') return false
    if (!a.grants.some((g) => g.status === '生效')) return false
    return ssoTerminal.value === 'wecom' ? a.wecomBound : a.feishuBound
  })
)

function accountOrgText(acc: StaffAccount) {
  return [...new Set(acc.appointments.map((a) => a.rawOrg))].join('、')
}

function accountRoleText(acc: StaffAccount) {
  const names = [...new Set(acc.grants.filter((g) => g.status === '生效').map((g) => rbac.findRole(g.roleCode)?.name || g.roleCode))]
  return names.join('、') || '未授权'
}

function openSso(terminal: TerminalType) {
  ssoTerminal.value = terminal
  ssoDialogVisible.value = true
}

function enterWithAccount(accountId: string) {
  const res = auth.loginWithBoundAccount(ssoTerminal.value, accountId)
  if (!res.ok) return ElMessage.warning(res.message)
  ssoDialogVisible.value = false
  ElMessage.success(res.message)
  router.replace(auth.homePath)
}

function login() {
  const res = auth.loginWithCredentials(phone.value, password.value)
  if (!res.ok) return ElMessage.warning(res.message)
  ElMessage.success(res.message)
  router.replace(auth.homePath)
}
</script>

<style scoped>
.login-page {
  display: grid;
  place-items: center;
  min-height: 100%;
  padding: 32px;
  background: radial-gradient(circle at 20% 20%, #e9f0fb 0%, #f4f6fa 55%, #edf1f8 100%);
}

.login-panel {
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  width: min(940px, 100%);
  border-radius: 16px;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 24px 64px rgba(15, 31, 56, 0.12);
}

.brand-panel {
  background: linear-gradient(180deg, #ffffff 0%, #f2f7fd 36%, #5990d6 74%, #1a4f9c 100%);
  color: #142238;
  padding: 58px 0 34px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
}

.wordmark {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 22px;
  margin-inline: 8%;
}

.brand-logo {
  width: min(210px, 68%);
  display: block;
}

.brand-slogan {
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-shadow: 0 1px 10px rgba(15, 43, 88, 0.28);
}

.brand-foot {
  margin-inline: 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.28);
}

.caption {
  color: #f4f8ff;
  letter-spacing: 2.5px;
  font-size: 11px;
  font-weight: 600;
}

.foot-meta {
  font-size: 11.5px;
  color: #d5e4f8;
}

.login-form {
  padding: 48px clamp(32px, 4vw, 52px) 32px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  min-height: 528px;
}

.form-head {
  margin-bottom: 20px;
}

.login-form h2 {
  font-size: 22px;
  font-weight: 650;
  color: var(--cd-text);
}

.form-sub {
  margin-top: 6px;
  font-size: 12.5px;
  color: var(--cd-muted);
}

.login-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: #f1f5f9;
  margin-bottom: 24px;
}

.login-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: #64748b;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
}

.login-tab:hover {
  color: #1e293b;
}

.login-tab.active {
  background: #ffffff;
  color: #0f172a;
  font-weight: 600;
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
}

.tab-icon {
  width: 16px;
  height: 16px;
  flex: none;
  opacity: 0.78;
  transition: opacity 0.16s ease;
}

.login-tab.active .tab-icon,
.login-tab:hover .tab-icon {
  opacity: 1;
}

.login-tab.active .tab-icon.account {
  color: #215ed4;
}

.qr-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-top: 4px;
}

.qr-card {
  position: relative;
  width: 164px;
  height: 164px;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  box-shadow: 0 6px 20px rgba(15, 31, 56, 0.06);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.qr-card:hover {
  transform: translateY(-1px);
  border-color: #93c5fd;
  box-shadow: 0 10px 24px rgba(33, 94, 212, 0.12);
}

.qr-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.qr-center-badge {
  position: absolute;
  width: 36px;
  height: 36px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.12);
}

.qr-center-badge svg {
  width: 22px;
  height: 22px;
}

.qr-title {
  margin-top: 16px;
  font-size: 14px;
  font-weight: 600;
  color: var(--cd-text);
}

.qr-desc {
  margin: 6px 0 18px;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.5;
}

.qr-action-btn {
  width: 100%;
  height: 42px;
  font-size: 14px;
  border-radius: 8px;
  background: #215ed4;
  border-color: #215ed4;
}

.qr-action-btn:hover {
  background: #1b4fb8;
  border-color: #1b4fb8;
}

.account-form {
  padding-top: 2px;
}

.login-form :deep(.el-form-item__label) {
  font-size: 13px;
  font-weight: 500;
}

.account-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -4px 0 18px;
}

.submit-btn {
  width: 100%;
  height: 42px;
  font-size: 14px;
  border-radius: 8px;
}

.reset-hint {
  font-size: 12px;
  color: #94a3b8;
}

.copyright {
  text-align: center;
  margin-top: auto;
  padding-top: 26px;
  font-size: 11.5px;
  color: #94a3b8;
}

.sso-dialog-tip {
  font-size: 12.5px;
  color: var(--cd-muted);
  margin-bottom: 12px;
}

.sso-role-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sso-role-item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 14px;
  border-radius: 8px;
  border: 1px solid var(--cd-border-subtle);
  background: #ffffff;
  text-align: left;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.sso-role-item:hover {
  background: var(--cd-tint);
  border-color: #bfd3f5;
}

.sso-role-name {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--cd-text);
}

.sso-role-org {
  font-size: 12px;
  color: var(--cd-muted);
  margin-top: 2px;
}

@media (max-width: 820px) {
  .login-page {
    padding: 16px;
  }
  .login-panel {
    max-width: 460px;
    grid-template-columns: 1fr;
  }
  .brand-panel {
    padding: 22px 0;
  }
  .wordmark {
    margin-inline: 24px;
    gap: 12px;
  }
  .brand-logo {
    width: 148px;
  }
  .brand-slogan {
    font-size: 15px;
  }
  .brand-foot {
    display: none;
  }
  .login-form {
    padding: 26px 24px;
    min-height: 0;
  }
  .login-form h2 {
    font-size: 19px;
  }
}
</style>
