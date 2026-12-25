<template>
  <div class="page">
    <!-- ==================== 列表视图 ==================== -->
    <template v-if="mode === 'list'">
      <div class="page-header">
        <div class="inline">
          <h1 class="page-title">全能修开单</h1>
          <span class="subtle desktop-only">{{ updated }}</span>
        </div>
        <div class="header-actions">
          <el-button v-if="auth.currentRole.canExport" icon="Upload" @click="exportCsv">导出</el-button>
          <el-button v-if="canOperate" type="primary" icon="Plus" @click="openCreate">新建全能修工单</el-button>
        </div>
      </div>

      <!-- 独立统计概览条（不含已作废工单） -->
      <section class="summary-strip" aria-label="全能修独立统计">
        <div class="summary-cell">
          <span class="summary-label">有效全能修工单</span>
          <strong class="summary-value">{{ stats.validCount }}</strong>
          <span class="summary-hint">不含已作废 {{ stats.voidCount }} 单</span>
        </div>
        <div class="summary-cell">
          <span class="summary-label">在修 / 已竣工 / 待结算</span>
          <strong class="summary-value">{{ stats.activeCount }}</strong>
          <span class="summary-hint">进行中未结算工单</span>
        </div>
        <div class="summary-cell">
          <span class="summary-label">已交车台次</span>
          <strong class="summary-value">{{ stats.deliveredCount }}</strong>
          <span class="summary-hint">已完成交车闭环</span>
        </div>
        <div class="summary-cell">
          <span class="summary-label">累计结算产值</span>
          <strong class="summary-value">{{ auth.formatAmount(stats.settledAmount) }}</strong>
          <span class="summary-hint">按已结算/已交车单据统计</span>
        </div>
      </section>

      <section class="section-card">
        <div class="toolbar order-filters">
          <el-date-picker
            v-model="dateRange"
            class="date-range"
            type="daterange"
            value-format="YYYY-MM-DD"
            range-separator="至"
            start-placeholder="开单起"
            end-placeholder="开单止"
          />
          <el-input
            v-model.trim="keyword"
            class="query"
            clearable
            prefix-icon="Search"
            aria-label="搜索全能修工单"
            placeholder="全能修单号、车牌号、VIN、车主或送修人"
          />
          <el-select v-model="storeId" clearable placeholder="所属门店" class="store-select" aria-label="所属门店">
            <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
          </el-select>
          <el-select v-model="statusFilter" clearable placeholder="工单状态" class="short-select" aria-label="工单状态">
            <el-option v-for="st in allStatusOptions" :key="st" :label="st" :value="st" />
          </el-select>
          <el-select v-model="repairTypeFilter" clearable placeholder="维修类型" class="short-select" aria-label="维修类型">
            <el-option v-for="t in dict.enabledOptions('repair-type')" :key="t" :label="t" :value="t" />
          </el-select>
          <el-button @click="resetFilters">重置</el-button>
        </div>

        <el-table :data="pagedOrders" row-key="id" border class="qnx-table" empty-text="当前条件下没有全能修工单">
          <el-table-column label="全能修单号" min-width="156">
            <template #default="{ row }">
              <button class="text-action mono" @click="openDetail(row)">{{ row.id }}</button>
            </template>
          </el-table-column>
          <el-table-column label="工单状态" width="88">
            <template #default="{ row }">
              <span :class="{ 'void-text': row.status === '已作废' }">{{ row.status }}</span>
            </template>
          </el-table-column>
          <el-table-column label="车牌号" min-width="112">
            <template #default="{ row }">
              <button class="text-action" @click="goVehicle(row)">{{ row.plate }}</button>
            </template>
          </el-table-column>
          <el-table-column v-if="!narrow" label="品牌 / 车型" min-width="176" show-overflow-tooltip>
            <template #default="{ row }">
              {{ [row.brand, row.model || row.series].filter(Boolean).join(' · ') }}
            </template>
          </el-table-column>
          <el-table-column label="车主" min-width="88">
            <template #default="{ row }">{{ row.ownerName }}</template>
          </el-table-column>
          <el-table-column v-if="!mobile" label="车主电话" min-width="120">
            <template #default="{ row }">{{ row.ownerPhone ? auth.formatPhone(row.ownerPhone) : '' }}</template>
          </el-table-column>
          <el-table-column v-if="!mobile" label="送修人" min-width="88">
            <template #default="{ row }">{{ row.driverName }}</template>
          </el-table-column>
          <el-table-column v-if="!mobile" label="送修人电话" min-width="120">
            <template #default="{ row }">{{ row.driverPhone ? auth.formatPhone(row.driverPhone) : '' }}</template>
          </el-table-column>
          <el-table-column prop="repairType" label="维修类型" width="88" />
          <el-table-column v-if="!narrow" prop="advisor" label="服务顾问" min-width="88" />
          <el-table-column label="维修金额" align="right" min-width="104">
            <template #default="{ row }">
              {{ row.repairAmount === null ? '—' : auth.formatAmount(row.repairAmount) }}
            </template>
          </el-table-column>
          <el-table-column v-if="!mobile" label="结算金额" align="right" min-width="104">
            <template #default="{ row }">
              {{ row.settleAmount === null ? '—' : auth.formatAmount(row.settleAmount) }}
            </template>
          </el-table-column>
          <el-table-column v-if="!narrow" prop="openedAt" label="开单时间" min-width="142" />
          <el-table-column v-if="!narrow" label="所属门店" min-width="104" show-overflow-tooltip>
            <template #default="{ row }">{{ storeName(row.storeId) }}</template>
          </el-table-column>
          <el-table-column label="操作" width="220" align="right" fixed="right">
            <template #default="{ row }">
              <div class="row-actions">
                <el-button size="small" @click="openDetail(row)">详情</el-button>
                <el-button
                  v-if="canOperate && nextStepAction(row.status)"
                  size="small"
                  type="primary"
                  plain
                  @click="openAdvanceDialog(row)"
                >
                  {{ nextStepAction(row.status)!.label }}
                </el-button>
                <el-button
                  v-if="canOperate && row.status !== '已作废'"
                  size="small"
                  @click="openEdit(row)"
                >
                  更正
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>

        <div class="table-footer">
          <span class="subtle">共 {{ filteredOrders.length }} 条</span>
          <el-pagination
            v-model:current-page="page"
            v-model:page-size="pageSize"
            :total="filteredOrders.length"
            :page-sizes="[10, 20, 50]"
            :layout="mobile ? 'prev, pager, next' : 'sizes, prev, pager, next, jumper'"
            size="small"
            background
          />
        </div>
      </section>
    </template>

    <!-- ==================== 详情 / 新建 / 更正全宽视图 ==================== -->
    <template v-else>
      <div class="detail-topbar">
        <div class="breadcrumb">
          <span class="crumb-muted">售后维修</span>
          <span class="crumb-sep">&gt;</span>
          <button class="crumb-link" @click="backToList">全能修开单</button>
          <span class="crumb-sep">&gt;</span>
          <span class="crumb-current">{{ viewTitle }}</span>
        </div>
        <div class="header-actions">
          <template v-if="mode === 'detail' && activeOrder">
            <el-button
              v-if="canOperate && activeOrder.status !== '已作废' && activeOrder.status !== '已交车'"
              type="danger"
              plain
              @click="openVoidDialog(activeOrder)"
            >
              作废工单
            </el-button>
            <el-button
              v-if="canOperate && activeOrder.status !== '已作废'"
              icon="Edit"
              @click="switchToEdit"
            >
              更正工单
            </el-button>
            <el-button
              v-if="canOperate && nextStepAction(activeOrder.status)"
              type="primary"
              @click="openAdvanceDialog(activeOrder)"
            >
              {{ nextStepAction(activeOrder.status)!.label }}
            </el-button>
          </template>
          <template v-else>
            <el-button @click="cancelForm">取消</el-button>
            <el-button type="primary" @click="saveForm">{{ mode === 'create' ? '确认开单' : '保存更正' }}</el-button>
          </template>
        </div>
      </div>

      <!-- 详情态：作废横幅或五步进度条 -->
      <div v-if="mode === 'detail' && activeOrder?.status === '已作废' && activeOrder.voidInfo" class="void-banner">
        <strong>该工单已作废（保留原记录，不计入有效产值与台次）</strong>
        <span>
          作废人：{{ activeOrder.voidInfo.operator }} · 作废时间：{{ activeOrder.voidInfo.voidedAt }} · 原因：{{ activeOrder.voidInfo.reason }}
        </span>
      </div>

      <section v-if="mode === 'detail' && activeOrder && activeOrder.status !== '已作废'" class="dms-card steps-card">
        <el-steps :active="statusStepIndex(activeOrder.status)" finish-status="success" align-center>
          <el-step title="在修" :description="activeOrder.openedAt || '—'" />
          <el-step title="已竣工" :description="activeOrder.completedAt || '待竣工'" />
          <el-step title="待结算" :description="statusStepIndex(activeOrder.status) >= 2 ? '待核对结算' : '—'" />
          <el-step title="已结算" :description="activeOrder.settledAt || '待结算'" />
          <el-step title="已交车" :description="activeOrder.deliveredAt || '待交车'" />
        </el-steps>
      </section>

      <!-- 新建态：80% 老车快速检索带出 + 20% 首次进店手动建档 -->
      <section v-if="mode === 'create'" class="dms-card vehicle-lookup-card">
        <div class="lookup-row">
          <div class="lookup-left">
            <span class="lookup-title">车辆检索</span>
            <el-input
              v-model.trim="quickSearchKey"
              class="lookup-select"
              clearable
              prefix-icon="Search"
              placeholder="输入车牌号 / VIN / 车主姓名回车检索"
              @keyup.enter="openVehiclePicker(quickSearchKey)"
            />
            <el-button type="primary" plain icon="Search" @click="openVehiclePicker(quickSearchKey)">选择已有车辆</el-button>
            <el-button v-if="selectedVehicle" link @click="clearSelectedVehicle">切换为首次进店手录</el-button>
          </div>
          <div v-if="selectedVehicle" class="lookup-badge bound">
            已关联档案 {{ selectedVehicle.id }}（{{ selectedVehicle.plate }}），开单自动回写里程与进厂日期
          </div>
          <div v-else class="lookup-badge new">
            首次进店车辆：无需切页面，直接填写下方信息，保存工单时自动建档到「车主车辆」
          </div>
        </div>
        <!-- 关联车辆后自动带出历史维保参考 -->
        <div v-if="selectedVehicle" class="history-ref-bar">
          <span><strong>历史参考：</strong></span>
          <span>上次进厂 {{ selectedVehicle.lastVisitDate || '无记录' }}</span>
          <span>· 上次里程 {{ selectedVehicle.mileage != null ? `${selectedVehicle.mileage.toLocaleString('zh-CN')} km` : '—' }}</span>
          <span>· 上次接待 SA {{ selectedVehicle.lastAdvisor || '—' }}</span>
          <span v-if="selectedVehicle.insuranceCompany">
            · 保险 {{ selectedVehicle.insuranceCompany }}{{ selectedVehicle.insuranceEndDate ? `（至 ${selectedVehicle.insuranceEndDate}）` : '' }}
          </span>
        </div>
      </section>

      <!-- 更正态：必填更正原因条 -->
      <section v-if="mode === 'edit'" class="dms-card correction-reason-card">
        <div class="field-item">
          <label><i class="req">*</i> 更正原因（将写入本单更正记录）</label>
          <el-input
            v-model.trim="correctionReason"
            placeholder="请说明本次更正原因，如：拆检后追加四轮定位项目 / 客户修正车牌或里程"
            clearable
          />
        </div>
      </section>

      <div class="dms-stage">
        <!-- 详情态专属：单据与归属 -->
        <section v-if="mode === 'detail' && activeOrder" class="dms-card">
          <div class="dms-card-head">
            <h2>单据与归属</h2>
            <span class="subtle">来源系统：{{ activeOrder.sourceSystem }}</span>
          </div>
          <div class="form-grid">
            <div class="field-item">
              <label>全能修单号</label>
              <div class="readonly-box mono">{{ activeOrder.id }}</div>
            </div>
            <div class="field-item">
              <label>工单状态</label>
              <div class="readonly-box">{{ activeOrder.status }}</div>
            </div>
            <div class="field-item">
              <label>所属门店</label>
              <div class="readonly-box">{{ storeName(activeOrder.storeId) }}</div>
            </div>
            <div class="field-item">
              <label>服务顾问</label>
              <div class="readonly-box">{{ activeOrder.advisor || '—' }}</div>
            </div>
            <div class="field-item">
              <label>开单时间</label>
              <div class="readonly-box">{{ activeOrder.openedAt || '—' }}</div>
            </div>
            <div class="field-item">
              <label>关联维修工单查询</label>
              <div class="readonly-box">
                <button class="text-action" @click="goRepairOrder(activeOrder.id)">在维修工单中查看</button>
              </div>
            </div>
          </div>
        </section>

        <!-- 区块：车辆与客户信息 -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>车辆与客户信息</h2>
            <el-button
              v-if="mode !== 'detail' && (form.ownerName || form.ownerPhone)"
              size="small"
              plain
              @click="copyOwnerToDriver"
            >
              送修人同车主
            </el-button>
          </div>
          <div class="form-grid">
            <div class="field-item">
              <label><i class="req">*</i> 车牌号</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                <button v-if="activeOrder" class="text-action" @click="goVehicle(activeOrder)">{{ activeOrder.plate }}</button>
              </div>
              <el-input v-else v-model.trim="form.plate" placeholder="如 鲁B·Y2233" clearable />
            </div>

            <div class="field-item">
              <label>VIN 车架号</label>
              <div v-if="mode === 'detail'" class="readonly-box mono">{{ activeOrder?.vin || '—' }}</div>
              <el-input v-else v-model.trim="form.vin" placeholder="17 位车架号（不含 I/O/Q）" maxlength="17" clearable />
            </div>

            <div class="field-item">
              <label><i class="req">*</i> 车辆品牌</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.brand || '—' }}</div>
              <el-select v-else v-model="form.brand" filterable allow-create placeholder="选择或输入外部品牌">
                <el-option v-for="b in dict.enabledOptions('customer-brand')" :key="b" :label="b" :value="b" />
              </el-select>
            </div>

            <div class="field-item">
              <label>车系</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.series || '—' }}</div>
              <el-input v-else v-model.trim="form.series" placeholder="如 GL8 / 锐界L" clearable />
            </div>

            <div class="field-item">
              <label>车型</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.model || '—' }}</div>
              <el-input v-else v-model.trim="form.model" placeholder="完整车型名称" clearable />
            </div>

            <div class="field-item">
              <label>进厂里程（公里）</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeOrder?.mileage != null ? `${activeOrder.mileage.toLocaleString('zh-CN')} 公里` : '—' }}
              </div>
              <el-input-number v-else v-model="form.mileage" :min="0" :precision="1" :controls="false" placeholder="公里" style="width: 100%" />
            </div>

            <div class="field-item">
              <label>车主姓名</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.ownerName || '—' }}</div>
              <el-input v-else v-model.trim="form.ownerName" placeholder="个人姓名或单位名称（不拿送修人代填）" clearable />
            </div>

            <div class="field-item">
              <label>车主联系电话</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeOrder?.ownerPhone ? auth.formatPhone(activeOrder.ownerPhone) : '—' }}
              </div>
              <el-input v-else v-model.trim="form.ownerPhone" placeholder="11 位手机号" maxlength="11" clearable />
            </div>

            <div class="field-item">
              <label><i class="req">*</i> 送修人姓名</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.driverName || '—' }}</div>
              <el-input v-else v-model.trim="form.driverName" placeholder="本次实际送修人" clearable />
            </div>

            <div class="field-item">
              <label><i class="req">*</i> 送修人手机</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeOrder?.driverPhone ? auth.formatPhone(activeOrder.driverPhone) : '—' }}
              </div>
              <el-input v-else v-model.trim="form.driverPhone" placeholder="11 位手机号" maxlength="11" clearable />
            </div>
          </div>
        </section>

        <!-- 区块：接待与维修内容 -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>接待与维修内容</h2>
          </div>
          <div class="form-grid">
            <div class="field-item">
              <label><i class="req">*</i> 维修类型</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.repairType || '—' }}</div>
              <el-select v-else v-model="form.repairType" placeholder="请选择维修类型">
                <el-option v-for="t in dict.enabledOptions('repair-type')" :key="t" :label="t" :value="t" />
              </el-select>
            </div>

            <div class="field-item">
              <label>维修细分</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.repairSubType || '—' }}</div>
              <el-input v-else v-model.trim="form.repairSubType" placeholder="如 常规保养 / 局部喷漆 / 小修" clearable />
            </div>

            <div class="field-item">
              <label>主修技师</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.technician || '—' }}</div>
              <el-input v-else v-model.trim="form.technician" placeholder="技师姓名" clearable />
            </div>

            <div class="field-item">
              <label>预计交车时间</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.expectedDeliveryAt || '—' }}</div>
              <el-date-picker
                v-else
                v-model="form.expectedDeliveryAt"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm"
                format="YYYY-MM-DD HH:mm"
                placeholder="承诺交车时间"
                style="width: 100%"
              />
            </div>

            <div class="field-item">
              <label>保险公司</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.insuranceCompany || '—' }}</div>
              <el-input v-else v-model.trim="form.insuranceCompany" placeholder="事故/保险理赔时填写" clearable />
            </div>

            <div class="field-item span-4">
              <label><i class="req">*</i> 维修项目摘要</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.itemSummary || '—' }}</div>
              <el-input
                v-else
                v-model.trim="form.itemSummary"
                type="textarea"
                :rows="2"
                placeholder="如：更换全合成机油机滤、空气滤芯、四轮定位"
              />
            </div>

            <div class="field-item span-4">
              <label>客户描述 / 接待记录</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.receptionNote || '—' }}</div>
              <el-input
                v-else
                v-model.trim="form.receptionNote"
                type="textarea"
                :rows="2"
                placeholder="记录故障现象、环检外观情况、客户特殊要求等"
              />
            </div>
          </div>
        </section>

        <!-- 区块：开单归属 / 进度与费用结算 -->
        <section class="dms-card">
          <div class="dms-card-head">
            <h2>{{ mode === 'create' ? '开单与预估费用' : '进度与费用结算' }}</h2>
          </div>
          <div class="form-grid">
            <template v-if="mode !== 'detail'">
              <div class="field-item">
                <label><i class="req">*</i> 所属门店</label>
                <el-select v-model="form.storeId" placeholder="请选择所属门店">
                  <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
                </el-select>
              </div>
              <div class="field-item">
                <label><i class="req">*</i> 服务顾问</label>
                <el-input v-model.trim="form.advisor" placeholder="接待 SA 姓名" clearable />
              </div>
              <div class="field-item">
                <label><i class="req">*</i> 开单时间</label>
                <el-date-picker
                  v-model="form.openedAt"
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm"
                  format="YYYY-MM-DD HH:mm"
                  placeholder="选择开单时间"
                  style="width: 100%"
                />
              </div>
            </template>

            <div class="field-item">
              <label>结算对象</label>
              <div v-if="mode === 'detail'" class="readonly-box">{{ activeOrder?.settleObject || '—' }}</div>
              <el-select v-else v-model="form.settleObject" clearable placeholder="请选择结算对象">
                <el-option v-for="obj in dict.enabledOptions('repair-settle')" :key="obj" :label="obj" :value="obj" />
              </el-select>
            </div>

            <div class="field-item">
              <label>工时费（元）</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeOrder?.laborAmount === null || activeOrder?.laborAmount === undefined ? '—' : auth.formatAmount(activeOrder.laborAmount) }}
              </div>
              <el-input-number v-else v-model="form.laborAmount" :min="0" :precision="2" :controls="false" placeholder="0.00" style="width: 100%" @change="recalcRepairAmount" />
            </div>

            <div class="field-item">
              <label>维修材料费（元）</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeOrder?.materialAmount === null || activeOrder?.materialAmount === undefined ? '—' : auth.formatAmount(activeOrder.materialAmount) }}
              </div>
              <el-input-number v-else v-model="form.materialAmount" :min="0" :precision="2" :controls="false" placeholder="0.00" style="width: 100%" @change="recalcRepairAmount" />
            </div>

            <div class="field-item">
              <label>附加项目费（元）</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeOrder?.extraAmount === null || activeOrder?.extraAmount === undefined ? '—' : auth.formatAmount(activeOrder.extraAmount) }}
              </div>
              <el-input-number v-else v-model="form.extraAmount" :min="0" :precision="2" :controls="false" placeholder="0.00" style="width: 100%" @change="recalcRepairAmount" />
            </div>

            <div class="field-item">
              <label>{{ mode === 'create' ? '预估维修金额（元）' : '维修金额（元）' }}</label>
              <div v-if="mode === 'detail'" class="readonly-box">
                {{ activeOrder?.repairAmount === null || activeOrder?.repairAmount === undefined ? '—' : auth.formatAmount(activeOrder.repairAmount) }}
              </div>
              <el-input-number v-else v-model="form.repairAmount" :min="0" :precision="2" :controls="false" placeholder="由分项自动汇总或手填" style="width: 100%" />
            </div>

            <template v-if="mode !== 'create'">
              <div class="field-item">
                <label>结算单号</label>
                <div v-if="mode === 'detail'" class="readonly-box mono">{{ activeOrder?.settleNo || '—' }}</div>
                <el-input v-else v-model.trim="form.settleNo" placeholder="结算凭证号" clearable />
              </div>

              <div class="field-item">
                <label>结算金额（元）</label>
                <div v-if="mode === 'detail'" class="readonly-box">
                  {{ activeOrder?.settleAmount === null || activeOrder?.settleAmount === undefined ? '—' : auth.formatAmount(activeOrder.settleAmount) }}
                </div>
                <el-input-number v-else v-model="form.settleAmount" :precision="2" :controls="false" placeholder="允许负数冲红" style="width: 100%" />
              </div>

              <div class="field-item">
                <label>应收金额（元）</label>
                <div v-if="mode === 'detail'" class="readonly-box">
                  {{ activeOrder?.receivable === null || activeOrder?.receivable === undefined ? '—' : auth.formatAmount(activeOrder.receivable) }}
                </div>
                <el-input-number v-else v-model="form.receivable" :precision="2" :controls="false" placeholder="元" style="width: 100%" />
              </div>

              <div class="field-item">
                <label>收款金额（元）</label>
                <div v-if="mode === 'detail'" class="readonly-box">
                  {{ activeOrder?.received === null || activeOrder?.received === undefined ? '—' : auth.formatAmount(activeOrder.received) }}
                </div>
                <el-input-number v-else v-model="form.received" :precision="2" :controls="false" placeholder="元" style="width: 100%" />
              </div>
            </template>

            <template v-if="mode === 'detail' && activeOrder">
              <div class="field-item">
                <label>是否竣工</label>
                <div class="readonly-box">{{ activeOrder.completed === null ? '—' : activeOrder.completed ? '是' : '否' }}</div>
              </div>
              <div class="field-item">
                <label>竣工时间</label>
                <div class="readonly-box">{{ activeOrder.completedAt || '—' }}</div>
              </div>
              <div class="field-item">
                <label>结算时间</label>
                <div class="readonly-box">{{ activeOrder.settledAt || '—' }}</div>
              </div>
              <div class="field-item">
                <label>是否结清</label>
                <div class="readonly-box">{{ activeOrder.paidOff === null ? '—' : activeOrder.paidOff ? '是' : '否' }}</div>
              </div>
              <div class="field-item">
                <label>是否交车</label>
                <div class="readonly-box">{{ activeOrder.delivered === null ? '—' : activeOrder.delivered ? '是' : '否' }}</div>
              </div>
              <div class="field-item">
                <label>交车时间</label>
                <div class="readonly-box">{{ activeOrder.deliveredAt || '—' }}</div>
              </div>
            </template>
          </div>
        </section>

        <!-- 区块：更正记录（详情态） -->
        <section v-if="mode === 'detail' && activeOrder" class="dms-card">
          <div class="dms-card-head">
            <h2>更正记录</h2>
            <span class="subtle">共 {{ activeOrder.corrections.length }} 次更正</span>
          </div>
          <div v-if="!activeOrder.corrections.length" class="empty-log">暂无更正记录</div>
          <div v-else class="correction-list">
            <div v-for="log in activeOrder.corrections" :key="log.id" class="correction-item">
              <div class="correction-meta">
                <strong>{{ log.operator }}</strong>
                <span class="subtle">{{ log.operatedAt }}</span>
                <span class="correction-reason-tag">原因：{{ log.reason }}</span>
              </div>
              <ul class="change-list">
                <li v-for="(c, idx) in log.changes" :key="idx">
                  <span class="change-field">{{ c.field }}：</span>
                  <span class="change-old">{{ c.oldValue }}</span>
                  <span class="change-arrow">→</span>
                  <span class="change-new">{{ c.newValue }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      <!-- 底部操作栏 -->
      <div class="detail-footer">
        <template v-if="mode === 'detail'">
          <el-button @click="backToList">返回列表</el-button>
        </template>
        <template v-else>
          <el-button @click="cancelForm">取消</el-button>
          <el-button type="primary" @click="saveForm">{{ mode === 'create' ? '确认开单' : '保存更正' }}</el-button>
        </template>
      </div>
    </template>

    <!-- ==================== 节点推进弹窗 ==================== -->
    <el-dialog v-model="advanceVisible" :title="advanceDialogTitle" width="520px" destroy-on-close>
      <div v-if="advanceTarget && advanceNext" class="dialog-form">
        <div class="dialog-order-meta">
          <span class="mono">{{ advanceTarget.id }}</span>
          <span>{{ advanceTarget.plate }} · {{ advanceTarget.brand }} {{ advanceTarget.model }}</span>
        </div>

        <!-- 在修 -> 已竣工 -->
        <template v-if="advanceNext === '已竣工'">
          <div class="field-item">
            <label><i class="req">*</i> 竣工时间</label>
            <el-date-picker
              v-model="advanceForm.completedAt"
              type="datetime"
              value-format="YYYY-MM-DD HH:mm"
              format="YYYY-MM-DD HH:mm"
              style="width: 100%"
            />
          </div>
          <div class="field-item">
            <label>主修技师</label>
            <el-input v-model.trim="advanceForm.technician" placeholder="技师姓名" clearable />
          </div>
        </template>

        <!-- 已竣工 -> 待结算 -->
        <template v-else-if="advanceNext === '待结算'">
          <div class="field-item">
            <label>结算对象</label>
            <el-select v-model="advanceForm.settleObject" style="width: 100%">
              <el-option v-for="obj in dict.enabledOptions('repair-settle')" :key="obj" :label="obj" :value="obj" />
            </el-select>
          </div>
          <div class="field-item">
            <label><i class="req">*</i> 核定维修金额（元）</label>
            <el-input-number v-model="advanceForm.repairAmount" :min="0" :precision="2" :controls="false" style="width: 100%" />
          </div>
          <div class="field-item">
            <label>维修项目摘要确认</label>
            <el-input v-model.trim="advanceForm.itemSummary" type="textarea" :rows="2" />
          </div>
        </template>

        <!-- 待结算 -> 已结算 -->
        <template v-else-if="advanceNext === '已结算'">
          <div class="field-item">
            <label><i class="req">*</i> 结算单号</label>
            <el-input v-model.trim="advanceForm.settleNo" placeholder="如 JSQNX2026122401" clearable />
          </div>
          <div class="dialog-grid-2">
            <div class="field-item">
              <label><i class="req">*</i> 结算金额（元）</label>
              <el-input-number v-model="advanceForm.settleAmount" :precision="2" :controls="false" style="width: 100%" />
            </div>
            <div class="field-item">
              <label>应收金额（元）</label>
              <el-input-number v-model="advanceForm.receivable" :precision="2" :controls="false" style="width: 100%" />
            </div>
          </div>
          <div class="dialog-grid-2">
            <div class="field-item">
              <label>收款金额（元）</label>
              <el-input-number v-model="advanceForm.received" :precision="2" :controls="false" style="width: 100%" />
            </div>
            <div class="field-item">
              <label>是否结清</label>
              <el-select v-model="advanceForm.paidOff" style="width: 100%">
                <el-option label="是（已结清）" :value="true" />
                <el-option label="否（待收/挂账）" :value="false" />
              </el-select>
            </div>
          </div>
          <div class="field-item">
            <label><i class="req">*</i> 结算时间</label>
            <el-date-picker
              v-model="advanceForm.settledAt"
              type="datetime"
              value-format="YYYY-MM-DD HH:mm"
              format="YYYY-MM-DD HH:mm"
              style="width: 100%"
            />
          </div>
        </template>

        <!-- 已结算 -> 已交车 -->
        <template v-else-if="advanceNext === '已交车'">
          <div v-if="!advanceForm.paidOff" class="soft-warn">
            提示：本单当前标记为「未结清」，若为保险理赔或协议挂账可继续交车。
          </div>
          <div class="field-item">
            <label><i class="req">*</i> 交车时间</label>
            <el-date-picker
              v-model="advanceForm.deliveredAt"
              type="datetime"
              value-format="YYYY-MM-DD HH:mm"
              format="YYYY-MM-DD HH:mm"
              style="width: 100%"
            />
          </div>
          <div class="field-item">
            <label>结清确认</label>
            <el-select v-model="advanceForm.paidOff" style="width: 100%">
              <el-option label="已结清" :value="true" />
              <el-option label="未结清（挂账 / 理赔待收）" :value="false" />
            </el-select>
          </div>
        </template>
      </div>
      <template #footer>
        <el-button @click="advanceVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmAdvance">确认提交</el-button>
      </template>
    </el-dialog>

    <!-- ==================== 车辆选择弹窗（参考 4S 店：先选车，下表同步选送修人） ==================== -->
    <el-dialog v-model="pickerVisible" title="选择已有车辆与送修人" width="880px" destroy-on-close>
      <div class="picker-bar">
        <el-input
          v-model.trim="pickerPlateOrVin"
          placeholder="车牌号 / VIN"
          clearable
          style="width: 240px"
        />
        <el-input
          v-model.trim="pickerOwner"
          placeholder="车主姓名 / 手机号"
          clearable
          style="width: 200px"
        />
        <el-button @click="resetPickerFilter">重置</el-button>
        <span class="subtle" style="margin-left: auto">共 {{ pickerVehicles.length }} 辆授权范围内车辆</span>
      </div>

      <el-table
        :data="pickerVehicles"
        size="small"
        max-height="240"
        highlight-current-row
        row-key="id"
        class="qnx-table"
        empty-text="未找到匹配车辆，可点下方「首次进店手动录入」"
        @row-click="onPickerRowClick"
      >
        <el-table-column width="48" align="center">
          <template #default="{ row }">
            <el-radio :model-value="pickerSelectedId" :value="row.id" @change="onPickerRowClick(row)">&nbsp;</el-radio>
          </template>
        </el-table-column>
        <el-table-column prop="plate" label="车牌号" min-width="110" />
        <el-table-column label="VIN 车架号" min-width="168">
          <template #default="{ row }"><span class="mono">{{ row.vin || '—' }}</span></template>
        </el-table-column>
        <el-table-column label="车主" min-width="88">
          <template #default="{ row }">{{ row.ownerName || '—' }}</template>
        </el-table-column>
        <el-table-column label="品牌 / 车型" min-width="176" show-overflow-tooltip>
          <template #default="{ row }">{{ [row.brand, row.model || row.series].filter(Boolean).join(' · ') }}</template>
        </el-table-column>
        <el-table-column label="上次里程" align="right" min-width="102">
          <template #default="{ row }">{{ row.mileage != null ? `${row.mileage.toLocaleString('zh-CN')} km` : '—' }}</template>
        </el-table-column>
        <el-table-column label="最近进厂" align="right" min-width="104">
          <template #default="{ row }">{{ row.lastVisitDate || '—' }}</template>
        </el-table-column>
      </el-table>

      <div class="picker-sub-title">
        <span>送修人信息（单选同步带入本单送修人）</span>
        <span class="subtle">{{ pickerDriverOptions.length ? `已识别 ${pickerDriverOptions.length} 位关联联系人` : '请先在上方选中一台车辆' }}</span>
      </div>

      <el-table
        :data="pickerDriverOptions"
        size="small"
        max-height="150"
        row-key="key"
        class="qnx-table"
        empty-text="选中车辆后展示车主与历史送修人"
        @row-click="(r: DriverCandidate) => (pickerDriverKey = r.key)"
      >
        <el-table-column width="48" align="center">
          <template #default="{ row }">
            <el-radio :model-value="pickerDriverKey" :value="row.key" @change="pickerDriverKey = row.key">&nbsp;</el-radio>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="姓名" min-width="100" />
        <el-table-column label="手机" min-width="136">
          <template #default="{ row }">{{ row.phone ? auth.formatPhone(row.phone) : '—' }}</template>
        </el-table-column>
        <el-table-column prop="role" label="与车关系" min-width="120" />
      </el-table>

      <template #footer>
        <div class="picker-footer">
          <el-button link type="primary" @click="switchToFirstVisitManual">没找到？首次进店手动录入新车</el-button>
          <div>
            <el-button @click="pickerVisible = false">取消</el-button>
            <el-button type="primary" :disabled="!pickerSelectedId" @click="confirmVehiclePicker">确认带入</el-button>
          </div>
        </div>
      </template>
    </el-dialog>

    <!-- ==================== 作废弹窗 ==================== -->
    <el-dialog v-model="voidVisible" title="作废全能修工单" width="460px" destroy-on-close>
      <div v-if="voidTarget" class="dialog-form">
        <div class="soft-warn">
          作废后工单状态将置为「已作废」，保留完整原记录供追溯，不再计入有效产值与台次，且不可恢复。
        </div>
        <div class="dialog-order-meta">
          <span class="mono">{{ voidTarget.id }}</span>
          <span>{{ voidTarget.plate }} · {{ voidTarget.brand }} {{ voidTarget.model }}</span>
        </div>
        <div class="field-item">
          <label><i class="req">*</i> 作废原因</label>
          <el-input
            v-model.trim="voidReason"
            type="textarea"
            :rows="3"
            placeholder="请填写作废原因，如：应走厂家免费首保 DMS 开单、客户临时取消维修等"
          />
        </div>
      </div>
      <template #footer>
        <el-button @click="voidVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmVoid">确认作废</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { useCrmDataStore } from '@/stores/crmData'
import { useDictStore } from '@/stores/dict'
import { useViewport } from '@/layout/useViewport'
import { STORES } from '@/mock/orgData'
import {
  FULL_SERVICE_STATUS_STEPS,
  type FullServiceOrder,
  type FullServiceStatus
} from '@/mock/fullService'
import { updated } from '@/mock/business'

const auth = useAuthStore()
const crmData = useCrmDataStore()
const dict = useDictStore()
const { fullServiceOrders: orders, vehicles } = storeToRefs(crmData)
const router = useRouter()
const { narrow, mobile } = useViewport()

type PageMode = 'list' | 'detail' | 'create' | 'edit'
const mode = ref<PageMode>('list')

const allStatusOptions: FullServiceStatus[] = ['在修', '已竣工', '待结算', '已结算', '已交车', '已作废']

/* ---------- 权限与授权范围 ---------- */
const canOperate = computed(() =>
  ['SA_FULL_SERVICE', 'STORE_MANAGER', 'SYS_ADMIN'].includes(auth.currentRole.code)
)
const scopeIds = computed(() => new Set(auth.authorizedStores.map((s) => s.id)))
const scopedOrders = computed(() => orders.value.filter((o) => scopeIds.value.has(o.storeId)))
const scopedVehicles = computed(() => vehicles.value.filter((v) => scopeIds.value.has(v.serviceStoreId)))

function storeName(id: string) {
  return STORES.find((s) => s.id === id)?.name ?? id
}

function nowMinuteStr() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

/* ---------- 独立统计 ---------- */
const stats = computed(() => {
  const list = scopedOrders.value
  const valid = list.filter((o) => o.status !== '已作废')
  const voidCount = list.length - valid.length
  const activeCount = valid.filter((o) => ['在修', '已竣工', '待结算'].includes(o.status)).length
  const deliveredCount = valid.filter((o) => o.status === '已交车').length
  const settledAmount = valid
    .filter((o) => o.status === '已结算' || o.status === '已交车')
    .reduce((sum, o) => sum + (o.settleAmount ?? 0), 0)
  return { validCount: valid.length, voidCount, activeCount, deliveredCount, settledAmount }
})

/* ---------- 筛选与分页 ---------- */
const dateRange = ref<[string, string] | null>(null)
const keyword = ref('')
const storeId = ref('')
const statusFilter = ref<FullServiceStatus | ''>('')
const repairTypeFilter = ref('')
const page = ref(1)
const pageSize = ref(10)

const filteredOrders = computed(() =>
  scopedOrders.value.filter((o) => {
    if (dateRange.value && dateRange.value.length === 2) {
      const d = o.openedAt.slice(0, 10)
      if (d < dateRange.value[0] || d > dateRange.value[1]) return false
    }
    if (storeId.value && o.storeId !== storeId.value) return false
    if (statusFilter.value && o.status !== statusFilter.value) return false
    if (repairTypeFilter.value && o.repairType !== repairTypeFilter.value) return false
    if (keyword.value) {
      const q = keyword.value.toUpperCase()
      const text = [o.id, o.plate, o.vin ?? '', o.ownerName, o.driverName, o.driverPhone, o.brand, o.model].join(' ').toUpperCase()
      if (!text.includes(q)) return false
    }
    return true
  })
)

const pagedOrders = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredOrders.value.slice(start, start + pageSize.value)
})

watch([dateRange, keyword, storeId, statusFilter, repairTypeFilter], () => {
  page.value = 1
})

function resetFilters() {
  dateRange.value = null
  keyword.value = ''
  storeId.value = ''
  statusFilter.value = ''
  repairTypeFilter.value = ''
  page.value = 1
}

/* ---------- 导出 ---------- */
function exportCsv() {
  if (!auth.currentRole.canExport) {
    ElMessage.warning('当前岗位无导出权限')
    return
  }
  const rows = filteredOrders.value
  if (!rows.length) {
    ElMessage.warning('当前列表没有可导出的数据')
    return
  }
  const headers = [
    '全能修单号',
    '工单状态',
    '所属门店',
    '服务顾问',
    '开单时间',
    '车牌号',
    'VIN车架号',
    '车辆品牌',
    '车系',
    '车型',
    '进厂里程(公里)',
    '车主姓名',
    '车主联系电话',
    '送修人姓名',
    '送修人手机',
    '维修类型',
    '维修细分',
    '维修项目摘要',
    '接待记录',
    '主修技师',
    '结算对象',
    '结算单号',
    '维修金额',
    '结算金额',
    '应收金额',
    '收款金额',
    '竣工时间',
    '结算时间',
    '交车时间',
    '作废原因'
  ]
  const escapeCell = (v: string) => `"${v.replace(/"/g, '""')}"`
  const lines = [
    headers.map(escapeCell).join(','),
    ...rows.map((o) =>
      [
        o.id,
        o.status,
        storeName(o.storeId),
        o.advisor,
        o.openedAt,
        o.plate,
        o.vin ?? '',
        o.brand,
        o.series ?? '',
        o.model,
        o.mileage != null ? String(o.mileage) : '',
        o.ownerName,
        o.ownerPhone ? auth.formatPhone(o.ownerPhone) : '',
        o.driverName,
        o.driverPhone ? auth.formatPhone(o.driverPhone) : '',
        o.repairType,
        o.repairSubType,
        o.itemSummary,
        o.receptionNote,
        o.technician,
        o.settleObject,
        o.settleNo ?? '',
        o.repairAmount != null ? auth.formatAmount(o.repairAmount) : '',
        o.settleAmount != null ? auth.formatAmount(o.settleAmount) : '',
        o.receivable != null ? auth.formatAmount(o.receivable) : '',
        o.received != null ? auth.formatAmount(o.received) : '',
        o.completedAt ?? '',
        o.settledAt ?? '',
        o.deliveredAt ?? '',
        o.voidInfo?.reason ?? ''
      ]
        .map(escapeCell)
        .join(',')
    )
  ]
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = '全能修工单_20261224.csv'
  link.click()
  URL.revokeObjectURL(url)
  ElMessage.success(`已导出 ${rows.length} 条全能修工单`)
}

/* ---------- 详情 / 新建 / 更正 ---------- */
const activeId = ref<string | null>(null)
const previousMode = ref<'list' | 'detail'>('list')
const selectedVehicleId = ref<string>('')
const quickSearchKey = ref('')
const correctionReason = ref('')

const selectedVehicle = computed(() => vehicles.value.find((v) => v.id === selectedVehicleId.value) ?? null)

interface DriverCandidate {
  key: string
  name: string
  phone: string
  role: string
}

const pickerVisible = ref(false)
const pickerPlateOrVin = ref('')
const pickerOwner = ref('')
const pickerSelectedId = ref('')
const pickerDriverKey = ref('')

const pickerVehicles = computed(() =>
  scopedVehicles.value.filter((v) => {
    if (pickerPlateOrVin.value) {
      const q = pickerPlateOrVin.value.toUpperCase()
      const hit = v.plate.toUpperCase().includes(q) || (v.vin ?? '').toUpperCase().includes(q)
      if (!hit) return false
    }
    if (pickerOwner.value) {
      const q = pickerOwner.value.toUpperCase()
      const hit = (v.ownerName ?? '').toUpperCase().includes(q) || (v.ownerPhone ?? '').includes(q)
      if (!hit) return false
    }
    return true
  })
)

const pickerDriverOptions = computed<DriverCandidate[]>(() => {
  const v = vehicles.value.find((item) => item.id === pickerSelectedId.value)
  if (!v) return []
  const list: DriverCandidate[] = []
  if (v.ownerName || v.ownerPhone) {
    list.push({
      key: 'owner',
      name: v.ownerName || '未填姓名',
      phone: v.ownerPhone || '',
      role: '车主本人'
    })
  }
  if ((v.driverName || v.driverPhone) && (v.driverName !== v.ownerName || v.driverPhone !== v.ownerPhone)) {
    list.push({
      key: 'driver',
      name: v.driverName || '未填姓名',
      phone: v.driverPhone || '',
      role: '历史送修人'
    })
  }
  return list
})

function openVehiclePicker(initialQuery = '') {
  pickerPlateOrVin.value = initialQuery
  pickerOwner.value = ''
  pickerSelectedId.value = selectedVehicleId.value || pickerVehicles.value[0]?.id || ''
  pickerDriverKey.value = pickerDriverOptions.value[0]?.key || ''
  pickerVisible.value = true
}

function resetPickerFilter() {
  pickerPlateOrVin.value = ''
  pickerOwner.value = ''
}

function onPickerRowClick(row: { id: string }) {
  pickerSelectedId.value = row.id
  pickerDriverKey.value = pickerDriverOptions.value[0]?.key || ''
}

function confirmVehiclePicker() {
  if (!pickerSelectedId.value) return
  selectedVehicleId.value = pickerSelectedId.value
  onSelectVehicle(pickerSelectedId.value)
  const chosenDriver = pickerDriverOptions.value.find((d) => d.key === pickerDriverKey.value)
  if (chosenDriver) {
    form.driverName = chosenDriver.name === '未填姓名' ? '' : chosenDriver.name
    form.driverPhone = chosenDriver.phone
  }
  pickerVisible.value = false
}

function clearSelectedVehicle() {
  selectedVehicleId.value = ''
  form.vehicleId = null
}

function switchToFirstVisitManual() {
  pickerVisible.value = false
  selectedVehicleId.value = ''
  form.vehicleId = null
  if (pickerPlateOrVin.value && !form.plate) {
    form.plate = pickerPlateOrVin.value.toUpperCase()
  }
  ElMessage.info('已切换为首次进店手录模式，保存工单后将自动同步建档到「车主车辆」')
}

function recalcRepairAmount() {
  const sum = (form.laborAmount ?? 0) + (form.materialAmount ?? 0) + (form.extraAmount ?? 0)
  form.repairAmount = Number(sum.toFixed(2))
}

const activeOrder = computed(() => orders.value.find((o) => o.id === activeId.value) ?? null)

const viewTitle = computed(() => {
  if (mode.value === 'create') return '新建全能修工单'
  if (mode.value === 'edit') return `更正工单 ${activeOrder.value?.id ?? ''}`
  return `工单详情 ${activeOrder.value?.id ?? ''}`
})

function emptyForm() {
  return {
    storeId: auth.authorizedStores[0]?.id ?? '',
    advisor: auth.userName || '',
    openedAt: nowMinuteStr(),
    vehicleId: null as string | null,
    plate: '',
    vin: '',
    brand: '',
    series: '',
    model: '',
    mileage: null as number | null,
    ownerName: '',
    ownerPhone: '',
    driverName: '',
    driverPhone: '',
    repairType: '维修',
    repairSubType: '',
    insuranceCompany: '',
    receptionNote: '',
    itemSummary: '',
    technician: '',
    expectedDeliveryAt: null as string | null,
    settleObject: '自费维修',
    settleNo: '',
    laborAmount: null as number | null,
    materialAmount: null as number | null,
    extraAmount: null as number | null,
    repairAmount: null as number | null,
    settleAmount: null as number | null,
    receivable: null as number | null,
    received: null as number | null
  }
}

const form = reactive(emptyForm())

function fillForm(o: FullServiceOrder) {
  Object.assign(form, {
    storeId: o.storeId,
    advisor: o.advisor,
    openedAt: o.openedAt,
    vehicleId: o.vehicleId,
    plate: o.plate,
    vin: o.vin ?? '',
    brand: o.brand,
    series: o.series ?? '',
    model: o.model,
    mileage: o.mileage,
    ownerName: o.ownerName,
    ownerPhone: o.ownerPhone,
    driverName: o.driverName,
    driverPhone: o.driverPhone,
    repairType: o.repairType,
    repairSubType: o.repairSubType,
    insuranceCompany: o.insuranceCompany,
    receptionNote: o.receptionNote,
    itemSummary: o.itemSummary,
    technician: o.technician,
    expectedDeliveryAt: o.expectedDeliveryAt,
    settleObject: o.settleObject,
    settleNo: o.settleNo ?? '',
    laborAmount: o.laborAmount,
    materialAmount: o.materialAmount,
    extraAmount: o.extraAmount,
    repairAmount: o.repairAmount,
    settleAmount: o.settleAmount,
    receivable: o.receivable,
    received: o.received
  })
}

function onSelectVehicle(vid: string) {
  if (!vid) {
    form.vehicleId = null
    return
  }
  const v = vehicles.value.find((item) => item.id === vid)
  if (!v) return
  form.vehicleId = v.id
  form.plate = v.plate
  form.vin = v.vin ?? ''
  form.brand = v.brand
  form.series = v.series ?? ''
  form.model = v.model
  form.mileage = v.mileage
  form.ownerName = v.ownerName ?? ''
  form.ownerPhone = v.ownerPhone ?? ''
  if (v.driverName) form.driverName = v.driverName
  if (v.driverPhone) form.driverPhone = v.driverPhone
  if (v.insuranceCompany) form.insuranceCompany = v.insuranceCompany
  if (scopeIds.value.has(v.serviceStoreId)) {
    form.storeId = v.serviceStoreId
  }
}

function copyOwnerToDriver() {
  form.driverName = form.ownerName
  form.driverPhone = form.ownerPhone
}

function openDetail(row: FullServiceOrder) {
  activeId.value = row.id
  mode.value = 'detail'
}

function openCreate() {
  activeId.value = null
  previousMode.value = 'list'
  selectedVehicleId.value = ''
  quickSearchKey.value = ''
  correctionReason.value = ''
  Object.assign(form, emptyForm())
  mode.value = 'create'
}

function openEdit(row: FullServiceOrder) {
  activeId.value = row.id
  previousMode.value = 'list'
  correctionReason.value = ''
  fillForm(row)
  mode.value = 'edit'
}

function switchToEdit() {
  if (!activeOrder.value) return
  previousMode.value = 'detail'
  correctionReason.value = ''
  fillForm(activeOrder.value)
  mode.value = 'edit'
}

function backToList() {
  mode.value = 'list'
}

function cancelForm() {
  if (mode.value === 'edit' && previousMode.value === 'detail' && activeOrder.value) {
    mode.value = 'detail'
  } else {
    mode.value = 'list'
  }
}

function saveForm() {
  if (!form.plate) {
    ElMessage.warning('请填写车牌号')
    return
  }
  if (!form.brand) {
    ElMessage.warning('请选择或输入车辆品牌')
    return
  }
  const normalizedVin = form.vin ? form.vin.toUpperCase() : ''
  if (normalizedVin && !/^[A-HJ-NPR-Z0-9]{17}$/.test(normalizedVin)) {
    ElMessage.warning('VIN 需为 17 位字母或数字（不含 I、O、Q）')
    return
  }
  if (form.ownerPhone && !/^1\d{10}$/.test(form.ownerPhone)) {
    ElMessage.warning('车主联系电话需为 11 位手机号')
    return
  }
  if (!form.driverName) {
    ElMessage.warning('请填写送修人姓名')
    return
  }
  if (!form.driverPhone || !/^1\d{10}$/.test(form.driverPhone)) {
    ElMessage.warning('请填写 11 位送修人手机号')
    return
  }
  if (!form.repairType) {
    ElMessage.warning('请选择维修类型')
    return
  }
  if (!form.itemSummary) {
    ElMessage.warning('请填写维修项目摘要')
    return
  }
  if (!form.storeId) {
    ElMessage.warning('请选择所属门店')
    return
  }
  if (!form.advisor) {
    ElMessage.warning('请填写服务顾问')
    return
  }
  if (!form.openedAt) {
    ElMessage.warning('请选择开单时间')
    return
  }

  if (mode.value === 'create') {
    const { order, vehicleCreated } = crmData.createFullServiceOrder({
      storeId: form.storeId,
      advisor: form.advisor,
      openedAt: form.openedAt,
      vehicleId: form.vehicleId,
      plate: form.plate,
      vin: normalizedVin || null,
      brand: form.brand,
      series: form.series || null,
      model: form.model || '',
      mileage: form.mileage,
      ownerName: form.ownerName,
      ownerPhone: form.ownerPhone,
      driverName: form.driverName,
      driverPhone: form.driverPhone,
      repairType: form.repairType,
      repairSubType: form.repairSubType,
      insuranceCompany: form.insuranceCompany,
      receptionNote: form.receptionNote,
      itemSummary: form.itemSummary,
      technician: form.technician,
      expectedDeliveryAt: form.expectedDeliveryAt,
      settleObject: form.settleObject || '自费维修',
      laborAmount: form.laborAmount,
      materialAmount: form.materialAmount,
      extraAmount: form.extraAmount,
      repairAmount: form.repairAmount
    })
    activeId.value = order.id
    mode.value = 'detail'
    ElMessage.success(
      vehicleCreated
        ? `全能修工单 ${order.id} 已开立，并自动新建车辆档案至「车主车辆」`
        : `全能修工单 ${order.id} 已开立，已同步更新车辆档案与维修工单`
    )
    return
  }

  if (mode.value === 'edit' && activeId.value) {
    if (!correctionReason.value) {
      ElMessage.warning('请填写更正原因，用于写入更正记录')
      return
    }
    const res = crmData.correctFullServiceOrder(
      activeId.value,
      {
        storeId: form.storeId,
        advisor: form.advisor,
        openedAt: form.openedAt,
        plate: form.plate,
        vin: normalizedVin || null,
        brand: form.brand,
        series: form.series || null,
        model: form.model || '',
        mileage: form.mileage,
        ownerName: form.ownerName,
        ownerPhone: form.ownerPhone,
        driverName: form.driverName,
        driverPhone: form.driverPhone,
        repairType: form.repairType,
        repairSubType: form.repairSubType,
        insuranceCompany: form.insuranceCompany,
        receptionNote: form.receptionNote,
        itemSummary: form.itemSummary,
        technician: form.technician,
        expectedDeliveryAt: form.expectedDeliveryAt,
        settleObject: form.settleObject,
        settleNo: form.settleNo || null,
        laborAmount: form.laborAmount,
        materialAmount: form.materialAmount,
        extraAmount: form.extraAmount,
        repairAmount: form.repairAmount,
        settleAmount: form.settleAmount,
        receivable: form.receivable,
        received: form.received
      },
      correctionReason.value,
      auth.userName || auth.currentRole.name,
      storeName
    )
    if (res && !res.changed) {
      ElMessage.info('未检测到字段变更')
      mode.value = 'detail'
      return
    }
    mode.value = 'detail'
    ElMessage.success('工单更正已保存并写入更正记录')
  }
}

/* ---------- 五步状态流转 ---------- */
function statusStepIndex(st: FullServiceStatus) {
  if (st === '已作废') return 0
  const idx = FULL_SERVICE_STATUS_STEPS.indexOf(st)
  return idx === -1 ? 0 : idx
}

function nextStepAction(st: FullServiceStatus): { next: Exclude<FullServiceStatus, '在修' | '已作废'>; label: string } | null {
  switch (st) {
    case '在修':
      return { next: '已竣工', label: '确认竣工' }
    case '已竣工':
      return { next: '待结算', label: '提交结算' }
    case '待结算':
      return { next: '已结算', label: '完成结算' }
    case '已结算':
      return { next: '已交车', label: '确认交车' }
    default:
      return null
  }
}

const advanceVisible = ref(false)
const advanceTarget = ref<FullServiceOrder | null>(null)
const advanceNext = ref<Exclude<FullServiceStatus, '在修' | '已作废'> | null>(null)

const advanceForm = reactive({
  completedAt: '',
  technician: '',
  settleObject: '自费维修',
  repairAmount: null as number | null,
  itemSummary: '',
  settleNo: '',
  settleAmount: null as number | null,
  receivable: null as number | null,
  received: null as number | null,
  paidOff: true,
  settledAt: '',
  deliveredAt: ''
})

const advanceDialogTitle = computed(() => {
  if (!advanceNext.value) return '推进工单状态'
  return `推进工单至「${advanceNext.value}」`
})

function openAdvanceDialog(row: FullServiceOrder) {
  const act = nextStepAction(row.status)
  if (!act) return
  advanceTarget.value = row
  advanceNext.value = act.next
  const now = nowMinuteStr()
  const dateCompact = now.slice(0, 10).replace(/-/g, '')
  Object.assign(advanceForm, {
    completedAt: row.completedAt || now,
    technician: row.technician || '',
    settleObject: row.settleObject || '自费维修',
    repairAmount: row.repairAmount ?? 0,
    itemSummary: row.itemSummary || '',
    settleNo: row.settleNo || `JSQNX${dateCompact}${row.id.slice(-2)}`,
    settleAmount: row.settleAmount ?? row.repairAmount ?? 0,
    receivable: row.receivable ?? row.settleAmount ?? row.repairAmount ?? 0,
    received: row.received ?? row.settleAmount ?? row.repairAmount ?? 0,
    paidOff: row.paidOff ?? true,
    settledAt: row.settledAt || now,
    deliveredAt: row.deliveredAt || now
  })
  advanceVisible.value = true
}

function confirmAdvance() {
  if (!advanceTarget.value || !advanceNext.value) return
  const next = advanceNext.value
  const patch: Partial<FullServiceOrder> = {}

  if (next === '已竣工') {
    if (!advanceForm.completedAt) {
      ElMessage.warning('请选择竣工时间')
      return
    }
    patch.completedAt = advanceForm.completedAt
    patch.technician = advanceForm.technician
  } else if (next === '待结算') {
    if (advanceForm.repairAmount === null || advanceForm.repairAmount === undefined) {
      ElMessage.warning('请核定维修金额')
      return
    }
    patch.settleObject = advanceForm.settleObject
    patch.repairAmount = advanceForm.repairAmount
    patch.receivable = advanceForm.repairAmount
    if (advanceForm.itemSummary) patch.itemSummary = advanceForm.itemSummary
  } else if (next === '已结算') {
    if (!advanceForm.settleNo) {
      ElMessage.warning('请填写结算单号')
      return
    }
    if (advanceForm.settleAmount === null || advanceForm.settleAmount === undefined) {
      ElMessage.warning('请填写结算金额')
      return
    }
    if (!advanceForm.settledAt) {
      ElMessage.warning('请选择结算时间')
      return
    }
    patch.settleNo = advanceForm.settleNo
    patch.settleAmount = advanceForm.settleAmount
    patch.receivable = advanceForm.receivable
    patch.received = advanceForm.received
    patch.paidOff = advanceForm.paidOff
    patch.settledAt = advanceForm.settledAt
  } else if (next === '已交车') {
    if (!advanceForm.deliveredAt) {
      ElMessage.warning('请选择交车时间')
      return
    }
    patch.deliveredAt = advanceForm.deliveredAt
    patch.paidOff = advanceForm.paidOff
  }

  crmData.advanceFullServiceStatus(advanceTarget.value.id, next, patch)
  advanceVisible.value = false
  ElMessage.success(`工单 ${advanceTarget.value.id} 已推进至「${next}」`)
}

/* ---------- 作废 ---------- */
const voidVisible = ref(false)
const voidTarget = ref<FullServiceOrder | null>(null)
const voidReason = ref('')

function openVoidDialog(row: FullServiceOrder) {
  voidTarget.value = row
  voidReason.value = ''
  voidVisible.value = true
}

function confirmVoid() {
  if (!voidTarget.value) return
  if (!voidReason.value) {
    ElMessage.warning('请填写作废原因')
    return
  }
  crmData.voidFullServiceOrder(
    voidTarget.value.id,
    voidReason.value,
    auth.userName || auth.currentRole.name
  )
  voidVisible.value = false
  ElMessage.success(`工单 ${voidTarget.value.id} 已作废并保留原记录`)
}

/* ---------- 跨模块跳转 ---------- */
function goVehicle(row: FullServiceOrder) {
  router.push({ path: '/customer', query: { q: row.vin || row.plate } })
}

function goRepairOrder(orderId: string) {
  router.push({ path: '/repair', query: { q: orderId } })
}
</script>

<style scoped>
.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.summary-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.summary-cell {
  background: #fff;
  border: 1px solid var(--cd-border);
  border-radius: var(--cd-radius-card);
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: var(--cd-shadow-card);
}

.summary-label {
  font-size: 12.5px;
  color: var(--cd-muted);
}

.summary-value {
  font-size: 22px;
  font-weight: 650;
  color: var(--cd-text);
  line-height: 1.2;
}

.summary-hint {
  font-size: 12px;
  color: var(--cd-muted);
}

.order-filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.order-filters :deep(.date-range) {
  width: 254px;
  flex: 0 0 254px;
}

.order-filters .query {
  width: 268px;
}

.order-filters .store-select {
  width: 152px;
}

.order-filters .short-select {
  width: 118px;
}

.qnx-table :deep(th .cell),
.qnx-table :deep(td .cell) {
  white-space: nowrap;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
}

.void-text {
  color: var(--cd-muted);
  text-decoration: line-through;
}

.action-gap {
  margin-left: 10px;
}

.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 16px;
  border-top: 1px solid var(--cd-border-subtle);
}

/* ---------- 详情 / 开单 / 更正全宽视图 ---------- */
.detail-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.crumb-muted {
  color: var(--cd-muted);
}

.crumb-sep {
  color: #cbd5e1;
}

.crumb-link {
  border: 0;
  background: transparent;
  padding: 0;
  color: var(--cd-link);
  cursor: pointer;
  font-size: 13px;
}

.crumb-link:hover {
  text-decoration: underline;
}

.crumb-current {
  color: var(--cd-text);
  font-weight: 600;
}

.void-banner {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  color: #475569;
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
}

.steps-card {
  padding: 18px 20px 14px;
}

.vehicle-lookup-card {
  padding: 14px 20px;
}

.lookup-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.lookup-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 300px;
}

.lookup-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--cd-text);
  white-space: nowrap;
}

.lookup-select {
  width: 100%;
  max-width: 440px;
}

.vehicle-opt {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
}

.lookup-badge {
  font-size: 12.5px;
  padding: 6px 12px;
  border-radius: 6px;
}

.lookup-badge.bound {
  background: #ecfdf5;
  color: #047857;
  border: 1px solid #a7f3d0;
}

.lookup-badge.new {
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
}

.history-ref-bar {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed var(--cd-border-subtle);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12.5px;
  color: #475569;
}

.check-group {
  min-height: 32px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.picker-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.picker-sub-title {
  margin: 14px 0 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 600;
  color: var(--cd-text);
}

.picker-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.correction-reason-card {
  border-color: #fde68a;
  background: #fffbeb;
}

.dms-stage {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dms-card {
  background: #fff;
  border: 1px solid var(--cd-border);
  border-radius: var(--cd-radius-card);
  padding: 16px 20px 20px;
  box-shadow: var(--cd-shadow-card);
}

.dms-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.dms-card-head h2 {
  position: relative;
  padding-left: 10px;
  font-size: 14.5px;
  font-weight: 650;
  color: var(--cd-text);
}

.dms-card-head h2::before {
  content: '';
  position: absolute;
  left: 0;
  top: 3px;
  bottom: 3px;
  width: 3px;
  border-radius: 2px;
  background: var(--el-color-primary);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px 20px;
}

.field-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.field-item.span-2 {
  grid-column: span 2;
}

.field-item.span-4 {
  grid-column: span 4;
}

.field-item label {
  font-size: 12.5px;
  color: var(--cd-muted);
  font-weight: 500;
}

.field-item .req {
  color: var(--el-color-danger);
  font-style: normal;
  margin-right: 2px;
}

.readonly-box {
  min-height: 34px;
  padding: 6px 11px;
  border-radius: 6px;
  background: #f1f4f9;
  border: 1px solid #e6ebf2;
  color: var(--cd-text);
  font-size: 13px;
  display: flex;
  align-items: center;
  line-height: 1.45;
  word-break: break-all;
}

.empty-log {
  color: var(--cd-muted);
  font-size: 13px;
  padding: 6px 0;
}

.correction-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.correction-item {
  border: 1px solid var(--cd-border-subtle);
  background: #fafbfd;
  border-radius: 8px;
  padding: 12px 14px;
}

.correction-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 13px;
  margin-bottom: 8px;
}

.correction-reason-tag {
  color: #475569;
  background: #eef2f7;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12.5px;
}

.change-list {
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.change-field {
  color: var(--cd-muted);
}

.change-old {
  color: #94a3b8;
  text-decoration: line-through;
}

.change-arrow {
  margin: 0 6px;
  color: var(--cd-muted);
}

.change-new {
  color: var(--cd-text);
  font-weight: 500;
}

.detail-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 6px 0 12px;
}

/* ---------- 弹窗 ---------- */
.dialog-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dialog-order-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 6px;
  background: #f8fafc;
  border: 1px solid var(--cd-border-subtle);
  font-size: 13px;
}

.dialog-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.soft-warn {
  background: #fffbeb;
  border: 1px solid #fde68a;
  color: #92400e;
  border-radius: 6px;
  padding: 9px 12px;
  font-size: 12.5px;
  line-height: 1.5;
}

@media (max-width: 1180px) {
  .summary-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .form-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .field-item.span-2,
  .field-item.span-4 {
    grid-column: span 2;
  }
}

@media (max-width: 665px) {
  .summary-strip {
    grid-template-columns: 1fr;
  }

  .form-grid,
  .dialog-grid-2 {
    grid-template-columns: 1fr;
  }

  .field-item.span-2,
  .field-item.span-4 {
    grid-column: span 1;
  }
}
</style>
