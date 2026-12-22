<template>
  <div>
    <div class="page-header">
      <div>
        <h2 class="page-title">
          {{ info.title }}
          <el-tag size="small" :type="info.phase === 'P0' ? 'primary' : 'info'">
            {{ info.phase === 'P0' ? 'P0 年前交付' : 'P1 年后交付' }}
          </el-tag>
          <el-tag v-if="info.pendingConfirm" size="small" type="warning">12/30 口径待确认</el-tag>
        </h2>
        <p class="page-subtitle">{{ info.subtitle }}</p>
      </div>
    </div>

    <div class="section-card">
      <el-alert
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
        :title="`当前为 Step 1 框架占位页，将在下一步（${info.nextStep}）补齐完整交互界面与仿真数据。`"
      />
      <el-descriptions :column="1" border>
        <el-descriptions-item label="P0 年前范围">{{ info.p0Scope }}</el-descriptions-item>
        <el-descriptions-item label="P1 年后范围">{{ info.p1Scope }}</el-descriptions-item>
        <el-descriptions-item label="当前角色数据脱敏预览">
          手机号：{{ auth.formatPhone('13812345678') }} ｜ 金额：{{ auth.formatAmount(3280.5) }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const auth = useAuthStore()

const MODULE_META: Record<
  string,
  { title: string; phase: 'P0' | 'P1'; subtitle: string; p0Scope: string; p1Scope: string; nextStep: string; pendingConfirm?: boolean }
> = {
  customer: {
    title: '车主车辆 / 客户 360',
    phase: 'P0',
    subtitle: '从维修/招揽/续保等导入数据自动沉淀车主与车辆档案',
    p0Scope: '车主车辆提取与查询（支持手机号、车牌、VIN 检索，按角色自动脱敏）',
    p1Scope: '客户 360 基础视图（串联维修、招揽、续保、内访、客诉历史）',
    nextStep: 'Step 2'
  },
  repair: {
    title: '维修管理 & 全能修 SA 开单',
    phase: 'P0',
    subtitle: '维修原表批量导入、工单查询，以及全能修门店专属 SA 开单',
    p0Scope: '维修原表导入（含异常行提示）、维修工单查询、SA 开单（仅全能修门店启用）',
    p1Scope: '与客户 360 及招揽到店核对联动',
    nextStep: 'Step 2'
  },
  solicitation: {
    title: '招揽管理（含截图 OCR 校对）',
    phase: 'P0',
    subtitle: '支持名单 Excel 导入与单/多张厂家系统截图 OCR 识别+人工校对',
    p0Scope: '招揽名单采集（Excel + 截图 OCR 原图对照校对）与查询',
    p1Scope: '招揽跟进登记、到店与招揽结果自动核对',
    nextStep: 'Step 2'
  },
  renewal: {
    title: '续保管理',
    phase: 'P0',
    subtitle: '保险到期名单导入与查询',
    p0Scope: '续保名单导入与查询（按角色脱敏）',
    p1Scope: '续保逐次跟进登记与出单结果闭环',
    nextStep: 'Step 2'
  },
  accident: {
    title: '事故车线索',
    phase: 'P0',
    subtitle: '事故线索与保司送修台账',
    p0Scope: '事故线索导入与查询（是否纳入年前首期需 12/30 客户最终确认）',
    p1Scope: '事故线索跟进与进厂转化闭环',
    nextStep: 'Step 2',
    pendingConfirm: true
  },
  callback: {
    title: '内访管理（售前 / 售后回访）',
    phase: 'P0',
    subtitle: '售后回访（及待确认的售前回访）台账管理',
    p0Scope: '回访名单导入与查询（年前只导入查询，不开发分派与逐次登记）',
    p1Scope: '回访任务分派与逐次登记闭环',
    nextStep: 'Step 2'
  },
  complaint: {
    title: '客诉管理',
    phase: 'P0',
    subtitle: '客诉台账归集与状态监控',
    p0Scope: '客诉台账导入与查询（工作台同步提醒未闭环客诉）',
    p1Scope: '客诉办理、流转与结案闭环',
    nextStep: 'Step 2'
  },
  target: {
    title: '目标与预警阈值维护',
    phase: 'P0',
    subtitle: '企微端在线配置门店/品牌月度目标与预警阈值',
    p0Scope: '在线表单维护目标值与预警阈值（不做 Excel 导入和版本管理）',
    p1Scope: '联动飞书经营日报异常预警推送',
    nextStep: 'Step 2'
  },
  aftersales: {
    title: '售后产值看板',
    phase: 'P0',
    subtitle: '飞书端专题看板 · 固定口径排序，无权重引擎',
    p0Scope: '按园区/品牌/门店查看产值、进厂台次、单车产值与目标达成排序',
    p1Scope: '支持经营日报定时消息跳转',
    nextStep: 'Step 3'
  },
  warfare: {
    title: '招揽与续保战力看板',
    phase: 'P0',
    subtitle: '飞书端专题看板 · 追踪招揽归集与续保覆盖表现',
    p0Scope: '各门店招揽量、续保名单量与转化率排名（只读）',
    p1Scope: '接入 P1 跟进数据后增加有效触达率与到店核对率',
    nextStep: 'Step 3'
  },
  service: {
    title: '客服回访与客诉看板',
    phase: 'P0',
    subtitle: '飞书端专题看板 · 监控回访覆盖与未闭环客诉',
    p0Scope: '客诉总量、未闭环数、超期预警与门店对比',
    p1Scope: '接入 P1 办理后增加满意度与一次解决率',
    nextStep: 'Step 3'
  },
  accidentDash: {
    title: '事故线索与保司送修看板',
    phase: 'P0',
    subtitle: '飞书端专题看板 · 随事故车模块启用，未接入门店显示「未接入」而非 0',
    p0Scope: '已接入门店的事故线索量与保司送修对比',
    p1Scope: '接入 P1 跟进后增加线索转化率',
    nextStep: 'Step 3',
    pendingConfirm: true
  },
  aiChat: {
    title: '飞书 AI 经营分析',
    phase: 'P1',
    subtitle: '飞书端自然语言问数，返回指标摘要 + 看板直达链接',
    p0Scope: '年前不开发（仅菜单预览）',
    p1Scope: '支持管理层提问门店产值/客诉异常，返回文字摘要与看板跳转',
    nextStep: 'Step 4'
  },
  aiCall: {
    title: '通话录音 AI 解析',
    phase: 'P1',
    subtitle: '企微端授权录音关联、在线播放与基础语音转写',
    p0Scope: '年前不开发（仅菜单预览）',
    p1Scope: '关联招揽/续保/回访通话录音，支持播放与基础转写文本查看',
    nextStep: 'Step 4'
  }
}

const info = computed(() => {
  const key = String(route.meta.key || 'customer')
  return MODULE_META[key] || MODULE_META.customer
})
</script>
