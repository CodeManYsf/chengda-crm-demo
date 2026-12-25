<template>
  <div class="page">
    <div class="page-header">
      <div class="title-block">
        <h1 class="page-title">数据管理</h1>
        <span class="subtle desktop-only">按业务模块维护选项。系统状态只展示，不改办理规则</span>
      </div>
    </div>

    <el-tabs v-model="activeModule" class="module-tabs">
      <el-tab-pane v-for="mod in DICT_MODULES" :key="mod" :label="mod" :name="mod" />
    </el-tabs>

    <section class="dict-shell">
      <aside class="field-nav">
        <div class="field-nav-title">字段</div>
        <el-input v-model.trim="fieldKeyword" class="field-search" clearable placeholder="搜索字段" />
        <button
          v-for="field in visibleFields"
          :key="field.id"
          type="button"
          class="field-item"
          :class="{ active: field.id === activeFieldId }"
          @click="activeFieldId = field.id"
        >
          <span>{{ field.name }}</span>
          <span class="field-flag">{{ field.locked ? '只读' : `${field.options.length} 项` }}</span>
        </button>
        <p v-if="!visibleFields.length" class="empty-tip">{{ fieldKeyword ? '没有匹配的字段' : '当前模块没有可维护字段' }}</p>
      </aside>

      <div v-if="activeField" class="dict-main">
        <div class="dict-head">
          <div>
            <strong>{{ activeModule }} / {{ activeField.name }}</strong>
            <p>{{ activeField.locked ? '该字段已写入办理规则，这里只展示现有选项。' : '停用后，历史记录仍显示原选项，新办理不再可选。' }}</p>
          </div>
          <div v-if="!activeField.locked" class="dict-add">
            <el-input v-model.trim="newLabel" placeholder="新增选项" @keyup.enter="addOption" />
            <el-button type="danger" :disabled="!newLabel" @click="addOption">新增</el-button>
          </div>
        </div>

        <el-table :data="sortedOptions" border>
          <el-table-column prop="label" label="选项" min-width="180" />
          <el-table-column prop="sort" label="序号" width="80" />
          <el-table-column label="状态" width="90">
            <template #default="{ row }">
              <span :class="row.status === '启用' ? 'on' : 'off'">{{ row.status }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="!activeField.locked" label="操作" width="280" align="right">
            <template #default="{ row, $index }">
              <div class="row-actions">
                <el-button size="small" @click="renameOption(row.id, row.label)">重命名</el-button>
                <el-button size="small" :disabled="$index === 0" @click="moveOption(row.id, -1)">上移</el-button>
                <el-button size="small" :disabled="$index === sortedOptions.length - 1" @click="moveOption(row.id, 1)">下移</el-button>
                <el-button
                  size="small"
                  :type="row.status === '启用' ? 'danger' : 'primary'"
                  plain
                  @click="toggleOption(row.id, row.status)"
                >
                  {{ row.status === '启用' ? '停用' : '启用' }}
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { DICT_MODULES, type DictModule } from '@/mock/dicts'
import { useDictStore } from '@/stores/dict'
import { useAuthStore } from '@/stores/auth'

const dict = useDictStore()
const auth = useAuthStore()
const activeModule = ref<DictModule>('招揽')
const activeFieldId = ref('')
const newLabel = ref('')
const fieldKeyword = ref('')

const moduleFields = computed(() => dict.fields.filter((field) => field.module === activeModule.value))
const visibleFields = computed(() => {
  const q = fieldKeyword.value.toLowerCase()
  return moduleFields.value.filter((field) => !q || field.name.toLowerCase().includes(q))
})
const activeField = computed(() => dict.findField(activeFieldId.value) || moduleFields.value[0] || null)
const sortedOptions = computed(() =>
  (activeField.value?.options || []).slice().sort((a, b) => a.sort - b.sort)
)

watch(
  moduleFields,
  (fields) => {
    if (!fields.some((field) => field.id === activeFieldId.value)) {
      activeFieldId.value = fields[0]?.id || ''
    }
  },
  { immediate: true }
)

function addOption() {
  if (!activeField.value) return
  const res = dict.addOption(activeField.value.id, newLabel.value, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  newLabel.value = ''
  ElMessage.success(res.message)
}

async function renameOption(optionId: string, current: string) {
  if (!activeField.value) return
  try {
    const { value } = await ElMessageBox.prompt('请输入新的选项名称', '重命名', {
      inputValue: current,
      confirmButtonText: '确定',
      cancelButtonText: '取消'
    })
    const res = dict.renameOption(activeField.value.id, optionId, value, auth.userName)
    if (!res.ok) return ElMessage.warning(res.message)
    ElMessage.success(res.message)
  } catch {
    return
  }
}

function moveOption(optionId: string, direction: -1 | 1) {
  if (!activeField.value) return
  const res = dict.moveOption(activeField.value.id, optionId, direction, auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
}

function toggleOption(optionId: string, status: '启用' | '停用') {
  if (!activeField.value) return
  const res = dict.setOptionStatus(activeField.value.id, optionId, status === '启用' ? '停用' : '启用', auth.userName)
  if (!res.ok) return ElMessage.warning(res.message)
  ElMessage.success(res.message)
}
</script>

<style scoped>
.title-block { display: flex; align-items: baseline; gap: 10px; }
.module-tabs { margin-bottom: 12px; }
.dict-shell {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 12px;
  align-items: start;
}
.field-nav,
.dict-main {
  background: #fff;
  border: 1px solid var(--cd-border);
  border-radius: 10px;
}
.field-nav { padding: 10px 0 12px; }
.field-nav-title { padding: 4px 16px 8px; color: var(--cd-muted); font-size: 12px; }
.field-search { width: calc(100% - 24px); margin: 0 12px 8px; }
.field-item {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 16px;
  text-align: left;
}
.field-item.active { background: #fff1f0; color: #c45656; }
.field-flag { color: var(--cd-muted); font-size: 12px; }
.empty-tip { padding: 12px 16px; color: var(--cd-muted); font-size: 12px; }
.dict-main { padding: 16px; }
.dict-head {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}
.dict-head p { margin-top: 6px; color: var(--cd-muted); font-size: 12px; }
.dict-add { display: flex; gap: 8px; align-items: flex-start; }
.on { color: #077961; }
.off { color: var(--cd-muted); }
@media (max-width: 865px) {
  .dict-shell { grid-template-columns: 1fr; }
}
</style>
