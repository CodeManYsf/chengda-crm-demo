<template>
  <div class="kpi-grid">
    <div v-for="item in items" :key="item.label" class="kpi-card">
      <div class="kpi-head">
        <span class="kpi-label">{{ item.label }}</span>
        <span class="kpi-icon-badge">
          <el-icon><component :is="item.icon" /></el-icon>
        </span>
      </div>
      <div class="kpi-value">{{ item.value }}</div>
      <div class="kpi-sub">{{ item.note }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ items: { label: string; value: string | number; note: string; icon: string }[] }>()
</script>
