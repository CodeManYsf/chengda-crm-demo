<template>
  <el-table :data="rows" row-key="id" empty-text="当前范围内没有匹配记录">
    <el-table-column :label="order ? '工单号' : '记录编号'" min-width="115">
      <template #default="{row}"><button class="text-action" @click="emit('open', row.detail)">{{ row.id }}</button></template>
    </el-table-column>
    <el-table-column prop="plate" label="车牌号" min-width="90" />
    <el-table-column v-if="!mobile" :label="subject" prop="subject" class-name="secondary" :min-width="order ? 104 : 160" />
    <el-table-column v-if="order && !narrow" prop="advisor" label="服务顾问" class-name="optional" min-width="98" />
    <el-table-column label="状态" min-width="83">
      <template #default="{row}"><span class="status" :class="statusClass(row.status)">{{ row.status }}</span></template>
    </el-table-column>
    <el-table-column v-if="order && !mobile" label="结算金额" prop="amount" align="right" min-width="110" />
    <el-table-column v-if="!narrow" label="更新时间" prop="time" align="right" :min-width="order ? 100 : 122" />
  </el-table>
</template>

<script setup lang="ts">
import { statusClass, type BusinessRow } from '@/mock/business'
import type { RecordDetail } from '@/types/crm'
import { useViewport } from './useViewport'
const { mobile, narrow } = useViewport()
defineProps<{ rows: BusinessRow[]; subject: string; order?: boolean }>()
const emit = defineEmits<{ open: [detail: RecordDetail] }>()
</script>
