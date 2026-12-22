<template>
  <div class="page">
    <div class="page-header">
      <div class="inline">
        <h1 class="page-title">经营总览</h1>
        <span class="subtle">{{ updated }}</span>
      </div>
      <span class="subtle">2026 年 12 月累计 · 覆盖 {{ stores.length }} 家门店</span>
    </div>

    <div v-if="auth.authorizedStores.length > 1" class="section-card toolbar">
      <el-select
        v-if="parks.length > 1"
        v-model="park"
        clearable
        placeholder="全部园区"
        aria-label="选择园区"
        @change="brand = store = ''"
      >
        <el-option v-for="item in parks" :key="item.parkId" :label="item.parkName" :value="item.parkId" />
      </el-select>
      <el-select
        v-if="brands.length > 1"
        v-model="brand"
        clearable
        placeholder="全部品牌"
        aria-label="选择品牌"
        @change="store = ''"
      >
        <el-option v-for="item in brands" :key="item.brandId" :label="item.brandName" :value="item.brandId" />
      </el-select>
      <el-select v-model="store" clearable placeholder="全部门店" aria-label="选择门店" class="store-select">
        <el-option v-for="item in options" :key="item.id" :label="item.name" :value="item.id" />
      </el-select>
      <el-button @click="park = brand = store = ''">重置</el-button>
    </div>

    <MetricStrip :items="metrics" />

    <section class="section-card">
      <div class="section-head">
        <h2>门店产值与目标</h2>
        <span class="subtle">单位 · 万元</span>
      </div>
      <div ref="chartRef" class="chart" />
    </section>

    <section class="section-card">
      <div class="section-head">
        <h2>门店经营明细</h2>
        <span class="subtle">点击门店查看详细指标</span>
      </div>

      <!-- 飞书/企微移动端自动切换门店卡片列表，避免横向拖表 -->
      <div v-if="mobile" class="mobile-store-list">
        <button
          v-for="row in stores"
          :key="row.id"
          class="store-card"
          @click="openStore(row)"
        >
          <div class="store-card-top">
            <div>
              <div class="store-card-name">{{ row.name }}</div>
              <div class="store-card-meta">{{ row.parkName }} · {{ row.brandName }}</div>
            </div>
            <span class="status" :class="row.openComplaints > 0 ? 'wait' : 'good'">
              客诉 {{ row.openComplaints }}
            </span>
          </div>
          <div class="store-card-nums">
            <div>
              <span class="subtle">实际产值</span>
              <strong>{{ row.monthlyOutput }} 万</strong>
            </div>
            <div>
              <span class="subtle">月度目标</span>
              <strong>{{ row.monthlyTarget ? row.monthlyTarget + ' 万' : '未配置' }}</strong>
            </div>
            <div>
              <span class="subtle">达成率</span>
              <strong class="rate-val">{{ rate(row.monthlyOutput, row.monthlyTarget) }}</strong>
            </div>
          </div>
          <el-progress
            v-if="row.monthlyTarget"
            :show-text="false"
            :stroke-width="6"
            :percentage="Math.min(100, (row.monthlyOutput / row.monthlyTarget) * 100)"
            color="#215ed4"
          />
        </button>
      </div>

      <el-table v-else :data="stores">
        <el-table-column label="门店" min-width="150">
          <template #default="{ row }">
            <button class="text-action store-name" @click="openStore(row)">{{ row.name }}</button>
          </template>
        </el-table-column>
        <el-table-column v-if="!narrow" prop="parkName" label="园区" min-width="136" />
        <el-table-column prop="monthlyOutput" align="right" label="产值(万)" sortable min-width="96" />
        <el-table-column prop="monthlyTarget" label="目标(万)" align="right" min-width="96">
          <template #default="{ row }">{{ row.monthlyTarget || '—' }}</template>
        </el-table-column>
        <el-table-column label="达成率" align="right" min-width="168">
          <template #default="{ row }">
            <div class="progress">
              <el-progress
                v-if="row.monthlyTarget"
                :show-text="false"
                :stroke-width="6"
                :percentage="Math.min(100, (row.monthlyOutput / row.monthlyTarget) * 100)"
                color="#215ed4"
              />
              <span class="rate-text">{{ rate(row.monthlyOutput, row.monthlyTarget) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="intakeCount" label="进厂台次" sortable align="right" min-width="108" />
        <el-table-column v-if="!narrow" prop="openComplaints" label="未闭环客诉" align="right" min-width="108" />
      </el-table>
    </section>

    <RecordDrawer :record="detail" @close="detail = undefined" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts/core'
import { BarChart } from 'echarts/charts'
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useAuthStore } from '@/stores/auth'
import { updated } from '@/mock/business'
import type { RecordDetail, StoreNode } from '@/types/crm'
import MetricStrip from '@/layout/MetricStrip.vue'
import RecordDrawer from '@/layout/RecordDrawer.vue'
import { useViewport } from '@/layout/useViewport'

echarts.use([BarChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer])
const auth = useAuthStore()
const { narrow, mobile } = useViewport()
const park = ref('')
const brand = ref('')
const store = ref('')
const detail = ref<RecordDetail>()

const parks = computed(() => [...new Map(auth.authorizedStores.map((s) => [s.parkId, s])).values()])
const parkStores = computed(() => auth.authorizedStores.filter((s) => !park.value || park.value === s.parkId))
const brands = computed(() => [...new Map(parkStores.value.map((s) => [s.brandId, s])).values()])
const options = computed(() => parkStores.value.filter((s) => !brand.value || brand.value === s.brandId))
const stores = computed(() => options.value.filter((s) => !store.value || store.value === s.id))

function rate(value: number, target: number) {
  return target ? ((100 * value) / target).toFixed(1) + '%' : '—'
}

const metrics = computed(() => {
  const sum = (key: 'monthlyOutput' | 'monthlyTarget' | 'intakeCount' | 'openComplaints') =>
    stores.value.reduce((n, s) => n + s[key], 0)
  const actual = sum('monthlyOutput')
  const target = sum('monthlyTarget')
  const count = sum('intakeCount')
  return [
    { label: '售后产值', icon: 'Wallet', value: actual.toFixed(1), note: '单位 · 万元' },
    { label: '目标达成率', icon: 'Aim', value: rate(actual, target), note: target ? '目标 ' + target + ' 万元' : '未配置目标' },
    { label: '进厂台次', icon: 'Van', value: count.toLocaleString(), note: count ? '单车产值 ¥' + Math.round((actual * 10000) / count).toLocaleString() : '无台次数据' },
    { label: '未闭环客诉', icon: 'ChatDotRound', value: sum('openComplaints'), note: '当前范围内未结案' }
  ]
})

function openStore(s: StoreNode) {
  detail.value = {
    title: s.name,
    fields: {
      所属园区: s.parkName,
      品牌: s.brandName,
      售后产值: s.monthlyOutput + ' 万元',
      月度目标: s.monthlyTarget ? s.monthlyTarget + ' 万元' : '未配置',
      达成率: rate(s.monthlyOutput, s.monthlyTarget),
      进厂台次: s.intakeCount,
      招揽到店率: s.solicitationRate + '%',
      续保率: s.renewalRate + '%',
      未闭环客诉: s.openComplaints,
      事故车: s.accidentEnabled ? '已接入' : '未接入'
    },
    note: '统计周期：2026 年 12 月累计'
  }
}

const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | undefined
const chartHeight = computed(() => (narrow.value ? Math.max(190, stores.value.length * 48 + 64) : 260))

function draw() {
  const horizontal = narrow.value
  const radius = horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]
  const categories = {
    type: 'category',
    inverse: horizontal,
    data: stores.value.map((s) => s.name),
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: {
      color: '#64748b',
      fontSize: 11.5,
      interval: 0,
      rotate: !horizontal && stores.value.length > 6 ? 22 : 0,
      width: horizontal ? 104 : 120,
      overflow: 'truncate'
    }
  }
  const values = {
    type: 'value',
    splitLine: { lineStyle: { color: '#edf1f7', type: 'dashed' } },
    axisLabel: { color: '#64748b', fontSize: 11.5 }
  }
  chart?.setOption(
    {
      grid: { left: 18, right: 24, top: 42, bottom: 14, containLabel: true },
      legend: {
        top: 6,
        right: 20,
        icon: 'roundRect',
        itemWidth: 12,
        itemHeight: 8,
        itemGap: 16,
        textStyle: { color: '#64748b', fontSize: 12 }
      },
      tooltip: {
        trigger: 'axis',
        confine: true,
        backgroundColor: 'rgba(17, 34, 61, 0.94)',
        borderWidth: 0,
        textStyle: { color: '#f8fafc', fontSize: 12 }
      },
      xAxis: horizontal ? values : categories,
      yAxis: horizontal ? categories : values,
      series: [
        {
          name: '实际产值',
          type: 'bar',
          barMaxWidth: 26,
          itemStyle: { color: '#215ed4', borderRadius: radius },
          data: stores.value.map((s) => s.monthlyOutput)
        },
        {
          name: '月度目标',
          type: 'bar',
          barMaxWidth: 26,
          itemStyle: { color: '#d5e0f2', borderRadius: radius },
          data: stores.value.map((s) => s.monthlyTarget || null)
        }
      ]
    },
    true
  )
}

const observer = new ResizeObserver(() => chart?.resize())
onMounted(() => {
  chart = echarts.init(chartRef.value!)
  observer.observe(chartRef.value!)
  draw()
})
watch([stores, narrow], draw, { flush: 'post' })
onUnmounted(() => {
  observer.disconnect()
  chart?.dispose()
})
</script>

<style scoped>
.chart {
  height: v-bind("chartHeight + 'px'");
  padding: 6px 6px 10px;
}

.toolbar .store-select {
  width: 210px;
}

.progress {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.el-progress {
  flex: 1;
  max-width: 96px;
}

.rate-text {
  min-width: 48px;
  text-align: right;
  font-weight: 500;
}

.store-name {
  text-align: left;
}

/* 移动端门店卡片列表 */
.mobile-store-list {
  display: flex;
  flex-direction: column;
}

.store-card {
  width: 100%;
  text-align: left;
  padding: 14px;
  border-bottom: 1px solid var(--cd-border-subtle);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.store-card:last-child {
  border-bottom: 0;
}

.store-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.store-card-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--cd-text);
}

.store-card-meta {
  font-size: 12px;
  color: var(--cd-muted);
  margin-top: 2px;
}

.store-card-nums {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.store-card-nums > div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.store-card-nums strong {
  font-size: 14px;
  font-weight: 650;
  color: var(--cd-text);
}

.rate-val {
  color: var(--cd-link) !important;
}
</style>
