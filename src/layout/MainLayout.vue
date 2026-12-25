<template>
  <div class="layout-shell" :class="{ compact: narrow || collapsed, expanded }" @keydown.esc="expanded = false">
    <button v-if="expanded" class="backdrop" aria-label="关闭菜单" @click="expanded = false" />

    <aside id="navigation" class="sidebar" :inert="mobile && !expanded">
      <div class="brand">
        <div class="mark"><img src="../chengda.png" alt="成达集团" /></div>
        <div class="brand-text">
          <span class="brand-name">成达集团</span>
          <span class="brand-sub">{{ auth.terminal === 'wecom' ? '门店协同工作台' : '集团经营驾驶舱' }}</span>
        </div>
      </div>

      <nav aria-label="业务菜单">
        <div v-for="[group, items] in groups" :key="group" class="nav-group">
          <div v-if="group" class="group">{{ group }}</div>
          <router-link
            v-for="item in items"
            :key="item.path"
            :to="item.path"
            :title="item.title"
            :aria-label="item.title"
            @click="expanded = false"
          >
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.title }}</span>
          </router-link>
        </div>
      </nav>
    </aside>

    <header class="topbar">
      <button
        class="icon-btn toggle"
        aria-controls="navigation"
        :aria-expanded="narrow ? expanded : !collapsed"
        aria-label="切换菜单"
        @click="toggleNav"
      >
        <el-icon><Expand v-if="narrow || collapsed" /><Fold v-else /></el-icon>
      </button>

      <span class="separator" />

      <div class="org-wrap">
        <el-icon class="org-icon desktop-only"><OfficeBuilding /></el-icon>
        <span class="org" :title="auth.currentRole.defaultOrg.displayName">
          {{ auth.currentRole.defaultOrg.displayName }}
        </span>
        <span class="terminal-pill desktop-only" :class="auth.terminal">
          {{ auth.terminal === 'wecom' ? '企业微信' : '飞书' }}
        </span>
      </div>

      <div class="topbar-actions">
        <el-tooltip content="切换视角 (Alt + D)" placement="bottom">
          <button class="icon-btn" aria-label="切换视角" @click="settings = true">
            <el-icon><SetUp /></el-icon>
          </button>
        </el-tooltip>

        <span class="separator" />

        <el-dropdown trigger="click" @command="handleUserCommand">
          <button class="identity" aria-label="个人菜单">
            <span class="avatar">{{ auth.userName[0] }}</span>
            <span class="user-meta desktop-only">
              <span class="user-name">{{ auth.userName }}</span>
              <span class="user-role">{{ auth.currentRole.name }}</span>
            </span>
            <el-icon class="caret desktop-only"><ArrowDown /></el-icon>
          </button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="pwd">修改密码</el-dropdown-item>
              <el-dropdown-item command="switch">评审视角（非正式授权）</el-dropdown-item>
              <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </header>

    <main ref="content">
      <router-view v-slot="{ Component }">
        <component :is="Component" :key="(auth.activeAccountId || auth.currentRoleCode) + route.path" />
      </router-view>
    </main>

    <!-- 独立抽离的视角切换抽屉（快捷键 Alt + D） -->
    <el-drawer v-model="settings" title="评审视角（非正式授权）" size="380px">
      <p class="drawer-tip">正式登录按员工全部有效授权合并生效。此处仅供评审快速预览固定角色菜单，不代表员工真实权限。</p>
      <template v-for="terminal in terminals" :key="terminal.id">
        <h3 class="role-group">{{ terminal.title }}</h3>
        <button
          v-for="role in rbac.roles.filter((r) => r.terminals.includes(terminal.id))"
          :key="role.code + terminal.id"
          class="role"
          :aria-pressed="!auth.activeAccountId && role.code === auth.currentRoleCode"
          @click="switchRole(role.code)"
        >
          <div>
            <div class="role-name">{{ role.name }}</div>
            <div class="role-org">{{ role.scopeRequirement }}</div>
          </div>
          <el-icon v-if="!auth.activeAccountId && role.code === auth.currentRoleCode"><Check /></el-icon>
        </button>
      </template>
      <label class="phase">
        <span>显示后续期次菜单（AI 应用）</span>
        <el-switch v-model="auth.showP1Preview" aria-label="显示后续期次菜单" />
      </label>
    </el-drawer>

    <el-dialog v-model="password" title="修改密码" width="410px" @closed="oldPwd = newPwd = ''">
      <el-form label-width="80px">
        <el-form-item label="当前账号">{{ auth.userPhone || auth.userName }}</el-form-item>
        <el-form-item label="原密码">
          <el-input v-model="oldPwd" type="password" show-password placeholder="请输入原密码" />
        </el-form-item>
        <el-form-item label="新密码">
          <el-input v-model="newPwd" type="password" show-password placeholder="至少 8 位字母或数字" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="password = false">取消</el-button>
        <el-button type="primary" @click="submitPassword">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { useRbacStore } from '@/stores/rbac'
import { useViewport } from './useViewport'
import type { NavItem } from '@/types/crm'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const rbac = useRbacStore()
const terminals = [
  { id: 'wecom', title: '企业微信端 · 门店与一线' },
  { id: 'feishu', title: '飞书端 · 集团与品牌管理' }
]

const groups = computed(() => {
  const map = new Map<string, NavItem[]>()
  for (const item of auth.visibleMenus) {
    if (!map.has(item.moduleName)) map.set(item.moduleName, [])
    map.get(item.moduleName)!.push(item)
  }
  return map
})

const collapsed = ref(false)
const expanded = ref(false)
const { narrow, mobile } = useViewport()
const settings = ref(false)
const content = ref<HTMLElement>()

watch(narrow, () => {
  expanded.value = false
})

function toggleNav() {
  if (narrow.value) expanded.value = !expanded.value
  else collapsed.value = !collapsed.value
}

function switchRole(code: string) {
  settings.value = false
  auth.switchRole(code)
  router.replace(auth.homePath)
}

function onKeydown(e: KeyboardEvent) {
  if (e.altKey && e.key.toLowerCase() === 'd') {
    e.preventDefault()
    settings.value = !settings.value
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

watch(
  () => auth.showP1Preview,
  () => {
    if (!auth.canVisit(route.path)) router.replace(auth.homePath)
  }
)

watch([() => route.path, () => auth.currentRoleCode], () => {
  expanded.value = false
  content.value?.scrollTo(0, 0)
})

const password = ref(false)
const oldPwd = ref('')
const newPwd = ref('')

function handleUserCommand(command: string) {
  if (command === 'pwd') password.value = true
  if (command === 'switch') settings.value = true
  if (command === 'logout') {
    auth.logout()
    router.replace('/login')
  }
}

function submitPassword() {
  const res = auth.changePassword(oldPwd.value, newPwd.value)
  if (!res.ok) return ElMessage.warning(res.message)
  password.value = false
  ElMessage.success(res.message)
}
</script>

<style scoped>
.layout-shell {
  --rail: 208px;
  display: grid;
  height: 100%;
  grid-template-columns: var(--rail) minmax(0, 1fr);
  grid-template-rows: 56px minmax(0, 1fr);
  overflow: hidden;
  transition: grid-template-columns 0.18s ease;
}

.layout-shell.compact {
  --rail: 64px;
}

.sidebar {
  grid-row: 1 / 3;
  display: flex;
  flex-direction: column;
  padding: 0 10px 14px;
  background: linear-gradient(180deg, var(--cd-nav) 0%, var(--cd-nav-deep) 100%);
  color: #c5d3e8;
  min-height: 0;
  z-index: 11;
}

.brand {
  display: flex;
  gap: 10px;
  align-items: center;
  white-space: nowrap;
  padding: 0 6px;
  min-height: 62px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 6px;
}

.mark {
  width: 40px;
  height: 40px;
  flex: none;
  display: grid;
  place-items: center;
}

.mark img {
  width: 40px;
  height: 40px;
  object-fit: contain;
  display: block;
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-name {
  font-size: 14.5px;
  font-weight: 650;
  color: #ffffff;
  line-height: 1.25;
}

.brand-sub {
  font-size: 11px;
  color: #8ea6cb;
  line-height: 1.3;
  margin-top: 2px;
}

nav {
  flex: 1;
  overflow-y: auto;
  padding-top: 4px;
  scrollbar-width: thin;
  scrollbar-color: rgba(148, 175, 214, 0.28) transparent;
}

.group {
  padding: 11px 12px 4px;
  font-size: 11px;
  font-weight: 500;
  color: #7d96bc;
  letter-spacing: 0.08em;
}

nav a {
  height: 36px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  gap: 10px;
  margin-bottom: 2px;
  border-radius: 7px;
  color: #c5d3e8;
  text-decoration: none;
  white-space: nowrap;
  font-size: 13.5px;
  transition: background-color 0.15s ease, color 0.15s ease;
}

nav a:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

nav a.router-link-exact-active {
  color: #ffffff;
  background: #215ed4;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(33, 94, 212, 0.35);
}

.el-icon {
  font-size: 16px;
}

.compact:not(.expanded) :is(.group, .brand-text, nav a span) {
  display: none;
}

.compact:not(.expanded) :is(.brand, nav a) {
  padding: 0;
  justify-content: center;
}

.topbar {
  grid-column: 2;
  padding: 0 20px;
  background: #ffffff;
  border-bottom: 1px solid var(--cd-border);
  display: flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
}

.icon-btn {
  width: 34px;
  height: 34px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #475569;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.icon-btn:hover {
  background: var(--cd-pale);
  color: var(--cd-text);
}

.separator {
  height: 16px;
  width: 1px;
  background: var(--cd-border);
  margin: 0 2px;
}

.org-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-right: auto;
  min-width: 0;
}

.org-icon {
  color: var(--cd-muted);
}

.org {
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 600;
  font-size: 14px;
  color: var(--cd-text);
}

.terminal-pill {
  font-size: 11.5px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 999px;
}

.terminal-pill.wecom {
  background: #eef5ff;
  color: #1d5bd6;
}

.terminal-pill.feishu {
  background: #ecfdf5;
  color: #077961;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.identity {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 4px 8px 4px 4px;
  border-radius: 8px;
  transition: background-color 0.15s ease;
}

.identity:hover {
  background: var(--cd-pale);
}

.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  color: #ffffff;
  background: linear-gradient(135deg, #215ed4 0%, #3b82f6 100%);
  font-weight: 600;
  font-size: 12.5px;
}

.user-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.2;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--cd-text);
}

.user-role {
  font-size: 11px;
  color: var(--cd-muted);
  margin-top: 2px;
}

.caret {
  font-size: 12px;
  color: var(--cd-muted);
}

main {
  grid-column: 2;
  min-width: 0;
  overflow: auto;
  padding: 20px 24px 24px;
}

.drawer-tip {
  font-size: 12.5px;
  color: var(--cd-muted);
  margin-bottom: 14px;
  line-height: 1.6;
}

.role-group {
  margin: 18px 0 8px;
  color: var(--cd-muted);
  font-size: 12px;
  font-weight: 600;
}

.role,
.phase {
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  border-radius: 8px;
  text-align: left;
  transition: background-color 0.15s ease;
}

.role:hover {
  background: var(--cd-pale);
}

.role[aria-pressed='true'] {
  color: var(--cd-link);
  background: var(--cd-tint);
}

.role-name {
  font-size: 13.5px;
  font-weight: 600;
}

.role-org {
  font-size: 11.5px;
  color: var(--cd-muted);
  margin-top: 2px;
}

.phase {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--cd-border-subtle);
  font-size: 13px;
}

.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(9, 25, 51, 0.42);
  z-index: 10;
}

.expanded .sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  width: 224px;
}

@media (max-width: 960px) {
  .layout-shell.compact {
    --rail: 64px;
  }
  main {
    padding: 16px;
  }
  .topbar {
    padding: 0 14px;
  }
}

@media (max-width: 665px) {
  .layout-shell.compact {
    --rail: 0px;
    grid-template-rows: 48px minmax(0, 1fr);
  }
  .layout-shell:not(.expanded) .sidebar {
    display: none;
  }
  main {
    padding: 12px;
  }
  .topbar {
    padding: 0 10px;
    gap: 6px;
  }
  .icon-btn,
  .identity,
  nav a {
    min-height: 44px;
  }
}
</style>
