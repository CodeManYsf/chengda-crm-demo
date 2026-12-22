<template>
  <div class="layout-shell" :class="{ compact: narrow || collapsed, expanded }" @keydown.esc="expanded = false">
    <button v-if="expanded" class="backdrop" aria-label="关闭菜单" @click="expanded = false" />
    <aside id="navigation" class="sidebar" :inert="mobile && !expanded">
      <div class="brand">
        <div class="mark"><img src="../chengda.png" alt="成达集团"></div>
        <span>成达汽车 CRM</span>
      </div>
      <nav aria-label="业务菜单">
        <div v-for="[group, items] in groups" :key="group">
          <div v-if="group" class="group">{{ group }}</div>
          <router-link v-for="item in items" :key="item.path" :to="item.path"
            :title="item.title" :aria-label="item.title" @click="expanded = false">
            <el-icon><component :is="item.icon" /></el-icon><span>{{ item.title }}</span>
          </router-link>
        </div>
      </nav>
      <div class="rail-foot"><i />模拟数据</div>
    </aside>

    <header>
      <button class="toggle" aria-controls="navigation" :aria-expanded="narrow ? expanded : !collapsed"
        aria-label="切换菜单" @click="toggleNav"><el-icon><Expand v-if="narrow || collapsed" /><Fold v-else /></el-icon></button>
      <span class="separator" />
      <el-icon class="desktop-only"><OfficeBuilding /></el-icon>
      <span class="org" :title="auth.currentRole.defaultOrg.displayName">{{ auth.currentRole.defaultOrg.displayName }}</span>
      <span class="subtle desktop-only">{{ auth.terminal === 'wecom' ? '企业微信' : '飞书' }}</span>
      <button class="settings" @click="settings = true" aria-label="演示设置"><el-icon><SetUp /></el-icon>演示设置</button>
      <span class="separator" />
      <el-dropdown trigger="click" @command="handleUserCommand">
        <button class="identity" aria-label="个人菜单">
          <span class="avatar">{{ auth.userName[0] }}</span>
          <span class="desktop-only">{{ auth.userName }} · {{ auth.currentRole.name }}</span>
          <el-icon class="desktop-only"><ArrowDown /></el-icon>
        </button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="pwd">修改密码</el-dropdown-item>
            <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </header>

    <main ref="content">
      <router-view v-slot="{ Component }">
        <component :is="Component" :key="auth.currentRoleCode + route.path" />
      </router-view>
    </main>

    <el-drawer v-model="settings" title="演示设置" size="370px">
      <div class="section-title">切换演示角色</div>
      <div class="subtle">当前使用模拟数据，选择角色后切换至对应的首页。</div>
      <template v-for="terminal in terminals" :key="terminal.id">
        <h3 class="role-group">{{ terminal.title }}</h3>
        <button v-for="role in ROLES.filter(r => r.terminal === terminal.id)" :key="role.code"
          class="role" :aria-pressed="role.code === auth.currentRoleCode" @click="switchRole(role.code)">
          {{ role.name }}<el-icon v-if="role.code === auth.currentRoleCode"><Check /></el-icon>
        </button>
      </template>
      <label class="phase">显示 P1 预览菜单<el-switch v-model="auth.showP1Preview" aria-label="显示 P1 预览菜单" /></label>
    </el-drawer>

    <el-dialog v-model="password" title="修改密码" width="410px" @closed="oldPwd = newPwd = ''">
      <el-form label-width="80px">
        <el-form-item label="当前账号">{{ auth.userPhone || auth.userName }}</el-form-item>
        <el-form-item label="原密码"><el-input v-model="oldPwd" type="password" show-password /></el-form-item>
        <el-form-item label="新密码"><el-input v-model="newPwd" type="password" show-password placeholder="至少 8 位" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="password = false">取消</el-button>
        <el-button type="primary" @click="submitPassword">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ROLES } from '@/mock/orgData'
import { useAuthStore } from '@/stores/auth'
import { useViewport } from './useViewport'
import type { NavItem } from '@/types/crm'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const terminals = [{ id: 'wecom', title: '企业微信' }, { id: 'feishu', title: '飞书' }]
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
watch(narrow, () => { expanded.value = false })
function toggleNav() {
  if (narrow.value) expanded.value = !expanded.value
  else collapsed.value = !collapsed.value
}
function switchRole(code: string) {
  settings.value = false
  auth.switchRole(code)
  router.replace(auth.homePath)
}
watch(() => auth.showP1Preview, () => {
  if (!auth.canVisit(route.path)) router.replace(auth.homePath)
})
watch([() => route.path, () => auth.currentRoleCode], () => {
  expanded.value = false
  content.value?.scrollTo(0, 0)
})
const password = ref(false)
const oldPwd = ref('')
const newPwd = ref('')
function handleUserCommand(command: string) {
  if (command === 'pwd') password.value = true
  if (command === 'logout') {
    auth.logout()
    router.replace('/login')
  }
}
function submitPassword() {
  if (!oldPwd.value || newPwd.value.length < 8) return ElMessage.warning('请填写原密码和至少 8 位的新密码')
  password.value = false
  ElMessage.info('演示模式下不保存密码')
}
</script>

<style scoped>
.layout-shell {
  --rail: 168px;
  display: grid; height: 100%; grid-template-columns: var(--rail) minmax(0,1fr);
  grid-template-rows: 55px minmax(0,1fr); overflow: hidden;
}
.layout-shell.compact { --rail: 60px }
.sidebar {
  grid-row: 1 / 3; display: flex; flex-direction: column; padding: 0 10px;
  background: var(--cd-nav); color: #c1cee4; min-height: 0; z-index: 11;
}
.brand { display: flex; gap: 9px; align-items: center; white-space: nowrap; padding: 0 4px; min-height: 63px; font-size: 15px; font-weight: 650; color: white }
.mark { width: 34px; height: 34px; background: white; border-radius: 7px; flex: none; overflow: hidden }
.mark img { width: 100%; margin-top: 4px; clip-path: inset(0 0 33% 0) }
nav { flex: 1; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #405777 transparent }
.group { padding: 16px 12px 7px; font-size: 11px; color: #a2b4ce; letter-spacing: 1px }
nav a { height: 39px; display: flex; align-items: center; padding: 0 12px; gap: 11px; margin-bottom: 3px; border-radius: 6px; color: inherit; text-decoration: none; white-space: nowrap }
nav a:hover { background: #223958; color: white }
nav a.router-link-active { color: white; background: #235dd2; font-weight: 600 }
.el-icon { font-size: 16px }
.rail-foot { padding: 13px 10px 16px; display: flex; align-items: center; gap: 7px; color: #afc2df; font-size: 12px }
.rail-foot i { width: 6px; height: 6px; border-radius: 50%; background: #85a9e7 }
.compact:not(.expanded) :is(.group, .brand span, nav a span, .rail-foot) { display: none }
.compact:not(.expanded) :is(.brand, nav a) { padding: 0; justify-content: center }
header, .identity, .toggle, .settings, .avatar { display: flex; align-items: center; gap: 9px; white-space: nowrap }
header { padding: 0 20px; background: white; border-bottom: 1px solid var(--cd-border); grid-column: 2 }
.toggle { height: 40px; justify-content: center; min-width: 24px }
.separator { height: 16px; width: 1px; background: var(--cd-border); margin: 0 4px }
.org { margin-right: auto; overflow: hidden; text-overflow: ellipsis; font-weight: 500 }
.settings { padding: 6px 9px; color: var(--cd-link); gap: 5px; border-radius: 6px }
.settings:hover { background: var(--cd-tint) }
.avatar { justify-content: center; width: 29px; height: 29px; border-radius: 50%; color: var(--cd-link); background: var(--cd-tint); font-weight: 600 }
main { grid-column: 2; min-width: 0; overflow: auto; padding: 18px 20px 20px }
.role-group { margin: 20px 0 6px; color: var(--cd-muted); font-size: 12px }
.role, .phase { padding: 11px 12px; display: flex; align-items: center; justify-content: space-between; width: 100%; border-radius: 6px }
.role:hover { background: var(--cd-pale) }
.role[aria-pressed=true] { color: var(--cd-link); background: var(--cd-tint); font-weight: 600 }
.phase { margin-top: 14px; border-top: 1px solid var(--cd-border) }
.backdrop { position: fixed; inset: 0; background: #09193351; z-index: 10 }
.expanded .sidebar { position: fixed; inset: 0 auto 0 0; width: 176px }
@media (max-width:865px) {
  .layout-shell.compact { --rail: 58px }
  main { padding: 14px }
  header { padding: 0 12px }
}
@media (max-width:665px) {
  .layout-shell.compact { --rail: 0px; grid-template-rows: 48px minmax(0,1fr) }
  .layout-shell:not(.expanded) .sidebar { display: none }
  main { padding: 11px }
  header { padding: 0 10px; gap: 5px }
  .settings { padding-inline: 3px; font-size: 12px }
  .toggle, .identity, .settings, nav a { min-height: 44px }
}
</style>
