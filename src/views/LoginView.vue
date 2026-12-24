<template>
  <main class="login-page">
    <div class="login-panel">
      <section class="brand-panel">
        <div class="wordmark">
          <div class="logo-box">
            <img src="../chengda.png" alt="成达集团 CHENGDA GROUP" />
          </div>
          <div>
            <h1>成达汽车 CRM</h1>
            <p>客户经营与售后协同平台</p>
          </div>
        </div>

        <svg class="illustration" viewBox="0 0 500 280" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="body" x2="0.12" y2="1">
              <stop stop-color="#4989ea" stop-opacity=".42" />
              <stop offset="1" stop-color="#15325d" stop-opacity=".22" />
            </linearGradient>
            <pattern id="lines" width="38" height="38" patternUnits="userSpaceOnUse">
              <path d="M0 38V0H38" stroke="#426091" stroke-width=".7" opacity=".42" />
            </pattern>
          </defs>
          <path fill="url(#lines)" d="M0 0h500v280H0z" />
          <g stroke="#658abc" opacity=".45" stroke-dasharray="4 5">
            <path d="M0 80H500M0 191H500M0 225H500M126 18V262M382 18V262" />
          </g>
          <path d="M0 226H500" stroke="#7ea3dc" opacity=".6" />
          <g stroke="#96c4ff" stroke-width="1.6" stroke-linejoin="round">
            <path
              fill="url(#body)"
              d="M37 189l8-43 34-14 75-41q14-8 32-9 55-5 102 0 22 2 43 15l62 37 47 12q21 6 25 24l6 23-9 9-35 5a47 47 0 1 0-92 1H172a47 47 0 1 0-92-2l-33-5Z"
            />
            <path
              d="M105 132l54-34q13-7 35-8l32-1-4 41zM236 89l46 1q21 1 36 11l49 30-130-1zM222 131l-3 61M139 132l17 17M332 133l-15 58H187M48 157l50-4-20 15-31 1M414 151l43 8 5 10-34-5zM164 146l215-6M242 145h20M180 147h16"
            />
            <g id="wheel">
              <circle cx="126" cy="190" r="35" fill="#182f50" />
              <circle cx="126" cy="190" r="23" stroke="#6090cd" />
              <circle cx="126" cy="190" r="7" />
              <path
                d="M126 167v16m0 14v16m-23-23h16m14 0h16m-39-16 11 11m10 10 11 11m0-32-11 11m-10 10-11 11"
                stroke="#6090cd"
              />
            </g>
            <use href="#wheel" x="255" />
          </g>
          <path d="M126 248h255m-255-5v10m255-10v10" stroke="#6f9ada" />
        </svg>

        <div class="brand-foot">
          <span class="caption">CHENGDA GROUP</span>
          <span class="foot-meta">多门店 · 多品牌统一业务平台</span>
        </div>
      </section>

      <section class="login-form">
        <div class="form-head">
          <h2>欢迎登录</h2>
          <p class="form-sub">请使用员工手机号及密码登录系统</p>
        </div>

        <el-form label-position="top" size="large" @submit.prevent="login">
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
          <el-button type="primary" native-type="submit" class="submit-btn">登 录</el-button>
          <div class="reset-hint">忘记密码请联系系统管理员重置</div>
        </el-form>

        <div class="sso-divider">
          <span>其他登录方式</span>
        </div>

        <div class="sso-row">
          <el-button class="sso-btn wecom" @click="openSso('wecom')">
            <span class="sso-dot wecom" />
            企业微信登录
          </el-button>
          <el-button class="sso-btn feishu" @click="openSso('feishu')">
            <span class="sso-dot feishu" />
            飞书登录
          </el-button>
        </div>

        <p class="copyright">© 2026 成达汽车集团 · 内部业务系统</p>
      </section>
    </div>

    <!-- 企业免登身份选择弹窗 -->
    <el-dialog
      v-model="ssoDialogVisible"
      :title="ssoTerminal === 'wecom' ? '企业微信授权登录' : '飞书授权登录'"
      width="420px"
    >
      <p class="sso-dialog-tip">请选择当前授权登录的员工身份：</p>
      <div class="sso-role-list">
        <button
          v-for="role in ROLES.filter((r) => r.terminal === ssoTerminal)"
          :key="role.code"
          class="sso-role-item"
          @click="enter(role.code)"
        >
          <div>
            <div class="sso-role-name">{{ role.name }}</div>
            <div class="sso-role-org">{{ role.defaultOrg.displayName }}</div>
          </div>
          <el-icon><ArrowRight /></el-icon>
        </button>
      </div>
    </el-dialog>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ROLES } from '@/mock/orgData'
import { useAuthStore } from '@/stores/auth'
import type { TerminalType } from '@/types/crm'

const router = useRouter()
const auth = useAuthStore()
const phone = ref('13812345678')
const password = ref('12345678')

const ssoDialogVisible = ref(false)
const ssoTerminal = ref<TerminalType>('wecom')

function openSso(terminal: TerminalType) {
  ssoTerminal.value = terminal
  ssoDialogVisible.value = true
}

function enter(code: string, number?: string) {
  ssoDialogVisible.value = false
  auth.loginAs(code, number)
  router.replace(auth.homePath)
}

function login() {
  if (!/^1\d{10}$/.test(phone.value)) return ElMessage.warning('请输入正确的 11 位手机号')
  if (!password.value) return ElMessage.warning('请输入密码')
  // 设计阶段默认以超级管理员身份进入，便于检查全部业务页面
  enter('SYS_ADMIN', phone.value)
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
  background: linear-gradient(155deg, #0d1d36 0%, #15315b 100%);
  color: #ffffff;
  padding: 48px 0 34px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
}

.wordmark {
  display: flex;
  gap: 18px;
  align-items: center;
  margin-inline: 10%;
}

.logo-box {
  width: 72px;
  padding: 8px;
  background: #ffffff;
  border-radius: 11px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  flex: none;
}

.logo-box img {
  width: 100%;
  display: block;
}

h1 {
  font-size: clamp(22px, 2.1vw, 27px);
  font-weight: 650;
  letter-spacing: -0.01em;
}

.wordmark p {
  color: #b7cae6;
  font-size: 13.5px;
  letter-spacing: 0.08em;
  margin-top: 5px;
}

.illustration {
  width: 100%;
}

.brand-foot {
  margin-inline: 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.caption {
  color: #b2c6e4;
  letter-spacing: 2.5px;
  font-size: 11px;
  font-weight: 600;
}

.foot-meta {
  font-size: 11.5px;
  color: #88a4cc;
}

.login-form {
  padding: 48px clamp(32px, 4vw, 52px) 32px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  min-height: 528px;
}

.form-head {
  margin-bottom: 26px;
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

.login-form :deep(.el-form-item__label) {
  font-size: 13px;
  font-weight: 500;
}

.submit-btn {
  width: 100%;
  margin-top: 8px;
  height: 42px;
  font-size: 14px;
}

.reset-hint {
  margin-top: 12px;
  text-align: right;
  font-size: 12px;
  color: #94a3b8;
}

.sso-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 26px 0 16px;
  color: #94a3b8;
  font-size: 12px;
}

.sso-divider::before,
.sso-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--cd-border-subtle);
}

.sso-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.sso-btn {
  height: 40px;
  margin: 0;
  font-size: 13px;
  color: var(--cd-text);
  border-color: var(--cd-border);
}

.sso-btn:hover {
  border-color: #bfd3f5;
  background: #f8fbff;
}

.sso-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 7px;
  display: inline-block;
}

.sso-dot.wecom {
  background: #215ed4;
}

.sso-dot.feishu {
  background: #077961;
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
    gap: 14px;
  }
  .logo-box {
    width: 52px;
    padding: 5px;
  }
  .wordmark p {
    font-size: 12px;
  }
  .brand-foot,
  .illustration {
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
