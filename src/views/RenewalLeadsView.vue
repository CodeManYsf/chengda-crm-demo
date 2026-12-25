<template>
  <div class="page">
    <!-- 顶部栏 -->
    <div class="page-header">
      <div class="title-block">
        <h1 class="page-title">续保线索</h1>
        <span class="subtle desktop-only">12 月 24 日 17:30 更新</span>
      </div>
      <div class="header-actions">
        <el-button v-if="auth.canExport" icon="Upload" @click="exportByTemplate">按模板导出</el-button>
        <el-button v-if="canScreenshot" icon="Picture" @click="openScreenshotUpload">截图识别录入</el-button>
        <el-button v-if="canTableImport" type="primary" icon="DocumentAdd" @click="openImportDialog">
          导入续保模板
        </el-button>
      </div>
    </div>

    <!-- 4 项关键指标 -->
    <div class="kpi-strip">
      <div class="kpi-card">
        <span class="kpi-label">授权续保线索</span>
        <strong class="kpi-value">{{ scopedLeads.length }}</strong>
        <span class="kpi-sub">原表 {{ tableLeadCount }} · 截图 {{ screenshotLeadCount }}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">待跟进 / 可出单</span>
        <strong class="kpi-value">{{ todoLeadCount }}</strong>
        <span class="kpi-sub">含已预约与跟进中</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">已出单</span>
        <strong class="kpi-value">{{ issuedLeadCount }}</strong>
        <span class="kpi-sub">来源出单台账记录</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">待核线索</span>
        <strong class="kpi-value" :class="{ 'num-warn': pendingLeadCount > 0 }">{{ pendingLeadCount }}</strong>
        <span class="kpi-sub">VIN 截断 / 脱敏 / 待补全</span>
      </div>
    </div>

    <!-- 主内容 Tabs -->
    <section class="section-card">
      <el-tabs v-model="activeTab">
        <!-- ==================== Tab 1：线索查询 ==================== -->
        <el-tab-pane :label="`线索查询 (${filteredLeads.length})`" name="leads">
          <div class="toolbar">
            <el-input
              v-model.trim="keyword"
              class="query"
              clearable
              prefix-icon="Search"
              placeholder="线索编号、VIN、车牌、客户/车主、电话、保司"
            />
            <el-select v-if="auth.authorizedStores.length > 1" v-model="storeFilter" clearable placeholder="所属门店" style="width: 132px">
              <el-option v-for="s in auth.authorizedStores" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
            <el-select v-model="typeFilter" clearable placeholder="续保类型" style="width: 118px">
              <el-option v-for="t in typeOptions" :key="t" :label="t" :value="t" />
            </el-select>
            <el-select v-model="insurerFilter" clearable placeholder="保险公司" style="width: 120px">
              <el-option v-for="ins in insurerOptions" :key="ins" :label="ins" :value="ins" />
            </el-select>
            <el-select v-model="modeFilter" clearable placeholder="采集方式" style="width: 114px">
              <el-option label="原表导入" value="原表导入" />
              <el-option label="截图识别" value="截图识别" />
            </el-select>
            <el-checkbox v-model="pendingOnly">仅看待核</el-checkbox>
            <el-button @click="resetFilters">重置</el-button>
          </div>

          <el-table
            :data="pagedLeads"
            row-key="id"
            border
            class="ren-table"
            empty-text="当前条件下没有续保线索"
          >
            <!-- 列顺序：线索编号 → 人与电话 → 车辆 → 续保类型/状态/保司/终保 → 保费与跟进 → 归属；严格一列一值 -->
            <el-table-column type="index" label="序号" width="64" align="center" fixed="left" :index="(i) => (page - 1) * pageSize + i + 1" />
            <el-table-column label="线索编号" width="136" fixed="left" show-overflow-tooltip>
              <template #default="{ row }">
                <button class="text-action mono" @click="openDetail(row)">{{ row.id }}</button>
              </template>
            </el-table-column>
            <el-table-column label="客户名称" width="108" show-overflow-tooltip>
              <template #default="{ row }">{{ row.customerName }}</template>
            </el-table-column>
            <el-table-column label="联系电话" width="136">
              <template #default="{ row }">{{ displayPhone(row.unknownPhone || row.contactMobile) }}</template>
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
            <el-table-column prop="renewalType" label="续保类型" width="96" />
            <el-table-column prop="rawStatus" label="线索状态" width="92" />
            <el-table-column prop="insurer" label="当前保险公司" width="116" show-overflow-tooltip />
            <el-table-column prop="policyEndDate" label="终保日期" width="116" />
            <el-table-column label="总保费" width="108" align="right">
              <template #default="{ row }">{{ displayMoney(row.totalPremium ?? row.invoiceTotal) }}</template>
            </el-table-column>
            <el-table-column prop="nextFollowAt" label="下次跟进时间" width="136" show-overflow-tooltip />
            <el-table-column prop="currentOwner" label="负责人" width="92" show-overflow-tooltip />
            <el-table-column prop="vehicleBrand" label="车辆品牌" width="96" show-overflow-tooltip />
            <el-table-column label="VIN" width="174" show-overflow-tooltip>
              <template #default="{ row }">
                <span class="mono" :class="{ 'pending-text': !isValidVin(row.vin) }">{{ row.vin }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="ownerName" label="车主姓名" width="96" show-overflow-tooltip />
            <el-table-column label="待核" width="66">
              <template #default="{ row }">
                <span v-if="row.pending" class="pending-text">待核</span>
              </template>
            </el-table-column>
            <el-table-column prop="collectMode" label="采集方式" width="100" />
            <el-table-column label="所属门店" width="104" show-overflow-tooltip>
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column prop="sourceSystem" label="来源系统" width="144" show-overflow-tooltip />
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
                v-if="canScreenshot && activeScrBatch"
                type="primary"
                :disabled="pendingRowsInActiveBatch.length === 0"
                @click="confirmAllInBatch"
              >
                全部确认录入（{{ pendingRowsInActiveBatch.length }} 条）
              </el-button>
            </div>
          </div>

          <div v-if="activeScrBatch" class="scr-workspace">
            <div class="scr-left">
              <div class="scr-img-bar">
                <span class="subtle">原图 {{ activeImageIndex + 1 }} / {{ activeScrBatch.images.length }}</span>
                <div class="inline">
                  <button
                    v-if="activeScrBatch.images.length > 1"
                    type="button"
                    class="text-action"
                    :disabled="activeImageIndex === 0"
                    @click="activeImageIndex--"
                  >
                    上一张
                  </button>
                  <button
                    v-if="activeScrBatch.images.length > 1"
                    type="button"
                    class="text-action"
                    :disabled="activeImageIndex >= activeScrBatch.images.length - 1"
                    @click="activeImageIndex++"
                  >
                    下一张
                  </button>
                  <button type="button" class="text-action" @click="previewImageUrl = currentScrImage?.url || ''">
                    放大原图
                  </button>
                </div>
              </div>
              <div class="scr-img-frame" @click="previewImageUrl = currentScrImage?.url || ''">
                <img v-if="currentScrImage" :src="currentScrImage.url" :alt="currentScrImage.name" />
              </div>
              <div class="scr-img-caption subtle">
                {{ currentScrImage?.name }} · 点击图片可放大核对
              </div>
            </div>

            <div class="scr-right">
              <div class="scr-right-bar">
                <strong>识别结果人工核对（当前图 {{ rowsForCurrentImage.length }} 条）</strong>
                <el-button v-if="canScreenshot" size="small" icon="Plus" @click="addManualRow">新增一行线索</el-button>
              </div>

              <div v-for="(row, rIdx) in rowsForCurrentImage" :key="row.rowId" class="verify-card">
                <div class="verify-card-head">
                  <div class="inline">
                    <strong>第 {{ rIdx + 1 }} 条</strong>
                    <span class="status-text" :class="{ 'pending-text': row.verifyStatus !== '已确认' }">
                      {{ row.verifyStatus }}
                    </span>
                    <span v-if="row.confirmedLeadId" class="subtle mono">已入库：{{ row.confirmedLeadId }}</span>
                  </div>
                  <div v-if="canScreenshot && row.verifyStatus !== '已确认'" class="inline">
                    <el-button size="small" @click="markRowSupplement(row)">标为待补充</el-button>
                    <el-button size="small" type="primary" @click="confirmSingleRow(row)">确认录入</el-button>
                  </div>
                </div>

                <ul v-if="row.issues.length && row.verifyStatus !== '已确认'" class="issue-list">
                  <li v-for="(iss, ii) in row.issues" :key="ii">{{ iss }}</li>
                </ul>

                <div class="verify-grid">
                  <div class="vf">
                    <label>VIN 车架号（17位）</label>
                    <el-input v-model.trim="row.vin" size="small" :disabled="row.verifyStatus === '已确认'" placeholder="补全 17 位 VIN" @input="refreshIssues(row)" />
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
                    <label>续保类型</label>
                    <el-select v-model="row.renewalType" size="small" filterable allow-create :disabled="row.verifyStatus === '已确认'">
                      <el-option v-for="t in dict.enabledOptions('renewal-type')" :key="t" :label="t" :value="t" />
                    </el-select>
                  </div>
                  <div class="vf">
                    <label>线索状态</label>
                    <el-input v-model.trim="row.rawStatus" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>客户姓名</label>
                    <el-input v-model.trim="row.customerName" size="small" :disabled="row.verifyStatus === '已确认'" @input="refreshIssues(row)" />
                  </div>
                  <div class="vf">
                    <label>联系方式</label>
                    <el-input v-model.trim="row.unknownPhone" size="small" :disabled="row.verifyStatus === '已确认'" @input="refreshIssues(row)" />
                  </div>
                  <div class="vf">
                    <label>当前保险公司</label>
                    <el-input v-model.trim="row.insurer" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>保险到期时间</label>
                    <el-input v-model.trim="row.policyEndDate" size="small" placeholder="YYYY-MM-DD" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>负责人</label>
                    <el-input v-model.trim="row.currentOwner" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                  <div class="vf">
                    <label>备注</label>
                    <el-input v-model.trim="row.remark" size="small" :disabled="row.verifyStatus === '已确认'" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <el-empty v-else description="当前权限下暂无截图采集批次" />
        </el-tab-pane>

        <!-- ==================== Tab 3：导入批次 ==================== -->
        <el-tab-pane :label="`导入批次 (${scopedBatches.length})`" name="batches">
          <el-table :data="scopedBatches" row-key="id" border class="ren-table">
            <el-table-column prop="id" label="批次号" width="166" />
            <el-table-column prop="collectMode" label="采集方式" width="100" />
            <el-table-column prop="file" label="文件 / 截图" min-width="240" show-overflow-tooltip />
            <el-table-column label="所属门店" width="104">
              <template #default="{ row }">{{ storeName(row.storeId) }}</template>
            </el-table-column>
            <el-table-column prop="sourceSystem" label="来源系统" width="150" show-overflow-tooltip />
            <el-table-column prop="total" label="总数" width="70" align="right" />
            <el-table-column prop="inserted" label="新增" width="70" align="right" />
            <el-table-column prop="updated" label="更新" width="70" align="right" />
            <el-table-column prop="dup" label="重复" width="70" align="right" />
            <el-table-column label="待核" width="70" align="right">
              <template #default="{ row }">
                <span :class="{ 'pending-text': row.pending > 0 }">{{ row.pending }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="operator" label="操作人" width="88" />
            <el-table-column prop="time" label="时间" width="144" />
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
                    核对({{ row.pending }})
                  </el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </section>

    <!-- ==================== 线索详情与在线跟进抽屉 ==================== -->
    <el-drawer v-model="detailVisible" :title="detailTitle" size="640px" destroy-on-close>
      <template v-if="currentLead">
        <div v-if="currentLead.pending" class="alert-box alert-danger">
          <strong>待核说明：</strong>{{ currentLead.pending }}
        </div>

        <!-- 在线跟进与转派 -->
        <div class="follow-panel">
          <div class="follow-panel-head">
            <h3>在线跟进与转派</h3>
            <div class="follow-panel-tabs">
              <button type="button" class="fp-tab" :class="{ active: followTab === 'follow' }" @click="followTab = 'follow'">
                记录跟进
              </button>
              <button type="button" class="fp-tab" :class="{ active: followTab === 'reassign' }" @click="followTab = 'reassign'">
                派单 / 转派
              </button>
            </div>
          </div>

          <div v-if="followTab === 'follow'" class="follow-form">
            <div class="follow-form-row">
              <el-select v-model="followForm.feedbackType" placeholder="客户反馈分类" size="small" style="width: 150px">
                <el-option v-for="ft in dict.enabledOptions('renewal-feedback')" :key="ft" :label="ft" :value="ft" />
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
              placeholder="输入本次续保报价/邀约跟进情况…"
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
              <el-input v-model.trim="reassignForm.reason" size="small" placeholder="转派说明（选填）" style="flex: 1" />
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
          </div>

          <div v-if="grp.title === '6. 来源与批次' && currentLead.screenshotFile" class="detail-scr-box">
            <img
              :src="currentLead.screenshotFile"
              alt="续保原图"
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
        </div>
      </template>
    </el-drawer>

    <!-- ==================== 统一 v0.4 模板导入弹窗 ==================== -->
    <el-dialog v-model="importVisible" title="导入续保线索" width="920px" @closed="resetImportState">
      <el-form label-width="84px">
        <el-form-item label="标准模板">
          <div class="inline">
            <span class="subtle">续保线索导入模板 v0.4</span>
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
              <div class="upload-tip">支持 .xlsx / .xls / .csv，上传后自动识别表头并匹配字段（建议使用按 v0.4 模板导出的文件）</div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>

      <div v-if="importValidated" class="validate-box">
        <div class="matched-bar">
          <span class="subtle">统一续保模板 v0.4</span>
          <span class="subtle">· 已匹配 {{ importValidated.matchedFields }} / 58 列</span>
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

    <!-- ==================== 截图上传弹窗（支持 Ctrl+V 粘贴 / 拖拽 / 多张） ==================== -->
    <el-dialog v-model="scrUploadVisible" title="上传续保截图（支持粘贴 / 拖拽 / 多张）" width="640px" destroy-on-close>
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
                <img :src="f.url" :alt="f.name" @click="previewImageUrl = f.url" />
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
      <el-table v-if="activeExcBatch" :data="activeExcBatch.exceptions" border size="small">
        <el-table-column prop="row" label="行号" width="64" />
        <el-table-column prop="leadId" label="线索ID" width="126" />
        <el-table-column prop="plate" label="车牌" width="96" />
        <el-table-column prop="field" label="异常字段" width="110" />
        <el-table-column prop="reason" label="异常原因" min-width="200" />
        <el-table-column label="处理" width="120" align="right">
          <template #default="{ row, $index }">
            <span v-if="row.fixedValue" class="status-text">已补：{{ row.fixedValue }}</span>
            <button v-else-if="row.fieldKey && canTableImport" class="text-action" @click="openFixPrompt($index, row)">
              在线补填
            </button>
            <span v-else class="subtle">需更正原表</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>

    <!-- 原图放大预览 -->
    <el-dialog v-model="previewVisible" title="截图原图预览" width="88%" top="4vh">
      <div class="preview-img-wrap">
        <img v-if="previewImageUrl" :src="previewImageUrl" alt="原图预览" class="preview-img" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, type UploadFile, type UploadFiles } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { useRenewalStore } from '@/stores/renewal'
import { useDictStore } from '@/stores/dict'
import { STORES } from '@/mock/orgData'
import {
  isMaskedPhone,
  isValidVin,
  leadToRenewalTemplateRow,
  RENEWAL_TEMPLATE_HEADERS,
  type RenewalBatch,
  type RenewalException,
  type RenewalLead,
  type RenewalScreenshotRow,
  type ScreenshotCaptureType
} from '@/mock/renewal'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const renStore = useRenewalStore()
const dict = useDictStore()

const activeTab = ref<'leads' | 'screenshot' | 'batches'>('leads')

// ==================== 角色权限 ====================
const canTableImport = computed(() => auth.canImportModule('/renewal'))
const canScreenshot = computed(() => auth.canImportModule('/renewal'))

const authorizedStoreIds = computed(() => new Set(auth.authorizedStores.map((s) => s.id)))

const scopedLeads = computed(() =>
  renStore.leads.filter((l) => authorizedStoreIds.value.has(l.storeId))
)
const scopedBatches = computed(() =>
  renStore.batches.filter((b) => authorizedStoreIds.value.has(b.storeId))
)
const scopedScreenshotBatches = computed(() =>
  renStore.screenshotBatches.filter((b) => authorizedStoreIds.value.has(b.storeId))
)

// ==================== KPI ====================
const tableLeadCount = computed(() => scopedLeads.value.filter((l) => l.collectMode === '原表导入').length)
const screenshotLeadCount = computed(() => scopedLeads.value.filter((l) => l.collectMode === '截图识别').length)
const pendingLeadCount = computed(() => scopedLeads.value.filter((l) => Boolean(l.pending)).length)
const issuedLeadCount = computed(() =>
  scopedLeads.value.filter((l) => l.rawStatus === '已出单' || l.renewalType === '已出单').length
)
const todoLeadCount = computed(() =>
  scopedLeads.value.filter((l) => !['已出单', '已战败'].includes(l.rawStatus)).length
)
const unconfirmedScreenshotRows = computed(() =>
  scopedScreenshotBatches.value.reduce(
    (sum, b) => sum + b.rows.filter((r) => r.verifyStatus !== '已确认').length,
    0
  )
)

// ==================== 筛选与分页 ====================
const keyword = ref('')
const storeFilter = ref('')
const typeFilter = ref('')
const insurerFilter = ref('')
const modeFilter = ref('')
const batchFilter = ref('')
const pendingOnly = ref(false)
const page = ref(1)
const pageSize = ref(10)

const typeOptions = computed(() => {
  const set = new Set<string>(dict.enabledOptions('renewal-type'))
  scopedLeads.value.forEach((l) => { if (l.renewalType) set.add(l.renewalType) })
  return [...set]
})
const insurerOptions = computed(() =>
  [...new Set(scopedLeads.value.map((l) => l.insurer).filter(Boolean))]
)

const filteredLeads = computed(() => {
  const q = keyword.value.toUpperCase()
  return scopedLeads.value.filter((l) => {
    if (storeFilter.value && l.storeId !== storeFilter.value) return false
    if (typeFilter.value && l.renewalType !== typeFilter.value) return false
    if (insurerFilter.value && l.insurer !== insurerFilter.value) return false
    if (modeFilter.value && l.collectMode !== modeFilter.value) return false
    if (batchFilter.value && l.batchId !== batchFilter.value) return false
    if (pendingOnly.value && !l.pending) return false
    if (q) {
      const hay = [
        l.id, l.vin, l.plate, l.vehicleBrand, l.series, l.model,
        l.customerName, l.ownerName, l.insuredName, l.contactName,
        l.unknownPhone, l.contactMobile, l.insurer, l.lastInsurer, l.currentOwner
      ].join(' ').toUpperCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

watch([keyword, storeFilter, typeFilter, insurerFilter, modeFilter, batchFilter, pendingOnly], () => {
  page.value = 1
})

const pagedLeads = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredLeads.value.slice(start, start + pageSize.value)
})

function resetFilters() {
  keyword.value = ''
  storeFilter.value = ''
  typeFilter.value = ''
  insurerFilter.value = ''
  modeFilter.value = ''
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

function displayMoney(v: number | null | undefined) {
  if (v === null || v === undefined) return ''
  return auth.formatAmount(v)
}

function goVehicle(row: RenewalLead) {
  const q = isValidVin(row.vin) ? row.vin : row.plate
  if (q) router.push({ path: '/customer', query: { q } })
}

function filterByBatch(batchId: string) {
  resetFilters()
  batchFilter.value = batchId
  activeTab.value = 'leads'
}

// ==================== 详情抽屉 & 在线跟进/转派 ====================
const detailVisible = ref(false)
const currentLead = ref<RenewalLead | null>(null)
const detailTitle = computed(() =>
  currentLead.value ? `续保线索详情 · ${currentLead.value.id}` : '续保线索详情'
)

const followTab = ref<'follow' | 'reassign'>('follow')
const followForm = ref({ feedbackType: '', content: '', nextFollowAt: '' })
const reassignForm = ref({ newOwner: '', reason: '' })

const ownerOptions = computed(() =>
  [...new Set(scopedLeads.value.map((l) => l.currentOwner).filter(Boolean))]
)

function openDetail(lead: RenewalLead) {
  currentLead.value = lead
  followTab.value = 'follow'
  followForm.value = { feedbackType: '', content: '', nextFollowAt: '' }
  reassignForm.value = { newOwner: '', reason: '' }
  detailVisible.value = true
}

function openFollow(lead: RenewalLead) {
  openDetail(lead)
}

function submitFollow() {
  if (!currentLead.value || !followForm.value.feedbackType || !followForm.value.content) return
  renStore.addFollowLog({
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
  renStore.reassignLead({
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
  const pct = (v: number | null) => (v === null ? '' : `${Math.round(v * 1000) / 10}%`)
  const ph = (p: string) => (!p ? '' : isMaskedPhone(p) ? `${p}（来源已脱敏）` : auth.formatPhone(p))

  const g6: [string, string][] = [
    ['所属门店', storeName(l.storeId)],
    ['来源系统', l.sourceSystem],
    ['原始来源', l.rawSource],
    ['采集方式', l.collectMode],
    ['导入批次', l.batchId],
    ['情况说明', l.situationNote]
  ]
  if (l.collectMode === '截图识别') {
    g6.push(
      ['识别核对状态', l.verifyStatus || ''],
      ['截图上传人', l.uploadedBy || ''],
      ['截图上传时间', l.uploadedAt || '']
    )
  }

  return [
    {
      title: '1. 线索与保期',
      rows: [
        ['续保类型', l.renewalType],
        ['线索状态', l.rawStatus],
        ['起保日期', l.policyStartDate],
        ['终保日期', l.policyEndDate],
        ['交强险起期', l.compulsoryStartDate],
        ['交强险止期', l.compulsoryEndDate],
        ['商业险起期', l.commercialStartDate],
        ['商业险止期', l.commercialEndDate],
        ['办理日期', l.handleDate],
        ['销售日期', l.salesDate],
        ['建档日期', l.archiveDate]
      ] as [string, string][]
    },
    {
      title: '2. 车辆与客户',
      rows: [
        ['车牌号', l.plate],
        ['车辆品牌', l.vehicleBrand],
        ['车系', l.series],
        ['车型', l.model],
        ['VIN 车架号', l.vin],
        ['发动机号', l.engineNo],
        ['客户名称', l.customerName],
        ['车主姓名', l.ownerName],
        ['被保人名称', l.insuredName],
        ['联系人姓名', l.contactName],
        ['联系人手机', ph(l.contactMobile)],
        ['未标明联系电话', ph(l.unknownPhone)],
        ['客户类型', l.customerType],
        ['客户性质', l.customerNature],
        ['证件类型', l.idType],
        ['证件号码（POA）', l.idNoPoa],
        ['证件号码（DP）', l.idNoDp],
        ['证件号码', l.idNo],
        ['地址', l.address]
      ] as [string, string][]
    },
    {
      title: '3. 保司与保费',
      rows: [
        ['保险公司', l.insurer],
        ['去年保司', l.lastInsurer],
        ['商业险保费', displayMoney(l.commercialFee)],
        ['交强险保费', displayMoney(l.compulsoryFee)],
        ['车船税', displayMoney(l.vehicleTax)],
        ['驾意险保费', displayMoney(l.driverAccidentFee)],
        ['保单发票合计', displayMoney(l.invoiceTotal)],
        ['客户实交保费', displayMoney(l.actualPaidFee)],
        ['刷卡金额', displayMoney(l.cardAmount)],
        ['实收金额', displayMoney(l.receivedAmount)],
        ['客户折让', displayMoney(l.customerDiscount)],
        ['总保费', displayMoney(l.totalPremium)],
        ['新车购置价', displayMoney(l.newCarPrice)],
        ['三者责任保额（万）', l.thirdPartyCoverage],
        ['贷款机构名称', l.loanInstitution]
      ] as [string, string][]
    },
    {
      title: '4. 返利利润与赠送',
      rows: [
        ['商业险退费', displayMoney(l.commercialRefund)],
        ['驾乘险退费', displayMoney(l.driverRefund)],
        ['返利合计', displayMoney(l.rebateTotal)],
        ['保险折扣', pct(l.insuranceDiscount)],
        ['驾乘险折扣', pct(l.driverDiscount)],
        ['商业险利润', displayMoney(l.commercialProfit)],
        ['驾乘险利润', displayMoney(l.driverProfit)],
        ['利润合计', displayMoney(l.profitTotal)],
        ['赠送', l.gift],
        ['台次', l.unitCount !== null ? String(l.unitCount) : '']
      ] as [string, string][]
    },
    {
      title: '5. 负责与跟进',
      rows: [
        ['当前负责人', l.currentOwner],
        ['出单员', l.issuer],
        ['销售顾问', l.salesConsultant],
        ['下次跟进时间', l.nextFollowAt],
        ['客户反馈分类', l.feedbackType],
        ['客户反馈', l.feedback],
        ['备注', l.remark]
      ] as [string, string][]
    },
    { title: '6. 来源与批次', rows: g6 }
  ]
})

// ==================== 模板下载 & 按模板导出 ====================
function downloadTemplate() {
  const link = document.createElement('a')
  link.href = '/templates/成达汽车CRM_续保线索导入模板_v0.4.xlsx'
  link.download = '续保线索导入模板_v0.4.xlsx'
  link.click()
  ElMessage.success('已开始下载续保线索导入模板 v0.4')
}

function csvEscape(v: string): string {
  if (/[",\r\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`
  return v
}

function exportByTemplate() {
  const rows = [
    RENEWAL_TEMPLATE_HEADERS,
    ...filteredLeads.value.map((l) => leadToRenewalTemplateRow(l, (p) => auth.formatPhone(p)))
  ]
  const csv = '\uFEFF' + rows.map((r) => r.map((c) => csvEscape(String(c ?? ''))).join(',')).join('\r\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `续保线索导出_v0.4模板_${filteredLeads.value.length}条.csv`
  link.click()
  URL.revokeObjectURL(url)
  ElMessage.success(`已按 v0.4 统一模板（58 列）导出 ${filteredLeads.value.length} 条记录`)
}

// ==================== 统一模板导入（选文件 → 开始校验 → 确认入库） ====================
const importVisible = ref(false)
const UNIFIED_TEMPLATE_SOURCE = '统一续保模板 v0.4'
const importForm = ref({ storeId: '' })
const importFileList = ref<UploadFiles>([])
const importRawFile = ref<File | null>(null)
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
  records: Partial<RenewalLead>[]
} | null>(null)

watch(
  () => [importForm.value.storeId, importRawFile.value],
  () => { importValidated.value = null }
)

function resetImportState() {
  importForm.value.storeId = ''
  importFileList.value = []
  importRawFile.value = null
  importValidated.value = null
}

function openImportDialog() {
  resetImportState()
  importVisible.value = true
}

function onImportFileChange(file: UploadFile, files: UploadFiles) {
  importFileList.value = files.slice(-1)
  importRawFile.value = file.raw ?? null
}

function onImportFileRemove() {
  importFileList.value = []
  importRawFile.value = null
}

function parseCsvLine(line: string): string[] {
  const out: string[] = []
  let cur = ''
  let inQ = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (inQ) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++ }
      else if (ch === '"') inQ = false
      else cur += ch
    } else if (ch === '"') inQ = true
    else if (ch === ',') { out.push(cur.trim()); cur = '' }
    else cur += ch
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
    ElMessage.info('纯前端演示环境目前只解析 CSV；Excel(.xlsx) 上线后由后端按同一套 58 列规则解析。请先用「按模板导出」获得 CSV 再测试校验。')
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
  const toNum = (s: string) => {
    const n = Number(s)
    return s !== '' && !Number.isNaN(n) ? n : null
  }
  const records: Partial<RenewalLead>[] = []

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i])
    const get = (name: string) => {
      const j = idx(name)
      return j >= 0 && j < cols.length ? cols[j] : ''
    }
    records.push({
      rawSource: get('原始来源'),
      situationNote: get('情况说明'),
      vin: get('VIN').toUpperCase(),
      vehicleBrand: get('车辆品牌'),
      series: get('车系'),
      model: get('车型'),
      plate: get('车牌号'),
      engineNo: get('发动机号'),
      customerType: get('客户类型'),
      ownerName: get('车主姓名'),
      insuredName: get('被保人名称'),
      customerName: get('客户名称'),
      contactName: get('联系人姓名'),
      contactMobile: get('联系人手机'),
      unknownPhone: get('未标明联系电话'),
      customerNature: get('客户性质'),
      idType: get('证件类型'),
      idNoPoa: get('证件号码（POA）'),
      idNoDp: get('证件号码（DP）'),
      idNo: get('证件号码'),
      address: get('地址'),
      salesConsultant: get('销售顾问'),
      salesDate: get('销售日期'),
      archiveDate: get('建档日期'),
      handleDate: get('办理日期'),
      policyStartDate: get('起保日期'),
      policyEndDate: get('终保日期'),
      compulsoryStartDate: get('交强险起期'),
      compulsoryEndDate: get('交强险止期'),
      commercialStartDate: get('商业险起期'),
      commercialEndDate: get('商业险止期'),
      insurer: get('保险公司'),
      lastInsurer: get('去年保司'),
      commercialFee: toNum(get('商业险保费')),
      compulsoryFee: toNum(get('交强险保费')),
      vehicleTax: toNum(get('车船税')),
      driverAccidentFee: toNum(get('驾意险保费')),
      invoiceTotal: toNum(get('保单发票合计')),
      actualPaidFee: toNum(get('客户实交保费')),
      totalPremium: toNum(get('总保费')),
      gift: get('赠送'),
      issuer: get('出单员'),
      remark: get('备注')
    })
  }

  const preview = renStore.importTemplateLeads({
    file: file.name,
    storeId: importForm.value.storeId,
    sourceSystem: UNIFIED_TEMPLATE_SOURCE,
    operator: auth.userName,
    records,
    dryRun: true
  })

  importValidated.value = {
    fileName: file.name,
    matchedFields: hdr.filter((h) => RENEWAL_TEMPLATE_HEADERS.includes(h)).length,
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
  const batch = renStore.importTemplateLeads({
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

// ==================== 截图核对台 & Ctrl+V 上传 ====================
const activeScrBatchId = ref(renStore.screenshotBatches[0]?.id || '')
const activeImageIndex = ref(0)

const activeScrBatch = computed(() =>
  scopedScreenshotBatches.value.find((b) => b.id === activeScrBatchId.value) ||
  scopedScreenshotBatches.value[0] ||
  null
)

watch(scopedScreenshotBatches, (list) => {
  if (list.length && !list.some((b) => b.id === activeScrBatchId.value)) {
    activeScrBatchId.value = list[0].id
    activeImageIndex.value = 0
  }
})

const currentScrImage = computed(() => activeScrBatch.value?.images[activeImageIndex.value] || null)
const rowsForCurrentImage = computed(() =>
  activeScrBatch.value?.rows.filter((r) => r.imageIndex === activeImageIndex.value) || []
)
const pendingRowsInActiveBatch = computed(() =>
  activeScrBatch.value?.rows.filter((r) => r.verifyStatus !== '已确认') || []
)

function refreshIssues(row: RenewalScreenshotRow) {
  row.issues = renStore.evaluateScreenshotRowIssues(row)
}

function markRowSupplement(row: RenewalScreenshotRow) {
  row.verifyStatus = '待补充'
  ElMessage.info('已标为「待补充」，请补充详情截图或手动补全后再确认录入')
}

function confirmSingleRow(row: RenewalScreenshotRow) {
  if (!activeScrBatch.value) return
  const res = renStore.confirmScreenshotRows(activeScrBatch.value.id, [row.rowId], auth.userName)
  if (res.inserted) {
    ElMessage.success(res.pending ? '已录入正式台账（含待核项，可在列表或批次异常中继续补全）' : '已确认录入正式续保线索')
  }
}

function confirmAllInBatch() {
  if (!activeScrBatch.value || !pendingRowsInActiveBatch.value.length) return
  const ids = pendingRowsInActiveBatch.value.map((r) => r.rowId)
  const res = renStore.confirmScreenshotRows(activeScrBatch.value.id, ids, auth.userName)
  ElMessage.success(`批量确认录入 ${res.inserted} 条（其中 ${res.pending} 条标为待核）`)
}

function addManualRow() {
  if (!activeScrBatch.value) return
  renStore.addRowToScreenshotBatch(activeScrBatch.value.id, activeImageIndex.value)
}

const scrUploadVisible = ref(false)
const scrFileInputRef = ref<HTMLInputElement | null>(null)
const scrDragOver = ref(false)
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

function appendScrImageFiles(files: File[], sourceLabel?: string) {
  const images = files.filter((f) => f.type.startsWith('image/'))
  if (!images.length) return 0
  const baseIdx = scrUploadForm.value.files.length
  const added = images.map((f, i) => {
    const ext = f.type.split('/')[1]?.replace('jpeg', 'jpg') || 'png'
    const name = f.name && f.name !== 'image.png' ? f.name : `粘贴截图_${baseIdx + i + 1}.${ext}`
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
  appendScrImageFiles(Array.from(input.files || []))
  input.value = ''
}

function onScrDrop(e: DragEvent) {
  scrDragOver.value = false
  if (!appendScrImageFiles(Array.from(e.dataTransfer?.files || []), '已拖入')) {
    ElMessage.warning('请拖入图片格式文件（PNG / JPG）')
  }
}

function onWindowPaste(e: ClipboardEvent) {
  if (!scrUploadVisible.value) return
  const imageFiles: File[] = []
  for (const item of Array.from(e.clipboardData?.items || [])) {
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
  if (visible) window.addEventListener('paste', onWindowPaste)
  else {
    window.removeEventListener('paste', onWindowPaste)
    scrDragOver.value = false
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('paste', onWindowPaste)
})

function submitScreenshotUpload() {
  if (!scrUploadForm.value.files.length) return
  const batch = renStore.createScreenshotBatch({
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
  activeImageIndex.value = 0
  activeTab.value = 'screenshot'
  ElMessage.success(`已上传 ${batch.images.length} 张截图，请对照原图核对并确认录入`)
}

// ==================== 批次异常弹窗 ====================
const excVisible = ref(false)
const activeExcBatch = ref<RenewalBatch | null>(null)

function openBatchExceptions(batch: RenewalBatch) {
  activeExcBatch.value = batch
  excVisible.value = true
}

async function openFixPrompt(excIdx: number, exc: RenewalException) {
  if (!activeExcBatch.value || !exc.fieldKey) return
  const hints: Record<string, string> = {
    vin: '请输入 17 位标准 VIN（大写，不含 I/O/Q）',
    insurer: '请输入保险公司名称',
    unknownPhone: '请输入 11 位核实后的联系电话'
  }
  try {
    const { value } = await ElMessageBox.prompt(hints[exc.fieldKey], `在线补填 · ${exc.field}`, {
      confirmButtonText: '保存生效',
      cancelButtonText: '取消'
    })
    const ok = renStore.fixException(activeExcBatch.value.id, excIdx, value)
    if (ok) ElMessage.success('补填成功，线索状态已更新')
    else ElMessage.warning('输入格式不符合校验规则，请核对后重试')
  } catch {
    // cancelled
  }
}

// ==================== 原图放大预览 ====================
const previewImageUrl = ref('')
const previewVisible = computed({
  get: () => Boolean(previewImageUrl.value),
  set: (v: boolean) => { if (!v) previewImageUrl.value = '' }
})

function applyWorkbenchQuery() {
  const tab = typeof route.query.tab === 'string' ? route.query.tab : ''
  if (tab === 'batches' || tab === 'screenshot' || tab === 'leads') activeTab.value = tab
  const id = typeof route.query.id === 'string' ? route.query.id : ''
  if (!id) return
  const lead = renStore.leads.find((item) => item.id === id)
  if (lead) openDetail(lead)
}

onMounted(applyWorkbenchQuery)
watch(() => [route.query.id, route.query.tab], applyWorkbenchQuery)
</script>

<style scoped>
.title-block {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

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

.ren-table :deep(th .cell),
.ren-table :deep(td .cell) {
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

.scr-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}

.scr-select-bar,
.scr-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.scr-workspace {
  display: grid;
  grid-template-columns: minmax(340px, 46%) 1fr;
  gap: 16px;
  align-items: start;
}

.scr-left {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 10px;
  background: #f9fafb;
}

.scr-img-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.scr-img-frame {
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  background: #fff;
  overflow: hidden;
  cursor: zoom-in;
}

.scr-img-frame img {
  display: block;
  width: 100%;
  height: auto;
}

.scr-img-caption {
  margin-top: 6px;
  font-size: 12px;
}

.scr-right-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.verify-card {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  background: #fff;
}

.verify-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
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
  padding: 8px 12px 8px 26px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 6px;
  color: #b91c1c;
  font-size: 12px;
  line-height: 1.6;
}

.verify-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 12px;
}

.vf label {
  display: block;
  font-size: 11.5px;
  color: #6b7280;
  margin-bottom: 3px;
}

.alert-box {
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 12.5px;
  margin-bottom: 12px;
  line-height: 1.5;
}

.alert-danger {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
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

.detail-group {
  margin-bottom: 18px;
}

.detail-group-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 6px;
  margin-bottom: 8px;
}

.detail-group-head h3 {
  margin: 0;
  font-size: 14px;
  color: #111827;
}

.detail-dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 16px;
  margin: 0;
}

.detail-row dt {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 2px;
}

.detail-row dd {
  margin: 0;
  font-size: 13px;
  color: #111827;
  word-break: break-all;
  min-height: 18px;
}

.detail-scr-box {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.detail-scr-thumb {
  width: 140px;
  height: 82px;
  object-fit: cover;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  cursor: zoom-in;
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

.validate-box {
  margin-top: 6px;
  border-top: 1px solid #e5e7eb;
  padding-top: 14px;
}

.matched-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.stat-tiles {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}

.stat-tiles > div {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-tiles span {
  font-size: 12px;
  color: #64748b;
}

.stat-tiles strong {
  font-size: 18px;
  color: #0f172a;
}

.stat-tiles .ok {
  color: #16a34a;
}

.stat-tiles .num-wait {
  color: #dc2626;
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
