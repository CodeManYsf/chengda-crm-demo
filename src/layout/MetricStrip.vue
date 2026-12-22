<template>
  <div class="kpi-grid">
    <div v-for="item in items" :key="item.label" class="kpi-card">
      <div class="kpi-label"><el-icon><component :is="item.icon" /></el-icon>{{ item.label }}</div>
      <div class="kpi-value">{{ item.value }}</div>
      <div class="kpi-sub">{{ item.note }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ items: { label: string; value: string | number; note: string; icon: string }[] }>()
</script>
