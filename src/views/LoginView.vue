<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-left">
        <div class="brand-row">
          <div class="brand-mark">CD</div>
          <div>
            <div class="brand-title">成达汽车 CRM</div>
            <div class="brand-en">CHENGDA AUTO CRM</div>
          </div>
        </div>

        <h1 class="hero-title">全周期客户经营与售后管理平台</h1>
        <p class="hero-sub">
          连接集团、园区、品牌与门店一线，实现维修工单、招揽续保、回访客诉与经营看板一体化协同。
        </p>

        <div class="stat-row">
          <div class="stat-box">
            <div class="stat-num">5</div>
            <div class="stat-label">汽车园区</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">8</div>
            <div class="stat-label">合作品牌</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">15+</div>
            <div class="stat-label">服务门店</div>
          </div>
        </div>
      </div>

      <div class="login-right">
        <div class="form-title">欢迎登录</div>
        <el-tabs v-model="activeTab" stretch>
          <el-tab-pane label="账号密码登录" name="password">
            <el-form :model="form" label-position="top" style="margin-top: 8px">
              <el-form-item label="登录端">
                <el-radio-group v-model="form.terminal" style="width: 100%">
                  <el-radio-button value="wecom">企业微信工作台</el-radio-button>
                  <el-radio-button value="feishu">飞书管理驾驶舱</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="手机号">
                <el-input v-model="form.phone" size="large" placeholder="请输入手机号" />
              </el-form-item>
              <el-form-item label="密码">
                <el-input
                  v-model="form.password"
                  size="large"
                  type="password"
                  show-password
                  placeholder="请输入密码"
                  @keyup.enter="handlePasswordLogin"
                />
              </el-form-item>
              <el-button
                type="primary"
                size="large"
                style="width: 100%; margin-top: 8px"
                @click="handlePasswordLogin"
              >
                登 录
              </el-button>
            </el-form>
          </el-tab-pane>

          <el-tab-pane label="快捷免登" name="sso">
            <div class="sso-section">
              <div class="sso-label">企业微信免登</div>
              <div class="sso-grid">
                <el-button plain @click="enterAs('STORE_MANAGER', '/workbench')">门店负责人</el-button>
                <el-button plain @click="enterAs('AFTER_SALES_CLERK', '/workbench')">售后内勤</el-button>
                <el-button plain @click="enterAs('SOLICITATION_SPECIALIST', '/workbench')">招揽专员</el-button>
                <el-button plain @click="enterAs('SA_FULL_SERVICE', '/workbench')">全能修 SA</el-button>
                <el-button plain @click="enterAs('SYS_ADMIN', '/accounts')">系统管理员</el-button>
              </div>
            </div>

            <div class="sso-section" style="margin-top: 18px">
              <div class="sso-label">飞书免登</div>
              <div class="sso-grid">
                <el-button type="success" plain @click="enterAs('GROUP_EXEC', '/dashboard/overview')">集团管理层</el-button>
                <el-button type="success" plain @click="enterAs('BRAND_MANAGER', '/dashboard/overview')">品牌管理层</el-button>
                <el-button type="success" plain @click="enterAs('GROUP_FINANCE', '/dashboard/overview')">集团财务</el-button>
              </div>
            </div>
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

const activeTab = ref('password')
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
  if (!form.password) {
    ElMessage.warning('请输入密码')
    return
  }
  const roleCode = form.terminal === 'wecom' ? 'STORE_MANAGER' : 'GROUP_EXEC'
  auth.loginAs(roleCode, form.phone)
  router.push(form.terminal === 'wecom' ? '/workbench' : '/dashboard/overview')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0b1930 0%, #163a70 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.login-card {
  width: 920px;
  max-width: 100%;
  background: #ffffff;
  border-radius: 14px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr 1fr;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
}

.login-left {
  background: linear-gradient(160deg, #1677ff 0%, #0f4db8 100%);
  color: #ffffff;
  padding: 44px 38px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.brand-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.2);
  font-weight: 700;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-title {
  font-size: 18px;
  font-weight: 700;
}

.brand-en {
  font-size: 11px;
  opacity: 0.75;
  letter-spacing: 1px;
}

.hero-title {
  margin: 36px 0 12px;
  font-size: 26px;
  line-height: 1.35;
}

.hero-sub {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
  opacity: 0.88;
}

.stat-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 40px;
}

.stat-box {
  background: rgba(255, 255, 255, 0.14);
  border-radius: 10px;
  padding: 14px 12px;
}

.stat-num {
  font-size: 22px;
  font-weight: 700;
}

.stat-label {
  font-size: 12px;
  opacity: 0.85;
  margin-top: 4px;
}

.login-right {
  padding: 40px 36px;
}

.form-title {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 18px;
}

.sso-label {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  margin-bottom: 10px;
}

.sso-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.sso-grid :deep(.el-button + .el-button) {
  margin-left: 0;
}

@media (max-width: 780px) {
  .login-card {
    grid-template-columns: 1fr;
  }
}
</style>
