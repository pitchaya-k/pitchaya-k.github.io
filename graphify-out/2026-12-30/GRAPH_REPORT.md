# Graph Report - pitchaya-k.github.io  (2026-12-30)

## Corpus Check
- 82 files · ~11,836,645 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 48 file(s) not represented in the graph (top: .drawio 19, .csv 8, .pptx 6)

## Summary
- 1199 nodes · 2266 edges · 67 communities (56 shown, 11 thin omitted)
- Extraction: 80% EXTRACTED · 20% INFERRED · 0% AMBIGUOUS · INFERRED: 462 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7c96a5e7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getRole
- Agenda Registry
- toastOk
- renderShell
- ecmis-app.js
- Junction Bridge A7
- escapeHtml
- caseFlowSteps
- currentRoleId
- Dashboard Analytics
- a7-director-docs.js
- create
- a7-master-data.js
- anon-cards.js
- markNotifRead
- Seed Deputy Cases
- initRichTextBox
- แก้ Prototype กิจกรรมที่ 7 ตาม feedback IT 18/12/2569
- Seed Scenario Cases
- Query
- Voice & Signature Input
- set2-patch.js
- Resolution Split
- agent-prompts/README.md
- Combobox Widgets
- Board Resolution Sync
- Secgen Rules Tests
- กล่อง "ซับซ้อนหรือไม่" และ "เร่งด่วนหรือไม่" — หน้าเลขาธิการฯ พิจารณา/ลงนาม (กิจกรรม 7)
- ref_node_fs
- E-CMIS Model Store
- Case Status Transitions
- M38 Reports
- initAttachmentCard
- verify_walk.py
- backfill-stale-agenda-links.mjs
- กจ.7 · ปรับ Prototype ตามรายการปรับแก้ mockup A7 (28 ต.ค. 2569)
- run_pipeline_parallel.sh script
- userflow update 26102026 — User Flow กิจกรรมที่ 7 V1.0.3
- userflow update 26102026 — User Flow กิจกรรมที่ 7 V1.0.3
- Flow ของโปรเจกต์ E-CMIS (สร้างจาก graphify)
- dataflow update 26102026 — Data Flow Diagram กิจกรรมที่ 7 (V1.0.2 → V1.0.3)
- CLAUDE.md
- .claude/CLAUDE.md
- prototype/README.md
- 5. สูตรงานที่ทำบ่อย
- assets/a7-flow-common.js
- assets/ecmis-livedoc.js
- กิจกรรมที่ 7 · รายงานการแมปขั้นกับหน้าจอ (Flow to Page / Flow Guide)
- flow-data/README.md
- supabaseRowToCase
- saraban-docs.js
- case-summary-card.js
- resolution-rules.test.mjs
- report-export.js
- saraban-no.js
- 2. Schema: fields the code uses
- mount
- dashboard-chart-service.js
- overall-flow.js
- dashboard-export-service.js
- case-summary-prototype-fill.js
- a7-dircase-approval.js
- case-summary-mock-data.js
- ref_node_fs
- กจ.7 · Business Flow — OPTION B (รอบ 03/11/2569)

## God Nodes (most connected - your core abstractions)
1. `renderShell()` - 36 edges
2. `Query` - 34 edges
3. `toggle()` - 22 edges
4. `getRole()` - 19 edges
5. `init()` - 19 edges
6. `2. Schema: fields the code uses` - 19 edges
7. `escapeHtml()` - 17 edges
8. `toastOk()` - 17 edges
9. `text()` - 17 edges
10. `supabaseRowToCase()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `5.1 เพิ่มหน้าจอใหม่` --references--> `homeHref()`  [INFERRED]
  DEVELOPMENT.md → assets/ecmis-app.js
- `0. Status: built (2026-11-25)` --references--> `getCase()`  [INFERRED]
  docs/localstorage-db-plan.md → assets/ecmis-app.js
- `5.8 หน้าจอขั้น 6.4 รายงานการไต่สวนเพิ่มเติม (Option B, เพิ่ม 21/11/2569)` --references--> `isCase73()`  [INFERRED]
  DEVELOPMENT.md → assets/ecmis-app.js
- `3.1 ลำดับตั้งแต่เปิดเว็บ` --references--> `supabaseRowToCase()`  [INFERRED]
  DEVELOPMENT.md → assets/ecmis-app.js
- `4. วิธีรันและทดสอบ` --references--> `openResetCaseDialog()`  [INFERRED]
  DEVELOPMENT.md → assets/ecmis-app.js

## Import Cycles
- None detected.

## Communities (67 total, 11 thin omitted)

### Community 0 - "getRole"
Cohesion: 0.12
Nodes (21): actionBar(), applyDemoRoleParam(), can(), canAct(), canEditMaster(), caseRouteChainHtml(), chainOpinionText(), chainStepOpinion() (+13 more)

### Community 1 - "Agenda Registry"
Cohesion: 0.08
Nodes (43): addItem(), addMeeting(), agendaLookupFromCase(), boardMeetings(), boardMeetingView(), caseChip(), combinedCaseRef(), deleteItem() (+35 more)

### Community 2 - "toastOk"
Cohesion: 0.11
Nodes (26): applyColorMode(), changeFont(), cleanupVoice(), exportDocToPdf(), fontBaseSize(), getSuggestionsData(), hideFloatToast(), stop() (+18 more)

### Community 3 - "renderShell"
Cohesion: 0.11
Nodes (25): applyDeadlineNotifRefresh(), buildDeadlineNotifItems(), canViewCase(), currentRole(), daysUntilFakeIso(), fakeTodayIso(), formatNotifReadAt(), getReadNotifIds() (+17 more)

### Community 4 - "ecmis-app.js"
Cohesion: 0.04
Nodes (38): addBusinessDays(), assetUrl(), bothTracksDone72(), businessDaysBetween(), caseAdminIntakeStep(), caseAdminRouted(), effectiveSlaLimit(), fakeSlaUsed() (+30 more)

### Community 5 - "Junction Bridge A7"
Cohesion: 0.17
Nodes (35): applyLinkedCase(), baseResult(), choose(), disciplineFollowUp(), ecmis(), emptyReportResult(), emptyReportWorkflow(), importPending() (+27 more)

### Community 6 - "escapeHtml"
Cohesion: 0.15
Nodes (19): caseByRef(), caseNo(), caseNoListHtml(), caseNoSubstitute(), caseRefText(), caseSearchText(), dash(), escapeHtml() (+11 more)

### Community 7 - "caseFlowSteps"
Cohesion: 0.19
Nodes (17): caseFlowSteps(), caseStepActorIds(), caseStepInfo(), caseStepperHtml(), comparePinnedCases(), enforceCaseReadOnly(), isCaseReadOnlyFor(), liveCaseForReadOnly() (+9 more)

### Community 8 - "currentRoleId"
Cohesion: 0.23
Nodes (16): autoMountAttachmentCard(), canAccessPage(), currentRoleId(), getCase(), homeHref(), __hubBridgeCases(), isCase72(), isUrgentAgendaCase() (+8 more)

### Community 9 - "Dashboard Analytics"
Cohesion: 0.13
Nodes (23): activeDb(), calculateMonthCategoryTotals(), classifyRequest(), emptyCategories(), exportToCSV(), fetchDashboardData(), fetchLive(), fiscalYearOfKey() (+15 more)

### Community 10 - "a7-director-docs.js"
Cohesion: 0.27
Nodes (4): all(), get(), patches(), update()

### Community 11 - "create"
Cohesion: 0.25
Nodes (4): create(), label(), text(), upload()

### Community 12 - "a7-master-data.js"
Cohesion: 0.32
Nodes (3): list(), load(), save()

### Community 13 - "anon-cards.js"
Cohesion: 0.39
Nodes (5): all(), get(), load(), save(), update()

### Community 14 - "markNotifRead"
Cohesion: 0.53
Nodes (6): applyNotifReadToItem(), ensureNotificationSupabase(), handleNotifLinkClick(), loadNotifReadReceipts(), markNotifRead(), refreshNotifReadUi()

### Community 15 - "Seed Deputy Cases"
Cohesion: 0.10
Nodes (10): appJs, APPLY, body, DEPUTY_KEYS, H, here, hi, RESET (+2 more)

### Community 16 - "initRichTextBox"
Cohesion: 0.50
Nodes (4): initRichTextBox(), plainTextToHtml(), sanitizeRichPaste(), walk()

### Community 17 - "แก้ Prototype กิจกรรมที่ 7 ตาม feedback IT 18/12/2569"
Cohesion: 0.50
Nodes (3): ก่อน–หลัง, การตรวจ, แก้ Prototype กิจกรรมที่ 7 ตาม feedback IT 18/12/2569

### Community 18 - "Seed Scenario Cases"
Cohesion: 0.12
Nodes (9): appJs, APPLY, H, here, hi, RESET, rows, sb() (+1 more)

### Community 19 - "Query"
Cohesion: 0.07
Nodes (26): compare(), containsJson(), demoWriteBlocked(), ensureSeeded(), exportJson(), from(), getPath(), likeToRegex() (+18 more)

### Community 20 - "Voice & Signature Input"
Cohesion: 0.20
Nodes (11): clear(), getDataUrl(), init(), initSignaturePad(), point(), sequentialSignDialog(), setMode(), signDestinationHtml() (+3 more)

### Community 22 - "Resolution Split"
Cohesion: 0.30
Nodes (13): acceptText(), create(), apply(), baseCode(), canSplit(), effectiveCode(), isSplit(), lawOptions() (+5 more)

### Community 23 - "agent-prompts/README.md"
Cohesion: 0.08
Nodes (18): 👑 Master Orchestrator Prompt, 🤖 Sub-Agent 1: Legal Compliance & Business Analyst, 🤖 Sub-Agent 2: BPMN Process & Flow Architect, 🤖 Sub-Agent 3: QA & Test Scenario Engineer, 🤖 Sub-Agent 4: Frontend & Mockup Developer, 🤖 Sub-Agent 5: Content & Context Cleansing Specialist (Humanizer & Data Sanitizer), Usage, Caveats (+10 more)

### Community 24 - "Combobox Widgets"
Cohesion: 0.27
Nodes (13): initMultiSelectCombo(), closeDropdown(), commit(), openDropdown(), renderItems(), renderToggle(), initSmartCombobox(), getOptions() (+5 more)

### Community 25 - "Board Resolution Sync"
Cohesion: 0.14
Nodes (12): args, copyDirRecursive(), DEFAULT_SOURCE, DEST_DIR, destAssetsDir, destHtmlFiles, __dirname, __filename (+4 more)

### Community 26 - "Secgen Rules Tests"
Cohesion: 0.14
Nodes (11): aligned, alignedCase, diverged, divergedCase, forward, here, nacc, r644 (+3 more)

### Community 27 - "กล่อง "ซับซ้อนหรือไม่" และ "เร่งด่วนหรือไม่" — หน้าเลขาธิการฯ พิจารณา/ลงนาม (กิจกรรม 7)"
Cohesion: 0.07
Nodes (31): init(), linkBtn(), mockSecgenRoute(), mountOpinionCard(), render(), update(), noComplexLabel(), opinionCardHtml() (+23 more)

### Community 30 - "ref_node_fs"
Cohesion: 0.10
Nodes (15): chain, dep, deputy, here, noOpinion, source, window, withOpinion (+7 more)

### Community 34 - "Case Status Transitions"
Cohesion: 0.15
Nodes (17): ACC_SKIP, appJs, APPLY, buildRows(), cache, CC_SKIP, enc(), GENERAL_73 (+9 more)

### Community 35 - "M38 Reports"
Cohesion: 0.32
Nodes (8): m38Act(), m38Get(), m38Load(), m38PendingCount(), m38Reports(), m38Reset(), m38Save(), m38VisibleFor()

### Community 42 - "initAttachmentCard"
Cohesion: 0.07
Nodes (44): attachBadge(), attachExt(), attachSize(), attachStageOf(), attachWhen(), confirmAction(), initAttachmentCard(), fadeOutRow() (+36 more)

### Community 44 - "verify_walk.py"
Cohesion: 0.05
Nodes (10): walk(), clean(), main(), run_agent(), route(), guard(), open_page(), click_label() (+2 more)

### Community 45 - "backfill-stale-agenda-links.mjs"
Cohesion: 0.20
Nodes (7): appJs, APPLY, here, lastReset, PRE_AGENDA, trrIds, w

### Community 49 - "กจ.7 · ปรับ Prototype ตามรายการปรับแก้ mockup A7 (28 ต.ค. 2569)"
Cohesion: 0.22
Nodes (8): A7-10 · เอาตัวเลือก "สั่งรับเรื่อง" (ม.28) ออก, A7-13 · แจ้งเตือนเมื่อส่งคืน, A7-15 / A7-16 · วิธีลงนามรายงานวินิจฉัยชี้มูลของประธานฯ, กจ.7 · ปรับ Prototype ตามรายการปรับแก้ mockup A7 (28 ต.ค. 2569), การทดสอบ (stub คำขอเขียน Supabase ทั้งหมด), ประเด็นที่ไม่เคลียร์: solution + assumption, สถานะรายการ, เอกสารที่อัปเดตรอบนี้

### Community 60 - "userflow update 26102026 — User Flow กิจกรรมที่ 7 V1.0.3"
Cohesion: 0.33
Nodes (5): userflow update 26102026 — User Flow กิจกรรมที่ 7 V1.0.3, ข้อควรทราบเมื่อเปิดไฟล์, วิธีอ่านผัง, หน้าในไฟล์ drawio, ไฟล์ในโฟลเดอร์นี้

### Community 61 - "userflow update 26102026 — User Flow กิจกรรมที่ 7 V1.0.3"
Cohesion: 0.33
Nodes (5): userflow update 26102026 — User Flow กิจกรรมที่ 7 V1.0.3, ข้อควรทราบเมื่อเปิดไฟล์, วิธีอ่านผัง, หน้าในไฟล์ drawio, ไฟล์ในโฟลเดอร์นี้

### Community 63 - "Flow ของโปรเจกต์ E-CMIS (สร้างจาก graphify)"
Cohesion: 0.40
Nodes (4): 1) ภาพรวมโมดูล (Module Flow), 2) Flow ของคดี (Case lifecycle) ตามที่กราฟชี้, 3) Flow ของเครื่องมือ/สคริปต์, Flow ของโปรเจกต์ E-CMIS (สร้างจาก graphify)

### Community 64 - "dataflow update 26102026 — Data Flow Diagram กิจกรรมที่ 7 (V1.0.2 → V1.0.3)"
Cohesion: 0.50
Nodes (3): dataflow update 26102026 — Data Flow Diagram กิจกรรมที่ 7 (V1.0.2 → V1.0.3), ก่อนส่งฉบับจริง, ไฟล์ในโฟลเดอร์นี้

### Community 68 - "5. สูตรงานที่ทำบ่อย"
Cohesion: 0.05
Nodes (42): applyLiveCase(), canTransition(), exportDocToDocx(), initCardCollapse(), logRequestEvent(), logRequestEventNow(), saveCases(), trackSave() (+34 more)

### Community 80 - "assets/a7-flow-common.js"
Cohesion: 0.10
Nodes (24): activeRole(), advance(), choiceIndexFor(), choicesOf(), connectorTargets(), download(), entryOf(), exportPng() (+16 more)

### Community 81 - "assets/ecmis-livedoc.js"
Cohesion: 0.10
Nodes (51): applySavedEdit(), bindNodes(), bindOfControl(), bringIntoPane(), cardState(), caretOffset(), controlFor(), controlsOf() (+43 more)

### Community 94 - "กิจกรรมที่ 7 · รายงานการแมปขั้นกับหน้าจอ (Flow to Page / Flow Guide)"
Cohesion: 0.33
Nodes (5): กิจกรรมที่ 7 · รายงานการแมปขั้นกับหน้าจอ (Flow to Page / Flow Guide), รายการที่ยังไม่ครบ / ต่างจากผัง / ผังไม่สอดคล้อง, สถานการณ์ในคู่มือเดิน Flow, สรุปจำนวนขั้นงานตามสถานะ, เพิ่มหน้าจอให้ Option B ครบ (22/11/2569)

### Community 125 - "supabaseRowToCase"
Cohesion: 0.12
Nodes (25): addDaysToDateStr(), addYearsToDateStr(), buildChainOpinions(), cacheLiveCases(), caseLineOf(), chainStepsDone(), demoGuardFetch(), demoReadOnly() (+17 more)

### Community 174 - "saraban-docs.js"
Cohesion: 0.20
Nodes (23): apiMode(), canAct(), caseLabel(), checkPending(), docsFor(), ensureStyle(), listSarabanEntries(), mountSarabanDocs() (+15 more)

### Community 180 - "case-summary-card.js"
Cohesion: 0.26
Nodes (15): accusedResultText(), caseSource(), caseTypeChip(), deadlineFields(), findingsHtml(), html(), intakeChannelText(), lineOf() (+7 more)

### Community 193 - "report-export.js"
Cohesion: 0.18
Nodes (24): buildDocxBlob(), buildPdfBlob(), buildXlsxBlob(), cell(), doExport(), download(), ensureHtml2pdf(), esc() (+16 more)

### Community 194 - "saraban-no.js"
Cohesion: 0.23
Nodes (20): actor(), currentYearBE(), ensureStyle(), escRe(), formatSarabanNo(), issueSarabanNo(), loadRows(), mountSarabanField() (+12 more)

### Community 195 - "2. Schema: fields the code uses"
Cohesion: 0.06
Nodes (29): 0. Status: built (2026-11-25), 1. Plan, 2. Schema: fields the code uses, `ecmis_app_state`: new, local DB only (2026-11-25), `ecmis_notification_read_receipt`, Idea, Meeting invite details: now saved, New file `assets/ecmis-localdb.js` (+21 more)

### Community 196 - "mount"
Cohesion: 0.30
Nodes (8): applies(), applies73(), mount(), mount73(), go(), reload(), view(), resCode()

### Community 202 - "dashboard-chart-service.js"
Cohesion: 0.31
Nodes (16): beforeDraw(), createBarTooltipConfig(), createDonutTooltipConfig(), destroyChart(), exportChartImage(), formatNumber(), formatPercentage(), getChart() (+8 more)

### Community 212 - "overall-flow.js"
Cohesion: 0.23
Nodes (16): bindButtons(), cell(), confirmReset(), isDrifted(), markDrift(), nodeIdOf(), openSample(), refreshLive() (+8 more)

### Community 217 - "dashboard-export-service.js"
Cohesion: 0.28
Nodes (13): attachChipEvents(), createDrilldownModalElement(), escapeHtml(), exportModalTableToExcel(), exportToExcel(), formatDisplayVal(), formatNumber(), injectPrintStyles() (+5 more)

### Community 230 - "case-summary-prototype-fill.js"
Cohesion: 0.60
Nodes (5): apply(), channelFor(), meetingResolutionFor(), offensesFor(), ownerOpinionFor()

### Community 238 - "a7-dircase-approval.js"
Cohesion: 0.42
Nodes (8): autoBanner(), bannerHtml(), injectCss(), isOpenFor(), recordOf(), roleName(), signerRoleOf(), stageOf()

### Community 304 - "ref_node_fs"
Cohesion: 0.31
Nodes (7): fetchAll(), main(), OUT, prune(), readConf(), ROOT, TABLES

### Community 343 - "กจ.7 · Business Flow — OPTION B (รอบ 03/11/2569)"
Cohesion: 0.33
Nodes (5): กจ.7 · Business Flow — OPTION B (รอบ 03/11/2569), รอบ 12/11/2569, รอบ 21–22/11/2569 (ซิงก์จากโฟลเดอร์รากแล้ว), รอบ 22/11/2569 (ค่ำ) — Option B ครบทุกขั้นในผัง, รอบ 22/11/2569 (บ่าย)

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does ``trr_resolution_data` JSON keys (from the write/patch sites)` connect `2. Schema: fields the code uses` to `saraban-docs.js`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `init()` (e.g. with `ecmis-livedoc.js` and `onEditBarClick()`) actually correct?**
  _`init()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `getRole` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Should `Agenda Registry` be split into smaller, more focused modules?**
  _Cohesion score 0.07910014513788098 - nodes in this community are weakly interconnected._
- **Should `toastOk` be split into smaller, more focused modules?**
  _Cohesion score 0.10541310541310542 - nodes in this community are weakly interconnected._
- **Should `renderShell` be split into smaller, more focused modules?**
  _Cohesion score 0.11384615384615385 - nodes in this community are weakly interconnected._
- **Should `ecmis-app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.035298035298035296 - nodes in this community are weakly interconnected._