<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-left">
        <div class="badge-pill">成达汽车 CRM · 功能确认 Demo</div>
        <h1>双端协同售后与经营分析平台</h1>
        <p class="desc">
          覆盖 11 个核心模块、33 项功能（P0 年前 23 项 + P1 年后 10 项），支持企微一线业务办理与飞书管理端只读看板。
        </p>

        <div class="feature-list">
          <div class="feature-item">
            <strong>企微端（门店 / 一线）</strong>
            <span>维修导入与全能修 SA 开单、招揽截图 OCR 校对、续保/事故/内访/客诉台账、门店经营总览</span>
          </div>
          <div class="feature-item">
            <strong>飞书端（集团 / 品牌 / 财务）</strong>
            <span>经营总览下钻（集团→园区→品牌→门店）、售后产值/战力/客服/事故四大看板、P1 AI 经营问答</span>
          </div>
          <div class="feature-item">
            <strong>14 固定角色 & 脱敏规则</strong>
            <span>支持兼岗合并生效、离职停用轻量交接；登录后可在顶部演示条一键切换角色对比权限</span>
          </div>
        </div>
      </div>

      <div class="login-right">
        <el-tabs v-model="activeTab" stretch>
          <el-tab-pane label="企微 / 飞书快捷免登" name="sso">
            <div class="sso-tip">模拟组织内免登入口，选择角色直接进入对应端体验：</div>
            <div class="sso-group-title">企微端入口（门店与一线）</div>
            <div class="sso-buttons">
              <el-button type="primary" plain @click="enterAs('STORE_MANAGER', '/workbench')">
                门店负责人（企微）
              </el-button>
              <el-button type="primary" plain @click="enterAs('AFTER_SALES_CLERK', '/workbench')">
                售后内勤（企微）
              </el-button>
              <el-button type="primary" plain @click="enterAs('SA_FULL_SERVICE', '/workbench')">
                全能修 SA（企微）
              </el-button>
              <el-button type="primary" plain @click="enterAs('SYS_ADMIN', '/accounts')">
                超级管理员（企微）
              </el-button>
            </div>

            <div class="sso-group-title" style="margin-top: 16px">飞书端入口（集团与品牌管理）</div>
            <div class="sso-buttons">
              <el-button type="success" plain @click="enterAs('GROUP_EXEC', '/dashboard/overview')">
                集团管理层（飞书）
              </el-button>
              <el-button type="success" plain @click="enterAs('BRAND_MANAGER', '/dashboard/overview')">
                品牌管理层（飞书）
              </el-button>
              <el-button type="success" plain @click="enterAs('GROUP_FINANCE', '/dashboard/overview')">
                集团财务（飞书）
              </el-button>
            </div>
          </el-tab-pane>

          <el-tab-pane label="手机号极简账密登录" name="password">
            <el-alert
              type="info"
              :closable="false"
              style="margin-bottom: 16px"
              title="P0 账密规则：账号为手机号，初始密码为手机号后 8 位；支持自改密，重置找超管。"
            />
            <el-form :model="form" label-position="top">
              <el-form-item label="登录端选择">
                <el-radio-group v-model="form.terminal">
                  <el-radio-button value="wecom">企微端</el-radio-button>
                  <el-radio-button value="feishu">飞书端</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="手机号">
                <el-input v-model="form.phone" placeholder="例如 13812345678" />
              </el-form-item>
              <el-form-item label="密码（默认手机号后 8 位）">
                <el-input v-model="form.password" type="password" show-password placeholder="默认 12345678" />
              </el-form-item>
              <el-button type="primary" style="width: 100%; margin-top: 6px" size="large" @click="handlePasswordLogin">
                登 录
              </el-button>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const activeTab = ref('sso')
const form = reactive({
  terminal: 'wecom',
  phone: '13812345678',
  password: '12345678'
})

function enterAs(roleCode: string, targetPath: string) {
  auth.loginAs(roleCode)
  router.push(targetPath)
}

function handlePasswordLogin() {
  if (!/^1\d{10}$/.test(form.phone)) {
    ElMessage.warning('请输入正确的 11 位手机号')
    return
  }
  const expectedInit = form.phone.slice(-8)
  if (!form.password) {
    ElMessage.warning(`请输入密码（初始密码为手机号后8位：${expectedInit}）`)
    return
  }
  const roleCode = form.terminal === 'wecom' ? 'STORE_MANAGER' : 'GROUP_EXEC'
  auth.loginAs(roleCode, form.phone)
  ElMessage.success('登录成功')
  router.push(form.terminal === 'wecom' ? '/workbench' : '/dashboard/overview')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.login-card {
  width: 980px;
  max-width: 100%;
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
}

.login-left {
  background: #f8fafc;
  padding: 36px 34px;
  border-right: 1px solid #e2e8f0;
}

.badge-pill {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 14px;
}

.login-left h1 {
  margin: 0;
  font-size: 24px;
  color: #0f172a;
}

.desc {
  margin: 10px 0 22px;
  font-size: 13px;
  line-height: 1.65;
  color: #475569;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.feature-item {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.feature-item strong {
  font-size: 13px;
  color: #1e293b;
}

.feature-item span {
  font-size: 12px;
  color: #64748b;
  line-height: 1.5;
}

.login-right {
  padding: 32px 30px;
}

.sso-tip {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 14px;
}

.sso-group-title {
  font-size: 12px;
  font-weight: 600;
  color: #334155;
  margin-bottom: 10px;
}

.sso-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.sso-buttons :deep(.el-button + .el-button) {
  margin-left: 0;
}

@media (max-width: 820px) {
  .login-card {
    grid-template-columns: 1fr;
  }
}
</style>
