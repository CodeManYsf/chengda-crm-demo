<template>
  <el-drawer
    :model-value="!!record"
    :title="record?.title"
    size="460px"
    @closed="shown = undefined"
    @update:model-value="close"
  >
    <template v-if="shown">
      <dl class="detail-list">
        <template v-for="(value, label) in shown.fields" :key="label">
          <dt>{{ label }}</dt>
          <dd>{{ value ?? '—' }}</dd>
        </template>
      </dl>
      <div v-if="shown.note" class="detail-note">{{ shown.note }}</div>
    </template>
    <template #footer>
      <el-button @click="close">关闭</el-button>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { RecordDetail } from '@/types/crm'

const props = defineProps<{ record?: RecordDetail }>()
const emit = defineEmits<{ close: [] }>()
const shown = ref(props.record)

watch(
  () => props.record,
  (value) => {
    if (value) shown.value = value
  }
)

function close() {
  emit('close')
}
</script>
