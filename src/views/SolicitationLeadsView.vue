<template>
  <div class="page">
    <!-- 页头 -->
    <div class="page-header">
      <div class="inline">
        <h1 class="page-title">招揽线索</h1>
        <span class="subtle desktop-only">12 月 24 日 15:00 更新</span>
      </div>
      <div class="header-actions">
        <el-button v-if="canScreenshot" icon="Picture" @click="openScreenshotUpload">截图识别录入</el-button>
        <el-button v-if="canTableImport" type="primary" icon="DocumentAdd" @click="openImportDialog">
          导入招揽模板
        </el-button>
      </div>
    </div>

    <!-- 指标条 -->
    <div class="kpi-strip">
      <div class="kpi-card">
        <span class="kpi-label">授权招揽线索</span>
        <strong class="kpi-value">{{ scopedLeads.length }}</strong>
        <span class="kpi-sub">原表 {{ tableLeadCount }} · 截图 {{ screenshotLeadCount }}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">待核线索</span>
        <strong class="kpi-value" :class="{ 'num-warn': pendingLeadCount > 0 }">{{ pendingLeadCount }}</strong>
        <span class="kpi-sub">VIN 截断/异常、脱敏号码或品牌编码待核</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">截图待人工确认</span>
        <strong class="kpi-value" :class="{ 'num-warn': unconfirmedScreenshotRows > 0 }">{{ unconfirmedScreenshotRows }}</strong>
        <span class="kpi-sub">确认前不进入正式招揽名单</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">来源标已回厂</span>
        <strong class="kpi-value">{{ returnedLeadCount }}</strong>
        <span class="kpi-sub">仅来源原值展示，P0 不直接认定转化</span>
      </div>
    </div>

    <!-- 主内容卡片 -->
    <section class="section-card">
      <el-tabs v-model="activeTab">
        <!-- ==================== Tab 1：线索查询 ==================== -->
        <el-tab-pane :label="`线索查询（${filteredLeads.length}）`" name="leads">
          <div class="toolbar">
            <el-input
              v-model.trim="keyword"
              class="query"
              clearable
              prefix-icon="Search"
              placeholder="线索ID、活动编号、VIN、车牌、客户/车主/送修人或电话"
            />
            <el-select v-if="auth.authorizedStores.length > 1" v-model="storeFilter" clearable placeholder="所属门店" style="width: 130px">
              <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
            <el-select v-model="modeFilter" clearable placeholder="采集方式" style="width: 118px">
              <el-option label="原表导入" value="原表导入" />
              <el-option label="截图识别" value="截图识别" />
            </el-select>
            <el-select v-model="categoryFilter" clearable placeholder="招揽主分类" style="width: 126px">
              <el-option v-for="c in categoryOptions" :key="c" :label="c" :value="c" />
            </el-select>
            <el-select v-model="sourceFilter" clearable placeholder="来源系统" style="width: 160px">
              <el-option v-for="src in sourceOptions" :key="src" :label="src" :value="src" />
            </el-select>
            <el-checkbox v-model="pendingOnly">仅看待核</el-checkbox>
            <el-button @click="resetFilters">重置</el-button>
          </div>

          <el-table
            :data="pagedLeads"
            row-key="id"
            border
            class="sol-table"
            empty-text="当前条件下没有招揽线索"
          >
            <!-- 列顺序：线索身份 → 人与电话（高频拨打） → 车辆 → 招揽与跟进结果 → 时间 → 归属；一列一值 -->
            <el-table-column type="index" label="序号" width="64" align="center" fixed="left" :index="(i) => (page - 1) * pageSize + i + 1" />
            <el-table-column label="线索编号" width="166" fixed="left" show-overflow-tooltip>
              <template #default="{ row }">
                <button class="text-action mono" @click="openDetail(row)">
                  {{ row.leadRef || row.id }}
                </button>
              </template>
            </el-table-column>
            <el-table-column label="客户姓名" width="92" show-overflow-tooltip>
              <template #default="{ row }">{{ row.customerName }}</template>
            </el-table-column>
            <el-table-column label="车主电话" width="136">
              <template #default="{ row }">{{ displayPhone(row.ownerMobile || row.ownerTel) }}</template>
            </el-table-column>
            <el-table-column label="车牌号" width="108">
              <template #default="{ row }">
                <button v-if="row.plate && !row.plate.includes('*')" class="text-action" @click="goVehicle(row)">
                  {{ row.plate }}
                </button>
                <span v-else>{{ row.plate }}</span>
              </template>
            </el-table-column>
            <el-table-column label="车系" width="136" show-overflow-tooltip>
              <template #default="{ row }">{{ row.series || row.model }}</template>
            </el-table-column>
            <el-table-column prop="category" label="招揽主分类" width="104" />
            <el-table-column label="来源跟进结果" width="120" show-overflow-tooltip>
              <template #default="{ row }">{{ row.feedbackType || row.inviteRaw }}</template>
            </el-table-column>
            <el-table-column prop="nextFollowAt" label="下次跟进时间" width="136" show-overflow-tooltip />
            <el-table-column label="负责人" width="92" show-overflow-tooltip>
              <template #default="{ row }">{{ row.currentOwner || row.assigneeRaw }}</template>
            </el-table-column>
            <el-table-column prop="rawStatus" label="来源状态" width="92" show-overflow-tooltip />
            <el-table-column prop="returned" label="是否回厂" width="96" />
            <el-table-column prop="lastServiceAt" label="上次保养时间" width="124" show-overflow-tooltip />
            <el-table-column prop="vehicleBrand" label="车辆品牌" width="96" show-overflow-tooltip />
            <el-table-column label="VIN" width="174" show-overflow-tooltip>
              <template #default="{ row }">
                <span class="mono" :class="{ 'pending-text': !isValidVin(row.vin) }">{{ row.vin }}</span>
              </template>
            </el-table-column>
            <el-table-column label="车主" width="88" show-overflow-tooltip>
              <template #default="{ row }">{{ row.ownerName }}</template>
            </el-table-column>
            <el-table-column label="待核" width="66">
              <template #default="{ row }">
                <span v-if="row.pending" class="pending-text">待核</span>
              </template>
            </el-table-column>
            <el-table-column prop="collectMode" label="采集方式" width="100" />
            <el-table-column label="所属门店" width="104" show-overflow-tooltip>
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column prop="sourceSystem" label="来源系统" width="150" show-overflow-tooltip />
            <el-table-column label="操作" width="148" align="right" fixed="right">
              <template #default="{ row }">
                <div class="row-actions">
                  <el-button size="small" @click="openDetail(row)">详情</el-button>
                  <el-button size="small" type="primary" plain @click="openFollow(row)">跟进</el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>

          <div class="table-footer">
            <span class="subtle">共 {{ filteredLeads.length }} 条 · {{ auth.currentRole.scopeLabel }}</span>
            <el-pagination
              v-model:current-page="page"
              v-model:page-size="pageSize"
              :page-sizes="[10, 20, 50]"
              :total="filteredLeads.length"
              layout="sizes, prev, pager, next, jumper"
              small
            />
          </div>
        </el-tab-pane>

        <!-- ==================== Tab 2：截图核对台 ==================== -->
        <el-tab-pane :label="`截图核对台（${unconfirmedScreenshotRows} 待确认）`" name="screenshot">
          <div class="scr-head">
            <div class="scr-select-bar">
              <span class="subtle">截图批次：</span>
              <el-select v-model="activeScrBatchId" style="width: 360px" placeholder="选择截图采集批次">
                <el-option
                  v-for="b in scopedScreenshotBatches"
                  :key="b.id"
                  :label="`${b.title}（${b.uploadedAt}）`"
                  :value="b.id"
                />
              </el-select>
              <span v-if="activeScrBatch" class="subtle">
                门店：{{ storeName(activeScrBatch.storeId) }} · 上传人：{{ activeScrBatch.uploadedBy }} · 类型：{{ activeScrBatch.captureType }}
              </span>
            </div>
            <div class="scr-actions">
              <el-button v-if="canScreenshot" icon="Picture" @click="openScreenshotUpload">上传新截图</el-button>
              <el-button
                v-if="activeScrBatch && canScreenshot"
                icon="Plus"
                @click="addManualRow"
              >
                新增识别行
              </el-button>
              <el-button
                v-if="activeScrBatch && canScreenshot"
                type="primary"
                :disabled="!pendingRowsInActiveBatch.length"
                @click="confirmAllInBatch"
              >
                批量确认录入（{{ pendingRowsInActiveBatch.length }}）
              </el-button>
            </div>
          </div>

          <div v-if="activeScrBatch" class="scr-workspace">
            <!-- 左侧：原图对照区 -->
            <div class="scr-left">
              <div class="scr-panel-title">
                <span>原图对照（{{ activeScrBatch.images.length }} 张 · 点击放大）</span>
                <span class="subtle">{{ activeScrImage?.captureType }}</span>
              </div>
              <div v-if="activeScrImage" class="scr-img-box" @click="previewImageUrl = activeScrImage.url">
                <img :src="activeScrImage.url" :alt="activeScrImage.name" class="scr-img" />
                <div class="scr-img-caption">{{ activeScrImage.name }}（点击查看大图）</div>
              </div>
              <div v-if="activeScrBatch.images.length > 1" class="scr-thumbs">
                <button
                  v-for="(img, idx) in activeScrBatch.images"
                  :key="img.name + idx"
                  class="scr-thumb"
                  :class="{ active: idx === activeImageIndex }"
                  @click="activeImageIndex = idx"
                >
                  图 {{ idx + 1 }} · {{ img.captureType }}
                </button>
              </div>
              <div class="scr-tip-box">
                <p><strong>核对说明（同时兼容列表截图与详情截图）：</strong></p>
                <p>1. <strong>列表截图</strong>中车架号若被列宽截断（如 <code>LC0F7...</code>）、姓名或手机号带星号脱敏，可对照<strong>详情截图</strong>在右侧直接补全 17 位 VIN；暂缺完整 VIN 时也可先确认入库，系统自动标记「待核」，不自动编造。</p>
                <p>2. 仅点击「确认录入」的行会写入正式招揽名单，并自动绑定原图、上传人与上传时间。</p>
              </div>
            </div>

            <!-- 右侧：逐行识别结果人工核对区 -->
            <div class="scr-right">
              <div class="scr-panel-title">
                <span>识别结果校对（共 {{ activeScrBatch.rows.length }} 条）</span>
                <span class="subtle">按统一 v0.2 模板字段落库</span>
              </div>

              <div v-for="(row, rIdx) in activeScrBatch.rows" :key="row.rowId" class="verify-card" :class="{ confirmed: row.verifyStatus === '已确认' }">
                <div class="verify-card-head">
                  <div class="inline">
                    <strong>第 {{ rIdx + 1 }} 条</strong>
                    <span class="subtle">对应图 {{ row.imageIndex + 1 }}</span>
                    <span class="status-text" :class="{ 'pending-text': row.verifyStatus !== '已确认' }">
                      {{ row.verifyStatus }}
                    </span>
                    <span v-if="row.confirmedLeadId" class="subtle mono">已入库：{{ row.confirmedLeadId }}</span>
                  </div>
                  <div class="verify-card-ops" v-if="row.verifyStatus !== '已确认' && canScreenshot">
                    <el-button size="small" @click="markRowSupplement(row)">标为待补充</el-button>
                    <el-button size="small" type="primary" @click="confirmSingleRow(row)">确认录入</el-button>
                  </div>
                </div>

                <!-- 风险与缺项提醒 -->
                <ul v-if="row.issues.length && row.verifyStatus !== '已确认'" class="issue-list">
                  <li v-for="(iss, ii) in row.issues" :key="ii">{{ iss }}</li>
                </ul>

                <div class="verify-grid">
                  <div class="vf">
                    <label>VIN 车架号（17位）</label>
                    <el-input
                      v-model.trim="row.vin"
                      size="small"
                      :disabled="row.verifyStatus === '已确认'"
                      placeholder="对照详情图补全 17 位 VIN"
                      @input="refreshIssues(row)"
                    />
                  </div>
                  <div class="vf">
                    <label>车牌号</label>
                    <el-input v-model.trim="row.plate" size="small" :disabled="row.verifyStatus === '已确认'" @input="refreshIssues(row)" />
                  </div>
                  <div class="vf">
                    <label>车辆品牌</label>
                    <el-input v-model.trim="row.vehicleBrand" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>车系</label>
                    <el-input v-model.trim="row.series" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>活动名称</label>
                    <el-input v-model.trim="row.campaignName" size="small" :disabled="row.verifyStatus === '已确认'" @input="refreshIssues(row)" />
                  </div>
                  <div class="vf">
                    <label>招揽主分类</label>
                    <el-select
                      v-model="row.category"
                      size="small"
                      filterable
                      allow-create
                      default-first-option
                      :disabled="row.verifyStatus === '已确认'"
                    >
                      <el-option v-for="c in dict.enabledOptions('solicitation-category')" :key="c" :label="c" :value="c" />
                    </el-select>
                  </div>
                  <div class="vf">
                    <label>招揽标签（顿号分隔）</label>
                    <el-input v-model.trim="row.tagsText" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>场景名称</label>
                    <el-input v-model.trim="row.scene" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>客户姓名（未明身份）</label>
                    <el-input v-model.trim="row.customerName" size="small" :disabled="row.verifyStatus === '已确认'" @input="refreshIssues(row)" />
                  </div>
                  <div class="vf">
                    <label>联系人手机</label>
                    <el-input v-model.trim="row.contactMobile" size="small" :disabled="row.verifyStatus === '已确认'" @input="refreshIssues(row)" />
                  </div>
                  <div class="vf">
                    <label>车主姓名（明确为车主才填）</label>
                    <el-input v-model.trim="row.ownerName" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>车主电话</label>
                    <el-input v-model.trim="row.ownerMobile" size="small" :disabled="row.verifyStatus === '已确认'" @input="refreshIssues(row)" />
                  </div>
                  <div class="vf">
                    <label>送修人</label>
                    <el-input v-model.trim="row.senderName" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>送修人电话</label>
                    <el-input v-model.trim="row.senderMobile" size="small" :disabled="row.verifyStatus === '已确认'" @input="refreshIssues(row)" />
                  </div>
                  <div class="vf">
                    <label>跟进门店（原值）</label>
                    <el-input v-model.trim="row.followStore" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>原表负责人 / 跟进员</label>
                    <el-input v-model.trim="row.assigneeRaw" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <el-empty v-else description="当前授权门店暂无待核对截图批次，点击「上传新截图」开始采集" />
        </el-tab-pane>

        <!-- ==================== Tab 3：导入批次 ==================== -->
        <el-tab-pane :label="`导入批次（${scopedBatches.length}）`" name="batches">
          <el-table :data="scopedBatches" border class="sol-table" empty-text="暂无招揽导入批次">
            <el-table-column prop="id" label="批次号" width="166" />
            <el-table-column prop="collectMode" label="采集方式" width="100" />
            <el-table-column prop="file" label="文件 / 截图名称" min-width="260" show-overflow-tooltip />
            <el-table-column prop="sourceSystem" label="来源系统" width="160" show-overflow-tooltip />
            <el-table-column label="所属门店" width="100">
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column prop="total" label="总行数" width="76" align="right" />
            <el-table-column prop="inserted" label="新增" width="70" align="right" />
            <el-table-column prop="updated" label="更新" width="70" align="right" />
            <el-table-column prop="dup" label="重复跳过" width="84" align="right" />
            <el-table-column label="异常待核" width="84" align="right">
              <template #default="{ row }">
                <span :class="{ 'pending-text': row.pending > 0 }">{{ row.pending }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="operator" label="操作人" width="88" />
            <el-table-column prop="time" label="导入时间" width="142" />
            <el-table-column label="操作" width="188" align="right" fixed="right">
              <template #default="{ row }">
                <div class="row-actions">
                  <el-button size="small" @click="filterByBatch(row.id)">查线索</el-button>
                  <el-button
                    v-if="row.exceptions.length"
                    size="small"
                    type="primary"
                    plain
                    @click="openBatchExceptions(row)"
                  >
                    异常({{ row.pending }})
                  </el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </section>

    <!-- ==================== 线索详情抽屉（8 组标准字段 + 来源扩展） ==================== -->
    <el-drawer v-model="detailVisible" :title="detailTitle" size="640px" destroy-on-close>
      <template v-if="currentLead">
        <div v-if="currentLead.pending" class="alert-box alert-danger">
          <strong>待核原因：</strong>{{ currentLead.pending }}
        </div>
        <div v-if="currentLead.soldWarning" class="alert-box alert-warn">
          <strong>业务提示：</strong>来源已标记「车已卖」，联系前请先核实人车关系。
        </div>

        <!-- 在线跟进与转派（Demo 先行设计交互，P1 接入自动流转与提醒规则） -->
        <div class="follow-panel">
          <div class="follow-panel-head">
            <h3>在线跟进与转派</h3>
            <div class="follow-panel-tabs">
              <button
                type="button"
                class="fp-tab"
                :class="{ active: followTab === 'follow' }"
                @click="followTab = 'follow'"
              >
                记录跟进
              </button>
              <button
                type="button"
                class="fp-tab"
                :class="{ active: followTab === 'reassign' }"
                @click="followTab = 'reassign'"
              >
                派单 / 转派
              </button>
            </div>
          </div>

          <div v-if="followTab === 'follow'" class="follow-form">
            <div class="follow-form-row">
              <el-select v-model="followForm.feedbackType" placeholder="客户反馈分类" size="small" style="width: 150px">
                <el-option v-for="ft in dict.enabledOptions('solicitation-feedback')" :key="ft" :label="ft" :value="ft" />
              </el-select>
              <el-date-picker
                v-model="followForm.nextFollowAt"
                type="datetime"
                size="small"
                value-format="YYYY-MM-DD HH:mm"
                placeholder="下次跟进时间（选填）"
                style="width: 196px"
              />
            </div>
            <el-input
              v-model.trim="followForm.content"
              type="textarea"
              :rows="2"
              size="small"
              placeholder="输入本次电话/微信跟进情况与客户反馈…"
            />
            <div class="follow-form-actions">
              <el-button type="primary" size="small" :disabled="!followForm.feedbackType || !followForm.content" @click="submitFollow">
                提交跟进
              </el-button>
            </div>
          </div>

          <div v-else class="follow-form">
            <div class="follow-form-row">
              <el-select
                v-model="reassignForm.newOwner"
                filterable
                allow-create
                default-first-option
                size="small"
                placeholder="选择或输入新负责人"
                style="width: 180px"
              >
                <el-option v-for="name in ownerOptions" :key="name" :label="name" :value="name" />
              </el-select>
              <el-input
                v-model.trim="reassignForm.reason"
                size="small"
                placeholder="转派说明（选填）"
                style="flex: 1"
              />
              <el-button type="primary" size="small" :disabled="!reassignForm.newOwner" @click="submitReassign">
                确认转派
              </el-button>
            </div>
          </div>

          <div v-if="currentLead.crmFollowLogs?.length" class="follow-log-list">
            <div v-for="log in currentLead.crmFollowLogs" :key="log.id" class="follow-log-item">
              <div class="follow-log-meta">
                <span class="follow-log-tag" :class="log.type">{{ log.feedbackType }}</span>
                <strong>{{ log.operator }}</strong>
                <span class="subtle">{{ log.time }}</span>
                <span v-if="log.nextFollowAt" class="subtle">· 下次跟进：{{ log.nextFollowAt }}</span>
              </div>
              <div class="follow-log-text">{{ log.content }}</div>
            </div>
          </div>
        </div>

        <div v-for="grp in detailGroups" :key="grp.title" class="detail-group">
          <div class="detail-group-head">
            <h3>{{ grp.title }}</h3>
            <span v-if="grp.note" class="subtle">{{ grp.note }}</span>
          </div>

          <!-- 截图来源原图预览 -->
          <div v-if="grp.title === '7. 来源与批次' && currentLead.screenshotFile" class="detail-scr-box">
            <img
              :src="currentLead.screenshotFile"
              alt="招揽原图"
              class="detail-scr-thumb"
              @click="previewImageUrl = currentLead.screenshotFile"
            />
            <span class="subtle">点击缩略图查看原图</span>
          </div>

          <dl class="detail-dl">
            <div v-for="[k, v] in grp.rows" :key="k" class="detail-row">
              <dt>{{ k }}</dt>
              <dd>{{ v }}</dd>
            </div>
          </dl>

          <!-- 极氪保养项目子表 -->
          <div v-if="grp.title === '4. 维修与保养' && currentLead.maintenanceItems.length" class="sub-table-wrap">
            <div class="sub-title">保养项目明细（{{ currentLead.maintenanceItems.length }} 项 · 同属本条线索，不拆任务）</div>
            <el-table :data="currentLead.maintenanceItems" size="small" border class="sol-table">
              <el-table-column prop="code" label="编码" width="90" />
              <el-table-column prop="name" label="项目名称" width="120" show-overflow-tooltip />
              <el-table-column prop="status" label="状态" width="66" />
              <el-table-column prop="nextTime" label="下次时间" width="102" />
              <el-table-column label="下次里程" width="84" align="right">
                <template #default="{ row }">{{ row.nextKm ?? '' }}</template>
              </el-table-column>
              <el-table-column prop="detail" label="说明" min-width="140" show-overflow-tooltip />
            </el-table>
          </div>

          <!-- 路虎通话明细子表 -->
          <div v-if="grp.title === '8. 来源扩展字段' && currentLead.callLogs.length" class="sub-table-wrap">
            <div class="sub-title">来源拨打通话明细（第 1–3 次）</div>
            <el-table :data="currentLead.callLogs" size="small" border class="sol-table">
              <el-table-column label="次序" width="76">
                <template #default="{ row }">第 {{ row.seq }} 次</template>
              </el-table-column>
              <el-table-column prop="dialAt" label="拨打时间" min-width="150" />
              <el-table-column label="通话时长" width="100" align="right">
                <template #default="{ row }">{{ row.durationSec }} 秒</template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </template>
    </el-drawer>

    <!-- ==================== 统一 v0.2 模板导入弹窗（同维修原表导入流程） ==================== -->
    <el-dialog v-model="importVisible" title="导入招揽线索" width="920px" @closed="resetImportState">
      <el-form label-width="84px">
        <el-form-item label="标准模板">
          <div class="inline">
            <span class="subtle">招揽线索导入模板 v0.2</span>
            <button type="button" class="text-action" @click="downloadTemplate">下载模板</button>
          </div>
        </el-form-item>
        <el-form-item label="所属门店">
          <el-select v-model="importForm.storeId" placeholder="请选择门店" style="width: 100%">
            <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="`${s.name}（${s.brandName}）`" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="原表文件">
          <el-upload
            v-model:file-list="importFileList"
            class="import-upload"
            drag
            :auto-upload="false"
            :limit="1"
            accept=".csv,.xlsx,.xls"
            :on-change="onImportFileChange"
            :on-remove="onImportFileRemove"
          >
            <el-icon class="upload-icon"><UploadFilled /></el-icon>
            <div class="upload-text">将原表拖到此处，或 <em>点击选择文件</em></div>
            <template #tip>
              <div class="upload-tip">支持 .xlsx / .xls / .csv，上传后自动识别表头并匹配字段（建议使用按 v0.2 模板导出的文件）</div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>

      <div v-if="importValidated" class="validate-box">
        <div class="matched-bar">
          <span class="subtle">统一招揽模板 v0.2</span>
          <span class="subtle">· 已匹配 {{ importValidated.matchedFields }} / 77 列</span>
          <span class="subtle">· {{ importValidated.fileName }}</span>
        </div>
        <div class="stat-tiles">
          <div><span>总行数</span><strong>{{ importValidated.total }}</strong></div>
          <div><span>新增入库</span><strong class="ok">{{ importValidated.added }}</strong></div>
          <div><span>更新入库</span><strong class="ok">{{ importValidated.updated }}</strong></div>
          <div><span>重复跳过</span><strong>{{ importValidated.dup }}</strong></div>
          <div><span>异常待核</span><strong class="num-wait">{{ importValidated.pending }}</strong></div>
        </div>
        <el-table
          v-if="importValidated.exceptions.length"
          :data="importValidated.exceptions"
          size="small"
          border
          max-height="220"
          class="exception-table"
        >
          <el-table-column prop="row" label="行号" width="64" />
          <el-table-column label="VIN" min-width="168" show-overflow-tooltip>
            <template #default="{ row }">{{ row.vin || '—' }}</template>
          </el-table-column>
          <el-table-column label="车牌号" width="108">
            <template #default="{ row }">{{ row.plate || '—' }}</template>
          </el-table-column>
          <el-table-column prop="field" label="字段" width="120" />
          <el-table-column prop="reason" label="异常说明" min-width="180" />
        </el-table>
      </div>

      <template #footer>
        <el-button @click="importVisible = false">取消</el-button>
        <el-button v-if="!importValidated" type="primary" :disabled="!canValidateImport" @click="runImportValidate">
          开始校验
        </el-button>
        <el-button v-else type="primary" @click="confirmImport">
          确认入库（{{ importValidated.records.length }} 条）
        </el-button>
      </template>
    </el-dialog>

    <!-- ==================== 截图上传弹窗 ==================== -->
    <el-dialog v-model="scrUploadVisible" title="上传招揽截图（支持粘贴 / 拖拽 / 多张）" width="640px" destroy-on-close>
      <el-form label-width="84px">
        <el-form-item label="所属门店" required>
          <el-select v-model="scrUploadForm.storeId" style="width: 100%">
            <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="`${s.name}（${s.brandName}）`" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="来源系统" required>
          <el-select v-model="scrUploadForm.sourceSystem" filterable allow-create style="width: 100%">
            <el-option label="方程豹 精诚智慧营销平台" value="方程豹 精诚智慧营销平台" />
            <el-option label="腾势 精诚智慧营销平台" value="腾势 精诚智慧营销平台" />
          </el-select>
        </el-form-item>
        <el-form-item label="截图类型" required>
          <el-radio-group v-model="scrUploadForm.captureType">
            <el-radio value="列表截图">列表截图（批量采集，截断/脱敏项标待核）</el-radio>
            <el-radio value="详情截图">详情截图（补全 17 位 VIN 与完整信息）</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="截图内容" required>
          <div
            class="scr-dropzone"
            :class="{ 'is-dragover': scrDragOver, 'is-compact': scrUploadForm.files.length > 0 }"
            @click="triggerScrFileInput"
            @dragover.prevent="scrDragOver = true"
            @dragleave.prevent="scrDragOver = false"
            @drop.prevent="onScrDrop"
          >
            <input
              ref="scrFileInputRef"
              type="file"
              accept="image/*"
              multiple
              class="scr-hidden-input"
              @change="onScrFilesChange"
            />
            <el-icon class="upload-icon"><UploadFilled /></el-icon>
            <div class="upload-text">
              直接按 <kbd>Ctrl + V</kbd> 粘贴截图，或拖到此处 / <em>点击选择文件</em>
            </div>
            <div v-if="!scrUploadForm.files.length" class="upload-tip">支持连续粘贴或一次选择多张 PNG / JPG 截图</div>
          </div>

          <div v-if="scrUploadForm.files.length" class="scr-thumb-section">
            <div class="scr-thumb-bar">
              <span class="subtle">已添加 {{ scrUploadForm.files.length }} 张截图（可继续按 Ctrl+V 追加）</span>
              <button type="button" class="text-action" @click="clearScrFiles">清空</button>
            </div>
            <div class="scr-thumb-grid">
              <div v-for="(f, idx) in scrUploadForm.files" :key="`${f.name}-${idx}`" class="scr-thumb-item">
                <img :src="f.url" :alt="f.name" @click="openImgPreview(f.url, f.name)" />
                <div class="scr-thumb-meta">
                  <span class="scr-thumb-name" :title="f.name">{{ f.name }}</span>
                  <button type="button" class="scr-thumb-del" title="移除" @click="removeScrFile(idx)">×</button>
                </div>
              </div>
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="scrUploadVisible = false">取消</el-button>
        <el-button type="primary" :disabled="!scrUploadForm.files.length" @click="submitScreenshotUpload">
          进入截图核对台（{{ scrUploadForm.files.length }} 张）
        </el-button>
      </template>
    </el-dialog>

    <!-- ==================== 批次异常核对弹窗 ==================== -->
    <el-dialog v-model="excVisible" :title="`批次异常核对 · ${activeExcBatch?.id || ''}`" width="760px" destroy-on-close>
      <p class="subtle" style="margin: 0 0 12px">
        可定位线索的异常（如 VIN 截断、未知品牌编码、缺联系方式）支持在线补填，补填后线索即时生效；原表结构问题可更正模板后重导。
      </p>
      <el-table :data="activeExcBatch?.exceptions ?? []" size="small" border class="sol-table">
        <el-table-column prop="row" label="行号" width="60" />
        <el-table-column prop="leadId" label="线索编号" width="126" />
        <el-table-column prop="vin" label="VIN" width="160" />
        <el-table-column prop="field" label="异常字段" width="110" />
        <el-table-column prop="reason" label="异常说明" min-width="200" show-overflow-tooltip />
        <el-table-column label="处理" width="108" align="right">
          <template #default="{ row, $index }">
            <span v-if="row.fixedValue" class="subtle">已补填</span>
            <button v-else-if="row.fieldKey && canTableImport" class="text-action" @click="openFixPrompt($index, row)">
              在线补填
            </button>
            <span v-else class="subtle">改表重导 / 保留</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>

    <!-- ==================== 原图放大预览弹窗 ==================== -->
    <el-dialog v-model="previewVisible" title="截图原图预览" width="90%" top="4vh">
      <div class="preview-img-wrap">
        <img v-if="previewImageUrl" :src="previewImageUrl" alt="原图大图" class="preview-img" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, type UploadFile, type UploadFiles } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { useSolicitationStore } from '@/stores/solicitation'
import { useDictStore } from '@/stores/dict'
import { STORES } from '@/mock/orgData'
import {
  SOLICITATION_TEMPLATE_HEADERS,
  isMaskedPhone,
  isValidVin,
  type ScreenshotCaptureType,
  type ScreenshotVerifyRow,
  type SolicitationBatch,
  type SolicitationException,
  type SolicitationLead
} from '@/mock/solicitation'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const solStore = useSolicitationStore()
const dict = useDictStore()

const activeTab = ref<'leads' | 'screenshot' | 'batches'>('leads')

// 权限：原表导入与截图录入分开判断（功能清单 R13）
const canTableImport = computed(() => auth.canImportModule('/solicitation'))
const canScreenshot = computed(() => auth.canImportModule('/solicitation') || auth.currentRole.code === 'SOLICITATION_SPECIALIST')

const authorizedStoreIds = computed(() => new Set(auth.authorizedStores.map((s) => s.id)))

const scopedLeads = computed(() =>
  solStore.leads.filter((l) => authorizedStoreIds.value.has(l.storeId))
)
const scopedBatches = computed(() =>
  solStore.batches.filter((b) => authorizedStoreIds.value.has(b.storeId))
)
const scopedScreenshotBatches = computed(() =>
  solStore.screenshotBatches.filter((b) => authorizedStoreIds.value.has(b.storeId))
)

// KPI
const tableLeadCount = computed(() => scopedLeads.value.filter((l) => l.collectMode === '原表导入').length)
const screenshotLeadCount = computed(() => scopedLeads.value.filter((l) => l.collectMode === '截图识别').length)
const pendingLeadCount = computed(() => scopedLeads.value.filter((l) => Boolean(l.pending)).length)
const returnedLeadCount = computed(() => scopedLeads.value.filter((l) => l.returned === '是').length)
const unconfirmedScreenshotRows = computed(() =>
  scopedScreenshotBatches.value.reduce(
    (sum, b) => sum + b.rows.filter((r) => r.verifyStatus !== '已确认').length,
    0
  )
)

// 筛选与分页
const keyword = ref('')
const storeFilter = ref('')
const modeFilter = ref('')
const categoryFilter = ref('')
const sourceFilter = ref('')
const batchFilter = ref('')
const pendingOnly = ref(false)
const page = ref(1)
const pageSize = ref(10)

const categoryOptions = computed(() => {
  const set = new Set<string>(dict.enabledOptions('solicitation-category'))
  scopedLeads.value.forEach((l) => { if (l.category) set.add(l.category) })
  return [...set]
})
const sourceOptions = computed(() =>
  [...new Set(scopedLeads.value.map((l) => l.sourceSystem).filter(Boolean))]
)

const filteredLeads = computed(() => {
  const q = keyword.value.toUpperCase()
  return scopedLeads.value.filter((l) => {
    if (storeFilter.value && l.storeId !== storeFilter.value) return false
    if (modeFilter.value && l.collectMode !== modeFilter.value) return false
    if (categoryFilter.value && l.category !== categoryFilter.value) return false
    if (sourceFilter.value && l.sourceSystem !== sourceFilter.value) return false
    if (batchFilter.value && l.batchId !== batchFilter.value) return false
    if (pendingOnly.value && !l.pending) return false
    if (q) {
      const hay = [
        l.id, l.leadRef, l.opportunityRef, l.campaignRef, l.campaignName,
        l.vin, l.plate, l.vehicleBrand, l.series, l.model,
        l.customerName, l.ownerName, l.senderName,
        l.contactMobile, l.ownerMobile, l.ownerTel, l.senderMobile,
        l.currentOwner, l.assigneeRaw, l.tags.join(' ')
      ].join(' ').toUpperCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

watch([keyword, storeFilter, modeFilter, categoryFilter, sourceFilter, batchFilter, pendingOnly], () => {
  page.value = 1
})

const pagedLeads = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredLeads.value.slice(start, start + pageSize.value)
})

function resetFilters() {
  keyword.value = ''
  storeFilter.value = ''
  modeFilter.value = ''
  categoryFilter.value = ''
  sourceFilter.value = ''
  batchFilter.value = ''
  pendingOnly.value = false
}

function storeName(storeId: string) {
  return STORES.find((s) => s.id === storeId)?.name || storeId
}

function displayPhone(p: string) {
  if (!p) return ''
  if (isMaskedPhone(p)) return p
  return auth.formatPhone(p)
}

function goVehicle(row: SolicitationLead) {
  const q = isValidVin(row.vin) ? row.vin : row.plate
  if (q) router.push({ path: '/customer', query: { q } })
}

function filterByBatch(batchId: string) {
  resetFilters()
  batchFilter.value = batchId
  activeTab.value = 'leads'
}

// ==================== 详情抽屉 ====================
const detailVisible = ref(false)
const currentLead = ref<SolicitationLead | null>(null)
const detailTitle = computed(() =>
  currentLead.value
    ? `招揽线索详情 · ${currentLead.value.leadRef || currentLead.value.id}`
    : '招揽线索详情'
)

const followTab = ref<'follow' | 'reassign'>('follow')
const followForm = ref({ feedbackType: '', content: '', nextFollowAt: '' })
const reassignForm = ref({ newOwner: '', reason: '' })

const ownerOptions = computed(() =>
  [...new Set(scopedLeads.value.map((l) => l.currentOwner || l.assigneeRaw).filter(Boolean))]
)

function openDetail(lead: SolicitationLead) {
  currentLead.value = lead
  followTab.value = 'follow'
  followForm.value = { feedbackType: '', content: '', nextFollowAt: '' }
  reassignForm.value = { newOwner: '', reason: '' }
  detailVisible.value = true
}

function openFollow(lead: SolicitationLead) {
  openDetail(lead)
}

function submitFollow() {
  if (!currentLead.value || !followForm.value.feedbackType || !followForm.value.content) return
  solStore.addFollowLog({
    leadId: currentLead.value.id,
    operator: auth.userName,
    feedbackType: followForm.value.feedbackType,
    content: followForm.value.content,
    nextFollowAt: followForm.value.nextFollowAt
  })
  followForm.value = { feedbackType: '', content: '', nextFollowAt: '' }
  ElMessage.success('已记录本次跟进并更新线索状态')
}

function submitReassign() {
  if (!currentLead.value || !reassignForm.value.newOwner) return
  solStore.reassignLead({
    leadId: currentLead.value.id,
    newOwner: reassignForm.value.newOwner,
    operator: auth.userName,
    reason: reassignForm.value.reason
  })
  reassignForm.value = { newOwner: '', reason: '' }
  ElMessage.success('已转派负责人')
}

const detailGroups = computed(() => {
  const l = currentLead.value
  if (!l) return []
  const phoneLabel = (p: string) => {
    if (!p) return ''
    return isMaskedPhone(p) ? `${p}（来源已脱敏，不可拨号）` : auth.formatPhone(p)
  }

  const g1: [string, string][] = [
    ['所属门店', storeName(l.storeId)],
    ['来源系统', l.sourceSystem],
    ['采集方式', l.collectMode],
    ['导入批次', l.batchId]
  ]
  if (l.collectMode === '截图识别') {
    g1.push(
      ['识别核对状态', l.verifyStatus || ''],
      ['截图上传人', l.uploadedBy || ''],
      ['截图上传时间', l.uploadedAt || '']
    )
  }

  const groups: { title: string; note?: string; rows: [string, string][] }[] = [
    {
      title: '1. 线索与活动',
      rows: [
        ['招揽主分类', l.category],
        ['招揽标签', l.tags.join('、')],
        ['来源线索ID', l.leadRef],
        ['来源商机ID', l.opportunityRef],
        ['活动编号', l.campaignRef],
        ['活动名称', l.campaignName],
        ['场景名称', l.scene],
        ['原始线索来源', l.origin],
        ['来源创建时间', l.sourceCreatedAt],
        ['线索有效期至', l.expiresAt],
        ['是否考核', l.assessed]
      ]
    },
    {
      title: '2. 车辆与客户',
      rows: [
        ['车牌号', l.plate],
        ['车辆品牌', l.vehicleBrand],
        ['车系', l.series],
        ['车型', l.model],
        ['VIN 车架号', l.vin],
        ['客户姓名', l.customerName],
        ['车主姓名', l.ownerName],
        ['车主手机', phoneLabel(l.ownerMobile)],
        ['车主电话', phoneLabel(l.ownerTel)],
        ['送修人姓名', l.senderName],
        ['送修人手机', phoneLabel(l.senderMobile)],
        ['联系人手机', phoneLabel(l.contactMobile)]
      ]
    },
    {
      title: '3. 维修与保养',
      rows: [
        ['上次保养时间', l.lastServiceAt],
        ['上次保养里程', l.lastServiceKm !== null ? `${l.lastServiceKm} km` : '']
      ]
    },
    {
      title: '4. 来源分配',
      rows: [
        ['当前负责人', l.currentOwner],
        ['原表负责人员', l.assigneeRaw],
        ['厂家跟进人编码', l.assigneeRef],
        ['首分门店', l.initialStore],
        ['首分门店编码', l.initialStoreCode],
        ['跟进门店', l.followStore],
        ['跟进门店编码', l.followStoreCode],
        ['执行经销商', l.dealer]
      ]
    },
    {
      title: '5. 历史跟进（来源只读）',
      rows: [
        ['来源任务状态', l.rawStatus],
        ['最近跟进时间', l.lastFollowAt],
        ['跟进次数', l.followCount !== null ? String(l.followCount) : ''],
        ['下次跟进时间', l.nextFollowAt],
        ['客户反馈分类', l.feedbackType],
        ['客户反馈', l.feedback],
        ['跟进备注', l.followNote],
        ['厂家邀约结果', l.inviteRaw],
        ['沟通成功类型', l.contactType],
        ['拒绝原因', l.rejectReason],
        ['联系失败原因', l.failureReason]
      ]
    },
    {
      title: '6. 来源回店信息（来源只读）',
      rows: [
        ['是否回厂', l.returned],
        ['是否回本店', l.localReturn],
        ['未到店原因', l.noShowReason],
        ['月表开单时间', l.sourceOpenedAt]
      ]
    },
    { title: '7. 来源与批次', rows: g1 }
  ]

  if (l.extraFields.length || l.callLogs.length) {
    groups.push({
      title: '8. 来源扩展字段',
      rows: l.extraFields.map((e) => [e.label, e.value])
    })
  }
  return groups
})

// ==================== 下载模板 & 统一模板导出 ====================
function downloadTemplate() {
  const link = document.createElement('a')
  link.href = '/templates/成达汽车CRM_招揽线索导入模板_v0.2.xlsx'
  link.download = '招揽线索导入模板_v0.2.xlsx'
  link.click()
}

// ==================== 统一模板导入（参考维修原表导入：选文件 → 开始校验 → 确认入库） ====================
const importVisible = ref(false)
const UNIFIED_TEMPLATE_SOURCE = '统一招揽模板 v0.2'
const importForm = ref({ storeId: '' })
const importFileList = ref<UploadFiles>([])
const importRawFile = ref<File | null>(null)
const importFileName = ref('')
const canValidateImport = computed(() => !!(importForm.value.storeId && importRawFile.value))

const importValidated = ref<{
  fileName: string
  matchedFields: number
  total: number
  added: number
  updated: number
  dup: number
  pending: number
  exceptions: { row: number; vin: string; plate: string; field: string; reason: string }[]
  records: Partial<SolicitationLead>[]
} | null>(null)

watch(
  () => [importForm.value.storeId, importRawFile.value],
  () => {
    importValidated.value = null
  }
)

function resetImportState() {
  importForm.value.storeId = ''
  importFileList.value = []
  importRawFile.value = null
  importFileName.value = ''
  importValidated.value = null
}

function openImportDialog() {
  resetImportState()
  importVisible.value = true
}

function onImportFileChange(file: UploadFile, files: UploadFiles) {
  importFileList.value = files.slice(-1)
  importRawFile.value = file.raw ?? null
  importFileName.value = file.name
}

function onImportFileRemove() {
  importFileList.value = []
  importRawFile.value = null
  importFileName.value = ''
}

function parseCsvLine(line: string): string[] {
  const out: string[] = []
  let cur = ''
  let inQ = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (inQ) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"'
        i++
      } else if (ch === '"') {
        inQ = false
      } else {
        cur += ch
      }
    } else if (ch === '"') {
      inQ = true
    } else if (ch === ',') {
      out.push(cur.trim())
      cur = ''
    } else {
      cur += ch
    }
  }
  out.push(cur.trim())
  return out
}

function readFileText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(reader.error)
    reader.readAsText(file, 'utf-8')
  })
}

async function runImportValidate() {
  const file = importRawFile.value
  if (!file || !canValidateImport.value) return

  if (!file.name.toLowerCase().endsWith('.csv')) {
    ElMessage.info('纯前端演示环境目前只解析 CSV；Excel(.xlsx) 上线后由后端按同一套 77 列规则解析。请先使用「下载模板」获取 v0.2 标准模板填写后另存为 CSV 再测试校验。')
    return
  }

  const text = (await readFileText(file)).replace(/^\uFEFF/, '')
  const lines = text.split(/\r?\n/).filter((l) => l.trim())
  if (lines.length < 2) {
    ElMessage.warning('文件中未识别到数据行')
    return
  }

  const hdr = parseCsvLine(lines[0])
  const idx = (name: string) => hdr.indexOf(name)
  const records: Partial<SolicitationLead>[] = []

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i])
    const get = (name: string) => {
      const j = idx(name)
      return j >= 0 && j < cols.length ? cols[j] : ''
    }
    const vin = get('VIN').toUpperCase()
    records.push({
      leadRef: get('来源线索ID'),
      opportunityRef: get('来源商机ID'),
      campaignRef: get('活动编号'),
      campaignName: get('活动名称'),
      scene: get('场景名称'),
      origin: get('原始线索来源'),
      sourceCreatedAt: get('来源创建时间'),
      expiresAt: get('线索有效期至'),
      assessed: get('是否考核'),
      category: get('招揽主分类') || '待分类',
      tags: get('招揽标签').split(/[、,，]/).map((s) => s.trim()).filter(Boolean),
      vin,
      vehicleBrand: get('车辆品牌'),
      series: get('车系'),
      model: get('车型'),
      plate: get('车牌号'),
      customerName: get('客户姓名'),
      ownerName: get('车主姓名'),
      senderName: get('送修人姓名'),
      contactMobile: get('联系人手机'),
      ownerMobile: get('车主手机'),
      ownerTel: get('车主电话'),
      senderMobile: get('送修人手机'),
      lastServiceAt: get('上次保养时间'),
      initialStore: get('首分门店'),
      initialStoreCode: get('首分门店编码'),
      followStore: get('跟进门店'),
      followStoreCode: get('跟进门店编码'),
      dealer: get('执行经销商'),
      assigneeRaw: get('原表负责人员'),
      assigneeRef: get('厂家跟进人编码'),
      rawStatus: get('来源任务状态'),
      lastFollowAt: get('最近跟进时间'),
      nextFollowAt: get('下次跟进时间'),
      feedback: get('客户反馈'),
      feedbackType: get('客户反馈分类'),
      followNote: get('跟进备注'),
      inviteRaw: get('厂家邀约结果'),
      contactType: get('沟通成功类型'),
      rejectReason: get('拒绝原因'),
      failureReason: get('联系失败原因'),
      returned: get('是否回厂'),
      localReturn: get('是否回本店'),
      noShowReason: get('未到店原因'),
      sourceOpenedAt: get('月表开单时间')
    })
  }

  // 干跑校验：与正式入库同一套去重/待核规则，但不写入台账
  const preview = solStore.importTemplateLeads({
    file: file.name,
    storeId: importForm.value.storeId,
    sourceSystem: UNIFIED_TEMPLATE_SOURCE,
    operator: auth.userName,
    records,
    dryRun: true
  })

  importValidated.value = {
    fileName: file.name,
    matchedFields: hdr.filter((h) => SOLICITATION_TEMPLATE_HEADERS.includes(h)).length,
    total: preview.total,
    added: preview.inserted,
    updated: preview.updated,
    dup: preview.dup,
    pending: preview.pending,
    exceptions: preview.exceptions.map((e) => ({
      row: e.row,
      vin: e.vin,
      plate: e.plate,
      field: e.field,
      reason: e.reason
    })),
    records
  }
}

function confirmImport() {
  const v = importValidated.value
  if (!v) return
  const batch = solStore.importTemplateLeads({
    file: v.fileName,
    storeId: importForm.value.storeId,
    sourceSystem: UNIFIED_TEMPLATE_SOURCE,
    operator: auth.userName,
    records: v.records
  })
  importVisible.value = false
  activeTab.value = 'batches'
  ElMessage.success(
    `导入完成：新增 ${batch.inserted} 条，更新 ${batch.updated} 条，重复跳过 ${batch.dup} 条，待核 ${batch.pending} 条`
  )
}

// ==================== 截图核对台 ====================
const activeScrBatchId = ref(solStore.screenshotBatches[0]?.id || '')
const activeImageIndex = ref(0)

const activeScrBatch = computed(() =>
  scopedScreenshotBatches.value.find((b) => b.id === activeScrBatchId.value) ||
  scopedScreenshotBatches.value[0] ||
  null
)

watch(scopedScreenshotBatches, (list) => {
  if (list.length && !list.some((b) => b.id === activeScrBatchId.value)) {
    activeScrBatchId.value = list[0].id
  }
})

watch(activeScrBatchId, () => {
  activeImageIndex.value = 0
})

const activeScrImage = computed(() =>
  activeScrBatch.value?.images[activeImageIndex.value] || activeScrBatch.value?.images[0] || null
)

const pendingRowsInActiveBatch = computed(() =>
  (activeScrBatch.value?.rows || []).filter((r) => r.verifyStatus !== '已确认')
)

function refreshIssues(row: ScreenshotVerifyRow) {
  row.issues = solStore.evaluateScreenshotRowIssues(row)
}

function markRowSupplement(row: ScreenshotVerifyRow) {
  row.verifyStatus = '待补充'
  refreshIssues(row)
  ElMessage.info('已标记为「待补充」，暂不录入正式名单')
}

function confirmSingleRow(row: ScreenshotVerifyRow) {
  if (!activeScrBatch.value) return
  if (!row.vin && !row.plate && !row.customerName && !row.ownerName) {
    ElMessage.warning('请至少填写 VIN、车牌或客户/车主姓名后再确认录入')
    return
  }
  const res = solStore.confirmScreenshotRows(activeScrBatch.value.id, [row.rowId], auth.userName)
  ElMessage.success(
    res.pendingCount
      ? `已确认录入 ${res.created} 条（其中 ${res.pendingCount} 条因 VIN 不完整或脱敏号码标记为待核）`
      : `已确认录入 ${res.created} 条到正式招揽名单`
  )
}

function confirmAllInBatch() {
  if (!activeScrBatch.value || !pendingRowsInActiveBatch.value.length) return
  const validIds = pendingRowsInActiveBatch.value
    .filter((r) => r.vin || r.plate || r.customerName || r.ownerName)
    .map((r) => r.rowId)
  if (!validIds.length) {
    ElMessage.warning('请先对照左侧原图填写识别内容后再确认录入')
    return
  }
  const res = solStore.confirmScreenshotRows(activeScrBatch.value.id, validIds, auth.userName)
  ElMessage.success(
    `已批量确认录入 ${res.created} 条正式线索（待核 ${res.pendingCount} 条），已同步写入「线索查询」和「导入批次」`
  )
}

function addManualRow() {
  if (!activeScrBatch.value) return
  solStore.addRowToScreenshotBatch(activeScrBatch.value.id, activeImageIndex.value)
}

// 截图上传弹窗
const scrUploadVisible = ref(false)
const scrUploadForm = ref<{
  storeId: string
  sourceSystem: string
  captureType: ScreenshotCaptureType
  files: { name: string; url: string }[]
}>({
  storeId: 's-15',
  sourceSystem: '方程豹 精诚智慧营销平台',
  captureType: '列表截图',
  files: []
})

function openScreenshotUpload() {
  const defaultStore = auth.authorizedStores.find((s) => s.id === 's-15') || auth.authorizedStores[0]
  scrUploadForm.value = {
    storeId: defaultStore?.id || 's-15',
    sourceSystem: defaultStore?.brandName === '腾势' ? '腾势 精诚智慧营销平台' : '方程豹 精诚智慧营销平台',
    captureType: '列表截图',
    files: []
  }
  scrUploadVisible.value = true
}

const scrFileInputRef = ref<HTMLInputElement | null>(null)
const scrDragOver = ref(false)

function appendScrImageFiles(files: File[], sourceLabel?: string) {
  const images = files.filter((f) => f.type.startsWith('image/'))
  if (!images.length) return 0
  const baseIdx = scrUploadForm.value.files.length
  const added = images.map((f, i) => {
    const ext = f.type.split('/')[1]?.replace('jpeg', 'jpg') || 'png'
    const name = f.name && f.name !== 'image.png'
      ? f.name
      : `粘贴截图_${baseIdx + i + 1}.${ext}`
    return { name, url: URL.createObjectURL(f) }
  })
  scrUploadForm.value.files.push(...added)
  if (sourceLabel) ElMessage.success(`${sourceLabel} ${added.length} 张截图`)
  return added.length
}

function triggerScrFileInput() {
  scrFileInputRef.value?.click()
}

function onScrFilesChange(e: Event) {
  const input = e.target as HTMLInputElement
  const list = Array.from(input.files || [])
  appendScrImageFiles(list)
  input.value = ''
}

function onScrDrop(e: DragEvent) {
  scrDragOver.value = false
  const list = Array.from(e.dataTransfer?.files || [])
  if (!appendScrImageFiles(list, '已拖入')) {
    ElMessage.warning('请拖入图片格式文件（PNG / JPG）')
  }
}

function onWindowPaste(e: ClipboardEvent) {
  if (!scrUploadVisible.value) return
  const items = Array.from(e.clipboardData?.items || [])
  const imageFiles: File[] = []
  for (const item of items) {
    if (item.type.startsWith('image/')) {
      const f = item.getAsFile()
      if (f) imageFiles.push(f)
    }
  }
  if (imageFiles.length) {
    e.preventDefault()
    appendScrImageFiles(imageFiles, '已粘贴')
  }
}

function removeScrFile(idx: number) {
  scrUploadForm.value.files.splice(idx, 1)
}

function clearScrFiles() {
  scrUploadForm.value.files = []
}

watch(scrUploadVisible, (visible) => {
  if (visible) {
    window.addEventListener('paste', onWindowPaste)
  } else {
    window.removeEventListener('paste', onWindowPaste)
    scrDragOver.value = false
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('paste', onWindowPaste)
})

function submitScreenshotUpload() {
  if (!scrUploadForm.value.files.length) return
  const batch = solStore.createScreenshotBatch({
    storeId: scrUploadForm.value.storeId,
    sourceSystem: scrUploadForm.value.sourceSystem,
    captureType: scrUploadForm.value.captureType,
    uploadedBy: auth.userName,
    images: scrUploadForm.value.files.map((f) => ({
      name: f.name,
      url: f.url,
      captureType: scrUploadForm.value.captureType
    }))
  })
  scrUploadVisible.value = false
  activeScrBatchId.value = batch.id
  activeTab.value = 'screenshot'
  ElMessage.success(`已上传 ${batch.images.length} 张截图，请对照原图核对并确认录入`)
}

// ==================== 批次异常弹窗 ====================
const excVisible = ref(false)
const activeExcBatch = ref<SolicitationBatch | null>(null)

function openBatchExceptions(batch: SolicitationBatch) {
  activeExcBatch.value = batch
  excVisible.value = true
}

async function openFixPrompt(excIdx: number, exc: SolicitationException) {
  if (!activeExcBatch.value || !exc.fieldKey) return
  const hints: Record<string, string> = {
    vin: '请输入 17 位标准 VIN（大写，不含 I/O/Q）',
    vehicleBrand: '请输入核实后的车辆品牌（如 长安福特）',
    contactMobile: '请输入 11 位核实后的联系电话'
  }
  try {
    const { value } = await ElMessageBox.prompt(hints[exc.fieldKey], `在线补填 · ${exc.field}`, {
      confirmButtonText: '保存生效',
      cancelButtonText: '取消',
      inputValidator: (v) => {
        const s = (v || '').trim()
        if (!s) return '不能为空'
        if (exc.fieldKey === 'vin' && !isValidVin(s)) return 'VIN 须为 17 位且不含 I、O、Q'
        if (exc.fieldKey === 'contactMobile' && !/^1\d{10}$/.test(s)) return '请输入 11 位手机号'
        return true
      }
    })
    solStore.fixException(activeExcBatch.value.id, excIdx, value)
    ElMessage.success('补填成功，线索状态已即时更新')
  } catch {
    // 取消
  }
}

// ==================== 原图大图预览 ====================
const previewImageUrl = ref<string | null>(null)
const previewVisible = computed({
  get: () => Boolean(previewImageUrl.value),
  set: (v) => { if (!v) previewImageUrl.value = null }
})

function applyWorkbenchQuery() {
  const tab = typeof route.query.tab === 'string' ? route.query.tab : ''
  if (tab === 'batches' || tab === 'screenshot' || tab === 'leads') activeTab.value = tab
  const id = typeof route.query.id === 'string' ? route.query.id : ''
  if (!id) return
  const lead = solStore.leads.find((item) => item.id === id)
  if (lead) openDetail(lead)
}

onMounted(applyWorkbenchQuery)
watch(() => [route.query.id, route.query.tab], applyWorkbenchQuery)
</script>

<style scoped>
.header-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.kpi-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 14px;
}

.kpi-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.kpi-label {
  font-size: 12px;
  color: #6b7280;
}

.kpi-value {
  font-size: 24px;
  line-height: 1.2;
  color: #111827;
}

.kpi-sub {
  font-size: 12px;
  color: #9ca3af;
}

.num-warn,
.pending-text {
  color: #dc2626;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.query {
  width: 280px;
}

.sol-table :deep(th .cell),
.sol-table :deep(td .cell) {
  white-space: nowrap;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px 12px;
  border-top: 1px solid #f1f5f9;
  flex-wrap: wrap;
  gap: 12px;
}

/* 截图核对台 */
.scr-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}

.scr-select-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.scr-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.scr-workspace {
  display: grid;
  grid-template-columns: minmax(340px, 44%) 1fr;
  gap: 16px;
  align-items: start;
}

.scr-left,
.scr-right {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 12px;
  background: #fafafa;
}

.scr-panel-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  font-size: 13px;
  color: #111827;
  margin-bottom: 10px;
}

.scr-img-box {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  cursor: zoom-in;
}

.scr-img {
  display: block;
  width: 100%;
  height: auto;
}

.scr-img-caption {
  padding: 6px 10px;
  font-size: 12px;
  color: #6b7280;
  border-top: 1px solid #f3f4f6;
}

.scr-thumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.scr-thumb {
  padding: 4px 10px;
  font-size: 12px;
  border: 1px solid #d1d5db;
  background: #fff;
  border-radius: 6px;
  cursor: pointer;
}

.scr-thumb.active {
  border-color: #2563eb;
  color: #2563eb;
  background: #eff6ff;
}

.scr-tip-box {
  margin-top: 10px;
  padding: 10px 12px;
  background: #fffbeb;
  border: 1px solid #fde68a;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.6;
  color: #78350f;
}

.scr-tip-box p {
  margin: 0 0 4px;
}

.scr-tip-box p:last-child {
  margin-bottom: 0;
}

.verify-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
}

.verify-card.confirmed {
  background: #f8fafc;
  opacity: 0.88;
}

.verify-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}

.status-text {
  font-size: 12px;
  font-weight: 500;
  color: #16a34a;
}

.status-text.pending-text {
  color: #dc2626;
}

.issue-list {
  margin: 0 0 10px;
  padding: 8px 12px 8px 24px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 6px;
  color: #b91c1c;
  font-size: 12px;
  line-height: 1.5;
}

.verify-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 10px;
}

.vf {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.vf label {
  font-size: 11px;
  color: #6b7280;
}

/* 详情抽屉 */
.alert-box {
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13px;
  margin-bottom: 12px;
  line-height: 1.5;
}

.alert-danger {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
}

.alert-warn {
  background: #fffbeb;
  border: 1px solid #fde68a;
  color: #92400e;
}

.detail-group {
  margin-bottom: 18px;
}

.detail-group-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 6px;
  margin-bottom: 8px;
  border-bottom: 1px solid #e5e7eb;
}

.detail-group-head h3 {
  margin: 0;
  font-size: 14px;
  color: #111827;
}

.detail-scr-box {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.detail-scr-thumb {
  width: 140px;
  border-radius: 6px;
  border: 1px solid #d1d5db;
  cursor: zoom-in;
}

.detail-dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 14px;
  margin: 0;
}

.detail-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.detail-row dt {
  font-size: 12px;
  color: #6b7280;
}

.detail-row dd {
  margin: 0;
  font-size: 13px;
  color: #111827;
  word-break: break-all;
  min-height: 18px;
}

.sub-table-wrap {
  margin-top: 12px;
}

.sub-title {
  font-size: 12px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
}

.import-preview-box {
  margin-top: 8px;
  padding: 10px 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.7;
}

.import-upload {
  width: 100%;
}

.upload-icon {
  font-size: 32px;
  color: #2563eb;
  margin: 4px 0;
}

.upload-text {
  font-size: 13px;
  color: #334155;
}

.upload-text em {
  color: #2563eb;
  font-style: normal;
}

.upload-text kbd {
  display: inline-block;
  padding: 1px 6px;
  font-size: 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #1e293b;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
}

.upload-tip {
  font-size: 12px;
  color: #64748b;
  margin-top: 4px;
}

.scr-dropzone {
  width: 100%;
  padding: 14px 16px;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  background: #f8fafc;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s, padding 0.15s;
}

.scr-dropzone.is-compact {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 12px;
}

.scr-dropzone.is-compact .upload-icon {
  font-size: 20px;
  margin: 0;
}

.scr-dropzone:hover,
.scr-dropzone.is-dragover {
  border-color: #2563eb;
  background: #eff6ff;
}

.scr-hidden-input {
  display: none;
}

.scr-thumb-section {
  width: 100%;
  margin-top: 10px;
}

.scr-thumb-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.scr-thumb-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  max-height: 280px;
  overflow-y: auto;
  padding-right: 2px;
}

.scr-thumb-item {
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  overflow: hidden;
  background: #fff;
}

.scr-thumb-item img {
  display: block;
  width: 100%;
  height: 112px;
  object-fit: cover;
  cursor: zoom-in;
}

.scr-thumb-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 4px 6px;
  border-top: 1px solid #f1f5f9;
}

.scr-thumb-name {
  font-size: 11px;
  color: #475569;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.scr-thumb-del {
  border: none;
  background: transparent;
  color: #94a3b8;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
}

.scr-thumb-del:hover {
  color: #dc2626;
}

.follow-panel {
  margin-bottom: 18px;
  padding: 12px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.follow-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.follow-panel-head h3 {
  margin: 0;
  font-size: 13.5px;
  color: #0f172a;
}

.follow-panel-tabs {
  display: flex;
  gap: 6px;
}

.fp-tab {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #475569;
  font-size: 12px;
  padding: 3px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.fp-tab.active {
  border-color: #2563eb;
  background: #eff6ff;
  color: #2563eb;
  font-weight: 500;
}

.follow-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.follow-form-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.follow-form-actions {
  display: flex;
  justify-content: flex-end;
}

.follow-log-list {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px dashed #cbd5e1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.follow-log-item {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 8px 10px;
}

.follow-log-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 12px;
  margin-bottom: 4px;
}

.follow-log-tag {
  display: inline-block;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 11px;
  background: #eff6ff;
  color: #2563eb;
}

.follow-log-tag.reassign {
  background: #fef3c7;
  color: #b45309;
}

.follow-log-text {
  font-size: 12.5px;
  color: #334155;
  line-height: 1.5;
}

.preview-img-wrap {
  max-height: 80vh;
  overflow: auto;
  text-align: center;
}

.preview-img {
  max-width: 100%;
  height: auto;
}

@media (max-width: 1024px) {
  .kpi-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .scr-workspace {
    grid-template-columns: 1fr;
  }
}
</style>
