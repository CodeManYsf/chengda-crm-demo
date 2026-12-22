<template>
  <div>
    <div class="page-header">
      <div>
        <h2 class="page-title">一线工作台</h2>
        <p class="page-subtitle">{{ auth.currentRole.defaultOrg.displayName }} · 2026年12月</p>
      </div>
      <div style="display: flex; gap: 8px">
        <el-button v-if="auth.currentRole.canImport" type="primary" @click="router.push('/repair')">
          维修原表导入
        </el-button>
        <el-button v-if="auth.currentRole.allowedMenus.includes('/solicitation')" @click="router.push('/solicitation')">
          招揽截图识别
        </el-button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">
          <span>待核对导入异常</span>
          <el-tag size="small" type="danger">3 条</el-tag>
        </div>
        <div class="kpi-value">3</div>
        <div class="kpi-sub">维修原表 1 批 · 招揽截图 2 条</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">
          <span>未闭环客诉</span>
          <el-tag size="small" type="warning">跟进中</el-tag>
        </div>
        <div class="kpi-value">4</div>
        <div class="kpi-sub">超 48 小时未结案 1 条</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">
          <span>本月维修工单</span>
          <el-tag size="small" type="success">+8.4%</el-tag>
        </div>
        <div class="kpi-value">842</div>
        <div class="kpi-sub">较上月同期增加 65 台次</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">
          <span>本月招揽名单</span>
          <el-tag size="small" type="info">已归集</el-tag>
        </div>
        <div class="kpi-value">316</div>
        <div class="kpi-sub">其中截图识别入库 48 条</div>
      </div>
    </div>

    <el-row :gutter="16">
      <el-col :span="14">
        <div class="section-card">
          <div class="card-title-row">
            <strong>导入异常与待校对</strong>
            <el-button link type="primary" size="small" @click="router.push('/solicitation')">前往处理</el-button>
          </div>
          <el-table :data="importAlerts" size="small" border>
            <el-table-column prop="module" label="模块" width="90" />
            <el-table-column prop="fileName" label="批次 / 文件" min-width="180" />
            <el-table-column prop="issue" label="异常说明" min-width="180" />
            <el-table-column prop="time" label="时间" width="110" />
          </el-table>
        </div>
      </el-col>

      <el-col :span="10">
        <div class="section-card">
          <div class="card-title-row">
            <strong>未闭环客诉</strong>
            <el-button link type="primary" size="small" @click="router.push('/complaint')">查看全部</el-button>
          </div>
          <el-table :data="openComplaints" size="small" border>
            <el-table-column prop="plate" label="车牌" width="95" />
            <el-table-column label="客户手机" width="115">
              <template #default="{ row }">{{ auth.formatPhone(row.phone) }}</template>
            </el-table-column>
            <el-table-column prop="summary" label="诉求摘要" min-width="140" />
          </el-table>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const importAlerts = [
  { module: '维修原表', fileName: '12月维修结算明细_别克.xlsx', issue: '3 行缺少 VIN 码，已跳过', time: '今天 14:20' },
  { module: '招揽OCR', fileName: '厂家系统截图_20261222_01.png', issue: '2 条手机号置信度低，待校对', time: '今天 11:05' },
  { module: '续保名单', fileName: '1月到期续保名单.xlsx', issue: '1 行保险到期日格式异常', time: '昨天 17:40' }
]

const openComplaints = [
  { plate: '苏A·8821K', phone: '13851990011', summary: '保养等待超时，要求解释工时费' },
  { plate: '苏A·33D91', phone: '13913882204', summary: '钣喷漆面色差反馈，待复检' },
  { plate: '苏A·6190W', phone: '13770556612', summary: '续保报价与门店沟通口径不一致' }
]
</script>

<style scoped>
.card-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 14px;
}
</style>
