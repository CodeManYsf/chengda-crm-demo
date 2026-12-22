<template>
  <div>
    <div class="page-header">
      <div>
        <h2 class="page-title">
          一线工作台
          <el-tag size="small" type="primary">P0 年前框架</el-tag>
        </h2>
        <p class="page-subtitle">
          当前门店：{{ auth.currentRole.defaultOrg.displayName }} ｜ P0 阶段提供首页卡片、业务快捷入口、导入异常与未闭环客诉提醒
        </p>
      </div>
      <div style="display: flex; gap: 8px">
        <el-button v-if="auth.currentRole.canImport" type="primary" @click="router.push('/repair')">
          维修原表导入
        </el-button>
        <el-button v-if="auth.currentRole.allowedMenus.includes('/solicitation')" @click="router.push('/solicitation')">
          招揽截图 OCR
        </el-button>
      </div>
    </div>

    <!-- P0 核心提醒卡片 -->
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">
          <span>近 7 日导入异常批次</span>
          <el-tag size="small" type="danger">需核对</el-tag>
        </div>
        <div class="kpi-value">3</div>
        <div class="kpi-sub">维修原表 1 批 / 招揽 OCR 2 条待校对</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">
          <span>未闭环客诉数</span>
          <el-tag size="small" type="warning">重点关注</el-tag>
        </div>
        <div class="kpi-value">4</div>
        <div class="kpi-sub">其中 1 条超 48 小时未结案</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">
          <span>本月已归集维修工单</span>
          <el-tag size="small" type="success">P0 实时</el-tag>
        </div>
        <div class="kpi-value">842</div>
        <div class="kpi-sub">来自维修原表导入 + 全能修 SA 开单</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">
          <span>本月招揽名单归集</span>
          <el-tag size="small" type="info">P0 实时</el-tag>
        </div>
        <div class="kpi-value">316</div>
        <div class="kpi-sub">含截图 OCR 识别入库 48 条</div>
      </div>
    </div>

    <el-row :gutter="16">
      <el-col :span="14">
        <div class="section-card">
          <div class="card-title-row">
            <strong>导入异常与待人工校对（P0）</strong>
            <el-button link type="primary" size="small" @click="router.push('/solicitation')">去处理</el-button>
          </div>
          <el-table :data="importAlerts" size="small" border>
            <el-table-column prop="module" label="模块" width="90" />
            <el-table-column prop="fileName" label="批次 / 来源" min-width="180" />
            <el-table-column prop="issue" label="异常原因" min-width="180" />
            <el-table-column prop="time" label="时间" width="110" />
          </el-table>
        </div>
      </el-col>

      <el-col :span="10">
        <div class="section-card">
          <div class="card-title-row">
            <strong>未闭环客诉提醒（P0）</strong>
            <el-button link type="primary" size="small" @click="router.push('/complaint')">查看台账</el-button>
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

    <!-- P1 年后预览区块（明确标灰，与客户确认边界） -->
    <div v-if="auth.showP1Preview" class="section-card" style="opacity: 0.78">
      <div class="card-title-row">
        <span>
          <strong>个人任务分桶与今日完成率</strong>
          <el-tag size="small" type="info" style="margin-left: 8px">P1 年后开发</el-tag>
        </span>
      </div>
      <div class="p1-disabled-banner">
        按已确认的功能范围，<strong>年前（P0）仅保留一线工作台卡片框架、业务入口、导入异常与未闭环客诉提醒</strong>；
        「我的今日待办 / 逾期分桶 / 今日完成率统计 / 任务办理弹窗」将在 <strong>P1（2027-02-16 启动）</strong> 随招揽、续保、内访、客诉跟进闭环一并上线。
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const importAlerts = [
  { module: '维修原表', fileName: '12月维修结算明细_别克.xlsx', issue: '3 行缺少 VIN 码，已跳过', time: '今天 14:20' },
  { module: '招揽OCR', fileName: '厂家系统截图_20261222_01.png', issue: '2 条手机号置信度低，待人工校对', time: '今天 11:05' },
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
