/* กระบวนงาน "มติไต่สวนเบื้องต้น" — Unit Tests
   เทคนิคที่ใช้: Equivalence Partitioning (EP) / Boundary Value Analysis (BVA)
                 / State Transition Testing
   อ้างอิง: กิจกรรมที่ 7-V2.0.drawio — P2 Core Workflow (T8–T14, G4, G5)
            และ P3 Exception Flows (EX-01, EX-03, EX-04, EX-09, EX-10)
   รันด้วย: node board-resolution/tests/resolution-rules.test.mjs                  */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const here = dirname(fileURLToPath(import.meta.url));
const window = { addEventListener() {} };
vm.runInNewContext(readFileSync(resolve(here, "../assets/ecmis-app.js"), "utf8"), { window });
const E = window.ECMIS;

let count = 0;
const T = (id, name, fn) => {
  count++;
  try { fn(); }
  catch (e) { throw new Error(`${id} ${name}\n    → ${e.message}`); }
};

/* =======================================================================
   UT-QRM — องค์ประชุมและเกณฑ์มติ (BVA)  ม.10 / ม.12 / ม.15
   บอร์ด 7 ท่าน → องค์ประชุมขั้นต่ำ 4, เสียงข้างมากขั้นต่ำ 4
   ======================================================================= */
const q = (present, forV, extra = {}) =>
  E.boardQuorum({ inOffice: 7, present, forV, againstV: 0, abstainV: 0, ...extra });

T("UT-QRM-01", "ขอบล่างองค์ประชุม: 3 คน (min-1) ไม่ครบ", () =>
  assert.equal(q(3, 3).quorumOk, false));
T("UT-QRM-02", "ขอบองค์ประชุมพอดี: 4 คน (min) ครบ", () =>
  assert.equal(q(4, 4).quorumOk, true));
T("UT-QRM-03", "เหนือขอบ: 5 คน (min+1) ครบ", () =>
  assert.equal(q(5, 5).quorumOk, true));
T("UT-QRM-04", "ขอบบน: 7 คน (max) ครบ", () =>
  assert.equal(q(7, 7).quorumOk, true));
T("UT-QRM-05", "องค์ประชุมขั้นต่ำของบอร์ด 7 ท่าน = 4", () =>
  assert.equal(q(7, 7).quorumMin, 4));

T("UT-QRM-06", "เสียงข้างมากขั้นต่ำ = 4 (กึ่งหนึ่งของ 7 ปัดลง +1)", () =>
  assert.equal(q(7, 7).majorityMin, 4));
T("UT-QRM-07", "เห็นด้วย 3 (min-1) ไม่ผ่านเกณฑ์มติ", () =>
  assert.equal(q(7, 3).majorityOk, false));
T("UT-QRM-08", "เห็นด้วย 4 (min) ผ่านเกณฑ์มติ", () =>
  assert.equal(q(7, 4).majorityOk, true));

T("UT-QRM-09", "ม.15 นับจากกรรมการทั้งหมด ไม่ใช่ผู้เข้าประชุม", () => {
  /* เข้าประชุม 4 เห็นด้วยทั้ง 4 → ครบองค์ประชุมและได้เสียงข้างมากพอดี */
  assert.equal(q(4, 4).canRecord, true);
  /* เข้าประชุม 4 เห็นด้วย 3 → ครบองค์ประชุม แต่ยังไม่ถึงเสียงข้างมากของ 7 */
  const r = q(4, 3);
  assert.equal(r.quorumOk, true);
  assert.equal(r.majorityOk, false);
  assert.equal(r.blockedBy, "M15_NO_MAJORITY");
});

T("UT-QRM-10", "ม.15 ว.2 ประธานชี้ขาดเมื่อคะแนนเท่ากัน", () => {
  const tied = E.boardQuorum({ inOffice: 7, present: 6, forV: 3, againstV: 3 });
  assert.equal(tied.tie, true);
  assert.equal(tied.majorityOk, false, "ยังไม่ชี้ขาด → ยังไม่ถึงเสียงข้างมาก");
  const broken = E.boardQuorum({ inOffice: 7, present: 6, forV: 3, againstV: 3, chairBreaksTie: true });
  assert.equal(broken.effectiveFor, 4);
  assert.equal(broken.majorityOk, true, "ประธานออกเสียงเพิ่ม 1 → ครบ 4 เสียง");
});

T("UT-QRM-11", "ม.10 กรรมการเหลือ 4 คน (min-1) บอร์ดทำหน้าที่ไม่ได้", () => {
  const r = E.boardQuorum({ inOffice: 4, present: 4, forV: 4 });
  assert.equal(r.boardValid, false);
  assert.equal(r.canRecord, false);
  assert.equal(r.blockedBy, "M10_BOARD_INCOMPLETE");
});
T("UT-QRM-12", "ม.10 กรรมการเหลือ 5 คน (min) บอร์ดทำหน้าที่ได้", () =>
  assert.equal(E.boardQuorum({ inOffice: 5, present: 3, forV: 3 }).boardValid, true));

T("UT-QRM-13", "ม.20 ผู้ถูกกันออกยังนับเป็นกรรมการที่มีอยู่", () => {
  /* กัน 1 ท่าน → เข้าประชุมเหลือ 6 แต่ฐานคำนวณยังเป็น 7 */
  const r = E.boardQuorum({ inOffice: 7, present: 6, forV: 4 });
  assert.equal(r.majorityMin, 4, "ฐานต้องไม่ลดลงตามจำนวนผู้ถูกกันออก");
  assert.equal(r.canRecord, true);
});

/* =======================================================================
   UT-ST — State Transition Testing
   ======================================================================= */
const K = (o = {}) => ({ chainOpinions: [], complex: false, urgent: false, ...o });

/* ---- Valid transitions ---- */
/* T8 (สำนักงานประธานฯ) ถูกยุบรวมกับประธานฯ แล้ว — เลขาธิการฯ ลงนามเสนอเข้าคิวประธานฯ ตรง */
T("UT-ST-01", "PENDING_SECGEN → PENDING_CHAIRMAN (เสนอตามขั้นตอนปกติ → G4)", () =>
  assert.equal(E.canTransition("PENDING_SECGEN", "PENDING_CHAIRMAN",
    K({ actorRoleId: "secgen" })).ok, true));

T("UT-ST-02", "PENDING_CHAIRMAN → IN_SCREENING (G4 ส่งกลั่นกรองปกติ)", () =>
  assert.equal(E.canTransition("PENDING_CHAIRMAN", "IN_SCREENING",
    K({ actorRoleId: "chairman" })).ok, true));

/* drawio V3.0: อนุกลั่นกรองฯ เสร็จ → ประธานฯ ลงนามสั่งบรรจุวาระก่อน แล้วจึงถึงฝ่ายเลขาฯ (Task 164) */
T("UT-ST-03", "IN_SCREENING → PENDING_SIGN_AGENDA → AGENDA_SET (อนุกลั่นกรอง → ประธานฯ ลงนามบรรจุวาระ)", () => {
  assert.equal(E.canTransition("IN_SCREENING", "PENDING_SIGN_AGENDA",
    K({ actorRoleId: "subcommittee" })).ok, true);
  assert.equal(E.canTransition("IN_SCREENING", "AGENDA_SET",
    K({ actorRoleId: "subcommittee" })).ok, false, "อนุกลั่นกรองฯ ส่งบรรจุวาระตรงโดยข้ามประธานฯ ไม่ได้");
  assert.equal(E.canTransition("PENDING_SIGN_AGENDA", "AGENDA_SET",
    K({ actorRoleId: "chairman" })).ok, true);
  assert.equal(E.canTransition("PENDING_SIGN_AGENDA", "IN_SCREENING",
    K({ actorRoleId: "chairman" })).ok, true, "ประธานฯ ตีกลับให้อนุกลั่นกรองฯ ทบทวนได้");
  assert.equal(E.canTransition("PENDING_SIGN_AGENDA", "AGENDA_SET",
    K({ actorRoleId: "subcommittee" })).reason, "WRONG_ACTOR");
});

T("UT-ST-04", "AGENDA_SET → IN_MEETING (T13 เปิดวาระ)", () =>
  assert.equal(E.canTransition("AGENDA_SET", "IN_MEETING",
    K({ actorRoleId: "board_sec" })).ok, true));

/* ขั้น "ล็อก PDF" (RESOLVED_PENDING) รวมเข้า RECORD_RESOLUTION แล้ว — บันทึกมติแล้วเป็น RESOLVED ทันที */
T("UT-ST-05", "IN_MEETING → RESOLVED เมื่อองค์ประชุมครบ", () =>
  assert.equal(E.canTransition("IN_MEETING", "RESOLVED",
    K({ actorRoleId: "board_sec", quorumOk: true })).ok, true));

/* ---- Guard failures ---- */
T("UT-ST-06", "EX-04: องค์ประชุมไม่ครบ → บันทึกมติไม่ได้", () => {
  const r = E.canTransition("IN_MEETING", "RESOLVED",
    K({ actorRoleId: "board_sec", quorumOk: false }));
  assert.equal(r.ok, false);
  assert.equal(r.reason, "GUARD_FAILED");
});

/* 18/12/2569 (Process Final 17/12 หน้า 01): ใบด่วนไม่ผ่าน ผอ.กบค. — เลขาธิการฯ 1.2 ให้ความเห็นกำกับใบด่วนแล้วประธานฯ 4.1 ลงนามบรรจุวาระได้
   (เดิม: ไม่มีลายเซ็นรับรอง ผอ.กบค. = บรรจุวาระด่วนไม่ได้) — ยังต้องเป็นเรื่องด่วน (urgent) จึงข้ามคณะอนุฯ ได้ */
T("UT-ST-07", "EX-09 A: สั่งบรรจุวาระด่วนได้เมื่อเป็นเรื่องด่วน (ไม่ต้องรอ ผอ.กบค. รับรอง)", () => {
  const r = E.canTransition("PENDING_CHAIRMAN", "AGENDA_SET",
    K({ actorRoleId: "chairman", urgent: false, urgentCertified: false }));
  assert.equal(r.ok, false, "ไม่ใช่เรื่องด่วน = บรรจุวาระตรงไม่ได้");
  const ok = E.canTransition("PENDING_CHAIRMAN", "AGENDA_SET",
    K({ actorRoleId: "chairman", urgent: true, urgentCertified: true }));
  assert.equal(ok.ok, true);
});

T("UT-ST-08", "EX-03: กลับเข้าวาระหลังเลื่อน ต้องมีเลขวาระใหม่", () => {
  assert.equal(E.canTransition("DEFERRED", "AGENDA_SET",
    K({ actorRoleId: "affairs", newAgendaNo: null })).ok, false);
  assert.equal(E.canTransition("DEFERRED", "AGENDA_SET",
    K({ actorRoleId: "affairs", newAgendaNo: "5.12" })).ok, true);
});

T("UT-ST-09", "TOR 7.2.1.5: ปิดสำนวนไม่ได้ถ้ายังไม่อัปโหลดไฟล์สแกนฉบับลงนาม", () => {
  assert.equal(E.canTransition("DISPATCHING", "CLOSED",
    K({ actorRoleId: "owner", signedScanUploaded: false })).ok, false);
  assert.equal(E.canTransition("DISPATCHING", "CLOSED",
    K({ actorRoleId: "owner", signedScanUploaded: true })).ok, true);
});

T("UT-ST-10", "ปลายทางภายในไม่เข้าสถานะรอไฟล์สแกน", () => {
  const external = E.canTransition("RESOLVED", "DISPATCHING",
    K({ actorRoleId: "owner", resolution: "FORWARD", forwardTo: "NACC" }));
  assert.equal(external.ok, true, "ส่ง ป.ป.ช. = ปลายทางนอกองค์กร");
  const internal = E.canTransition("RESOLVED", "DISPATCHING",
    K({ actorRoleId: "owner", resolution: "FORWARD", forwardTo: "SCREENING" }));
  assert.equal(internal.ok, false, "คณะอนุกลั่นกรองฯ = ปลายทางภายใน");
});

/* ---- Invalid transitions (ต้องถูกปฏิเสธ) ---- */
T("UT-ST-11", "ห้ามข้ามการประชุม: AGENDA_SET → RESOLVED", () =>
  assert.equal(E.canTransition("AGENDA_SET", "RESOLVED", K()).reason, "NO_SUCH_TRANSITION"));

T("UT-ST-12", "ห้ามข้ามชั้นประธานฯ: PENDING_SECGEN → AGENDA_SET", () =>
  assert.equal(E.canTransition("PENDING_SECGEN", "AGENDA_SET", K()).reason, "NO_SUCH_TRANSITION"));

T("UT-ST-13", "ห้ามย้อนกลับ: CLOSED → IN_MEETING", () =>
  assert.equal(E.canTransition("CLOSED", "IN_MEETING", K()).reason, "NO_SUCH_TRANSITION"));

T("UT-ST-14", "ห้ามข้ามการล็อก PDF: IN_MEETING → CLOSED", () =>
  assert.equal(E.canTransition("IN_MEETING", "CLOSED", K()).reason, "NO_SUCH_TRANSITION"));

T("UT-ST-15", "สถานะที่ไม่มีอยู่จริงต้องถูกปฏิเสธ ไม่ใช่ throw", () => {
  assert.equal(E.canTransition("BANANA", "CLOSED", K()).reason, "UNKNOWN_FROM_STATE");
  assert.equal(E.canTransition("CLOSED", "BANANA", K()).reason, "UNKNOWN_TO_STATE");
});

/* ---- Actor / RBAC (EP: ผู้กระทำถูกบทบาท vs ผิดบทบาท) ---- */
T("UT-ST-16", "บทบาทผิดต้องถูกปฏิเสธพร้อมบอกบทบาทที่ถูก", () => {
  const r = E.canTransition("PENDING_CHAIRMAN", "IN_SCREENING",
    K({ actorRoleId: "owner" }));
  assert.equal(r.ok, false);
  assert.equal(r.reason, "WRONG_ACTOR");
  assert.ok(Array.from(r.expected).includes("chairman"));
});

T("UT-ST-17", "เจ้าของสำนวนเปิดวาระประชุมแทนฝ่ายเลขานุการไม่ได้", () =>
  assert.equal(E.canTransition("AGENDA_SET", "IN_MEETING",
    K({ actorRoleId: "owner" })).reason, "WRONG_ACTOR"));

/* ---- nextStates ---- */
T("UT-ST-18", "จาก IN_MEETING มีทางออก 2 ทาง: บันทึกมติ / เลื่อนวาระ", () => {
  /* Array.from — อาร์เรย์ที่คืนจาก vm อยู่คนละ realm จึงไม่ deep-equal กับ literal */
  const outs = Array.from(E.nextStates("IN_MEETING", K({ quorumOk: true })), s => s.to).sort();
  assert.deepEqual(outs, ["DEFERRED", "RESOLVED"]);
});
T("UT-ST-19", "องค์ประชุมไม่ครบ เหลือทางออกเดียวคือเลื่อนวาระ", () => {
  const outs = Array.from(E.nextStates("IN_MEETING", K({ quorumOk: false })), s => s.to);
  assert.deepEqual(outs, ["DEFERRED"]);
});

/* =======================================================================
   UT-EP — Equivalence Partitioning: ประเภทผลมติและปลายทาง
   ======================================================================= */
/* [F-04] มติ REJECT เดิมถูกแยกเป็น NOT_ACCEPTED (ม.25/ม.26) กับ NO_GROUND (ม.32)
   และเพิ่ม DISMISS (ม.26 ประกอบ ม.28) — รหัสเดิมต้องไม่หลงเหลืออยู่ */
T("UT-EP-01", "ทางออกของมติครบตามฐานกฎหมายที่แยกจากกัน", () => {
  const codes = Array.from(E.RESOLUTIONS, r => r.code);
  ["ACCEPT_S24P1", "ACCEPT_S24P3", "NOT_ACCEPTED", "DISMISS", "NO_GROUND",
   "MORE_INVESTIGATE", "FORWARD"]
    .forEach(c => assert.ok(codes.includes(c), `ขาดมติ ${c}`));
  assert.equal(codes.includes("REJECT"), false,
    "รหัส REJECT เดิมรวม ม.25/ม.26 เข้ากับ ม.32 จึงต้องถูกเลิกใช้");
});

T("UT-EP-02", "ผู้ลงนามคำสั่งแยกตามวรรคของ ม.24", () => {
  assert.equal(E.RESOLUTIONS.find(r => r.code === "ACCEPT_S24P1").signer, "เลขาธิการฯ");
  assert.equal(E.RESOLUTIONS.find(r => r.code === "ACCEPT_S24P3").signer, "ประธานกรรมการ ป.ป.ท.");
});

T("UT-EP-03", "ปลายทาง FORWARD: valid partition = 3 ค่า, invalid = คืน null", () => {
  ["NACC", "SCREENING", "LEGAL"].forEach(c =>
    assert.ok(E.forwardTarget(c), `ควรรู้จักปลายทาง ${c}`));
  assert.equal(E.forwardTarget("UNKNOWN"), null);
  assert.equal(E.forwardTarget(""), null);
});

T("UT-EP-04", "เฉพาะปลายทางนอกองค์กรที่บังคับอัปโหลดไฟล์สแกน", () => {
  assert.equal(E.forwardTarget("NACC").requireSignedScan, true);
  assert.equal(E.forwardTarget("SCREENING").requireSignedScan, false);
  assert.equal(E.forwardTarget("LEGAL").requireSignedScan, false);
});

/* [F-02] เดิมเทสนี้ยืนยัน slaDays ค่าเดียว 30 วัน ซึ่งเอากรอบเวลาคนละชนิด
   มายุบรวมกัน ตอนนี้ตารางแยกเป็นกำหนดส่งตามกฎหมายกับกรอบกำกับติดตาม */
T("UT-EP-05", "กรอบเวลาปลายทาง: ป.ป.ช. มีทั้งกำหนดส่ง 15 วันและกรอบติดตาม 30 วัน", () => {
  assert.equal(E.forwardTarget("NACC").statutorySlaDays, 15);
  assert.equal(E.forwardTarget("NACC").trackingSlaDays, 30);
  assert.equal(E.forwardTarget("SCREENING").trackingSlaDays, 15);
});

/* =======================================================================
   UT-SLA — BVA บนเพดาน SLA ชั้นเลขาธิการฯ (ต้นทางของกระบวนงานมติ)
   ======================================================================= */
T("UT-SLA-01", "213 รอลงนาม: 4 (max-1) ปกติ / 5 (max) เตือน / 6 เกินกำหนด", () => {
  assert.equal(E.slaClass(4, 5), "sla-warn", "เหลือ <2 วันเข้าโซนเตือนแล้ว");
  assert.notEqual(E.slaClass(5, 5), "sla-late", "ใช้ครบพอดียังไม่ถือว่าเกิน");
  assert.equal(E.slaClass(6, 5), "sla-late");
});
T("UT-SLA-02", "644 เพดาน 15 วัน: 15 ยังไม่เกิน / 16 เกิน", () => {
  assert.notEqual(E.slaClass(15, 15), "sla-late");
  assert.equal(E.slaClass(16, 15), "sla-late");
});
T("UT-SLA-03", "0 วัน = สภาวะปกติ (ขอบล่าง)", () =>
  assert.equal(E.slaClass(0, 5), "sla-ok"));

/* =======================================================================
   UT-M28 — มติโดยปริยายของเลขาธิการฯ (EX-10 / ม.28)
   ======================================================================= */
T("UT-M28-01", "รอบรายงาน = 15 วัน และเกณฑ์บอร์ดนิ่ง = 15 วัน", () => {
  assert.equal(E.M28.cycleDays, 15);
  assert.equal(E.M28.boardSilenceDays, 15);
});
T("UT-M28-03", "ม.28 ให้เลขาธิการฯ สั่งได้ 3 ทาง ไม่ใช่ 2", () => {
  /* ตัวบท: "รับหรือไม่รับเรื่องไว้พิจารณา หรือสั่งจำหน่ายเรื่องเป็นเบื้องต้น"
     ฝั่งมติบอร์ดแยกครบแล้ว ฝั่งคำสั่งเลขาธิการฯ ต้องครบเช่นกัน */
  const codes = Array.from(E.M28_ORDERS, o => o.code).sort();
  assert.deepEqual(codes, ["ACCEPT", "DISMISS", "REJECT"]);
  assert.ok(E.m28Order("DISMISS"), "ต้องรู้จักคำสั่งจำหน่ายเรื่อง");
  assert.equal(E.m28Order("UNKNOWN"), null, "รหัสที่ไม่รู้จักต้องคืน null ไม่ throw");
  Array.from(E.M28_ORDERS).forEach(o =>
    assert.ok(o.lawRef && o.label, `คำสั่ง ${o.code} ต้องมีทั้งป้ายและมาตราอ้างอิง`));
});

T("UT-M28-02", "คิว ม.28 มีเฉพาะเรื่องที่ยังไม่ได้รายงานบอร์ด", () =>
  assert.ok(E.m28Pending().every(c => c.m28.reported === false)));

/* =======================================================================
   UT-M24 — องค์ประกอบองค์คณะ ม.24 วรรคหนึ่ง (BVA บนทุกเงื่อนไขของตัวบท)
   "องค์คณะละไม่น้อยกว่าสองคน ... ประกอบด้วยพนักงาน ป.ป.ท. อย่างน้อยหนึ่งคน
    และจะแต่งตั้งเจ้าหน้าที่ ป.ป.ท. ไม่เกินสองคนร่วมเป็นองค์คณะด้วยก็ได้
    ในกรณีจำเป็นจะแต่งตั้งเจ้าหน้าที่ ป.ป.ท. เกินสองคนก็ได้ แต่ต้องมีพนักงาน
    ป.ป.ท. ไม่น้อยกว่ากึ่งหนึ่งของจำนวนเจ้าหน้าที่ ป.ป.ท."
   ======================================================================= */
const P = (officers, staff) => E.panelComposition({ officers, staff });

T("UT-M24-01", "ขอบของ 'พนักงาน ป.ป.ท. อย่างน้อยหนึ่งคน': 0 ตก / 1 ผ่าน", () => {
  const none = P(0, 2);
  assert.equal(none.hasOfficer, false);
  assert.equal(none.valid, false, "องค์คณะที่ไม่มีพนักงาน ป.ป.ท. เลย ขัด ม.24 ว.1");
  assert.equal(none.blockedBy, "M24P1_NO_OFFICER");
  assert.equal(P(1, 1).valid, true, "พนักงาน ป.ป.ท. 1 คน = ขอบล่างที่กฎหมายยอมรับ");
});

T("UT-M24-02", "ขอบของเจ้าหน้าที่ ป.ป.ท.: 2 คนอยู่ในเกณฑ์ปกติ / 3 คนเข้ากรณีจำเป็น", () => {
  const normal = P(1, 2);
  assert.equal(normal.exceptional, false, "ไม่เกินสองคน = เกณฑ์ปกติ ไม่ต้องดูสัดส่วน");
  assert.equal(normal.ratioOk, true);
  assert.equal(normal.valid, true);
  /* เกินสองคนเมื่อใด เงื่อนไขสัดส่วนกึ่งหนึ่งเริ่มมีผลทันที */
  const exceptional = P(1, 3);
  assert.equal(exceptional.exceptional, true);
  assert.equal(exceptional.officerMin, 2, "กึ่งหนึ่งของ 3 ปัดขึ้น = 2");
  assert.equal(exceptional.valid, false, "พนักงาน ป.ป.ท. 1 คน ไม่ถึงกึ่งหนึ่งของ 3");
  assert.equal(exceptional.blockedBy, "M24P1_OFFICER_RATIO");
});

T("UT-M24-03", "ขอบของสัดส่วนกึ่งหนึ่ง: staff 4 + officers 1 ตก / staff 4 + officers 2 ผ่าน", () => {
  const below = P(1, 4);
  assert.equal(below.officerMin, 2);
  assert.equal(below.ratioOk, false);
  assert.equal(below.valid, false, "1 < กึ่งหนึ่งของ 4");
  assert.equal(below.blockedBy, "M24P1_OFFICER_RATIO");
  const atEdge = P(2, 4);
  assert.equal(atEdge.ratioOk, true, "2 = กึ่งหนึ่งของ 4 พอดี — ตัวบทใช้คำว่า 'ไม่น้อยกว่า'");
  assert.equal(atEdge.valid, true);
  assert.equal(atEdge.blockedBy, null);
});

T("UT-M24-04", "ขอบขนาดองค์คณะ: รวม 1 คนตก / รวม 2 คนผ่าน", () => {
  const tooSmall = P(1, 0);
  assert.equal(tooSmall.total, 1);
  assert.equal(tooSmall.minSize, false);
  assert.equal(tooSmall.valid, false);
  assert.equal(tooSmall.blockedBy, "M24P1_MIN_PANEL", "ขนาดต้องถูกตรวจก่อนเงื่อนไขอื่น");
  assert.equal(P(2, 0).valid, true, "พนักงาน ป.ป.ท. ล้วน 2 คน = องค์คณะที่ชอบด้วยกฎหมาย");
  /* ไม่ส่งพารามิเตอร์เลยต้องไม่ throw และต้องถือว่าไม่ผ่าน */
  assert.equal(E.panelComposition().valid, false);
  assert.equal(E.panelComposition({}).blockedBy, "M24P1_MIN_PANEL");
});

T("UT-M24-05", "ม.24 ว.3 ไม่อยู่ใต้กฎองค์ประกอบของวรรคหนึ่ง", () => {
  /* คณะอนุกรรมการไต่สวนตามวรรคสามแต่งตั้งโดยบอร์ด และตัวบทไม่มีถ้อยคำเรื่อง
     สัดส่วนพนักงาน/เจ้าหน้าที่ ป.ป.ท. — โมเดลจึงต้องไม่ผูกกฎนี้กับมติ ACCEPT_S24P3 */
  const s24p3 = E.RESOLUTIONS.find(r => r.code === "ACCEPT_S24P3");
  assert.equal(s24p3.signer, "ประธานกรรมการ ป.ป.ท.");
  assert.equal(s24p3.panelRule, undefined,
    "มติ ว.3 ต้องไม่ประกาศกฎองค์ประกอบของ ว.1 ไว้กับตัวเอง");
});

/* =======================================================================
   UT-M32 — ม.32 ต้องผูกกับ "ข้อกล่าวหาไม่มีมูล" เท่านั้น
   ======================================================================= */
T("UT-M32-01", "NO_GROUND (ม.32) ต้องมีกรอบแจ้งผู้ถูกกล่าวหา 15 วัน", () => {
  const r = E.RESOLUTIONS.find(x => x.code === "NO_GROUND");
  assert.ok(r, "ต้องมีมติ 'ข้อกล่าวหาไม่มีมูล' แยกออกมา");
  assert.equal(r.noticeDays, 15,
    "ม.32 — แจ้งผู้ถูกกล่าวหาไม่ช้ากว่า 15 วันนับแต่วันที่บอร์ดมีมติ");
  assert.ok(String(r.legalBasis).includes("32"));
});

T("UT-M32-02", "NOT_ACCEPTED (ม.25/ม.26) ต้องไม่มีกรอบ 15 วันของ ม.32", () => {
  const r = E.RESOLUTIONS.find(x => x.code === "NOT_ACCEPTED");
  assert.ok(r, "ต้องมีมติ 'ไม่รับเรื่องไว้พิจารณา' แยกออกมา");
  assert.equal(r.noticeDays, undefined,
    "การไม่รับเรื่องไว้พิจารณาเป็นคนละสถานะกับข้อกล่าวหาไม่มีมูล จึงไม่มีกรอบ ม.32");
  assert.equal(r.needsLawRef, true, "ต้องบังคับอ้างมาตราตาม ม.25/ม.26");
  /* ม.28 ให้เลขาธิการฯ สั่งได้ 3 ทาง — สั่งจำหน่ายเรื่องก็ไม่อยู่ใต้ ม.32 เช่นกัน */
  const dismiss = E.RESOLUTIONS.find(x => x.code === "DISMISS");
  assert.ok(dismiss, "ต้องมีมติ 'สั่งจำหน่ายเรื่อง (ม.26)'");
  assert.equal(dismiss.noticeDays, undefined);
});

/* =======================================================================
   UT-M18 — ม.18/1 ส่งเรื่องให้ ป.ป.ช.
   ตัวเลข 15 กับ 30 เป็นนาฬิกาคนละเรือน ต้องแยกฟิลด์กันเสมอ
   ======================================================================= */
T("UT-M18-01", "ปลายทาง ป.ป.ช.: กำหนดส่งตามกฎหมาย 15 วัน + คัดสำเนาเก็บไว้", () => {
  const nacc = E.forwardTarget("NACC");
  assert.equal(nacc.statutorySlaDays, 15,
    "ม.18/1 (ก)(3)/(ข)(1)/(ข)(3) กำหนด 15 วันทั้งสามกรณี");
  assert.equal(nacc.requireArchiveCopy, true,
    "ม.18/1 — ต้องคัดสำเนาสำนวนเก็บรักษาไว้เป็นหลักฐานด้วย");
  assert.equal(nacc.trackingSlaDays, 30,
    "กรอบกำกับติดตาม 30 วัน (เล่ม 6 กจ.8 CHK011) เป็นคนละเรือน ต้องไม่ทับกำหนดส่ง");
  assert.notEqual(nacc.statutorySlaDays, nacc.trackingSlaDays,
    "ห้ามยุบสองเรือนให้เป็นค่าเดียว");
});

T("UT-M18-02", "ปลายทางภายในต้องไม่มีกำหนดส่งตามกฎหมาย", () => {
  ["SCREENING", "LEGAL"].forEach(code => {
    const t = E.forwardTarget(code);
    assert.equal(t.statutorySlaDays, undefined,
      `${code} ไม่อยู่ใต้ ม.18/1 กฎหมายจึงไม่ได้กำหนดเส้นตายไว้`);
    assert.equal(t.requireArchiveCopy, false);
    assert.equal(typeof t.trackingSlaDays, "number", "แต่ยังต้องมีกรอบกำกับติดตามเชิงบริหาร");
  });
});

T("UT-M18-03", "ปิดสำนวนที่ส่ง ป.ป.ช. ไม่ได้ถ้ายังไม่คัดสำเนาสำนวนเก็บไว้", () => {
  const base = { actorRoleId: "owner", forwardTo: "NACC", signedScanUploaded: true };
  assert.equal(E.canTransition("DISPATCHING", "CLOSED", { ...base, archiveCopyKept: false }).ok,
    false, "มีไฟล์สแกนอย่างเดียวยังไม่พอ — ม.18/1 บังคับเก็บสำเนาสำนวนด้วย");
  assert.equal(E.canTransition("DISPATCHING", "CLOSED", { ...base, archiveCopyKept: true }).ok,
    true);
  /* ปลายทางภายในไม่มีข้อบังคับนี้ จึงต้องไม่ถูกกันด้วยเงื่อนไขสำเนาสำนวน */
  assert.equal(E.canTransition("DISPATCHING", "CLOSED",
    { actorRoleId: "owner", forwardTo: "SCREENING", signedScanUploaded: true }).ok, true);
});

/* =======================================================================
   UT-G71 — จัดกลุ่มมติ 7.1 ตามเล่ม 4 V2.4 RES-016 (7 ทาง) — จัดบนหน้าจอเท่านั้น รหัสเดิมยังอ่านได้
   ======================================================================= */
T("UT-G71-01", "หน้าจอเลือกได้ 7 ทาง: รับ / ไม่รับ / ไต่สวนเพิ่มเติม / เก็บสำนวน / ส่งหน่วยงานต้นสังกัด / ส่ง ป.ป.ช. / มติอื่น ๆ", () => {
  assert.equal(JSON.stringify(E.RESOLUTION_GROUPS_71.map(g => g.key)), JSON.stringify(["ACCEPT", "REJECT", "MORE", "FILE", "AGENCY", "NACC", "OTHER"]));
});
T("UT-G71-02", "ส่ง ป.ป.ช. บันทึกเป็น FORWARD + NACC และจัดอยู่กลุ่มของตัวเอง", () => {
  const nacc = E.RESOLUTION_GROUPS_71.find(g => g.key === "NACC");
  assert.equal(JSON.stringify(nacc.options.map(o => [o.code, o.forwardTo])), JSON.stringify([["FORWARD", "NACC"]]));
  assert.equal(E.resolutionGroup71("FORWARD", "NACC"), "NACC");
  assert.equal(E.resolutionGroup71("FORWARD", "LEGAL"), "OTHER");
  assert.equal(E.resolutionGroup71("FORWARD", "SECRETARIAT"), "OTHER");
});
T("UT-G71-03", "ทุกตัวเลือกบนหน้าจอใช้รหัสมติ/ปลายทางที่มีอยู่จริง", () => {
  E.RESOLUTION_GROUPS_71.forEach(g => g.options.forEach(o => {
    assert.ok(E.resolutionOf(o.code), `รหัสมติ ${o.code}`);
    if (o.forwardTo) assert.ok(E.forwardTarget(o.forwardTo), `ปลายทาง ${o.forwardTo}`);
  }));
});
T("UT-G71-04", "รหัสที่ตัดออกจากหน้าจอยังอ่าน label ได้ (เคสเก่าใน DB)", () => {
  const onScreen = E.RESOLUTION_GROUPS_71.flatMap(g => g.options.map(o => o.code));
  assert.ok(!onScreen.includes("NO_GROUND"));
  assert.ok(E.resolutionOf("NO_GROUND").label.includes("ม.32"));
  assert.equal(E.resolutionGroup71("NO_GROUND"), "OTHER");
  assert.ok(E.forwardTarget("SCREENING"));
  assert.equal(JSON.stringify(E.SELECTABLE_FORWARD_71), JSON.stringify(["AGENCY", "NACC"]));
  assert.equal(JSON.stringify(E.RESOLUTION_GROUPS_71.find(g => g.key === "OTHER").options.map(o => o.code)), JSON.stringify(["OTHER"]));
});
T("UT-R72-01", "RES-030 มี 5 ตัวเลือกตามลำดับในเล่ม 30/12/2569 และส่งหน่วยงานต้นสังกัดไปขั้นแจ้งผล", () => {
  assert.equal(JSON.stringify(E.RESOLUTIONS_72.map(r => r.code)), JSON.stringify(["FORWARD_NACC", "MORE_INVESTIGATE_72", "NO_MERIT_72", "TO_AGENCY_72", "GUILTY_72"]));
  assert.equal(E.canTransition("PENDING_SIGN_RULING_72", "PENDING_AREA_NOTICE_72", { actorRoleId: "chairman", resolution72: "TO_AGENCY_72" }).ok, true);
  assert.equal(E.canTransition("PENDING_SIGN_RULING_72", "PENDING_DISPATCH_GUILTY_72", { actorRoleId: "chairman", resolution72: "TO_AGENCY_72" }).ok, false);
});
T("UT-RT-01", "ประเภทมติของข้อมูลหลักตรงกับมติที่บันทึก", () => {
  assert.equal(E.resolutionTypeCode({}, "FORWARD", "AGENCY"), "PRELIM_TO_AGENCY");
  assert.equal(E.resolutionTypeCode({}, "TO_AGENCY_72"), "FINDING_TO_AGENCY");
  assert.equal(E.resolutionTypeCode({ generalType: "SPLIT_CASE" }, "GENERAL_FREE_TEXT"), "OTHER_SPLIT_MERGE");
  assert.equal(E.resolutionTypeCode({}, "OTHER"), "OTHER_GENERAL");
});
T("UT-PERM-01", "สิทธิ์หน้ารายการตามตารางบทบาทฉบับ 30/12/2569", () => {
  const all = ["dir_case", "affairs", "case_admin", "board_sec", "subcommittee", "anon_sub", "chairman", "board", "secgen", "sysadmin"];
  const want = {
    "subcommittee-inbox.html": ["subcommittee"], "anonymous-inbox.html": ["anon_sub"], "agenda-registry.html": ["board_sec"],
    "board-inbox.html": ["chairman", "board"], "resolution-inbox.html": ["board_sec"], "meeting-report.html": ["board_sec"],
    "resolution-dispatch.html": ["board_sec"], "number-registry.html": ["affairs", "case_admin", "board_sec"],
    "case-register.html": ["dir_case", "affairs", "case_admin", "board_sec", "secgen"], "dashboard.html": ["dir_case", "affairs", "case_admin", "board_sec", "secgen"],
    "director-list.html": ["dir_case"], "master-data.html": ["sysadmin"]
  };
  for (const [page, roles] of Object.entries(want))
    assert.equal(JSON.stringify(all.filter(r => E.canAccessPage(page, r))), JSON.stringify(all.filter(r => roles.includes(r))), page);
});
T("UT-REF-01", "หน้ารายการแสดงเลขเรื่องหรือเลขอ้างอิงเมื่อไม่มีเลขสำนวน", () => {
  assert.equal(E.caseNoSubstitute({ scenarioSource: { "เลขรับเรื่องร้องเรียน": "0007/2569" } }), "เลขเรื่อง 0007/2569");
  assert.equal(E.caseNoSubstitute({ sourceRef: { type: "DISCLOSURE_REQUEST", no: "12/2569" } }), "เลขคำขอเปิดเผยข้อมูล 12/2569");
  assert.equal(E.caseNoSubstitute({}), "—");
});
T("UT-G71-05", "สำนักงานเลขาธิการเป็นปลายทางภายใน ปิดสำนวนได้ทันทีหลังส่ง", () => {
  const t = E.forwardTarget("SECRETARIAT");
  assert.equal(t.external, false);
  assert.equal(t.requireSignedScan, false);
  assert.equal(t.statutorySlaDays, undefined);
  assert.equal(E.canTransition("RESOLVED", "DISPATCHING", { actorRoleId: "owner", resolution: "FORWARD", forwardTo: "SECRETARIAT" }).ok, false);
});

T("UT-G71-06", "ไต่สวนเพิ่มเติม / เก็บสำนวน / ส่งหน่วยงานต้นสังกัด เป็นกลุ่มของตัวเอง และปิดได้โดยไม่รอฉบับลงนามกลับ", () => {
  assert.equal(E.resolutionGroup71("MORE_INVESTIGATE"), "MORE");
  assert.equal(E.resolutionGroup71("FILE_CLOSED"), "FILE");
  assert.equal(E.resolutionGroup71("FORWARD", "AGENCY"), "AGENCY");
  assert.equal(E.canTransition("RESOLVED", "DISPATCHING", { actorRoleId: "owner", resolution: "FORWARD", forwardTo: "AGENCY" }).ok, false);
  assert.equal(E.computeResolutionStage({ procType: "7.1", status: "RESOLVED", resolution: "FILE_CLOSED" }), 5);
});

console.log(`resolution-rules: ${count} assertions groups passed`);
