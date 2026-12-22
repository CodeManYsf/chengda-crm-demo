<template>
  <div>
    <div class="page-header">
      <div>
        <h2 class="page-title">经营总览</h2>
        <p class="page-subtitle">{{ auth.currentRole.defaultOrg.displayName }} · 2026年12月经营实绩</p>
      </div>

      <div class="filter-bar">
        <el-select
          v-if="auth.currentRole.scopeType === 'ALL'"
          v-model="selectedPark"
          clearable
          placeholder="全部园区"
          size="small"
          style="width: 140px"
        >
          <el-option v-for="p in PARKS" :key="p.id" :label="p.name" :value="p.id" />
        </el-select>

        <el-select
          v-if="auth.currentRole.scopeType === 'ALL' || auth.currentRole.scopeType === 'PARK'"
          v-model="selectedBrand"
          clearable
          placeholder="全部品牌"
          size="small"
          style="width: 130px"
        >
          <el-option v-for="b in BRANDS" :key="b.id" :label="b.name" :value="b.id" />
        </el-select>

        <el-select
          v-model="selectedStore"
          clearable
          placeholder="全部门店"
          size="small"
          style="width: 170px"
          :disabled="auth.authorizedStores.length <= 1"
        >
          <el-option v-for="s in filteredStoresBase" :key="s.id" :label="s.name" :value="s.id" />
        </el-select>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">
          <span>当月售后产值（万元）</span>
          <el-tag size="small" :type="Number(achievementRate) >= 95 ? 'success' : 'warning'">
            达成 {{ achievementRate }}%
          </el-tag>
        </div>
        <div class="kpi-value">{{ totalOutput.toFixed(1) }}</div>
        <div class="kpi-sub">目标 {{ totalTarget.toFixed(1) }} 万 · {{ finalStores.length }} 家门店</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">
          <span>当月进厂台次</span>
        </div>
        <div class="kpi-value">{{ totalIntake.toLocaleString() }}</div>
        <div class="kpi-sub">单车平均产值 ¥{{ avgPerCar }}</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">
          <span>平均招揽到店率</span>
        </div>
        <div class="kpi-value">{{ avgSolicitation }}%</div>
        <div class="kpi-sub">平均续保率 {{ avgRenewal }}%</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">
          <span>未闭环客诉</span>
          <el-tag size="small" :type="totalComplaints > 5 ? 'danger' : 'success'">
            {{ totalComplaints > 5 ? '预警' : '正常' }}
          </el-tag>
        </div>
        <div class="kpi-value">{{ totalComplaints }}</div>
        <div class="kpi-sub">本月累计受理 26 起</div>
      </div>
    </div>

    <div class="section-card">
      <div style="font-size: 14px; font-weight: 600; margin-bottom: 10px">
        各门店当月产值与目标对比（万元）
      </div>
      <div ref="chartRef" style="height: 290px; width: 100%"></div>
    </div>

    <div class="section-card">
      <div style="font-size: 14px; font-weight: 600; margin-bottom: 12px">门店经营明细</div>
      <el-table :data="finalStores" size="small" border stripe>
        <el-table-column prop="parkName" label="所属园区" width="130" />
        <el-table-column prop="brandName" label="品牌" width="95" />
        <el-table-column prop="name" label="门店名称" min-width="160">
          <template #default="{ row }">
            <span>{{ row.name }}</span>
            <el-tag v-if="row.isFullService" size="small" type="success" style="margin-left: 6px">全能修</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="monthlyOutput" label="产值(万)" width="95" sortable />
        <el-table-column prop="monthlyTarget" label="目标(万)" width="95" />
        <el-table-column label="达成率" width="100">
          <template #default="{ row }">
            <el-tag
              size="small"
              :type="row.monthlyOutput / row.monthlyTarget >= 0.95 ? 'success' : 'warning'"
            >
              {{ ((row.monthlyOutput / row.monthlyTarget) * 100).toFixed(1) }}%
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="intakeCount" label="进厂台次" width="90" sortable />
        <el-table-column label="招揽率" width="85">
          <template #default="{ row }">{{ row.solicitationRate }}%</template>
        </el-table-column>
        <el-table-column label="续保率" width="85">
          <template #default="{ row }">{{ row.renewalRate }}%</template>
        </el-table-column>
        <el-table-column prop="openComplaints" label="未闭环客诉" width="95" />
        <el-table-column label="事故车" width="90">
          <template #default="{ row }">
            <el-tag v-if="row.accidentEnabled" size="small" type="success" effect="plain">已接入</el-tag>
            <el-tag v-else size="small" type="info" effect="plain">未接入</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'
import { BRANDS, PARKS } from '@/mock/orgData'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const selectedPark = ref<string>('')
const selectedBrand = ref<string>('')
const selectedStore = ref<string>('')

watch(
  () => auth.currentRoleCode,
  () => {
    selectedPark.value = ''
    selectedBrand.value = ''
    selectedStore.value = ''
  }
)

const filteredStoresBase = computed(() => {
  return auth.authorizedStores.filter((s) => {
    if (selectedPark.value && s.parkId !== selectedPark.value) return false
    if (selectedBrand.value && s.brandId !== selectedBrand.value) return false
    return true
  })
})

const finalStores = computed(() => {
  if (!selectedStore.value) return filteredStoresBase.value
  return filteredStoresBase.value.filter((s) => s.id === selectedStore.value)
})

const totalOutput = computed(() => finalStores.value.reduce((acc, s) => acc + s.monthlyOutput, 0))
const totalTarget = computed(() => finalStores.value.reduce((acc, s) => acc + s.monthlyTarget, 0))
const totalIntake = computed(() => finalStores.value.reduce((acc, s) => acc + s.intakeCount, 0))
const totalComplaints = computed(() => finalStores.value.reduce((acc, s) => acc + s.openComplaints, 0))

const achievementRate = computed(() => {
  if (!totalTarget.value) return '0.0'
  return ((totalOutput.value / totalTarget.value) * 100).toFixed(1)
})

const avgPerCar = computed(() => {
  if (!totalIntake.value) return '0'
  return Math.round((totalOutput.value * 10000) / totalIntake.value).toLocaleString()
})

const avgSolicitation = computed(() => {
  if (!finalStores.value.length) return '0.0'
  const sum = finalStores.value.reduce((acc, s) => acc + s.solicitationRate, 0)
  return (sum / finalStores.value.length).toFixed(1)
})

const avgRenewal = computed(() => {
  if (!finalStores.value.length) return '0.0'
  const sum = finalStores.value.reduce((acc, s) => acc + s.renewalRate, 0)
  return (sum / finalStores.value.length).toFixed(1)
})

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

function renderChart() {
  if (!chartRef.value) return
  if (!chartInstance) {
    chartInstance = echarts.init(chartRef.value)
  }
  const names = finalStores.value.map((s) => s.name.replace('成达', '').replace('成唯达', ''))
  const outputs = finalStores.value.map((s) => s.monthlyOutput)
  const targets = finalStores.value.map((s) => s.monthlyTarget)

  chartInstance.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['实际产值(万)', '月度目标(万)'], top: 0 },
    grid: { left: 42, right: 20, top: 36, bottom: 48 },
    xAxis: {
      type: 'category',
      data: names,
      axisLabel: { rotate: names.length > 6 ? 22 : 0, fontSize: 11 }
    },
    yAxis: { type: 'value', name: '万元' },
    series: [
      { name: '实际产值(万)', type: 'bar', data: outputs, itemStyle: { color: '#2563eb', borderRadius: [4, 4, 0, 0] } },
      { name: '月度目标(万)', type: 'bar', data: targets, itemStyle: { color: '#cbd5e1', borderRadius: [4, 4, 0, 0] } }
    ]
  })
}

watch(finalStores, () => renderChart(), { deep: true })

onMounted(() => {
  renderChart()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  chartInstance?.dispose()
})

function handleResize() {
  chartInstance?.resize()
}
</script>

<style scoped>
.filter-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
