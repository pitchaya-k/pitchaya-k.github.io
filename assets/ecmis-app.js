

(function (global) {
'use strict';

const ROLES = [
  /* รองเลขาธิการฯ — ขั้นแรกของทุกสาย 7.1/7.2/7.3 ก่อนเลขาธิการฯ (Plan_A7_Deputy_Role, Task 190):
     ลงความเห็น (บังคับ + ลงนามดิจิทัล) แล้วเสนอเลขาธิการฯ หรือปฏิเสธการรับต้นทาง กจ.5 — ไม่มีอำนาจชี้ซับซ้อน/เร่งด่วน */
  { id:'deputy', login:'Prasert.T', row:1, group:'เลขาธิการฯ/รองเลขาธิการ', title:'รองเลขาธิการคณะกรรมการ ป.ป.ท.',
    name:'นายประเสริฐ ธรรมพิทักษ์', org:'สำนักงาน ป.ป.ท.', lane:'L1', flow:'S0 — ขั้นแรกของกระบวนการพิจารณา', act:'7.1, 7.2, 7.3',
    perms:['view.all','download','deputy.opinion','return'] },

  { id:'secgen', login:'Apichat.S', row:1, group:'เลขาธิการฯ/รองเลขาธิการ', title:'เลขาธิการคณะกรรมการ ป.ป.ท.',
    name:'นายอภิชาติ สุจริตกุล', org:'สำนักงาน ป.ป.ท.', lane:'L1', flow:'S1 / G1 — จุดเริ่มของกระบวนการพิจารณา', act:'7.1, 7.2, 7.3',
    perms:['view.all','download','sign.report213','decide.complex','sign.order24p1','approve.general','return'] },

  { id:'support_sub', login:'Jiraporn.N', row:2, group:'คณะอนุกรรมการสนับสนุนเลขาธิการฯ', title:'อนุกรรมการสนับสนุนเลขาธิการฯ',
    name:'นางสาวจิราพร นิติกิจ', org:'คณะอนุกรรมการสนับสนุนเลขาธิการฯ', lane:'L2', flow:'S2 / G2', act:'7.1, 7.2',
    perms:['view.assigned','download','support.opinion','support.certify','request.moreinfo'], defaultGroup:'group1' },

  { id:'subcommittee', login:'Sumet.N', row:3, group:'คณะอนุกรรมการกลั่นกรองฯ (มีทั้งหมด 8 ชุด)', title:'อนุกรรมการกลั่นกรองฯ',
    name:'นายสุเมธ นิติธรรม', org:'คณะอนุกรรมการกลั่นกรองฯ', lane:'L4', flow:'S5 / G3', act:'7.1, 7.2',
    perms:['view.assigned','download','support.opinion','support.certify'], defaultTeam:'คณะที่ 1' },

  /* 18/12/2569: กระบวนการ 3 พิจารณาบัตรสนเท่ห์ (Process Final 17/12 หน้า 03) — เลน "คณะอนุกรรมการบัตรสนเท่ห์ ชุดที่ 1–2"
     หน้า anonymous-inbox.html (รายการบัตรสนเท่ห์จาก ศรร.) / anonymous-review.html (3.1 → รับ ? → 3.2) · id ตามค่า trop_role anon_sub (DB V1.0.11 ร่าง) */
  { id:'anon_sub', login:'Pornthip.S', row:3, group:'คณะอนุกรรมการบัตรสนเท่ห์ (มีทั้งหมด 2 ชุด)', title:'อนุกรรมการบัตรสนเท่ห์',
    name:'นางพรทิพย์ สัจจธรรม', org:'คณะอนุกรรมการบัตรสนเท่ห์ (มีทั้งหมด 2 ชุด)', lane:'L3', flow:'3.1 / 3.2', act:'3',
    perms:['view.assigned','download','anon.review','anon.opinion'] },

  { id:'chairman', login:'Wichai.Y', row:3, group:'ประธานกรรมการ ป.ป.ท.', title:'ประธานกรรมการ ป.ป.ท.',
    name:'นายวิชัย ยุติธรรม', org:'คณะกรรมการ ป.ป.ท.', lane:'L5', flow:'G4 / S7', act:'7.1, 7.2, 7.3',
    perms:['view.all','download','order.agenda','sign.agenda','sign.order24p3','sign.ruling','vote','bypass.approve','return'] },

  { id:'board_sec', login:'Thanakrit.B', row:4, group:'กลุ่มงานคำวินิจฉัยและมติคณะกรรมการ', title:'เจ้าหน้าที่กลุ่มงานคำวินิจฉัยและมติคณะกรรมการ',
    name:'นายธนกฤต บุญมี', org:'กองบริหารคดี', lane:'L7', flow:'S8 / S10', act:'7.1, 7.2, 7.3',
    perms:['view.all','download','create.agenda','create.invite','record.minutes','lock.pdf','compile.minutes','doc.generate','dispatch.resolution'] },

  { id:'board', login:'Somboon.T', row:5, group:'คณะกรรมการ ป.ป.ท.', title:'กรรมการ ป.ป.ท.',
    name:'นายสมบูรณ์ ธรรมรัฐ', org:'คณะกรรมการ ป.ป.ท.', lane:'L8', flow:'S9 / G5', act:'7.1, 7.2, 7.3',
    perms:['view.all','download','vote','read.agenda.advance'] },

  { id:'affairs', login:'Siriporn.K', row:6, group:'กองบริหารคดี (กลุ่มงานกิจการคณะกรรมการ)', title:'เจ้าหน้าที่กลุ่มงานกิจการคณะกรรมการ',
    name:'นางสาวศิริพร กิจการ', org:'กองบริหารคดี', lane:'L7', flow:'S7 / S11', act:'7.1, 7.2, 7.3',
    perms:['view.all','download','EDIT.MASTER','doc.generate','order24.draft','secrecy.set'] }
  ,
  { id:'case_admin', login:'Kannika.W', row:4, group:'กองบริหารคดี (กลุ่มงานบริหารคดีและบริหารทั่วไป)',
    title:'เจ้าหน้าที่กลุ่มงานบริหารคดีและบริหารทั่วไป',
    name:'นางสาวกรรณิกา วงศ์ศิริ', org:'กองบริหารคดี', lane:'L7', flow:'S7 / S11', act:'7.1, 7.2, 7.3',
    perms:['view.all','download','create.agenda','create.invite','record.minutes','doc.generate','dispatch.resolution'] }
  ,
  /* dir_case (ผอ.กบค.) — คืนกลับเข้าระบบเฉพาะ "ด่านรับรองความเร่งด่วน" (T7): รับรอง/ไม่รับรองใบด่วน
     ก่อนเสนอกลับให้เลขาธิการฯ ยืนยันอีกครั้ง (ดู PENDING_URGENT / PENDING_SECGEN_URGENT_CONFIRM ใน
     STATUS ด้านล่าง) — ไม่มีคิว assign อนุสนับสนุนฯ เหมือนเวอร์ชันเดิมก่อนถูกลบใน ddd7210 */
  { id:'dir_case', login:'Bunlue.S', row:4, group:'กองบริหารคดี', title:'ผู้อำนวยการกองบริหารคดี',
    name:'นายบุญลือ สุขเกษม', org:'กองบริหารคดี', lane:'L7', flow:'S3 / T7', act:'7.1, 7.2',
    perms:['view.assigned','download','urgent.endorse'] },
  /* 30/12/2569: ผู้ดูแลระบบ — ใช้เฉพาะหน้าจัดการข้อมูลหลัก (เล่ม 4 V2.4 RES-044) */
  { id:'sysadmin', login:'Admin.A7', row:0, group:'ผู้ดูแลระบบ', title:'ผู้ดูแลระบบ',
    name:'ผู้ดูแลระบบ', org:'สำนักงาน ป.ป.ท.', lane:'', flow:'—', act:'—',
    perms:['admin.master'] }
];

/* 18/12/2569 (Process Final 17/12): ตัดขั้นรองเลขาธิการฯ ออกจากแถบขั้นตอน แต่เก็บโค้ดเดิมไว้
   เปิดกลับ: เปลี่ยน SHOW_DEPUTY_STEP เป็น true (ขั้น "พิจารณา / ลงความเห็น — รองเลขาธิการฯ" จะกลับมาเป็นขั้นแรก)
   SHOW_COMPLEX_SUPPORT_STEP: ขั้น ผอ.กบค. มอบหมายคณะอนุสนับสนุนฯ / คณะอนุสนับสนุนฯ / เลขาธิการฯ พิจารณาอีกครั้ง (อยู่กิจกรรมที่ 5) — true เพื่อแสดงกลับ
   SHOW_URGENT_CERTIFY_STEP: ขั้น ผอ.กบค. รับรองเหตุผลเร่งด่วน / เลขาธิการฯ ยืนยันวาระด่วน (ไม่มีใน flow ใบด่วนใหม่) — true เพื่อแสดงกลับ
   SHOW_CHAIR_ASSIGN_72: ขั้นประธานฯ ลงนามมอบหมายซ้อนหลัง 2.1 (PENDING_CHAIRMAN_72) — true เพื่อแสดงกลับ
   เมื่อ SHOW_DEPUTY_STEP=false สำนวนที่ค้างสถานะ PENDING_DEPUTY(_72) จะแสดงเป็นรอเลขาธิการฯ (PENDING_SECGEN(_72)) ด้วย set2NormalizeCase()
   (บทบาท/หน้า/transition ของรองเลขาธิการฯ ยังอยู่ครบ) */
const SHOW_DEPUTY_STEP = false;
const SHOW_COMPLEX_SUPPORT_STEP = false;
const SHOW_URGENT_CERTIFY_STEP = false;
const SHOW_CHAIR_ASSIGN_72 = false;
/* 18/12/2569 (รอบ 2): ประธานฯ ลงนามรายงานวินิจฉัยชี้มูล (PENDING_SIGN_RULING_72) ไม่มีใน Process Final 17/12 หน้า 07
   ซ่อนจากแถบขั้นตอนและคิวประธานฯ — เปิดกลับ: เปลี่ยนเป็น true */
const SHOW_SIGN_RULING_STEP = false;
/* 18/12/2569 (รอบ 2): ป้ายขั้นประชุม — 5.1 อยู่เลนคณะกรรมการ ป.ป.ท. ส่วน 5.2 จัดทำมติเป็นกลุ่มงานคำวินิจฉัยฯ (Process Final หน้า 05) */
const MEETING_STEP_LABEL = '5.1 พิจารณามีมติ / 5.2 จัดทำมติ';
const MEETING_STEP_ROLE = 'คณะกรรมการ ป.ป.ท. / กลุ่มงานคำวินิจฉัยและมติคณะกรรมการ';
const DOC_TYPES = {
  '213': {
    code:'213', label:'รายงานการไต่สวนเบื้องต้น (แบบ ปปท. ๒-๑๓)', short:'รายงานแบบ ปปท. ๒-๑๓',
    sla:{ waitSign:5, completeSign:3 }
  },
  '644': {
    code:'644', label:'รายงานการไต่สวนข้อเท็จจริง (แบบ ปปท. ๖-๔๔)', short:'รายงานแบบ ปปท. ๖-๔๔',
    sla:{ waitSign:15, completeSign:15 }
  },

  RULING: {
    code:'RULING', label:'รายงานการไต่สวนเพื่อวินิจฉัยชี้มูล (ม.24 วรรคท้าย)', short:'รายงานวินิจฉัยชี้มูล',
    sla:{ waitSign:15, completeSign:15 }
  },

  GENERAL: {
    /* 18/12/2569 (รอบ 2): ตัดรหัส '(กิจกรรม 7.3)' ออกจากชื่อเอกสาร */ code:'GENERAL', label:'บันทึกเสนอเรื่องทั่วไป / ข้อกฎหมาย / กิจการคณะกรรมการ', short:'เรื่องทั่วไป/ข้อกฎหมาย',
    sla:{ waitSign:5, completeSign:5 }
  }
};

const SIGN_PHASE = {
  WAIT:     { key:'WAIT',     label:'รอเลขาธิการฯ ลงนาม',       slaKey:'waitSign' },
  COMPLETE: { key:'COMPLETE', label:'ลงนามแล้ว รอส่งต่อให้ครบ', slaKey:'completeSign' }
};

function secgenSlaLimit(kase){
  const dt = DOC_TYPES[kase.docType] || DOC_TYPES['213'];
  const ph = SIGN_PHASE[kase.signPhase] || SIGN_PHASE.WAIT;
  return dt.sla[ph.slaKey];
}

const PERM_DEFS = [
  { k:'view.all',      cat:'การเข้าถึง', label:'ดูสำนวนได้ทุกเรื่อง' },
  { k:'view.own',      cat:'การเข้าถึง', label:'ดูได้เฉพาะสำนวนของตนเอง', note:'ชีตแถว 17' },
  { k:'view.assigned', cat:'การเข้าถึง', label:'ดูได้เฉพาะสำนวนที่ได้รับมอบหมายให้คณะของตน' },
  { k:'download',      cat:'การเข้าถึง', label:'ดาวน์โหลดเอกสารได้ทุกเรื่อง' },
  { k:'download.own',  cat:'การเข้าถึง', label:'ดาวน์โหลดได้เฉพาะสำนวนของตนเอง', note:'ชีตแถว 17' },
  { k:'EDIT.MASTER',   cat:'การแก้ไข',  label:'แก้ไขมติ / คำสั่ง / รายงานในระบบ',
    note:'สิทธิพิเศษสูงสุด — ชีตแถว 15 ระบุว่ามีเพียง 7 คนเท่านั้น (เจ้าหน้าที่กลุ่มงานกิจการฯ 6 + กบค. 1)', critical:true },
  { k:'record.minutes',cat:'การแก้ไข',  label:'บันทึกมติที่ประชุมเข้าระบบ' },
  { k:'lock.pdf',      cat:'การแก้ไข',  label:'ล็อกไฟล์ PDF มติ' },
  { k:'compile.minutes',cat:'การแก้ไข', label:'Auto-compile รายงานการประชุมรวม' },
  { k:'create.agenda', cat:'การแก้ไข',  label:'จัดทำระเบียบวาระการประชุม' },
  { k:'create.invite', cat:'การแก้ไข',  label:'จัดทำหนังสือเชิญประชุม' },
  { k:'secrecy.set',   cat:'การแก้ไข',  label:'กำหนดชั้นความลับของเอกสาร' },
  { k:'order24.draft', cat:'การแก้ไข',  label:'ร่างคำสั่งแต่งตั้งคณะไต่สวน ม.24' },
  { k:'doc.generate',  cat:'การแก้ไข',  label:'สร้างเอกสารจากแบบร่างอัตโนมัติ' },
  { k:'sign.report213',cat:'การลงนาม',  label:'ลงนามดิจิทัลรายงานแบบ ปปท. ๒-๑๓ / ๖-๔๔' },
  { k:'sign.agenda',   cat:'การลงนาม',  label:'ลงนามสั่งบรรจุวาระการประชุม' },
  { k:'sign.order24p1',cat:'การลงนาม',  label:'ลงนามคำสั่ง ม.24 วรรคหนึ่ง (องค์คณะ)' },
  { k:'sign.order24p3',cat:'การลงนาม',  label:'ลงนามคำสั่ง ม.24 วรรคสาม (คณะอนุกรรมการไต่สวน)' },
  { k:'sign.ruling',   cat:'การลงนาม',  label:'ลงนามรายงานวินิจฉัยชี้มูล' },
  { k:'sign.general',  cat:'การลงนาม',  label:'ลงนามหนังสือทั่วไป' },
  { k:'certify.urgent',cat:'จุดควบคุม', label:'รับรองเหตุผลเร่งด่วนบนใบด่วน',
    note:'จุดควบคุม Bypass — ชีตแถว 20', critical:true },
  { k:'bypass.approve',cat:'จุดควบคุม', label:'สั่งบรรจุวาระด่วนข้ามอนุกลั่นกรองฯ', note:'ชีตแถว 1' },
  { k:'assign.subcommittee',cat:'จุดควบคุม', label:'กระจายสำนวนเข้าคณะอนุกลั่นกรองฯ (มีทั้งหมด 8 ชุด)' },
  { k:'decide.complex',cat:'จุดควบคุม', label:'ตัดสินว่าเป็นเรื่องยุ่งยากซับซ้อน (G1)' },
  { k:'return',        cat:'จุดควบคุม', label:'ส่งคืนสายงานต้นทาง (Return)' },
  { k:'vote',          cat:'การประชุม', label:'ลงมติในที่ประชุมคณะกรรมการ',
    note:'กรรมการที่มีส่วนได้เสียถูกกันสิทธิ์นี้ตาม ม.20 — ชีตแถว 2', critical:true },
  { k:'read.agenda.advance', cat:'การประชุม', label:'อ่านระเบียบวาระล่วงหน้า 3 วัน' },
  { k:'present.board', cat:'การประชุม', label:'ชี้แจงต่อบอร์ดแทนนักสืบ (ชั้นไต่สวนเบื้องต้น)', note:'ชีตแถว 10' },
  { k:'present.board.ruling', cat:'การประชุม', label:'ชี้แจงต่อบอร์ดด้วยตนเอง (ชั้นวินิจฉัยชี้มูล)' },
  { k:'screen.vote',   cat:'การประชุม', label:'ลงมติกลั่นกรองในคณะอนุกลั่นกรองฯ' },
  { k:'screen.minutes',cat:'การประชุม', label:'บันทึกมติคณะอนุกลั่นกรองฯ' },
  { k:'support.opinion',cat:'การประชุม',label:'เสนอความเห็นคณะอนุสนับสนุนฯ' },
  { k:'support.certify',cat:'การประชุม',label:'รับรองมติคณะอนุสนับสนุนฯ' },
  { k:'support.minutes',cat:'การประชุม',label:'บันทึกมติคณะอนุสนับสนุนฯ' },
  { k:'request.moreinfo',cat:'การประชุม',label:'ขอเอกสาร/ข้อมูลเพิ่มเติมจากเจ้าของสำนวน' },
  { k:'ack.resolution',cat:'ปลายน้ำ',   label:'บันทึกรับมติในระบบ' },
  { k:'urgent.request',cat:'ปลายน้ำ',   label:'ยื่นใบด่วนขอบรรจุวาระ' },
  { k:'urgent.endorse',cat:'ปลายน้ำ',   label:'เห็นชอบใบด่วนเบื้องต้นก่อนส่ง กบค.' },
  { k:'dispatch.resolution',cat:'ปลายน้ำ',label:'ส่งมติคืนกอง / สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต' },
  { k:'dispatch.nacc', cat:'ปลายน้ำ',   label:'ทำหนังสือนำส่งสำนวนถึง ป.ป.ช.' },
  { k:'track.discipline',cat:'ปลายน้ำ', label:'ติดตามผลการดำเนินการทางวินัย (เชื่อมระบบบริหารจัดการ การตรวจสอบประวัติบุคคลและกระบวนงานภายหลังที่คณะกรรมการ ป.ป.ท. มีมติ)' },
  { k:'intake.screen', cat:'ปลายน้ำ',   label:'ลงรับและคัดกรองสำนวนอิเล็กทรอนิกส์' },
  { k:'intake.route',  cat:'ปลายน้ำ',   label:'รับเรื่องจากสารบรรณและส่งเข้าอนุกลั่นกรองฯ' },
  { k:'route.subcommittee',cat:'ปลายน้ำ',label:'ส่งเรื่องเข้าอนุกลั่นกรองฯ ตามคำสั่งประธานฯ' },
  { k:'memo.submit',   cat:'ปลายน้ำ',   label:'จัดทำบันทึกเสนอนำเรียนประธานฯ' },
  { k:'legal.opinion', cat:'ปลายน้ำ',   label:'จัดทำบันทึกความเห็นทางกฎหมาย' },
  { k:'docnumber.issue',cat:'ปลายน้ำ',  label:'ออกเลขหนังสือ / เลขคำสั่ง', note:'นอกขอบเขต E-CMIS' },
  { k:'admin.master',  cat:'ผู้ดูแลระบบ',label:'จัดการข้อมูลหลัก' },
  { k:'admin.sla',     cat:'ผู้ดูแลระบบ',label:'ตั้งค่าจำนวนวันแจ้งเตือน SLA' },
  { k:'admin.users',   cat:'ผู้ดูแลระบบ',label:'บริหารผู้ใช้ ประเภทตำแหน่ง และสิทธิ์' },
  { k:'admin.reassign',cat:'ผู้ดูแลระบบ',label:'Re-assign ผู้พิจารณากรณีลา / ตำแหน่งว่าง' },
  { k:'audit.view',    cat:'ผู้ดูแลระบบ',label:'ดู Audit Log' }
];

function can(permKey, roleId){
  const r = getRole(roleId || currentRoleId());
  return !!(r.perms && r.perms.includes(permKey));
}

function canEditMaster(roleId){ return can('EDIT.MASTER', roleId); }

function canViewCase(kase, roleId){
  const r = getRole(roleId || currentRoleId());
  if(can('view.all', r.id)) return true;
  if(can('view.assigned', r.id)) {
    /* dir_case (ผอ.กบค.) เห็นสำนวนด่วนที่ "กำลัง" รอการรับรองของตนจริง — เช็คจาก status
       ปัจจุบัน (เหมือน inboxFor() ที่ใช้ STATUS[c.status].owner==='dir_case') ไม่ใช่ flag
       kase.urgent/urgent72 ที่ตั้งครั้งเดียวแล้วไม่เคยเคลียร์ ไม่งั้นเคสเก่าที่ผ่านขั้นนี้ไปนาน
       แล้วจะค้างโผล่ในลิสต์ตลอดไป — รวม PENDING_SECGEN_URGENT_CONFIRM(_72) ด้วยเพื่อให้เห็น KPI
       "รับรองแล้ว" (เคสที่ตนรับรองไปแล้ว รอเลขาธิการฯ ยืนยันซ้ำ) ไม่ใช่แค่คิวที่ยังไม่ได้ทำ */
    // 2026-09-28: เพิ่มคิวสำนวนซับซ้อนรอออกเลขทะเบียนคุม/มอบหมายคณะอนุสนับสนุนฯ (ดู
    // docs/memory/plans/2026-09-28-complex-case-dir-case-assign.md)
    if (r.id === 'dir_case') return ['PENDING_URGENT', 'PENDING_URGENT_72', 'PENDING_SECGEN_URGENT_CONFIRM', 'PENDING_SECGEN_URGENT_CONFIRM_72', 'PENDING_SUPPORT_ASSIGN', 'PENDING_SUPPORT_ASSIGN_72'].includes(kase.status);
    return !!kase.subCommittee || kase.complex;
  }
  if(can('view.own', r.id)) return kase.owner === r.name || kase.ownerOrg === r.org;
  return false;
}

const STATUS = {

  DRAFT:            { label:'ร่างรายงานแบบ ปปท. ๒-๑๓ (ในกอง/เขต)',   cls:'st-draft',    owner:'owner',        scope:'UPSTREAM' },
  RETURNED:         { label:'ส่งคืนสายงานต้นทาง — รอแก้ไข',        cls:'st-returned', owner:'owner',        scope:'UPSTREAM' },
  PENDING_SECTION:  { label:'รอหัวหน้ากลุ่มงาน (ในกอง/เขต)', cls:'st-pending',  owner:'section_head', scope:'UPSTREAM' },
  PENDING_DIRECTOR: { label:'รอ ผอ.กอง / ผอ.เขต',           cls:'st-pending',  owner:'director',     scope:'UPSTREAM' },
  /* Task 190: ย้ายจากชั้นต้นทาง กจ.5 มาเป็นขั้นแรกของ กจ.7 (ไม่มี scope UPSTREAM แล้ว) */
  PENDING_DEPUTY:   { label:'รอรองเลขาธิการฯ พิจารณา',       cls:'st-pending',  owner:'deputy' },

  PENDING_SECGEN:   { label:'รอเลขาธิการฯ ลงนาม',         cls:'st-pending',  owner:'secgen' },
  /* 2026-09-28: สำนวนซับซ้อนต้องผ่าน ผอ.กบค. ออกเลขทะเบียนคุม + มอบหมายคณะอนุสนับสนุนก่อน (เดิมเลขาฯ
     มอบหมายเอง) — ดู docs/memory/plans/2026-09-28-complex-case-dir-case-assign.md */
  PENDING_SUPPORT_ASSIGN: { label:'รอ ผอ.กบค. ออกเลขทะเบียนคุม / มอบหมายคณะอนุกรรมการกลั่นกรอง', cls:'st-pending', owner:'dir_case' },
  IN_SUPPORT_SUB:   { label:'ส่งให้คณะอนุสนับสนุนฯ พิจารณาแล้ว', cls:'st-review', owner:'support_sub' },
  PENDING_URGENT:   { label:'รอ ผอ.กบค. รับรองใบด่วน',     cls:'st-urgent',   owner:'dir_case' },
  PENDING_SECGEN_URGENT_CONFIRM: { label:'รอเลขาธิการฯ ยืนยันวาระด่วน (กบค. รับรองแล้ว)', cls:'st-pending', owner:'secgen' },
  /* 2026-09-23: gate คัดกรองความยุ่งยากของ affairs ถูกจำกัดให้เหลือเฉพาะสาย 7.2 เท่านั้น (ดู
     docs/memory/plans/2026-09-23-scope-complexity-gate-to-72-only.md) — สาย 7.1 กลับไปยิงตรงเข้า
     PENDING_CHAIRMAN เหมือนก่อนมีงาน 2026-09-17 แล้ว PENDING_CASE_ADMIN_SCREEN/PENDING_CHAIRMAN_ASSIGN
     (ไม่มี _72) จึงถูกลบออกจากที่นี่ — ดู entry คู่ขนาน _72 ด้านล่างซึ่งยังใช้งานอยู่ */
  PENDING_CHAIRMAN: { label:'รอประธานฯ สั่งการ',           cls:'st-pending',  owner:'chairman' },
  /* 18/12/2569 (รอบ 2): ป้ายใช้ชื่อเลนตาม Process Final หน้า 02 — เดิม 'อยู่อนุกลั่นกรองฯ' */
  IN_SCREENING:     { label:'2.3–2.4 คณะอนุกรรมการกลั่นกรองฯ (มีทั้งหมด 8 ชุด)',           cls:'st-review',   owner:'subcommittee' },
  SCREENING_MORE_INFO: { label:'อนุกลั่นกรองฯ ขอข้อมูลเพิ่มเติม', cls:'st-review', owner:'subcommittee' },
  /* 7.1 หลังคณะอนุกลั่นกรองฯ พิจารณาเสร็จ ต้องให้ประธานฯ ลงนามสั่งบรรจุวาระก่อน (drawio V3.0 กล่อง p1_n6c, Task 164) */
  PENDING_SIGN_AGENDA: { label:'รอประธานฯ ลงนามสั่งบรรจุวาระ', cls:'st-pending', owner:'chairman' },
  AGENDA_SET:       { label:'รอบรรจุวาระ',                cls:'st-agenda',   owner:'board_sec' },

  IN_MEETING:       { label:'อยู่ระหว่างประชุมบอร์ด',      cls:'st-review',   owner:'board_sec' },
  DEFERRED:         { label:'เลื่อน/ถอนวาระ — รอเลขวาระใหม่', cls:'st-returned', owner:'affairs' },
  RESOLVED_PENDING: { label:'มีมติแล้ว รอล็อก PDF/ลงนาม',  cls:'st-pending',  owner:'board_sec' },
  RESOLVED:         { label:'มีมติแล้ว',                  cls:'st-done',     owner:'board_sec' },
  DISPATCHING:      { label:'ส่งมติออกแล้ว รอไฟล์ลงนามกลับ', cls:'st-pending',  owner:'owner' },
  CLOSED:           { label:'ปิดสำนวน',                   cls:'st-closed',   owner:null },
  /* สายหลักเดิมไม่มีสถานะ "ส่งคำสั่ง ม.24 ให้ผู้มีอำนาจลงนามแล้ว รอลงนาม" เทียบเท่า
     PENDING_SIGN_RULING_72 ของสาย 7.2 เลย — order.html เดิมจึงต้องอาศัย role ปัจจุบันตรงกับ
     ผู้ลงนามเป๊ะๆ ถึงจะลงนามได้ ไม่มีการส่งต่อเข้าคิวจริงของอีกฝ่าย แยกเป็น 2 สถานะเพราะผู้ลงนาม
     คำสั่ง ม.24 ต่างกันตามระดับคำสั่ง (ปปท.5-02/5-08 ระดับคณะกรรมการ → ประธานฯ, ปปท.5-05/5-17
     ระดับสำนักงาน → เลขาธิการฯ) owner จึงต้อง static คนละค่ากัน */
  PENDING_SIGN_ORDER_CHAIRMAN: { label:'รอประธานฯ ลงนามคำสั่ง ม.24',      cls:'st-pending', owner:'chairman' },
  PENDING_SIGN_ORDER_SECGEN:   { label:'รอเลขาธิการฯ ลงนามคำสั่ง ม.24',   cls:'st-pending', owner:'secgen' },
  /* ปลายทางจริงของ order.html หลังลงนามคำสั่ง ม.24 เสร็จสมบูรณ์ (act==='save_order') — เดิมโค้ด
     เขียนคำว่า 'UNDER_INVESTIGATION' ตรงๆ โดยไม่เคย formalize เข้า STATUS/STATUS_CODE เลย จึงไม่มี
     ทาง persist ค่านี้ลง trr_status (CHAR(3)) ได้จริง เพิ่มเข้ามาให้ครบตอนต่อ Supabase */
  UNDER_INVESTIGATION: { label:'อยู่ระหว่างไต่สวนตามคำสั่ง ม.24', cls:'st-active', owner:null },

  PENDING_SECTION_72:  { label:'รอหัวหน้ากลุ่มงาน (รายงานวินิจฉัยชี้มูล)',      cls:'st-pending', owner:'section_head' },
  PENDING_DIRECTOR_72: { label:'รอ ผอ.กอง / ผอ.เขต (รายงานวินิจฉัยชี้มูล)',      cls:'st-pending', owner:'director' },
  PENDING_DEPUTY_72:   { label:'รอรองเลขาธิการฯ พิจารณา (รายงานวินิจฉัยชี้มูล)', cls:'st-pending', owner:'deputy' },
  RETURNED_72:         { label:'ปฏิเสธการรับเจ้าของสำนวน (รายงานวินิจฉัยชี้มูล)',      cls:'st-returned', owner:'owner' },
  PENDING_SECGEN_72:   { label:'รอเลขาธิการฯ พิจารณา / ลงนาม (วินิจฉัยชี้มูล)',   cls:'st-pending', owner:'secgen' },
  PENDING_SUPPORT_ASSIGN_72: { label:'รอ ผอ.กบค. ออกเลขทะเบียนคุม / มอบหมายคณะอนุกรรมการกลั่นกรอง (วินิจฉัยชี้มูล)', cls:'st-pending', owner:'dir_case' },
  IN_SUPPORT_SUB_72:   { label:'ส่งคณะอนุสนับสนุนเลขาธิการฯ พิจารณาแล้ว',        cls:'st-review',  owner:'support_sub' },
  PENDING_URGENT_72:   { label:'รอ ผอ.กบค. รับรองเหตุผลเร่งด่วน',                cls:'st-urgent',  owner:'dir_case' },
  PENDING_SECGEN_URGENT_CONFIRM_72: { label:'รอเลขาธิการฯ ยืนยันวาระด่วน (วินิจฉัยชี้มูล)', cls:'st-pending', owner:'secgen' },
  PENDING_CHAIRMAN_URGENT_72: { label:'รอประธานฯ ลงนามมอบหมาย / บรรจุวาระด่วน',  cls:'st-pending', owner:'chairman' },
  /* gate คัดกรองความยุ่งยากสาย 7.2 (2026-09-17, แก้ owner เป็น affairs เมื่อ 2026-09-17) — ตั้งแต่
     2026-09-23 gate นี้ใช้เฉพาะสาย 7.2 เท่านั้น (สาย 7.1 ถูกตัดออกแล้ว ดูคอมเมนต์ที่ PENDING_CHAIRMAN
     ด้านบน และ docs/memory/plans/2026-09-23-scope-complexity-gate-to-72-only.md) */
  PENDING_CASE_ADMIN_SCREEN_72: { label:'รอประธานฯ ลงรับ / คัดกรอง (วินิจฉัยชี้มูล)', cls:'st-pending', owner:'chairman' },
  PENDING_CHAIRMAN_ASSIGN_72:   { label:'รอประธานฯ ลงนามสั่งบรรจุวาระ (ไม่ซับซ้อน — วินิจฉัยชี้มูล)', cls:'st-pending', owner:'chairman' },
  PENDING_AFFAIRS_OPINION_72:   { label:'รอกลุ่มงานกิจการฯ ทำความเห็นเสนอ (ไม่ซับซ้อน — วินิจฉัยชี้มูล)', cls:'st-pending', owner:'affairs' },
  PENDING_CHAIRMAN_72: { label:'รอประธานฯ ลงนามมอบหมาย (ส่งคณะอนุกลั่นกรองฯ)',   cls:'st-pending', owner:'chairman' },
  /* 18/12/2569 (รอบ 2): เดิม 'อยู่คณะอนุกลั่นกรองเรื่องไต่สวนข้อเท็จจริง' */
  IN_SCREENING_72:     { label:'2.3–2.4 คณะอนุกรรมการกลั่นกรองฯ (มีทั้งหมด 8 ชุด) (ไต่สวนชี้มูล)',      cls:'st-review',  owner:'subcommittee' },
  SCREENING_MORE_INFO_72: { label:'อนุกลั่นกรองฯ ขอข้อมูลเพิ่มเติม (วินิจฉัยชี้มูล)', cls:'st-review', owner:'subcommittee' },
  PENDING_SIGN_AGENDA_72: { label:'รอประธานฯ ลงนามสั่งบรรจุวาระ (วินิจฉัยชี้มูล)', cls:'st-pending', owner:'chairman' },
  PENDING_INVITE_72:   { label:'รอจัดทำหนังสือเชิญประชุม',                       cls:'st-pending', owner:'board_sec' },
  IN_MEETING_72:       { label:'อยู่ระหว่างประชุมบอร์ด (วินิจฉัยชี้มูล)',         cls:'st-review',  owner:'board_sec' },
  RESOLVED_PENDING_72: { label:'มีมติแล้ว รอจัดทำรายงานวินิจฉัยชี้มูล',          cls:'st-pending', owner:'affairs' },
  PENDING_SIGN_RULING_72: { label:'รอประธานฯ ลงนามรายงานวินิจฉัยชี้มูล',         cls:'st-pending', owner:'chairman' },
  PENDING_AREA_NOTICE_72: { label:'รอพื้นที่บันทึกรับมติ / แจ้งผล (ม.32)',       cls:'st-pending', owner:'affairs' },
  DISPATCHING_NACC_72:    { label:'รอส่งเรื่องให้ ป.ป.ช. (นอกอำนาจ ม.19)',       cls:'st-pending', owner:'affairs' },
  PENDING_DISPATCH_GUILTY_72: { label:'ชี้มูลความผิดแล้ว รอส่งดำเนินคดี',        cls:'st-review',  owner:'affairs' },
  CLOSED_72: { label:'ปิดสำนวน — จบกระบวนการ',                      cls:'st-closed',  owner:null }
};

// รหัสสถานะ CHAR(3) ตามที่ออกแบบไว้ใน tbl_res_request.trr_status (res_db.json) —
// บล็อก 000-099 = สายงานหลัก, บล็อก 100-199 = สายรายงานวินิจฉัยชี้มูล (คีย์ลงท้าย _72)
const STATUS_CODE = {
  DRAFT:'000', RETURNED:'001', PENDING_SECTION:'002', PENDING_DIRECTOR:'003', PENDING_DEPUTY:'004',
  PENDING_SECGEN:'005', IN_SUPPORT_SUB:'006', PENDING_URGENT:'007',
  PENDING_CHAIRMAN:'009', IN_SCREENING:'010', AGENDA_SET:'011', IN_MEETING:'012', DEFERRED:'013',
  RESOLVED_PENDING:'014', RESOLVED:'015', DISPATCHING:'016', CLOSED:'017',
  PENDING_SIGN_ORDER_CHAIRMAN:'018', PENDING_SIGN_ORDER_SECGEN:'019', UNDER_INVESTIGATION:'020',
  SCREENING_MORE_INFO:'021', PENDING_SECGEN_URGENT_CONFIRM:'022', PENDING_SUPPORT_ASSIGN:'025',
  PENDING_SIGN_AGENDA:'026',
  // 023/024 (PENDING_CASE_ADMIN_SCREEN/PENDING_CHAIRMAN_ASSIGN, สาย 7.1) เลิกใช้แล้วตั้งแต่ 2026-09-23
  // (ดู docs/memory/plans/2026-09-23-scope-complexity-gate-to-72-only.md) — โค้ดคีย์ถูกลบออก แต่ไม่ต้อง
  // แตะ Supabase CHECK constraint เพราะไม่มีผลเสีย

  PENDING_SECTION_72:'100', PENDING_DIRECTOR_72:'101', PENDING_DEPUTY_72:'102', RETURNED_72:'103',
  PENDING_SECGEN_72:'104', IN_SUPPORT_SUB_72:'105', PENDING_URGENT_72:'106', PENDING_CHAIRMAN_URGENT_72:'107',
  IN_SCREENING_72:'108', PENDING_INVITE_72:'109', IN_MEETING_72:'110', RESOLVED_PENDING_72:'111',
  PENDING_SIGN_RULING_72:'112', PENDING_AREA_NOTICE_72:'113', DISPATCHING_NACC_72:'114',
  PENDING_DISPATCH_GUILTY_72:'115', CLOSED_72:'116', SCREENING_MORE_INFO_72:'117',
  PENDING_CHAIRMAN_72:'118', PENDING_SIGN_AGENDA_72:'119', PENDING_SECGEN_URGENT_CONFIRM_72:'120',
  PENDING_CASE_ADMIN_SCREEN_72:'121', PENDING_CHAIRMAN_ASSIGN_72:'122', PENDING_SUPPORT_ASSIGN_72:'123',
  PENDING_AFFAIRS_OPINION_72:'124'
  // 025/123 ต้องคลาย Supabase CHECK constraint ก่อน (tbl_res_request_trr_status_check เดิมรับแค่
  // 000-024, 100-122 — probe 2026-09-28) ดู plan 2026-09-28-complex-case-dir-case-assign
};
const CODE_STATUS = Object.fromEntries(Object.entries(STATUS_CODE).map(([k, v]) => [v, k]));

const TRANSITIONS = [

  /* รองเลขาธิการฯ ขั้นแรกของ กจ.7 (Task 190) — ใช้ร่วมกันทั้งสาย 7.1 และ 7.3 */
  { from:'PENDING_DEPUTY', to:'PENDING_SECGEN', event:'DEPUTY_PROPOSE', actor:'deputy',
    ref:'ลงความเห็นและเสนอเลขาธิการฯ', guard:k => !!String(k.deputyOpinion || '').trim(),
    note:'รองเลขาธิการฯ ลงความเห็น (บังคับ) และลงนามดิจิทัล แล้วเสนอเลขาธิการฯ' },
  { from:'PENDING_DEPUTY', to:'RETURNED', event:'DEPUTY_RETURN', actor:'deputy',
    ref:'ปฏิเสธการรับ ส่งคืนสายงานต้นทาง', note:'รองเลขาธิการฯ ปฏิเสธการรับสายงานต้นทางพร้อมเหตุผล' },

  { from:'PENDING_SECGEN', to:'PENDING_SUPPORT_ASSIGN', event:'SIGN_COMPLEX', actor:'secgen',
    ref:'เสนอเลขาธิการฯ', guard:k => g1Triggers(k).required,
    note:'สำนวนซับซ้อน หรือความเห็นในสายบังคับบัญชาไม่ตรงกัน — ส่ง ผอ.กบค. พร้อมใบบันทึกซับซ้อน (2026-09-28)' },
  /* 18/12/2569 Process Final 17/12 หน้า 01: ด่วน → 1.2 ให้ความเห็นกำกับใบด่วน → ไป 4 (ประธานฯ 4.1) ไม่ผ่าน ผอ.กบค.
     เดิม to:'PENDING_URGENT' (รอ ผอ.กบค. รับรอง) — transitions ของ ผอ.กบค. ด้านล่างเก็บไว้แต่ไม่มีทางเข้าแล้ว */
  { from:'PENDING_SECGEN', to:'PENDING_CHAIRMAN', event:'SIGN_URGENT', actor:'secgen',
    ref:'1.2 ให้ความเห็นกำกับใบด่วน — เสนอประธานฯ ลงนามบรรจุวาระ (4.1)', guard:k => !g1Triggers(k).required && !!k.urgent,
    note:'เรื่องด่วน — เลขาธิการฯ ให้ความเห็นกำกับใบด่วน (1.2) แล้วเสนอประธานฯ ลงนามบรรจุวาระ (4.1)' },
  { from:'PENDING_SECGEN', to:'PENDING_CHAIRMAN', event:'SIGN_NORMAL', actor:'secgen',
    ref:'เสนอตามขั้นตอนปกติ', guard:k => !g1Triggers(k).required && !k.urgent,
    note:'กรณีไม่ใช่เรื่องซับซ้อน และไม่มีใบด่วน — เข้าคิวประธานฯ ตรงๆ (2026-09-23: ตัด gate คัดกรอง ' +
         'ความยุ่งยากของ affairs ออกจากสาย 7.1 แล้ว gate นี้เหลือเฉพาะสาย 7.2 — ดู ' +
         'docs/memory/plans/2026-09-23-scope-complexity-gate-to-72-only.md)' },
  { from:'PENDING_SECGEN', to:'RETURNED', event:'RETURN_TO_SOURCE', actor:'secgen',
    ref:'ส่งคืนสายงานต้นทาง', note:'ส่งคืนเรื่องกลับสายงานต้นทาง' },

  { from:'PENDING_SUPPORT_ASSIGN', to:'IN_SUPPORT_SUB', event:'ASSIGN_SUPPORT_SUB', actor:'dir_case',
    ref:'ออกเลขทะเบียนคุม / มอบหมายคณะอนุสนับสนุนฯ',
    note:'ผอ.กบค. ออกเลขทะเบียนคุม (ทค.N/ปี) และเลือกคณะที่ 1/2 — ไม่มีทางปฏิเสธการรับ (อำนาจวินิจฉัยความซับซ้อน ' +
         'เป็นของเลขาธิการฯ ตาม ม.24 วรรคสาม) ดู docs/memory/plans/2026-09-28-complex-case-dir-case-assign.md' },

  /* คณะอนุสนับสนุนฯ ส่งความเห็นคืนเลขาธิการฯ เสมอ (support-subcommittee.html เขียน PENDING_SECGEN ตรง) —
     เดิม entry ตรงนี้ชี้ไป PENDING_CHAIRMAN/PENDING_URGENT ซึ่งไม่ตรงกับการทำงานจริง แก้ 2026-09-28 (Q-D) */
  { from:'IN_SUPPORT_SUB', to:'PENDING_SECGEN', event:'SUPPORT_OPINION_RETURNED', actor:'support_sub',
    ref:'เสนอความเห็นคืนเลขาธิการฯ', note:'แนบใบบันทึกความเห็นอนุสนับสนุน — เลขาธิการฯ พิจารณาและลงนามต่อ' },

  { from:'PENDING_URGENT', to:'PENDING_SECGEN_URGENT_CONFIRM', event:'URGENT_CERTIFY', actor:'dir_case',
    ref:'รับรองเหตุผลเร่งด่วน', note:'ผอ.กบค. ลงนามรับรองเหตุผลเร่งด่วน — ส่งกลับให้เลขาธิการฯ ยืนยันอีกครั้งก่อนเข้าคิวประธานฯ' },
  { from:'PENDING_URGENT', to:'IN_SCREENING', event:'URGENT_REJECT', actor:'dir_case',
    ref:'ไม่เห็นด้วยว่าด่วน', guard:k => !isCase73(k),
    note:'ผอ.กบค. ไม่เห็นด้วยว่าเป็นเรื่องด่วน — ปรับเข้าสู่เส้นทางกลั่นกรองปกติ' },
  /* 7.3 ไม่มีคณะอนุกลั่นกรองฯ (2026-10-01) — ไม่รับรองด่วนแล้วเข้าคิวประธานฯ แบบไม่ด่วน */
  { from:'PENDING_URGENT', to:'PENDING_CHAIRMAN', event:'URGENT_REJECT_73', actor:'dir_case',
    ref:'ไม่เห็นด้วยว่าด่วน (เรื่องทั่วไป/กกม.)', guard:k => isCase73(k),
    note:'ผอ.กบค. ไม่เห็นด้วยว่าเป็นเรื่องด่วน — 7.3 ไม่มีคณะอนุกลั่นกรองฯ จึงเข้าคิวประธานฯ ตามขั้นตอนปกติ (ไม่บรรจุวาระด่วน)' },
  { from:'PENDING_SECGEN_URGENT_CONFIRM', to:'PENDING_CHAIRMAN', event:'URGENT_CONFIRM', actor:'secgen',
    ref:'ยืนยันเสนอวาระด่วนต่อประธานฯ', note:'เลขาธิการฯ ยืนยันอีกครั้งหลัง ผอ.กบค. รับรองเหตุผลเร่งด่วนแล้ว จึงส่งเข้าคิวประธานฯ' },

  { from:'PENDING_CHAIRMAN', to:'IN_SCREENING', event:'ORDER_SCREENING', actor:'chairman',
    ref:'ประธานฯ สั่งส่งกลั่นกรอง', note:'สั่งส่งกลั่นกรองตามปกติ' },
  { from:'PENDING_CHAIRMAN', to:'AGENDA_SET', event:'ORDER_AGENDA_URGENT', actor:'chairman',
    ref:'4.1 ประธานฯ ลงนามบรรจุวาระ (ใบด่วน)', guard:k => !!k.urgent,
    note:'18/12/2569: เรื่องด่วนที่เลขาธิการฯ ให้ความเห็นกำกับใบด่วน (1.2) แล้ว — ไม่ต้องมีการรับรองของ ผอ.กบค. (เดิม guard: urgentCertified)' },
  /* เรื่องทั่วไป/กกม. (7.3) ตามเอกสารออกแบบไม่ต้องผ่านคณะอนุกลั่นกรองฯ เลย — ตรงเข้าสู่ขั้นบรรจุวาระ
     ทันทีหลังประธานฯ ลงนามมอบหมาย แยก event ต่างหากจาก ORDER_AGENDA_URGENT (ซึ่งผูกกับ guard
     ความเร่งด่วนของสาย 7.1/7.2 คนละเหตุผลกัน) ให้ audit trail อ่านชัดเจนว่าทำไมข้ามคณะอนุกลั่นกรอง
     ไป (พบบั๊กจาก /grill-me 2026-09-24 — เดิม chairman-agenda.html เช็คแค่ isCase72() จึงพา 7.3
     เดินเหมือน 7.1 เข้าคณะอนุกลั่นกรองฯ ทั้งที่ไม่ควร) */
  { from:'PENDING_CHAIRMAN', to:'AGENDA_SET', event:'ORDER_AGENDA_DIRECT_73', actor:'chairman',
    ref:'ประธานฯ สั่งบรรจุวาระ (เรื่องทั่วไป/กกม.)', guard:k => isCase73(k),
    note:'เรื่องทั่วไป/กกม. (7.3) ไม่มีคณะอนุกลั่นกรองฯ — ตรงเข้าสู่ขั้นบรรจุวาระทันทีหลังประธานฯ ลงนามมอบหมาย' },

  { from:'IN_SCREENING', to:'PENDING_SIGN_AGENDA', event:'SCREENING_RESOLVED', actor:'subcommittee',
    ref:'กลั่นกรองแล้วเสร็จ — เสนอประธานฯ ลงนามสั่งบรรจุวาระ',
    guard:k => !k.subOutcome || (SUB_OUTCOME_MAP[k.subOutcome] || {}).localStatus === 'DONE',
    note:'อนุญาตเมื่อ subOutcome เป็นกลุ่ม DONE (เสนอ กก. / ยุติ) เท่านั้น — "ให้ไต่สวนเพิ่มเติม" ต้องใช้ SCREENING_RETURN' },
  { from:'PENDING_SIGN_AGENDA', to:'AGENDA_SET', event:'SIGN_AGENDA', actor:'chairman',
    ref:'ประธานฯ ลงนามสั่งบรรจุระเบียบวาระการประชุมคณะกรรมการ ป.ป.ท.' },
  { from:'PENDING_SIGN_AGENDA', to:'IN_SCREENING', event:'CHAIRMAN_RETURN_SCREENING', actor:'chairman',
    ref:'ประธานฯ ปฏิเสธการรับให้คณะอนุกลั่นกรองฯ ทบทวนความเห็น' },
  { from:'IN_SCREENING', to:'SCREENING_MORE_INFO', event:'REQUEST_MORE_INFO', actor:'subcommittee',
    ref:'ขอข้อมูล/เอกสารเพิ่มเติมจากเจ้าของสำนวน', note:'หยุดนับ SLA จนกว่าเจ้าของสำนวนส่งข้อมูลกลับ' },
  { from:'SCREENING_MORE_INFO', to:'IN_SCREENING', event:'MORE_INFO_SUPPLIED', actor:'subcommittee',
    ref:'เจ้าของสำนวนส่งข้อมูลกลับ — กลับเข้าคณะเดิม' },
  { from:'IN_SCREENING', to:'RETURNED', event:'SCREENING_RETURN', actor:'subcommittee',
    ref:'อนุกลั่นกรองฯ เห็นควรให้ไต่สวนเพิ่มเติม · ม.๒๔ ว.๕',
    note:'ส่งคืนเจ้าของสำนวน (pre-board loop) — resubmit แล้วกลับเข้าคณะเดิมที่ IN_SCREENING' },
  { from:'RETURNED', to:'IN_SCREENING', event:'SCREENING_RESUBMIT', actor:'owner',
    ref:'เจ้าของสำนวนไต่สวนเพิ่มเติมแล้วเสนอกลับคณะอนุกลั่นกรองฯ' },

  { from:'AGENDA_SET', to:'IN_MEETING', event:'OPEN_AGENDA', actor:'board_sec',
    ref:'เปิดการประชุม' },
  { from:'IN_MEETING', to:'RESOLVED', event:'RECORD_RESOLUTION', actor:'board_sec',
    ref:'บันทึกมติที่ประชุม', guard:k => !!k.quorumOk,
    note:'องค์ประชุมไม่ครบ ระบบต้องบล็อกการบันทึกมติ — รวมขั้น "ล็อก PDF" เข้าไปในขั้นตอนนี้ทันที เพราะไม่มีหน้าจอจริงที่แยกทำ LOCK_PDF ต่างหาก (ดู board-resolution.html save_resolution)' },
  { from:'IN_MEETING', to:'DEFERRED', event:'DEFER_AGENDA', actor:'board_sec',
    ref:'ถอน/เลื่อนวาระ', note:'เลื่อน/ถอนวาระ — ต้องปิดเลขวาระเดิม' },
  { from:'DEFERRED', to:'AGENDA_SET', event:'REAGENDA', actor:'affairs',
    ref:'บรรจุวาระใหม่', guard:k => !!k.newAgendaNo,
    note:'กลับเข้าประชุมต้องได้เลขวาระใหม่เสมอ' },

  { from:'RESOLVED', to:'DISPATCHING', event:'DISPATCH_EXTERNAL', actor:'owner',
    ref:'ส่งเรื่องหน่วยงานภายนอก', guard:k => k.resolution === 'FORWARD' && !!k.forwardTo &&
                               (forwardTarget(k.forwardTo) || {}).external === true,
    note:'ปลายทางนอกองค์กรเท่านั้นที่ต้องรอไฟล์สแกนฉบับลงนามกลับ' },

  { from:'DISPATCHING', to:'CLOSED', event:'UPLOAD_SIGNED_SCAN', actor:'owner',
    ref:'ระเบียบการคัดสำเนาและอัปโหลดฉบับลงนาม · ม.18/1',
    guard:k => !!k.signedScanUploaded &&
               (!(forwardTarget(k.forwardTo) || {}).requireArchiveCopy || !!k.archiveCopyKept),
    note:'ต้องอัปโหลดไฟล์สแกนฉบับลงนาม และ (ถ้าปลายทางบังคับ) ต้องคัดสำเนาสำนวนเก็บไว้เป็นหลักฐานตาม ม.18/1' },
  { from:'RESOLVED', to:'CLOSED', event:'CLOSE_CASE', actor:'owner',
    ref:'บันทึกมติการไต่สวน', note:'รับไว้ไต่สวน (ส่งกลับระบบกระบวนการดำเนินงานเรื่องร้องเรียนกล่าวหา) หรือไม่รับไว้ไต่สวน (ปิดสำนวน)' },
  /* ขั้นหลังมติสาย 7.3 (เรื่องทั่วไป/กกม.) — ผัง "มติเรื่องทั่วไป": ทุกมติจบที่กลุ่มงานกิจการฯ ส่งเอกสาร
     ให้ผู้รับผิดชอบดำเนินการตามอำนาจหน้าที่; มติส่งกองกฎหมายก่อน → รอความเห็น → เข้าวาระใหม่หรือปิด (B10 / Task 178) */
  { from:'RESOLVED', to:'CLOSED', event:'NOTIFY_CLOSE_73', actor:'affairs',
    ref:'แจ้งมติ / ส่งเอกสารให้ผู้รับผิดชอบดำเนินการ', guard:k => isCase73(k) && !!k.notifyLetterNo73 && !!k.notifyTo73 },
  { from:'RESOLVED', to:'DISPATCHING', event:'SEND_LEGAL_73', actor:'affairs',
    ref:'ส่งกองกฎหมายพิจารณาก่อนมีมติ', guard:k => isCase73(k) && k.code === 'LEGAL_DIVISION_73' && !!k.legalLetterNo73 },
  { from:'DISPATCHING', to:'AGENDA_SET', event:'LEGAL_OPINION_REAGENDA_73', actor:'affairs',
    ref:'ได้รับความเห็นกองกฎหมาย — เสนอเข้าวาระใหม่', guard:k => isCase73(k) && !!k.legalOpinion73 },
  { from:'DISPATCHING', to:'CLOSED', event:'LEGAL_OPINION_CLOSE_73', actor:'affairs',
    ref:'ได้รับความเห็นกองกฎหมาย — ปิดเรื่อง', guard:k => isCase73(k) && !!k.legalOpinion73 },
  { from:'RESOLVED', to:'AGENDA_SET', event:'REVISE_RESOLUTION', actor:'affairs',
    ref:'ขอทบทวนมติ', guard:k => !!k.newAgendaNo,
    note:'ขอแก้ไข/ทบทวนมติ — มติเดิมไม่ถูกลบ ผูกคู่กับมติใหม่' },

  { from:'CLOSED', to:'PENDING_SECTION_72', event:'SUBMIT_RULING_REPORT', actor:'owner',
    ref:'เสนอรายงานไต่สวนชี้มูล', guard:k => k.resolution === 'ACCEPT_S24P1' || k.resolution === 'ACCEPT_S24P3',
    note:'คณะไต่สวน/คณะพนักงานไต่สวนตาม ม.24 เสนอรายงานการไต่สวนเพื่อวินิจฉัยชี้มูล' },

  { from:'PENDING_SECTION_72', to:'PENDING_DIRECTOR_72', event:'PROPOSE_72', actor:'section_head', ref:'เสนอตามลำดับชั้น' },
  { from:'PENDING_SECTION_72', to:'RETURNED_72', event:'RETURN_72', actor:'section_head', ref:'ส่งคืนเสนอตามลำดับชั้น' },
  { from:'PENDING_DIRECTOR_72', to:'PENDING_DEPUTY_72', event:'PROPOSE_72', actor:'director', ref:'เสนอตามลำดับชั้น' },
  { from:'PENDING_DIRECTOR_72', to:'RETURNED_72', event:'RETURN_72', actor:'director', ref:'ส่งคืนเสนอตามลำดับชั้น' },
  { from:'PENDING_DEPUTY_72', to:'PENDING_SECGEN_72', event:'PROPOSE_72', actor:'deputy', ref:'ลงความเห็นและเสนอเลขาธิการฯ',
    guard:k => !!String(k.deputyOpinion || '').trim() },
  { from:'PENDING_DEPUTY_72', to:'RETURNED_72', event:'RETURN_72', actor:'deputy', ref:'ปฏิเสธการรับ ส่งคืนสายงานต้นทาง' },
  { from:'RETURNED_72', to:'PENDING_SECTION_72', event:'RESUBMIT_72', actor:'owner', ref:'ส่งคืนแก้ไขและเสนอใหม่' },

  { from:'PENDING_SECGEN_72', to:'PENDING_SUPPORT_ASSIGN_72', event:'SIGN_COMPLEX_72', actor:'secgen',
    ref:'เสนอสำนวนซับซ้อน', guard:k => !!k.complex72,
    note:'สำนวนมีประเด็นซับซ้อนยุ่งยาก — ส่ง ผอ.กบค. ออกเลขทะเบียนคุม/มอบหมายคณะอนุสนับสนุนฯ ก่อน (2026-09-28)' },
  { from:'PENDING_SUPPORT_ASSIGN_72', to:'IN_SUPPORT_SUB_72', event:'ASSIGN_SUPPORT_SUB_72', actor:'dir_case',
    ref:'ออกเลขทะเบียนคุม / มอบหมายคณะอนุสนับสนุนฯ', note:'เหมือน ASSIGN_SUPPORT_SUB ของสาย 7.1 — ไม่มีทางปฏิเสธการรับ' },
  /* 18/12/2569: ด่วน → 1.2 → ประธานฯ 4.1 ตรง (เดิม to:'PENDING_URGENT_72' รอ ผอ.กบค. รับรอง) */
  { from:'PENDING_SECGEN_72', to:'PENDING_CHAIRMAN_URGENT_72', event:'SIGN_URGENT_72', actor:'secgen',
    ref:'1.2 ให้ความเห็นกำกับใบด่วน — เสนอประธานฯ ลงนามบรรจุวาระ (4.1)', guard:k => !k.complex72 && !!k.urgent72 },
  { from:'PENDING_SECGEN_72', to:'PENDING_CASE_ADMIN_SCREEN_72', event:'SIGN_NORMAL_72', actor:'secgen',
    ref:'เสนอตามขั้นตอนปกติ', guard:k => !k.complex72 && !k.urgent72,
    note:'เข้าด่านประธานฯ ลงรับและคัดกรองสำนวน (เดิมเป็น gate ของ affairs ตั้งแต่ 2026-09-17 — เปลี่ยนเป็นประธานฯ 2026-09-30)' },
  /* แก้ 2026-09-28 (Q-D): ของจริงคืนเลขาธิการฯ เสมอ ไม่ได้ไปประธานฯ/ใบด่วนตรง */
  { from:'IN_SUPPORT_SUB_72', to:'PENDING_SECGEN_72', event:'SUPPORT_OPINION_RETURNED_72', actor:'support_sub',
    ref:'เสนอความเห็นคืนเลขาธิการฯ', note:'แนบใบบันทึกความเห็นอนุสนับสนุน — เลขาธิการฯ พิจารณาและลงนามต่อ' },

  { from:'PENDING_URGENT_72', to:'PENDING_SECGEN_URGENT_CONFIRM_72', event:'URGENT_CERTIFY_72', actor:'dir_case',
    ref:'รับรองเหตุผลเร่งด่วน', note:'ผอ.กบค. รับรองเหตุผลเร่งด่วน — ส่งกลับให้เลขาธิการฯ ยืนยันอีกครั้งก่อนเข้าคิวประธานฯ' },
  { from:'PENDING_URGENT_72', to:'PENDING_SECGEN_72', event:'URGENT_CERTIFY_REJECT_72', actor:'dir_case',
    ref:'ไม่เห็นด้วยว่าด่วน', note:'ผอ.กบค. ไม่เห็นด้วยว่าเป็นเรื่องด่วน — ปรับกลับเข้าเส้นทางพิจารณาปกติของเลขาธิการฯ' },
  { from:'PENDING_SECGEN_URGENT_CONFIRM_72', to:'PENDING_CHAIRMAN_URGENT_72', event:'URGENT_CONFIRM_72', actor:'secgen',
    ref:'ยืนยันเสนอวาระด่วนต่อประธานฯ', note:'เลขาธิการฯ ยืนยันอีกครั้งหลัง ผอ.กบค. รับรองเหตุผลเร่งด่วนแล้ว จึงส่งเข้าคิวประธานฯ' },

  { from:'PENDING_CHAIRMAN_URGENT_72', to:'PENDING_INVITE_72', event:'AGENDA_URGENT_72', actor:'chairman',
    ref:'ลงนามบรรจุวาระด่วน', note:'ประธานฯ ลงนามมอบหมาย/บรรจุวาระด่วน — ข้ามขั้นตอนการกลั่นกรอง' },
  { from:'PENDING_CHAIRMAN_URGENT_72', to:'IN_SCREENING_72', event:'URGENT_REJECT_72', actor:'chairman',
    ref:'ประธานฯ เห็นว่ายังไม่ด่วนจริง — ส่งเข้าคณะอนุกลั่นกรองฯ',
    note:'ไม่บรรจุวาระด่วน — เข้าเส้นทางกลั่นกรองปกติ (กบค. กระจายเข้าคณะที่ ๑–๘)' },
  { from:'PENDING_CHAIRMAN_URGENT_72', to:'RETURNED_72', event:'URGENT_RETURN_OWNER_72', actor:'chairman',
    ref:'ประธานฯ ปฏิเสธการรับให้ผู้รับผิดชอบสำนวนแก้ไข',
    note:'ส่งคืนเจ้าของสำนวน (RETURNED_72 owner=owner) — แก้ไขแล้วเสนอกลับตามสาย' },

  { from:'PENDING_CHAIRMAN_72', to:'IN_SCREENING_72', event:'ORDER_SCREENING_72', actor:'chairman',
    ref:'ประธานฯ ลงนามมอบหมาย — ส่งคณะอนุกลั่นกรองฯ (กบค. กระจายเข้าคณะที่ ๑–๘)',
    note:'เคสไม่ด่วน 7.2 — ประธานฯ ลงนามในบันทึกมอบหมายก่อนเข้าชั้นกลั่นกรอง' },

  /* gate คัดกรองความยุ่งยากโดยกลุ่มงานกิจการคณะกรรมการ (affairs) สาย 7.2 — เพิ่ม 2026-09-17
     (ย้าย owner จาก case_admin มา affairs เมื่อ 2026-09-17 แก้ไข — ดู
     docs/memory/plans/2026-09-17-move-screening-gate-to-affairs.md) */
  { from:'PENDING_CASE_ADMIN_SCREEN_72', to:'IN_SCREENING_72', event:'SCREEN_COMPLEX_72', actor:'chairman',
    ref:'ประธานฯ ลงนามสั่งส่งคณะอนุกลั่นกรองฯ (ยุ่งยาก)', law:['M24_P3','M17_10','PR_SCREEN'],
    note:'สำนวนยุ่งยาก — ประธานฯ ลงนามสั่งส่งคณะอนุกลั่นกรองฯ (subCommittee=null ให้ case_admin กำหนดคณะ ๑–๘ ต่อ)' },
  { from:'PENDING_CASE_ADMIN_SCREEN_72', to:'PENDING_AFFAIRS_OPINION_72', event:'SCREEN_ASSIGN_72', actor:'chairman',
    ref:'ประธานฯ ลงนามมอบหมายกลุ่มงานกิจการฯ (ไม่ยุ่งยาก)', law:['M18_LAST','PR_SCREEN'],
    note:'ไม่ยุ่งยาก — ประธานฯ ลงนามมอบหมาย (อิงรายงานแบบ ปปท. ๖-๔๔) ให้กลุ่มงานกิจการคณะกรรมการทำความเห็นเสนอ' },
  { from:'PENDING_AFFAIRS_OPINION_72', to:'PENDING_CHAIRMAN_ASSIGN_72', event:'AFFAIRS_OPINION_72', actor:'affairs',
    ref:'กลุ่มงานกิจการฯ ทำความเห็นเสนอ', law:['PR_OPINION'],
    note:'กลุ่มงานกิจการคณะกรรมการทำความเห็นเสนอประธานฯ (บันทึกความเห็นลง trr_resolution_data)' },
  { from:'PENDING_CHAIRMAN_ASSIGN_72', to:'PENDING_INVITE_72', event:'SIGN_ASSIGN_72', actor:'chairman',
    ref:'ประธานฯ ลงนามสั่งบรรจุวาระ', law:['M14','PR_AGENDA'],
    note:'ลงนามสั่งบรรจุวาระตามความเห็นของกลุ่มงานกิจการฯ — ข้าม PENDING_SIGN_AGENDA_72 ตรงไปยังจุดเดียวกับปลายทางฝั่งอนุกลั่นกรอง' },
  { from:'PENDING_CHAIRMAN_72', to:'RETURNED_72', event:'CHAIRMAN_RETURN_72', actor:'chairman',
    ref:'ประธานฯ ปฏิเสธการรับให้ผู้รับผิดชอบสำนวนแก้ไข',
    note:'ส่งคืนเจ้าของสำนวน (RETURNED_72 owner=owner) — แก้ไขแล้วเสนอกลับตามสาย' },

  { from:'IN_SCREENING_72', to:'PENDING_SIGN_AGENDA_72', event:'SCREEN_DONE_72', actor:'subcommittee',
    ref:'กลั่นกรองแล้วเสร็จ — เสนอประธานฯ ลงนามสั่งบรรจุวาระ',
    guard:k => !k.subOutcome || (SUB_OUTCOME_MAP[k.subOutcome] || {}).localStatus === 'DONE',
    note:'อนุญาตเมื่อ subOutcome เป็นกลุ่ม DONE (ชี้มูล / ไม่ชี้มูล / ตกไป) — "ทำเพิ่มเติม" ต้องใช้ SCREENING_RETURN_72' },
  { from:'PENDING_SIGN_AGENDA_72', to:'PENDING_INVITE_72', event:'SIGN_AGENDA_72', actor:'chairman',
    ref:'ประธานฯ ลงนามสั่งบรรจุระเบียบวาระการประชุมคณะกรรมการ ป.ป.ท. (วาระที่ ๕)' },
  { from:'PENDING_SIGN_AGENDA_72', to:'IN_SCREENING_72', event:'CHAIRMAN_RETURN_SCREENING_72', actor:'chairman',
    ref:'ประธานฯ ปฏิเสธการรับให้คณะอนุกลั่นกรองฯ ทบทวนความเห็น' },
  { from:'IN_SCREENING_72', to:'SCREENING_MORE_INFO_72', event:'REQUEST_MORE_INFO_72', actor:'subcommittee',
    ref:'ขอข้อมูล/เอกสารเพิ่มเติมจากเจ้าของสำนวน', note:'หยุดนับ SLA จนกว่าเจ้าของสำนวนส่งข้อมูลกลับ' },
  { from:'SCREENING_MORE_INFO_72', to:'IN_SCREENING_72', event:'MORE_INFO_SUPPLIED_72', actor:'subcommittee',
    ref:'เจ้าของสำนวนส่งข้อมูลกลับ — กลับเข้าคณะเดิม' },
  { from:'IN_SCREENING_72', to:'RETURNED_72', event:'SCREENING_RETURN_72', actor:'subcommittee',
    ref:'อนุกลั่นกรองฯ เห็นควรทำ (ไต่สวน) เพิ่มเติม · ม.๖๗ พ.ร.ป. ป.ป.ช. ๒๕๖๑',
    note:'ส่งคืนเจ้าของสำนวน (pre-board loop) — resubmit แล้วกลับเข้าคณะเดิมที่ IN_SCREENING_72' },
  { from:'RETURNED_72', to:'IN_SCREENING_72', event:'SCREENING_RESUBMIT_72', actor:'owner',
    ref:'เจ้าของสำนวนไต่สวนเพิ่มเติมแล้วเสนอกลับคณะอนุกลั่นกรองฯ' },

  { from:'PENDING_INVITE_72', to:'IN_MEETING_72', event:'OPEN_MEETING_72', actor:'board_sec', ref:'เปิดการประชุม' },
  { from:'IN_MEETING_72', to:'RESOLVED_PENDING_72', event:'RECORD_RESOLUTION_72', actor:'board_sec',
    ref:'บันทึกมติที่ประชุม', guard:k => !!k.quorumOk72,
    note:'องค์ประชุมไม่ครบ ระบบต้องบล็อกการบันทึกมติ (เช่นเดียวกับชั้นไต่สวนเบื้องต้น)' },

  { from:'RESOLVED_PENDING_72', to:'PENDING_SIGN_RULING_72', event:'DRAFT_RULING_72', actor:'affairs', ref:'ร่างรายงานวินิจฉัยชี้มูล' },
  { from:'PENDING_SIGN_RULING_72', to:'PENDING_SECTION_72', event:'SIGN_MORE_INVESTIGATE_72', actor:'chairman',
    ref:'สั่งไต่สวนเพิ่มเติม · ม.24 วรรคสี่', law:['M24_P4'], guard:k => k.resolution72 === 'MORE_INVESTIGATE_72',
    note:'"จะสั่งให้ไต่สวนเพิ่มเติม หรือจะไต่สวนเองใหม่ทั้งหมดหรือบางส่วนก็ได้" — วนกลับเข้าสายอนุมัติใหม่ทั้งสาย (round72++)' },
  { from:'PENDING_SIGN_RULING_72', to:'PENDING_AREA_NOTICE_72', event:'SIGN_NO_MERIT_72', actor:'chairman',
    ref:'ข้อกล่าวหาไม่มีมูล · ม.32', guard:k => k.resolution72 === 'NO_MERIT_72' },
  { from:'PENDING_SIGN_RULING_72', to:'PENDING_AREA_NOTICE_72', event:'SIGN_TO_AGENCY_72', actor:'chairman',
    ref:'ส่งหน่วยงานต้นสังกัด · แจ้งผลมติ 5.6', guard:k => k.resolution72 === 'TO_AGENCY_72' },
  { from:'PENDING_SIGN_RULING_72', to:'DISPATCHING_NACC_72', event:'SIGN_FORWARD_NACC_72', actor:'chairman',
    ref:'ส่งเรื่องให้ ป.ป.ช. · ม.19(ข)(1)', guard:k => k.resolution72 === 'FORWARD_NACC' },
  { from:'PENDING_SIGN_RULING_72', to:'PENDING_DISPATCH_GUILTY_72', event:'SIGN_GUILTY_72', actor:'chairman',
    ref:'วินิจฉัยชี้มูลความผิด · ม.17(3)(4)·ม.38·ม.44', guard:k => k.resolution72 === 'GUILTY_72' },

  /* B7 / Task 177: ผู้บันทึกขั้นปิดงาน 7.2 ทุกทางคือกลุ่มงานกิจการคณะกรรมการ (affairs) — owner เข้า ruling-report.html ไม่ได้ */
  { from:'PENDING_AREA_NOTICE_72', to:'CLOSED_72', event:'NOTICE_RECORDED_72', actor:'affairs',
    ref:'แจ้งผลผู้ถูกกล่าวหา · ม.32', guard:k => !!k.noticeSentDate72,
    note:'บันทึกรับมติ + แจ้งผู้ถูกกล่าวหาแล้วไม่ช้ากว่า 15 วันนับแต่วันที่คณะกรรมการ ป.ป.ท. มีมติ' },
  { from:'DISPATCHING_NACC_72', to:'CLOSED_72', event:'NACC_DISPATCHED_72', actor:'affairs',
    ref:'ส่งมอบสำนวนให้ ป.ป.ช. · ม.19(ข)(1)', guard:k => !!k.signedScanUploaded72,
    note:'ส่งเรื่องพร้อมสำนวนให้ ป.ป.ช. ภายใน 15 วันนับแต่วันที่ได้รับเรื่อง — ต้องอัปโหลดไฟล์สแกนฉบับนำส่งกลับ' },

  /* Task 282: กจ.8 ปฏิเสธการรับ ป.วินัย หลังปิดสำนวนแล้ว — กลับไปรอส่งให้กลุ่มงานกิจการฯ แก้แล้วส่งใหม่
     (ยังไม่ปิด = สถานะคงเดิม เปลี่ยนเฉพาะ disciplinaryTrack72.status เป็น RETURNED) */
  { from:'CLOSED_72', to:'PENDING_DISPATCH_GUILTY_72', event:'DISCIPLINE_RETURNED_72', actor:'affairs',
    ref:'ปฏิเสธการรับ ป.วินัย — แก้ไขแล้วส่งใหม่', guard:k => hasDisciplineTrack72(k) },
  { from:'PENDING_DISPATCH_GUILTY_72', to:'CLOSED_72', event:'CLOSE_GUILTY_72', actor:'affairs',
    ref:'ส่งเรื่องดำเนินการทางอาญาและวินัย · ม.38·ม.44', guard:k => bothTracksDone72(k),
    note:'ปิดสำนวนได้เมื่อสายอาญา (ถ้ามี) ส่งอัยการแล้ว และสายวินัย (ถ้ามี) ส่งหน่วยงานต้นสังกัดแล้ว' }
];

/* ─────────────────────────────────────────────────────────────────────────────
   มติ / ความเห็นของคณะอนุกรรมการกลั่นกรองฯ (subOutcome)
   — เป็น "ความเห็น/ข้อเสนอ" ต่อคณะกรรมการ ป.ป.ท. เท่านั้น ไม่ผูกพัน อำนาจวินิจฉัย
     ชี้มูล/ไม่มีมูล/ยุติ/สั่งไต่สวนเพิ่มเติม เป็นของ กก.ป.ป.ท. ในที่ประชุม
   — lawRef อ้างอิง law_pacc_68.pdf (สาย 7.1 = พ.ร.บ. มาตรการฯ) และ
     พ.ร.ป. ว่าด้วยการป้องกันและปราบปรามการทุจริต พ.ศ. ๒๕๖๑ (สาย 7.2)
   localStatus: PENDING | MORE_INFO | RETURNED | DONE (สถานะภายในคิวของคณะอนุฯ)
   ───────────────────────────────────────────────────────────────────────────── */
const SUB_OUTCOME_MAP = {
  /* สาย 7.1 ไต่สวนเบื้องต้น (ผ่านคณะอนุกลั่นกรอง คณะที่ ๑–๘) */
  PROPOSE_AS_IS:     { line:'7.1', label:'เห็นควรเสนอ กก.ป.ป.ท. พิจารณา (ตามสำนวน)',        localStatus:'DONE',     lawRef:'ม.๓๘ พ.ร.บ. มาตรการฯ',       central:'SCREENING_RESOLVED' },
  PROPOSE_WITH_NOTE: { line:'7.1', label:'เห็นควรเสนอ กก.ป.ป.ท. พิจารณา (มีข้อสังเกต/แก้ไข)', localStatus:'DONE',     lawRef:'ม.๓๘ พ.ร.บ. มาตรการฯ',       central:'SCREENING_RESOLVED' },
  NEED_MORE_INQUIRY: { line:'7.1', label:'เห็นควรให้ไต่สวนเพิ่มเติม',                        localStatus:'RETURNED', lawRef:'ม.๒๔ ว.๕ พ.ร.บ. มาตรการฯ',   central:'SCREENING_RETURN' },
  PROPOSE_DISMISS:   { line:'7.1', label:'เห็นควรยุติเรื่อง',                                localStatus:'DONE',     lawRef:'ม.๒๗ พ.ร.บ. มาตรการฯ',       central:'SCREENING_RESOLVED' },
  /* สาย 7.2 วินิจฉัยชี้มูล (template 3 = ชี้มูล, template 4 = ไม่ชี้มูล/ทำเพิ่ม/ตกไป) */
  INDICT:            { line:'7.2', label:'เห็นควรชี้มูลความผิด (ม.๗๒)',    localStatus:'DONE',     lawRef:'ม.๗๒ พ.ร.ป. ป.ป.ช. ๒๕๖๑', central:'SCREEN_DONE_72', docxTemplate:3 },
  NO_INDICT:         { line:'7.2', label:'เห็นควรไม่ชี้มูล',              localStatus:'DONE',     lawRef:'ม.๗๑ พ.ร.ป. ป.ป.ช. ๒๕๖๑', central:'SCREEN_DONE_72', docxTemplate:4 },
  NEED_MORE:         { line:'7.2', label:'เห็นควรทำ (ไต่สวน) เพิ่มเติม',   localStatus:'RETURNED', lawRef:'ม.๖๗ พ.ร.ป. ป.ป.ช. ๒๕๖๑', central:'SCREENING_RETURN_72', docxTemplate:4 },
  CHARGE_DROPPED:    { line:'7.2', label:'ข้อกล่าวหาตกไป',               localStatus:'DONE',     lawRef:'ม.๗๑ พ.ร.ป. ป.ป.ช. ๒๕๖๑', central:'SCREEN_DONE_72', docxTemplate:4 }
};

/* สถานะภายในคิวของคณะอนุฯ → label + badge class (reuse .meet-badge จาก support-sub) */
const SUB_SCREENING_STATUS = {
  PENDING:   { label:'รอกลั่นกรอง',        badge:'meet-pending'   },
  MORE_INFO: { label:'รอข้อมูลเพิ่มเติม',   badge:'meet-scheduled' },
  RETURNED:  { label:'ส่งคืนเจ้าของสำนวน',  badge:'meet-returned'  },
  DONE:      { label:'กลั่นกรองแล้วเสร็จ',   badge:'meet-done'      }
};

/* enum ชุด outcome ตามประเภทสำนวน */
function subOutcomeOptions(caseType){
  const line = String(caseType || '').startsWith('7.2') ? '7.2' : '7.1';
  return Object.entries(SUB_OUTCOME_MAP)
    .filter(([, v]) => v.line === line)
    .map(([k, v]) => ({ value:k, label:v.label, localStatus:v.localStatus, lawRef:v.lawRef }));
}

/* map subOutcome → { localStatus, lawRef, centralEvent, docxTemplate } */
function mapSubOutcome(subOutcome){
  const m = SUB_OUTCOME_MAP[subOutcome];
  if(!m) return null;
  return { localStatus:m.localStatus, lawRef:m.lawRef, centralEvent:m.central, docxTemplate:m.docxTemplate || null, label:m.label };
}

/* สถานะกลั่นกรองภายในคิวของคณะอนุฯ จาก case object (ใช้ทั้ง inbox + screening) */
function subScreeningStatus(kase){
  if(!kase) return 'PENDING';
  const st = kase.status;
  if(st === 'SCREENING_MORE_INFO' || st === 'SCREENING_MORE_INFO_72') return 'MORE_INFO';
  if(st === 'RETURNED' || st === 'RETURNED_72'){
    // นับเป็น RETURNED ของอนุฯ เฉพาะเมื่อ subOutcome เป็นกลุ่ม RETURNED
    const m = mapSubOutcome(kase.subOutcome);
    return (m && m.localStatus === 'RETURNED') ? 'RETURNED' : 'PENDING';
  }
  if(st === 'IN_SCREENING' || st === 'IN_SCREENING_72') return 'PENDING';
  // เลยคิวอนุฯ ไปแล้ว (AGENDA_SET / PENDING_INVITE_72 / ...) แต่มี subOutcome บันทึกไว้
  if(kase.subOutcome && (mapSubOutcome(kase.subOutcome) || {}).localStatus === 'DONE') return 'DONE';
  return 'PENDING';
}

/* SLA ที่ใช้จริง = วันที่ใช้ไป − วันที่ pause (onHoldDays) ระหว่าง MORE_INFO/RETURNED */
function slaEffectiveDays(kase){
  const used = Number(kase && kase.slaDays) || 0;
  const hold = Number(kase && kase.onHoldDays) || 0;
  return Math.max(0, used - hold);
}
function slaIsOnHold(kase){
  const s = subScreeningStatus(kase);
  return s === 'MORE_INFO' || s === 'RETURNED';
}

/* หน้ากลั่นกรองต้องล็อก (read-only) เมื่อคณะอนุฯ ดำเนินการเสร็จแล้ว —
   DONE (กลั่นกรองแล้วเสร็จ) หรือ RETURNED (ส่งคืนเจ้าของสำนวนให้ไต่สวนเพิ่มเติม)
   ปลดล็อกเองเมื่อ case วนกลับเข้า IN_SCREENING/_72 ตาม transition ปกติ */
function isScreeningLocked(kase){
  const s = subScreeningStatus(kase);
  return s === 'DONE' || s === 'RETURNED';
}

/* บันทึกประวัติการดำเนินการของคณะอนุฯ ลง kase.history[] (audit trail) */
function pushCaseHistory(kase, entry){
  if(!kase) return;
  if(!Array.isArray(kase.history)) kase.history = [];
  kase.history.push(Object.assign({
    ts: new Date().toISOString(),
    actor: (typeof currentRoleId === 'function') ? currentRoleId() : null,
    team: (typeof currentSubTeam === 'function') ? currentSubTeam() : null
  }, entry || {}));
  return kase.history[kase.history.length - 1];
}

/* ─────────────────────────────────────────────────────────────────────────────
   กองบริหารคดี — กลุ่มงานบริหารคดีและบริหารทั่วไป (role case_admin)
   ทำหน้าที่ "ด่านรับ" เท่านั้น: รับเรื่อง → ลงทะเบียนคุมคดี → สแกน/เตรียมสำนวน
   → ส่งเรื่องเข้าคณะอนุกลั่นกรองฯ (กระจายสำนวนเข้าคณะที่ ๑–๘) สำหรับทั้ง 7.1 และ 7.2
   งานหลังจากนั้น (บรรจุวาระ/บันทึกมติ/จัดทำคำสั่ง/แจ้งมติ/ติดตาม) เป็นของกลุ่มงานอื่น
   ───────────────────────────────────────────────────────────────────────────── */
const CASE_ADMIN_INTAKE = [
  { key:'RECEIVED',   label:'รับเรื่อง',              icon:'fa-inbox' },
  { key:'REGISTERED', label:'ลงทะเบียนคุมคดี',        icon:'fa-clipboard-list' },
  { key:'PREPARED',   label:'สแกน / เตรียมสำนวน',      icon:'fa-file-import' },
  { key:'ROUTED',     label:'ส่งเข้าคณะอนุกลั่นกรองฯ', icon:'fa-share-from-square' }
];
/* สถานะที่สำนวนอยู่ในชั้นกลั่นกรอง (ทั้ง 7.1 และ 7.2) */
const CASE_ADMIN_SCREEN_STATUSES = ['IN_SCREENING', 'IN_SCREENING_72'];
/* สถานะ gate คัดกรองความยุ่งยาก (2026-09-17, ย้าย owner ไป affairs เมื่อ 2026-09-17 แก้ไข) —
   นี่คือคิวของ "กลุ่มงานกิจการคณะกรรมการ" (role affairs) ไม่ใช่ของ กบค. (case_admin) อีกต่อไป
   ใช้ใน inbox.html: ตัดสินยุ่งยากหรือไม่ก่อนถึงประธานฯ — คนละคิวกับ CASE_ADMIN_SCREEN_STATUSES ด้านบน
   ซึ่งยังเป็นของ case_admin เหมือนเดิม (กระจายสำนวนที่ถึงชั้นกลั่นกรองแล้วเข้าคณะ 1-8)
   2026-09-23: จำกัดเหลือเฉพาะสาย 7.2 — สาย 7.1 (PENDING_CASE_ADMIN_SCREEN ไม่มี _72) ถูกตัดออกแล้ว
   ดู docs/memory/plans/2026-09-23-scope-complexity-gate-to-72-only.md */
/* 2026-09-30: ด่านนี้เปลี่ยนเจ้าของเป็นประธานฯ (chairman) แล้ว — ดู
   docs/memory/plans/2026-09-30-72-chairman-intake-screening.md ชื่อ AFFAIRS_COMPLEXITY_STATUSES /
   isAffairsComplexityQueue คงไว้เพื่อไม่ให้กระทบผู้เรียกเดิม (หมายถึง "คิวด่านคัดกรองความยุ่งยาก 7.2") */
const AFFAIRS_COMPLEXITY_STATUSES = ['PENDING_CASE_ADMIN_SCREEN_72'];
/* คิวคัดกรองความยุ่งยากของ affairs — ทุกสำนวนที่อยู่ในสถานะนี้ถือว่า "รอดำเนินการ" เสมอ (ไม่มีเงื่อนไขย่อย) */
function isAffairsComplexityQueue(kase){
  return !!kase && AFFAIRS_COMPLEXITY_STATUSES.includes(kase.status);
}
/* คิวของ กบค. = สำนวนถึงชั้นกลั่นกรองแล้ว แต่ยังไม่ได้กระจายเข้าคณะ (subCommittee ว่าง) */
function isCaseAdminQueue(kase){
  return !!kase && CASE_ADMIN_SCREEN_STATUSES.includes(kase.status) && !kase.subCommittee;
}
/* สำนวนที่ กบค. ส่งเข้าคณะแล้ว (ยังอยู่ชั้นกลั่นกรอง มี subCommittee) */
function caseAdminRouted(kase){
  return !!kase && CASE_ADMIN_SCREEN_STATUSES.includes(kase.status) && !!kase.subCommittee;
}
/* ขั้นด่านรับปัจจุบัน: RECEIVED/REGISTERED/PREPARED ถือว่าเสร็จโดยปริยายเมื่อถึงชั้นกลั่นกรอง
   → ROUTED = current ถ้ายังไม่มีคณะ, done ถ้ามีคณะแล้ว */
function caseAdminIntakeStep(kase){
  return caseAdminRouted(kase) ? 'DONE' : 'ROUTED';
}

/* สถานะที่ถือว่าสำนวน "ยังค้างอยู่ระหว่างการกลั่นกรอง" ของคณะอนุกลั่นกรองฯ
   (ชุดเดียวกับ ACTIVE_SCREEN ใน subcommittee-inbox.html เพื่อให้ตัวเลขตรงกัน) */
const SUBCOMMITTEE_ACTIVE_STATUSES = ['IN_SCREENING', 'IN_SCREENING_72', 'SCREENING_MORE_INFO', 'SCREENING_MORE_INFO_72'];

/* นับจำนวนสำนวนที่ยังค้างอยู่ระหว่างกลั่นกรองของแต่ละคณะ ๑–๘ จากข้อมูลจริง
   (ค่าเริ่มต้นอ่านจาก CASES ในโมดูล — หน้าที่โหลด Supabase เองให้ส่ง array สดเข้ามา)
   คืน { 'คณะที่ 1': n, ..., 'คณะที่ 8': n } */
function subcommitteeActiveLoad(cases){
  const list = Array.isArray(cases) ? cases : CASES;
  const load = {};
  SUBCOMMITTEE_TEAMS.forEach(t => { load[t] = 0; });
  (list || []).forEach(c => {
    if (c && c.subCommittee && Object.prototype.hasOwnProperty.call(load, c.subCommittee)
        && SUBCOMMITTEE_ACTIVE_STATUSES.includes(c.status)) {
      load[c.subCommittee]++;
    }
  });
  return load;
}
/* คณะถัดไปแบบ round-robin — เลือกคณะที่มีสำนวนค้างจริงน้อยที่สุด
   (เสมอกัน → เลขคณะน้อยกว่ามาก่อน) */
function nextSubcommitteeTeam(cases){
  const load = subcommitteeActiveLoad(cases);
  return SUBCOMMITTEE_TEAMS.slice().sort((a, b) =>
    (load[a] - load[b]) || (SUBCOMMITTEE_TEAMS.indexOf(a) - SUBCOMMITTEE_TEAMS.indexOf(b))
  )[0];
}

/* ฐานอำนาจ / กฎหมายที่เกี่ยวข้อง (law box) — เฉพาะงาน "ด่านรับ" ของ กบค. อ้าง law_pacc_68.pdf */
const CASE_ADMIN_LAW = [
  { m:'ม.๑๘/๑', t:'เรื่องจาก/ถึงคณะกรรมการ ป.ป.ช. — ส่งเรื่องพร้อมสำนวนภายใน ๑๕ วัน + คัดสำเนาสำนวนเก็บเป็นหลักฐาน · เริ่มนับระยะเวลาไต่สวนตั้งแต่วันรับเรื่อง' },
  { m:'ม.๑๘/๓', t:'พบว่าเรื่องไม่อยู่ในหน้าที่และอำนาจของ ป.ป.ท. (ทั้งเรื่องหรือบางส่วน) — ส่งเรื่องคืนคณะกรรมการ ป.ป.ช. ภายใน ๑๕ วันนับแต่วันที่ทราบ' },
  { m:'ม.๒๓', t:'ต้องเริ่มดำเนินการไต่สวนภายใน ๖๐ วันนับแต่วันที่ได้รับเรื่อง — กบค. บันทึกวันรับเรื่องและเดินนาฬิกา SLA' },
  { m:'ม.๒๔ วรรคหนึ่ง/สาม', t:'ไต่สวนเป็นองค์คณะ ≥ ๒ คน · เรื่องสำคัญ/ซับซ้อนแต่งตั้งคณะอนุกรรมการไต่สวน — กบค. เตรียมสำนวนและส่งเข้าคณะอนุกลั่นกรองฯ พิจารณา' },
  { m:'ม.๒๘', t:'เลขาธิการ pre-screen รับ/ไม่รับ/จำหน่ายเรื่อง และรายงานคณะกรรมการ ป.ป.ท. ทุก ๑๕ วัน — กบค. รวบรวมบัญชีเสนอ' },
  { m:'ม.๕๙', t:'สำนักงานจัดทำบัญชีเรื่องกล่าวหาเจ้าหน้าที่ของรัฐที่รับไว้พิจารณาและผลการดำเนินการ (ฐานทะเบียนคุมคดีกลาง) เพื่อส่งให้สำนักงาน ป.ป.ช.' }
];
/* คืนรายการ law entries — งานด่านรับใช้ชุดเดียวทุกประเภทเรื่อง */
function caseAdminLaw(){ return CASE_ADMIN_LAW.slice(); }

/* ── อิงกฎหมายของ flow 7.2 (2026-09-30) ──────────────────────────────────────────
   แหล่งอ้างอิง: พ.ร.บ.มาตรการของฝ่ายบริหารในการป้องกันและปราบปรามการทุจริต พ.ศ. ๒๕๕๑ ฉบับรวมถึงฉบับที่ ๔
   พ.ศ. ๒๕๖๘ (law_pacc_68.pdf) — เนื้อหาทุกมาตราตรวจจากภาพตัวบทจริง (หน้า = หน้าพิมพ์ในเล่ม)
   kind:'STATUTE'  = บทบัญญัติของกฎหมาย
   kind:'PRACTICE' = แนวปฏิบัติภายใน (เล่ม 5 กิจกรรม 7) ที่ "ไม่มีในตัวบท" — ห้ามแสดงเป็นมาตรา
   ดู docs/memory/plans/2026-09-30-72-law-referenced-flow.md §2 */
const LAW_PACC = {
  M24_P3:  { kind:'STATUTE', m:'ม.๒๔ วรรคสาม', p:'๒๐',
    t:'เรื่องสำคัญหรือมีความซับซ้อน คณะกรรมการ ป.ป.ท. จะแต่งตั้งคณะอนุกรรมการไต่สวนตามข้อเสนอแนะของเลขาธิการเพื่อดำเนินการไต่สวนก็ได้' },
  M24_P4:  { kind:'STATUTE', m:'ม.๒๔ วรรคสี่', p:'๒๐',
    t:'เมื่อไต่สวนแล้วเสร็จ ให้เสนอสำนวนต่อคณะกรรมการ ป.ป.ท. เพื่อพิจารณาให้ความเห็นและวินิจฉัยชี้มูล — คณะกรรมการจะสั่งให้ไต่สวนเพิ่มเติมหรือไต่สวนเองใหม่ทั้งหมดหรือบางส่วนก็ได้' },
  M17_10:  { kind:'STATUTE', m:'ม.๑๗ (๑๐)', p:'๑๑',
    t:'คณะกรรมการ ป.ป.ท. แต่งตั้งคณะอนุกรรมการเมื่อมีความจำเป็นเพื่อดำเนินการที่คณะกรรมการมอบหมายในเรื่องอื่นที่มิใช่การไต่สวน (เว้นการแต่งตั้งตาม ม.๒๔ วรรคสาม) — ฐานของคณะอนุกรรมการกลั่นกรองฯ' },
  M17_3_4: { kind:'STATUTE', m:'ม.๑๗ (๓)(๔)', p:'๑๐–๑๑',
    t:'คณะกรรมการ ป.ป.ท. ไต่สวนและวินิจฉัยชี้มูลตามพระราชบัญญัตินี้ รวมทั้งพิจารณาให้ความเห็นชอบสำนวนการไต่สวน' },
  M18_LAST:{ kind:'STATUTE', m:'ม.๑๘ วรรคท้าย', p:'๑๓',
    t:'ในการปฏิบัติหน้าที่ของประธานกรรมการ ประธานกรรมการจะมอบหมายให้เลขาธิการลงนามในเอกสารแทนก็ได้' },
  M14:     { kind:'STATUTE', m:'ม.๑๔', p:'๑๐',
    t:'ประธานกรรมการมีอำนาจหน้าที่ดำเนินการประชุมและรักษาความเรียบร้อยในการประชุม (ฐานของการสั่งบรรจุเรื่องเข้าวาระการประชุม)' },
  M23:     { kind:'STATUTE', m:'ม.๒๓', p:'๑๙–๒๐',
    t:'ต้องเริ่มดำเนินการไต่สวนภายในหกสิบวันนับแต่ได้รับเรื่อง และต้องไต่สวนวินิจฉัยให้แล้วเสร็จภายในสองปี (ขยายได้ตามที่กฎหมายกำหนด)' },
  PR_SCREEN:  { kind:'PRACTICE', m:'เล่ม 5 RES011–012', p:'',
    t:'แนวปฏิบัติภายใน: ประธานกรรมการ ป.ป.ท. คัดกรองสำนวน — ยุ่งยาก ส่งคณะอนุกรรมการกลั่นกรองฯ ๑–๘ / ไม่ยุ่งยาก มอบหมายกลุ่มงานกิจการคณะกรรมการ (ตัวบทไม่ได้กำหนดขั้นตอนคัดกรองนี้)' },
  PR_OPINION: { kind:'PRACTICE', m:'เล่ม 5 RES012', p:'',
    t:'แนวปฏิบัติภายใน: กลุ่มงานกิจการคณะกรรมการทำความเห็นเสนอประธานกรรมการ ป.ป.ท. เพื่อพิจารณาสั่งบรรจุวาระ' },
  PR_AGENDA:  { kind:'PRACTICE', m:'เล่ม 5 RES013', p:'',
    t:'แนวปฏิบัติภายใน: ประธานกรรมการ ป.ป.ท. ลงนามสั่งบรรจุเรื่องไต่สวนชี้มูลเข้าวาระการประชุม' }
};
/* ── เอกสารรายงานที่เลขาธิการฯ เห็น/ลงนาม (อ่านอย่างเดียว) — ใช้ร่วมกันทุกหน้าที่ต้องแสดงให้ประธานฯ/กจ. ดู ─────
   2026-09-30: เดิมแต่ละหน้าทำ stub ของตัวเอง (ขึ้นหัว 644 แต่เนื้อเป็นแบบ 213 คนละแบบกับที่เลขาฯ ลงนาม)
   ตอนนี้ใช้เค้าโครงเดียวกับที่หน้าเลขาฯ (approval-review.html) ลงนามจริง: หัวเอกสารตาม kase.docType,
   ผู้ถูกร้อง, ข้อกล่าวหา, ความเห็นตามลำดับชั้น (+ คณะอนุสนับสนุนฯ + ความเห็นเลขาฯ), ลายเซ็นเลขาธิการฯ */
const SECGEN_SIG_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 70">' +
  '<path d="M8 50 C 30 10, 55 10, 70 40 S 110 65, 130 30 S 165 5, 185 35 S 205 55, 212 40" ' +
  'fill="none" stroke="#0a2647" stroke-width="4" stroke-linecap="round"/></svg>');
function renderSecgenReportDoc(kase, opts){
  const o = opts || {};
  const M = mergeField;
  const dt = DOC_TYPES[kase.docType] || DOC_TYPES['213'];
  const prior = (kase.chainOpinions || []).map(op => {
    const r = getRole(op.roleId) || { title: op.roleId };
    const lbl = (OPINION_TYPES[op.type] && OPINION_TYPES[op.type].label) || 'เห็นชอบ';
    return `<div>${r.title}: ${lbl} — ${M(op.note)}<span style="font-size:11px;color:#666"> (${toThaiDigits(thaiDate(op.date))})</span></div>`;
  }).join('');
  let support = '';
  if (kase.supportOpinion || kase.supportOpinion72) {
    const team = (kase.supportTeam === 'TEAM2' || kase.supportTeam72 === 'TEAM2') ? 'คณะที่ 2' : 'คณะที่ 1';
    const dec = kase.supportDecision === 'AGREE' ? 'เห็นพ้อง' : (kase.supportDecision === 'DIFFER' ? 'เห็นต่าง' : 'ขอข้อมูลเพิ่ม');
    support = `<div><strong>คณะอนุกรรมการสนับสนุนเลขาธิการฯ (${team}):</strong> [${dec}] ${M(kase.supportOpinion || kase.supportOpinion72)}</div>`;
  }
  const secgen = kase.secgenOpinion ? `<div>เลขาธิการฯ: ${M(kase.secgenOpinion)}</div>` : '';
  const signed = o.signed !== false;
  return `
  <div class="doc-secret">ลับ</div>
  <div class="doc-title">${dt.label}</div>
  <div class="doc-sub">คณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ</div>
  <div class="doc-row"><span class="k">เรื่องที่</span> ${M(caseNo(kase))}</div>
  <div class="doc-row"><span class="k">เรื่อง</span> ${M(kase.subject)}</div>
  <div class="doc-row"><span class="k">ผู้รับผิดชอบ</span> ${M(kase.owner)}</div>
  <div class="doc-row"><span class="k">สังกัด</span> ${M(kase.ownerOrg)}</div>
  <div class="doc-h">ผู้ถูกร้อง</div>
  ${(kase.accused || []).map(a => `<div>${a.no}. ${M(a.name)} ${M(a.pos)}</div>`).join('')}
  <div class="doc-h">ข้อกล่าวหา</div>
  <div class="doc-indent">${M(kase.allegation)}</div>
  <div class="doc-h">ความเห็นตามลำดับชั้น</div>
  <div class="doc-indent">${(prior + support + secgen) || '<span class="text-muted">— ยังไม่มีข้อมูล —</span>'}</div>
  <div class="doc-sign">
    ${signed ? `<img class="doc-sig-img" src="${SECGEN_SIG_IMG}" alt="ลายมือชื่อ"><span style="color:#166434"><i class="fa-solid fa-signature"></i> ลงนามดิจิทัลแล้ว</span><br>` : 'ลงชื่อ <span class="doc-dots"></span><br>'}
    (นายอภิชาติ สุจริตกุล)<br>เลขาธิการคณะกรรมการ ป.ป.ท.
  </div>`;
}

function lawEntries(keys){ return (keys || []).map(k => LAW_PACC[k]).filter(Boolean); }
/* HTML กล่อง "ฐานกฎหมาย" ใช้ร่วมทุกหน้า (class .law-row / .law-kind อยู่ใน ecmis-app.css) — ข้อความเป็นค่าคงที่ในไฟล์นี้ ไม่มี input ผู้ใช้ */
function renderLawBox(keys){
  const rows = lawEntries(keys).map(e =>
    `<div class="law-row"><span class="chip ${e.kind === 'PRACTICE' ? 'law-practice' : 'law-statute'}">${e.m}</span>` +
    `<span>${e.t}${e.p ? ` <span class="law-page">(เล่มกฎหมาย หน้า ${e.p})</span>` : ''}` +
    `${e.kind === 'PRACTICE' ? ' <span class="law-kind">แนวปฏิบัติภายใน — ไม่ใช่บทบัญญัติ</span>' : ''}</span></div>`).join('');
  return rows || '<div class="text-muted small">— ไม่มีข้อมูลอ้างอิง —</div>';
}

function transitionsBetween(from, to){
  return TRANSITIONS.filter(t => t.from === from && t.to === to);
}

function canTransition(from, to, kase){
  if(!STATUS[from]) return { ok:false, reason:'UNKNOWN_FROM_STATE' };
  if(!STATUS[to])   return { ok:false, reason:'UNKNOWN_TO_STATE' };
  const cands = transitionsBetween(from, to);
  if(!cands.length) return { ok:false, reason:'NO_SUCH_TRANSITION' };

  const k = kase || {};
  if(k.actorRoleId){
    const byActor = cands.filter(t => t.actor === k.actorRoleId);
    if(!byActor.length) return { ok:false, reason:'WRONG_ACTOR', expected:cands.map(t => t.actor) };
  }
  const pool = k.actorRoleId ? cands.filter(t => t.actor === k.actorRoleId) : cands;
  const passed = pool.find(t => !t.guard || t.guard(k) === true);
  return passed
    ? { ok:true, transition:passed, event:passed.event, ref:passed.ref }
    : { ok:false, reason:'GUARD_FAILED', guards:pool.map(t => t.note || t.ref) };
}

function nextStates(from, kase){
  return TRANSITIONS.filter(t => t.from === from)
    .filter(t => !t.guard || !kase || t.guard(kase) === true)
    .map(t => ({ to:t.to, event:t.event, actor:t.actor, ref:t.ref }));
}

const UPSTREAM_CHAIN = ['owner','section_head','director','deputy'];
/* การ์ด "ที่มาของสำนวน — ตัวอย่างประกอบ ต้นทาง กจ.5" (Task 179): role owner/section_head/director ใน ROLES ของ A7
   ผูกกับบุคคลเดียวกับ affairs และ deputy ผูกกับเลขาธิการฯ ทำให้การ์ดแสดงชื่อผิด — การ์ดใช้ชื่อตำแหน่งต้นทางชุดนี้แทน
   (ไม่ระบุชื่อบุคคล) สาย 7.3 ตามผัง "มติเรื่องทั่วไป": ผู้รับผิดชอบเรื่อง → ผอ.กบค. → ผู้ช่วย/รองเลขาธิการฯ
   Task 205: ชั้น ผอ. ใช้หน่วยงานเจ้าของสำนวน (ownerOrg) ทุกสาย — ไม่มีหน่วยงานจึงใช้ ผอ.กบค. ตามผัง */
const UPSTREAM_MOCK_TITLES = {
  owner:'ผู้รับผิดชอบสำนวน', section_head:'หัวหน้ากลุ่มงาน',
  director:'ผู้อำนวยการกองบริหารคดี (ผอ.กบค.)', deputy:'ผู้ช่วยเลขาธิการ / รองเลขาธิการฯ'
};
const UPSTREAM_MOCK_SLA = {
  owner:{ used:2, limit:5 }, section_head:{ used:1, limit:5 }, director:{ used:3, limit:5 }, deputy:{ used:2, limit:5 }
};
/* Task 211: ชั้นกอง/เขตที่เป็นตัวอย่างประกอบเหลือ 2 แถวทุกสาย (ผู้รับผิดชอบ → ผอ.กองเจ้าของ) ตั้งแต่รองเลขาฯ เป็นข้อมูลจริง */
function upstreamMockChain(kase){ return ['owner','director','deputy']; }
function upstreamMockTitle(rid, kase){
  if (rid === 'owner' && isCase73(kase)) return 'ผู้รับผิดชอบเรื่อง';
  if (rid === 'director' && kase && kase.ownerOrg && kase.ownerOrg !== 'กองบริหารคดี') return 'ผู้อำนวยการ' + kase.ownerOrg;
  return UPSTREAM_MOCK_TITLES[rid] || getRole(rid).title;
}

/* การ์ด "เส้นทางการเสนอความเห็นตามลำดับชั้น" ของหน้าประธานฯ/กิจการฯ (Task 211)
   2 แถวแรกเป็นตัวอย่างประกอบชั้นกอง/เขต แล้วตามด้วยขั้นที่ผ่านแล้วจริงตามแถบขั้นตอน (caseFlowSteps) และขั้นปัจจุบัน
   ไม่แสดงวันที่ (Task 215 — ให้เหมือนแถบขั้นตอน) · ความเห็นแสดงเฉพาะที่บันทึกจริง */
/* บทบาทที่ทำแต่ละขั้นจริงในระบบ (ผู้กดเปลี่ยนสถานะตาม TRANSITIONS) — ป้ายใต้ขั้นในแถบขั้นตอน บรรทัด "ผู้รับผิดชอบ"
   และการ์ดเส้นทางใช้ชื่อบทบาทเต็มจาก ROLES ชุดนี้ (Task 212) */
const STEP_ROLE_IDS = {
  deputy:['deputy'], secgen:['secgen'], secgen2:['secgen'], urgentConfirm:['secgen'], urgentOpinion:['secgen'],
  assignSup:['dir_case'], urgentCertify:['dir_case'], supportSub:['support_sub'],
  chairman:['chairman'], chairUrgent:['chairman'], chairAssign:['chairman'], screen:['chairman'], signAgenda:['chairman'], signRuling:['chairman'],
  caseAdmin:['case_admin'], subcommittee:['subcommittee'],
  affairsOpinion:['affairs'], draftRuling:['affairs'], order:['affairs'], dispatch:['affairs'], close:['affairs'],
  afterScreen:['affairs', 'subcommittee'],
  agenda:['board_sec'], invite:['board_sec'], meeting:['board_sec'],
  /* 18/12/2569 (รอบ 2): 5.5 / 5.6 อยู่เลนกลุ่มงานคำวินิจฉัยและมติคณะกรรมการ (Process Final หน้า 05) */
  notify:['board_sec']
};
function stepRoleTitle(key, fallback){
  const ids = STEP_ROLE_IDS[key];
  if (!ids) return fallback;
  return ids.map(id => (getRole(id) || {}).title).filter(Boolean).join(' / ') || fallback;
}
function chainOpinionText(v){
  if (!v) return '';
  if (typeof v === 'string') return v.trim();
  return String(v.text || v.note || v.opinion || v.summary || '').trim();
}
function chainStepOpinion(kase, key){
  switch (key) {
    case 'deputy': return chainOpinionText(kase.deputyOpinion);
    case 'secgen': return chainOpinionText(kase.secgenOpinion);
    case 'urgentConfirm': return chainOpinionText(kase.secgenUrgentOpinion);
    case 'urgentOpinion': return chainOpinionText(kase.urgentOpinion || kase.secgenUrgentOpinion);
    case 'supportSub': return chainOpinionText(kase.supportOpinion72 || kase.supportOpinion);
    case 'subcommittee': return chainOpinionText(kase.subOpinion);
    case 'affairsOpinion': return chainOpinionText(kase.affairsOpinion72);
    case 'screen': return chainOpinionText(kase.screeningOpinion72);
    default: return '';
  }
}
function caseRouteChainHtml(kase){
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const me = currentRoleId();
  const mockRows = upstreamMockChain(kase).filter(rid => rid !== 'deputy').map(rid => {
    const sla = UPSTREAM_MOCK_SLA[rid] || { used: 2, limit: 5 };
    return `<li class="ok"><span class="tl-dot"></span>
      <div class="tl-t">${esc(upstreamMockTitle(rid, kase))}</div>
      <div class="tl-m">ผ่านแล้ว · <span class="text-success fw-medium"><i class="fa-solid fa-clock me-1"></i>ใช้ไป ${sla.used}/${sla.limit} วัน</span></div></li>`;
  }).join('');
  const s = kase.status;
  const steps = caseFlowSteps(kase);
  let idx = steps.findIndex(st => (st.match ? st.match(s) : st.st.includes(s)));
  const closed = /^CLOSED/.test(String(s));
  if (idx < 0 && closed) idx = steps.length;
  const realRows = steps.slice(0, idx < 0 ? 0 : idx + (closed ? 0 : 1)).map((st, i) => {
    const ids = STEP_ROLE_IDS[st.key] || [];
    const r = ids.length === 1 ? getRole(ids[0]) : null;
    const title = st.role;
    const name = st.key === 'deputy' && kase.deputyName ? kase.deputyName : (r ? r.name : '');
    if (i === idx && !closed) {
      return `<li class="now"><span class="tl-dot"></span>
        <div class="tl-t">${esc(title)} ${ids.includes(me) ? '<span class="chip ms-1">คุณ</span>' : ''}</div>
        <div class="tl-m">${name ? esc(name) + ' · ' : ''}<strong>อยู่ระหว่าง${esc(st.label)}</strong></div></li>`;
    }
    const op = chainStepOpinion(kase, st.key);
    return `<li class="ok"><span class="tl-dot"></span>
      <div class="tl-t">${esc(title)}</div>
      <div class="tl-m">${name ? esc(name) + ' · ' : ''}${esc(st.label)} · <span class="text-success fw-medium"><i class="fa-solid fa-check me-1"></i>ผ่านแล้ว</span></div>
      ${op ? `<div class="tl-m mt-1"><span class="text-muted" style="font-size:.75rem">ความเห็น: ${esc(op)}</span></div>` : ''}</li>`;
  }).join('');
  return mockRows + realRows;
}

/* เคสสาธิตหลักของ ก7 (สาย 7.1 / 7.2 / 7.3) อยู่บนสุดของทุกหน้ารายการสำนวนเสมอ — เหนือ "งานที่ต้องดำเนินการ"
   และไม่ขึ้นกับคอลัมน์ที่กดเรียง (Task 221) · ใช้เฉพาะเมื่อเคสนั้นอยู่ในรายการของหน้านั้นอยู่แล้ว */
const PINNED_CASES = ['0001/2569', '0005/2569', '9507/2569'];
/* Task 225: ปักเฉพาะตอนที่เคสอยู่ที่ขั้นของบทบาทที่ดูอยู่ (กติกาเดียวกับโหมดอ่านอย่างเดียว) — ส่งต่อแล้วกลับไปเรียงตามปกติ */
function pinnedCaseRank(x){
  const i = PINNED_CASES.indexOf(x && x.id);
  if (i < 0) return 99;
  const kase = CASES.find(c => c.id === x.id) || x;
  return isCaseReadOnlyFor(kase, currentRoleId()) ? 99 : i;
}
function comparePinnedCases(a, b){
  return pinnedCaseRank(a) - pinnedCaseRank(b);
}

const APPROVAL_CHAIN = ['secgen'];

const FLOW_STEPS = [
  { key:'deputy',    label:'รองเลขาธิการฯ พิจารณา',      ref:'รองเลขาธิการฯ ลงความเห็น' },
  { key:'secgen',    label:'เลขาธิการฯ พิจารณา / ลงนาม', ref:'เสนอเลขาธิการฯ' },
  { key:'chairman',  label:'ประธานฯ สั่งการ',            ref:'ประธานฯ สั่งการ' },
  { key:'screening', label:'อนุกลั่นกรองฯ (มีทั้งหมด 8 ชุด)',          ref:'อนุกรรมการกลั่นกรอง' },
  { key:'agenda',    label:'บรรจุวาระ',                 ref:'บรรจุวาระการประชุม' },
  { key:'resolution',label:'บอร์ดลงมติ',                ref:'คณะกรรมการลงมติ' },
  { key:'order',     label:'ออกคำสั่ง ม.24',             ref:'ออกคำสั่ง' }
];

const STATUS_STEP = {

  DRAFT:'secgen', RETURNED:'secgen',
  PENDING_SECTION:'secgen', PENDING_DIRECTOR:'secgen', PENDING_DEPUTY:'deputy',
  PENDING_SECGEN:'secgen', PENDING_SUPPORT_ASSIGN:'secgen', IN_SUPPORT_SUB:'secgen',
  PENDING_URGENT:'urgent', PENDING_SECGEN_URGENT_CONFIRM:'urgent',
  PENDING_CHAIRMAN:'chairman',
  IN_SCREENING:'screening', SCREENING_MORE_INFO:'screening', PENDING_SIGN_AGENDA:'screening',
  AGENDA_SET:'agenda',
  RESOLVED:'resolution', PENDING_SIGN_ORDER_CHAIRMAN:'order', PENDING_SIGN_ORDER_SECGEN:'order', UNDER_INVESTIGATION:'order', CLOSED:'order'
};

/* Page filenames are the single canonical name across the whole site (no more
   root/res dual-naming) so this is just an identity pass-through, kept as a
   function since it's part of the public ECMIS API other modules call. */
function resolvePage(path) {
  return path;
}

function isUpstreamRole(roleId){ const r = getRole(roleId); return r.scope === 'UPSTREAM'; }
/* board_sec's home page is agenda-registry.html (ทะเบียนวาระการประชุม) — every other
   role still shares inbox.html. This is the one place that decision lives, so
   every redirect/nav-link/breadcrumb across the app stays correct if that ever changes.
   (resolution-inbox.html is still board_sec's work-inbox for the full flow — reachable via
   its own sidebar item, "รายการรอจัดทำมติ" — it's just no longer the post-login landing page.) */
function homeHref(roleId){
  const r = roleId || currentRoleId();
  if (r === 'board_sec') return resolvePage('agenda-registry.html');
  if (r === 'case_admin') return resolvePage('case-admin-inbox.html');
  if (r === 'dir_case') return resolvePage('director-list.html');
  if (r === 'sysadmin') return resolvePage('master-data.html');
  if (r === 'support_sub' || r === 'sup_chair' || r === 'sup_sec' || r === 'sup_asst') return resolvePage('support-subcommittee-inbox.html');
  if (r === 'subcommittee') return resolvePage('subcommittee-inbox.html');
  if (r === 'anon_sub') return resolvePage('anonymous-inbox.html');
  if (r === 'board' || r === 'board_ex') return resolvePage('board-inbox.html');
  return resolvePage('inbox.html');
}
function isUpstreamCase(kase){ const s = STATUS[kase.status]; return !!(s && s.scope === 'UPSTREAM'); }
function isCase72(kase){
  return !!kase && (
    kase.procType === '7.2' ||
    kase.docType === 'RULING' ||
    kase.docType === '644' ||
    String(kase.status || '').endsWith('_72') ||
    String(kase.id || '').includes('1119/') ||
    String(kase.id || '').includes('1396/') ||
    String(kase.id || '').includes('1402/')
  );
}
function isCase73(kase){
  return !!kase && (
    kase.procType === '7.3' ||
    kase.docType === 'GENERAL' ||
    kase.docType === 'GENERAL_MEMO' ||
    String(kase.legalBase || '').includes('ม.33') ||
    String(kase.legalBase || '').includes('ระเบียบ') ||
    String(kase.legalBase || '').includes('นโยบาย')
  );
}

const PAGE_FOR_72 = {
  PENDING_SECTION_72:'approval-review.html', PENDING_DIRECTOR_72:'approval-review.html',
  PENDING_DEPUTY_72:'approval-review.html', RETURNED_72:'approval-review.html',
  PENDING_SECGEN_72:'approval-review.html',
  PENDING_SUPPORT_ASSIGN_72:'dir-case-support-assign.html',
  IN_SUPPORT_SUB_72:'support-subcommittee.html',
  PENDING_URGENT_72:'urgent-agenda.html', PENDING_SECGEN_URGENT_CONFIRM_72:'urgent-agenda.html',
  /* 18/12/2569: ใบด่วน 7.2 ประธานฯ ลงนามบรรจุวาระ (4.1) ที่ chairman-agenda.html — เดิม 'urgent-agenda.html' */
  PENDING_CHAIRMAN_URGENT_72:'chairman-agenda.html',
  PENDING_CHAIRMAN_72:'chairman-agenda.html',
  PENDING_SIGN_AGENDA_72:'chairman-agenda.html',
  PENDING_CASE_ADMIN_SCREEN_72:'affairs-case-detail.html',
  PENDING_CHAIRMAN_ASSIGN_72:'chairman-agenda.html',
  PENDING_AFFAIRS_OPINION_72:'affairs-opinion.html',
  IN_SCREENING_72:'subcommittee-screening.html',
  SCREENING_MORE_INFO_72:'subcommittee-screening.html',
  PENDING_INVITE_72:'agenda-registry.html',
  /* มติ 7.2 ต้องบันทึกที่ resolution-72.html (เขียน RESOLVED_PENDING_72) — board-resolution.html เป็นของ 7.1 (เขียน RESOLVED) (Task 166) */
  IN_MEETING_72:'resolution-72.html',
  RESOLVED_PENDING_72:'ruling-report.html',
  PENDING_SIGN_RULING_72:'ruling-report.html',
  PENDING_AREA_NOTICE_72:'ruling-report.html',
  DISPATCHING_NACC_72:'ruling-report.html',
  PENDING_DISPATCH_GUILTY_72:'ruling-report.html',
  /* Task 283: ปิดสำนวนแล้วเปิดที่รายงานวินิจฉัย — งานส่ง ป.วินัย/จำลอง กจ.8 ปฏิเสธการรับ อยู่หน้านี้ */
  CLOSED_72:'ruling-report.html'
};
/* ทะเบียนสำนวน (RES-021) เปิดได้เฉพาะบทบาทตาม PAGE_PERMISSIONS — บทบาทอื่นกลับหน้าแรกของตน */
function registryHref(){ return canAccessPage('case-register.html', currentRoleId()) ? resolvePage('case-register.html') : homeHref(currentRoleId()); }
function pageForCase72(kase){ return PAGE_FOR_72[kase.status] ? resolvePage(PAGE_FOR_72[kase.status]) : registryHref(); }

function pageForCaseByStatus(kase) {
  if (!kase) return registryHref();
  if (isCase72(kase)) return pageForCase72(kase);
  const st = kase.status;
  if (['PENDING_SECGEN', 'RETURNED', 'DRAFT', 'PENDING_SECTION', 'PENDING_DIRECTOR', 'PENDING_DEPUTY',
       'PENDING_URGENT', 'PENDING_SECGEN_URGENT_CONFIRM'].includes(st)) {
    return resolvePage('approval-review.html');
  }
  if (st === 'PENDING_SUPPORT_ASSIGN') return resolvePage('dir-case-support-assign.html');
  if (st === 'IN_SUPPORT_SUB') return resolvePage('support-subcommittee.html');
  if (st === 'IN_SCREENING' || st === 'SCREENING_MORE_INFO') return resolvePage('subcommittee-screening.html');
  if (st === 'PENDING_CHAIRMAN' || st === 'PENDING_SIGN_AGENDA') {
    return resolvePage('chairman-agenda.html');
  }
  if (st === 'AGENDA_SET') return resolvePage('agenda-registry.html');
  if (st === 'PENDING_SIGN_ORDER_CHAIRMAN' || st === 'PENDING_SIGN_ORDER_SECGEN') return resolvePage('order.html');
  /* DISPATCHING (7.1): ส่งเรื่องออกนอกองค์กรแล้ว รอฉบับลงนามกลับ — กลุ่มงานกิจการฯ แนบ/ปิดที่แผงดำเนินการหลังมติของ order.html (Task 175) */
  if (st === 'DISPATCHING') return resolvePage('order.html');
  /* 7.3 หลังมติ: แจ้งมติ/ส่ง กกม./ปิดเรื่อง ที่แผงในหน้ามติ 7.3 (Task 178) */
  if (isCase73(kase) && ['RESOLVED', 'DISPATCHING', 'CLOSED'].includes(st)) return resolvePage('resolution.html');
  if (['IN_MEETING', 'RESOLVED_PENDING', 'RESOLVED', 'DEFERRED', 'CLOSED'].includes(st)) {
    return resolvePage('board-resolution.html');
  }
  return resolvePage('approval-review.html');
}

const OPINION_TYPES = {
  ACCEPT:  { code:'ACCEPT',  label:'เห็นควรรับไว้ไต่สวน' },
  REJECT:  { code:'REJECT',  label:'เห็นควรไม่รับไว้ไต่สวน / ยุติเรื่อง' },
  MORE:    { code:'MORE',    label:'เห็นควรแสวงหาข้อเท็จจริงเพิ่มเติม' },
  FORWARD: { code:'FORWARD', label:'เห็นควรส่งเรื่องให้ ป.ป.ช.' }
};

function chainDivergence(kase){
  const ops = kase.chainOpinions || [];
  const kinds = [...new Set(ops.map(o => o.type))];
  const diverged = kinds.length > 1;
  let split = null;
  if(diverged){

    for(let i = 1; i < ops.length; i++){
      if(ops[i].type !== ops[i-1].type){ split = { from: ops[i-1], to: ops[i] }; break; }
    }
  }
  return { opinions: ops, diverged, kinds, split };
}

function g1Triggers(kase){
  const d = chainDivergence(kase);
  return {
    complex:   !!kase.complex,
    diverged:  d.diverged,
    divergence: d,
    required:  !!kase.complex || d.diverged
  };
}

const BOARD_MIN_IN_OFFICE = 5;

function boardQuorum({ inOffice, present, forV = 0, againstV = 0, abstainV = 0, chairBreaksTie = false }){
  const boardValid  = inOffice >= BOARD_MIN_IN_OFFICE;
  const quorumMin   = Math.ceil(inOffice / 2);
  const quorumOk    = boardValid && present >= quorumMin;
  const majorityMin = Math.floor(inOffice / 2) + 1;
  const tie         = forV === againstV && forV > 0;
  const effectiveFor= tie && chairBreaksTie ? forV + 1 : forV;
  const majorityOk  = effectiveFor >= majorityMin;
  return {
    boardValid, quorumMin, quorumOk, majorityMin, majorityOk, tie,
    effectiveFor, forV, againstV, abstainV, present, inOffice,

    canRecord: boardValid && quorumOk && majorityOk,
    blockedBy: !boardValid ? 'M10_BOARD_INCOMPLETE'
             : !quorumOk   ? 'M12_NO_QUORUM'
             : !majorityOk ? 'M15_NO_MAJORITY' : null
  };
}

const M24P1_MIN_PANEL = 2;
const M24P1_STAFF_FREE = 2;

function panelComposition({ officers = 0, staff = 0 } = {}){
  const total = officers + staff;

  const minSize    = total >= M24P1_MIN_PANEL;

  const hasOfficer = officers >= 1;

  const officerMin = staff <= M24P1_STAFF_FREE ? 0 : Math.ceil(staff / 2);
  const ratioOk    = staff <= M24P1_STAFF_FREE || officers >= officerMin;
  return {
    officers, staff, total, minSize, hasOfficer, ratioOk, officerMin,
    exceptional: staff > M24P1_STAFF_FREE,

    valid: minSize && hasOfficer && ratioOk,
    blockedBy: !minSize    ? 'M24P1_MIN_PANEL'
             : !hasOfficer ? 'M24P1_NO_OFFICER'
             : !ratioOk    ? 'M24P1_OFFICER_RATIO' : null
  };
}

const M28 = { cycleDays: 15, boardSilenceDays: 15 };

const M28_ORDERS = [
  { code:'ACCEPT',  label:'สั่งรับเรื่องไว้พิจารณา',      lawRef:'ม.28' },
  { code:'REJECT',  label:'สั่งไม่รับเรื่องไว้พิจารณา',   lawRef:'ม.28 ประกอบ ม.25 / ม.26' },
  { code:'DISMISS', label:'สั่งจำหน่ายเรื่อง',            lawRef:'ม.28 ประกอบ ม.26' }
];
function m28Order(code){ return M28_ORDERS.find(o => o.code === code) || null; }

function m28Pending(){
  return CASES.filter(c => c.m28 && c.m28.reported === false);
}

const ACT7_SECTIONS = [
  { id: 1, name: 'Section 1: ขั้นตอนเสนอกลั่นกรองและบรรจุวาระ', shortName: 'Section 1', badgeCls: 'bg-info text-dark', borderCls: 'border-info' },
  { id: 2, name: 'Section 2: ขั้นตอนการพิจารณาของคณะกรรมการ ป.ป.ท.', shortName: 'Section 2', badgeCls: 'bg-warning text-dark', borderCls: 'border-warning' },
  { id: 3, name: 'Section 3: ขั้นตอนหลังบอร์ดมีมติ / คำสั่ง / การดำเนินการ', shortName: 'Section 3', badgeCls: 'bg-purple text-white', borderCls: 'border-purple' },
  { id: 4, name: 'Section 4: ขั้นตอนส่งออกและเสร็จสิ้น', shortName: 'Section 4', badgeCls: 'bg-success text-white', borderCls: 'border-success' }
];

const RESOLUTION_STAGES = [
  { n: 1, label: 'อยู่ระหว่างการจัดทำมติ', icon: 'fa-hourglass-half', cls: 'st-stage-1' },
  { n: 2, label: 'จัดทำมติแล้วเสร็จ', icon: 'fa-circle-check', cls: 'st-stage-2' },
  { n: 3, label: 'ส่งสำเนามติเพื่อจัดทำคำสั่ง', icon: 'fa-file-signature', cls: 'st-stage-3' },
  { n: 4, label: 'ส่งมติและเอกสารที่เกี่ยวข้องเพื่อทำความเห็นชี้มูล (กรณีชี้มูล)', icon: 'fa-gavel', cls: 'st-stage-4' },
  { n: 5, label: 'ส่งมติและเอกสารที่เกี่ยวข้องคืนเจ้าของสำนวน/ผู้รับผิดชอบ', icon: 'fa-arrow-rotate-left', cls: 'st-stage-5' },
  { n: 6, label: 'จัดทำรายงานประชุมแล้วเสร็จ', icon: 'fa-clipboard-check', cls: 'st-stage-6' }
];

function resolutionStageLabel(n) {
  const s = RESOLUTION_STAGES.find(x => x.n === n);
  return s ? s.label : '';
}

function resolutionStageBadge(n) {
  const s = RESOLUTION_STAGES.find(x => x.n === n) || RESOLUTION_STAGES[0];
  return `<span class="st ${s.cls}"><i class="fa-solid ${s.icon} me-1"></i>${s.label}</span>`;
}

function computeResolutionStage(c) {
  if (!c) return 1;
  if (c.meetingReportDone || c.status === 'CLOSED' || c.status === 'DISPATCHING') {
    return 6;
  }
  if (c.status !== 'RESOLVED' && !c.recordedDocHtml && !c.resolution) {
    return 1;
  }
  
  /* c.code คือฟิลด์จริงที่ supabaseRowToCase() spread มาจาก trr_resolution_data.code (บันทึกมติ
     ที่ board-resolution.html เขียนไว้) — เดิมฟังก์ชันนี้เช็คแต่ c.resolution/c.resolutionCode ซึ่ง
     ไม่มีทางถูก set จริงจากเคสที่โหลดจาก Supabase เลย ทำให้ resCode ว่างเปล่าเสมอและตกไปที่ stage 2
     ("จัดทำมติแล้วเสร็จ") ทั้งที่มติจริงมีรหัสที่ควรจัดเข้ากลุ่ม 3/4/5 ต่างหาก */
  const resCode = (typeof c.resolution === 'object' ? c.resolution?.code : c.resolution) || c.resolutionCode || c.code || '';
  
  if (resCode.includes('ACCEPT') || resCode.includes('M24') || (c.procType === '7.1' && (resCode === 'ACCEPT_S24P1' || resCode === 'ACCEPT_S24P3' || resCode === 'ACCEPT_PRELIMINARY'))) {
    if (c.order24Signed || c.order24Done) return 6;
    return 3;
  }

  if (c.procType === '7.2' || resCode.includes('RULING') || resCode.includes('DISCIPLINARY') || resCode.includes('CRIMINAL') || resCode.includes('PROSECUTE')) {
    if (c.rulingDocSigned) return 6;
    return 4;
  }

  if (resCode.includes('DISMISS') || resCode.includes('FORWARD') || resCode.includes('NACC') || resCode.includes('MORE') || resCode.includes('NOT_ACCEPTED') || resCode.includes('NO_GROUND') || resCode === 'FILE_CLOSED') {
    return 5;
  }

  if (c.status === 'RESOLVED' || c.recordedDocHtml) {
    return 2;
  }

  return 1;
}

const ACT7_STATUSES = [

  { section: 1, name: 'อยู่ระหว่างกลั่นกรองโดยอนุกรรมการฯ', icon: 'fa-users-gear' },
  { section: 1, name: 'รอประธานอนุมัติบรรจุวาระ', icon: 'fa-user-tie' },
  { section: 1, name: 'บรรจุระเบียบวาระการประชุมแล้ว', icon: 'fa-calendar-check' },

  { section: 2, name: 'อยู่ระหว่างพิจารณาโดยคณะกรรมการ ป.ป.ท.', icon: 'fa-gavel' },
  { section: 2, name: 'บอร์ดมีมติแล้ว - รอจัดทำรายงานการประชุม', icon: 'fa-file-signature' },
  { section: 2, name: 'อยู่ระหว่างการจัดทำมติ', icon: 'fa-file-pen' },
  { section: 2, name: 'จัดทำมติแล้วเสร็จ', icon: 'fa-file-circle-check' },
  { section: 2, name: 'ส่งสำเนามติเพื่อจัดทำคำสั่ง', icon: 'fa-copy' },
  { section: 2, name: 'ส่งมติและเอกสารที่เกี่ยวข้องเพื่อทำความเห็นชี้มูล (กรณีชี้มูล)', icon: 'fa-file-shield' },
  { section: 2, name: 'ส่งมติและเอกสารที่เกี่ยวข้องคืนเจ้าของสำนวน/ผู้รับผิดชอบ', icon: 'fa-share-from-square' },
  { section: 2, name: 'จัดทำรายงานประชุมแล้วเสร็จ', icon: 'fa-file-circle-check' },

  { section: 3, name: 'บอร์ดมีมติรับไต่สวน - รอจัดทำคำสั่ง ม.24', icon: 'fa-file-shield' },
  { section: 3, name: 'อยู่ระหว่างเสนอลงนามคำสั่ง ม.24 วรรคแรก', icon: 'fa-file-pen' },
  { section: 3, name: 'อยู่ระหว่างเสนอลงนามคำสั่ง ม.24 วรรคสาม', icon: 'fa-file-circle-check' },
  { section: 3, name: 'บอร์ดมีมติไม่รับไต่สวน - รอดำเนินการปิดสำนวน', icon: 'fa-box-archive' },
  { section: 3, name: 'บอร์ดมีมติส่ง ป.ป.ช.', icon: 'fa-paper-plane' },
  { section: 3, name: 'บอร์ดมีมติส่งไต่สวนพยานเพิ่มเติม', icon: 'fa-magnifying-glass-plus' },
  { section: 3, name: 'บอร์ดมีมติอื่นๆ - ส่งแจ้งประสานงานหน่วยงาน', icon: 'fa-share-nodes' },

  { section: 4, name: 'ส่งออกผลมติและคำสั่งเรียบร้อย', icon: 'fa-circle-check' }
];

function getAct7Status(c) {
  if (c && c.act7Status) return c.act7Status;

  const st = c ? c.status : '';
  const res = c ? (c.resolution || c.boardResolution || '') : '';

  if (st === 'DISPATCHING' || st === 'CLOSED') {
    return 'ส่งออกผลมติและคำสั่งเรียบร้อย';
  }
  if (st === 'RESOLVED_PENDING') {
    return 'บอร์ดมีมติแล้ว - รอจัดทำรายงานการประชุม';
  }
  if (st === 'IN_MEETING' || st === 'DEFERRED') {
    return 'อยู่ระหว่างพิจารณาโดยคณะกรรมการ ป.ป.ท.';
  }
  if (st === 'AGENDA_SET') {
    return 'บรรจุระเบียบวาระการประชุมแล้ว';
  }
  if (st === 'PENDING_CHAIRMAN') {
    return 'รอประธานอนุมัติบรรจุวาระ';
  }
  if (st === 'IN_SCREENING') {
    return 'อยู่ระหว่างกลั่นกรองโดยอนุกรรมการฯ';
  }
  if (st === 'PENDING_SIGN_AGENDA') {
    return 'รอประธานฯ ลงนามสั่งบรรจุวาระ';
  }
  if (st === 'RESOLVED') {
    if (c.resolutionStage && c.resolutionStage < 6) {
      const stageLabel = resolutionStageLabel(c.resolutionStage);
      if (stageLabel) return stageLabel;
    }
    if (res === 'ACCEPT_S24P1' || res === 'ACCEPT') {
      if (c.order24Signed) return 'ส่งออกผลมติและคำสั่งเรียบร้อย';
      if (c.order24Drafted) return 'อยู่ระหว่างเสนอลงนามคำสั่ง ม.24 วรรคแรก';
      return 'บอร์ดมีมติรับไต่สวน - รอจัดทำคำสั่ง ม.24';
    }
    if (res === 'ACCEPT_S24P3') {
      if (c.order24Signed) return 'ส่งออกผลมติและคำสั่งเรียบร้อย';
      return 'อยู่ระหว่างเสนอลงนามคำสั่ง ม.24 วรรคสาม';
    }
    if (res === 'REJECT' || res === 'DISMISS' || res === 'NO_GROUND') {
      return 'บอร์ดมีมติไม่รับไต่สวน - รอดำเนินการปิดสำนวน';
    }
    if (res === 'FILE_CLOSED') {
      return 'บอร์ดมีมติเก็บสำนวน - รอแจ้งผลมติ';
    }
    if (res === 'FORWARD' && c.forwardTo && c.forwardTo !== 'NACC') {
      const t = forwardTarget(c.forwardTo);
      return `บอร์ดมีมติส่ง${t && c.forwardTo !== 'OTHER' ? t.label : 'หน่วยงานอื่น'}`;
    }
    if (res === 'FORWARD' || (c.forwardTo && c.forwardTo.includes('NACC'))) {
      return 'บอร์ดมีมติส่ง ป.ป.ช.';
    }
    if (res === 'MORE' || res === 'MORE_INFO' || res === 'MORE_INVESTIGATE') {
      return 'บอร์ดมีมติส่งไต่สวนพยานเพิ่มเติม';
    }
    if (res === 'OTHER' || res === 'FORWARD_OTHER') {
      return 'บอร์ดมีมติอื่นๆ - ส่งแจ้งประสานงานหน่วยงาน';
    }
    return 'บอร์ดมีมติแล้ว - รอจัดทำรายงานการประชุม';
  }

  return 'ยังไม่เข้าสู่ระบบนี้';
}

const ACT7_STATUSES_72 = [
  { section: 1, name: 'อยู่ระหว่างสายอนุมัติ/เลขาธิการฯ พิจารณา (วินิจฉัยชี้มูล)', icon: 'fa-user-pen' },
  { section: 1, name: 'อยู่ระหว่างกลั่นกรอง/เตรียมวาระ (วินิจฉัยชี้มูล)', icon: 'fa-users-gear' },
  { section: 2, name: 'อยู่ระหว่างพิจารณาโดยคณะกรรมการ ป.ป.ท. (วินิจฉัยชี้มูล)', icon: 'fa-gavel' },
  { section: 2, name: 'บอร์ดมีมติแล้ว - รอจัดทำรายงานวินิจฉัยชี้มูล', icon: 'fa-file-signature' },
  { section: 3, name: 'รอส่งดำเนินการ/แจ้งผลตามมติวินิจฉัยชี้มูล', icon: 'fa-share-nodes' },
  { section: 4, name: 'ปิดสำนวน (7.2)', icon: 'fa-circle-check' }
];
const ACT7_STAGE_72 = {
  PENDING_SECTION_72:0, PENDING_DIRECTOR_72:0, PENDING_DEPUTY_72:0, RETURNED_72:0, PENDING_SECGEN_72:0,
  PENDING_SUPPORT_ASSIGN_72:1, IN_SUPPORT_SUB_72:1, PENDING_URGENT_72:1, PENDING_SECGEN_URGENT_CONFIRM_72:1, PENDING_CHAIRMAN_URGENT_72:1, PENDING_CHAIRMAN_72:1, IN_SCREENING_72:1, PENDING_SIGN_AGENDA_72:1, PENDING_INVITE_72:1,
  IN_MEETING_72:2,
  RESOLVED_PENDING_72:3, PENDING_SIGN_RULING_72:3,
  PENDING_AREA_NOTICE_72:4, DISPATCHING_NACC_72:4, PENDING_DISPATCH_GUILTY_72:4,
  CLOSED_72:5
};
function getAct7Status72(c) {
  if (c && c.act7Status72) return c.act7Status72;
  const idx = ACT7_STAGE_72[c && c.status];
  return ACT7_STATUSES_72[idx !== undefined ? idx : 0].name;
}

function act7Badge(statusName, list) {
  const item = (list || ACT7_STATUSES).find(s => s.name === statusName);
  const secId = item ? item.section : 1;
  const icon = item ? item.icon : 'fa-circle-info';

  const secStyles = {
    1: 'background:#E0F2FE; color:#0369A1; border:1px solid #BAE6FD;',
    2: 'background:#FEF3C7; color:#B45309; border:1px solid #FDE68A;',
    3: 'background:#F3E8FF; color:#6B21A8; border:1px solid #E9D5FF;',
    4: 'background:#DCFCE7; color:#15803D; border:1px solid #BBF7D0;'
  };

  const style = secStyles[secId] || secStyles[1];
  return `<span class="badge rounded-pill fw-medium py-1 px-2 d-inline-flex align-items-center gap-1" style="${style} font-size:0.73rem; max-width:200px; line-height:1.2" title="${statusName}">
    <i class="fa-solid ${icon}" style="font-size:0.7rem; flex-shrink:0"></i><span class="text-truncate" style="min-width:0">${statusName}</span>
  </span>`;
}

const CASES = [
  {"id": "0001/2569", "subject": "สูบบุหรี่ในที่ทำงาน", "legalBase": "ม.18/1 (ก)", "status": "IN_SCREENING", "procType": "7.1", "owner": "ดวงใจ ชอบกินผัก (เจ้าหน้าที่รับเรื่อง ศรร.)", "ownerOrg": "ศูนย์รับเรื่องร้องเรียน กองบริหารคดี", "complainant": "ตรีรุด หล่อจัง (ผู้ร้อง)", "accused": [{"no": 1, "name": "ณัฐกานต์ แพนดอร่า", "pos": "นักจัดการงานทั่วไปชำนาญการ", "idcard": "3-XXXX-XXXXX-XX-X", "agency": "สำนักงานเขตบางรัก กรุงเทพมหานคร"}], "allegation": "ผู้ถูกร้องสูบบุหรี่ภายในอาคารสำนักงานระหว่างเวลาราชการเป็นประจำ ทั้งที่เป็นเขตปลอดบุหรี่ตามกฎหมาย และไม่ปฏิบัติตามคำตักเตือนของผู้บังคับบัญชา", "receivedDate": "2569-09-01", "deadline60": "2569-11-07", "deadline2y": "2571-09-01", "prescription": "2574-09-01", "docRef": "ปป 0004/0031 ลงวันที่ 1 กันยายน 2569", "urgent": false, "complex": false, "dupWarning": false, "slaDays": 10, "slaLimit": 15, "subCommittee": "คณะที่ 1", "docType": "213", "signPhase": "WAIT", "scenario": true},
  {"id": "0005/2569", "subject": "เรียกรับเงิน “แป๊ะเจี๊ยะ” จากผู้ปกครองโดยไม่ออกใบเสร็จ และนำเงินเข้ากองทุนส่วนตัว เพื่อแลกกับสิทธิ์ในการรับนักเรียนเข้าศึกษาต่อ", "legalBase": "ม.18/1 (ก)", "status": "PENDING_SECGEN", "procType": "7.2", "owner": "ดวงใจ ชอบกินผัก (เจ้าหน้าที่รับเรื่อง ศรร.)", "ownerOrg": "ศูนย์รับเรื่องร้องเรียน กองบริหารคดี", "complainant": "นายสมชาย รักความยุติธรรม (ผู้ร้อง)", "accused": [{"no": 1, "name": "นายสมศักดิ์ หาผลประโยชน์", "pos": "ผู้อำนวยการโรงเรียน", "idcard": "3-XXXX-XXXXX-XX-X", "agency": "โรงเรียนตัวอย่างวิทยา สำนักงานเขตพื้นที่การศึกษามัธยมศึกษากรุงเทพมหานคร เขต 1"}], "allegation": "ผู้ถูกร้องเรียกรับเงิน “แป๊ะเจี๊ยะ” จากผู้ปกครองโดยไม่ออกใบเสร็จรับเงิน และนำเงินเข้ากองทุนส่วนตัว เพื่อแลกกับสิทธิ์ในการรับนักเรียนเข้าศึกษาต่อ", "receivedDate": "2569-09-08", "deadline60": "2569-11-07", "deadline2y": "2571-09-01", "prescription": "2574-09-01", "docRef": "ปป 0004/0035 ลงวันที่ 8 กันยายน 2569", "urgent": false, "complex": false, "dupWarning": false, "slaDays": 10, "slaLimit": 15, "subCommittee": null, "docType": "644", "signPhase": "WAIT", "scenario": true},
  {
    /* เคสสาธิตสำหรับ order.html?case=3027/2569 (บันทึกเสนอลงนาม + แท็บเอกสาร 7.x
       ที่มาจาก tools/pdf-template-pipeline) — ข้อมูลจำลองชุดเต็มให้ prefill เห็นผล */
    id:'3027/2569',
    subject:'กล่าวหาเจ้าหน้าที่ของรัฐแห่งหนึ่ง สนับสนุนการจัดซื้อจัดจ้างโดยมิชอบ (บางฐานความผิดขาดอายุความ)',
    legalBase:'ม.18/4',
    status:'RESOLVED',
    procType:'7.1',
    owner:'นางสาวชัญญาพัชญ์ อุปหล้า', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 6',
    complainant:'นายเกรียงไกร มั่นคง (ผู้ร้อง)',
    accused:[
      { no:1, name:'นายพิพัฒน์ ทองสุข', pos:'ผู้อำนวยการกอง', idcard:'3-6099-0xxxx-xx-x', agency:'หน่วยงานแห่งหนึ่ง' }
    ],
    allegation:'สนับสนุนให้มีการกำหนดคุณลักษณะเฉพาะเพื่อเอื้อประโยชน์แก่ผู้เสนอราคารายหนึ่ง บางกรรมและบางฐานความผิดขาดอายุความ',
    receivedDate:'2568-11-20', deadline60:'2569-01-19', deadline2y:'2570-11-20', prescription:'2569-12-31',
    docRef:'ปป 0004/ป278 ลงวันที่ 26 สิงหาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:null,
    meetingNo:'61/2569', agendaNo:'5.5', meetingDate:'2569-08-19',
    docType:'213', signPhase:'DRAFT'
  },
  {
    /* เคสสาธิต order.html?case=1116/2560&mode=memo — โครงเรื่อง/ข้อกฎหมาย/
       จำนวนเงิน อิงสำนวนจริง แต่ปกชื่อบุคคล เลขบัตร ชื่อหน่วยงาน/ร้านค้า เป็น
       นามสมมติทั้งหมด (นาง ก., ร้านค้าแห่งหนึ่ง ฯลฯ) ให้ prefill เอกสาร 7.x ทั้ง 4 ร่าง */
    id:'1116/2560',
    subject:'กล่าวหาพนักงานพัสดุของสถาบันอุดมศึกษาแห่งหนึ่ง เบิกจ่ายเงินค่าพัสดุโดยทุจริตผ่านร้านค้าที่จัดตั้งขึ้น (บางกรรม/บางฐานความผิดขาดอายุความ)',
    legalBase:'ม.18/4',
    status:'RESOLVED',
    procType:'7.1',
    owner:'นาง ง. (พนักงาน ป.ป.ท. เจ้าของสำนวน)',
    ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 6',
    complainant:'ส่วนราชการต้นสังกัด (ผู้กล่าวหา)',
    accused:[
      { no:1, name:'นาง ก. (นามสมมติ)', pos:'นักวิชาการพัสดุชำนาญการ', idcard:'3-XXXX-XXXXX-XX-X', agency:'สถาบันอุดมศึกษาแห่งหนึ่ง' },
      { no:2, name:'นาย ข. (นามสมมติ)', pos:'บุคคลภายนอก (คู่สมรสของผู้ถูกกล่าวหาที่ 1)', idcard:'3-XXXX-XXXXX-XX-X', agency:'-' },
      { no:3, name:'นาง ค. (นามสมมติ)', pos:'บุคคลภายนอก', idcard:'3-XXXX-XXXXX-XX-X', agency:'-' }
    ],
    allegation:'ผู้ถูกกล่าวหาที่ 1 อาศัยอำนาจหน้าที่จัดหาพัสดุ ร่วมกับผู้ถูกกล่าวหาที่ 2 จัดตั้งร้านค้าและบัญชีธนาคารเพื่อรับเงินค่าเบิกจ่ายพัสดุจากสถาบันโดยไม่มีการส่งมอบสินค้าจริง รวม 9 กรรม',
    receivedDate:'2560-05-30', deadline60:'2569-10-18', deadline2y:'2571-08-19', prescription:'2570-12-31',
    docRef:'ปป 0004/ป310 ลงวันที่ 24 สิงหาคม 2569',
    urgent:false, complex:true, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:null,
    meetingNo:'61/2569', agendaNo:'5.5', meetingDate:'2569-08-19',
    docType:'213', signPhase:'DRAFT',
    /* ค่ากรอกสำเร็จรูปของเอกสาร 7.x ทั้ง 4 ร่าง (นามสมมติ) — { [docId]: { [fieldId]: value } } */
    memoDocs:{
      submit_inquiry:{
        doc_ref_no:'ป ๓๑๐', doc_date:'2569-08-24',
        inquiry_orders:'คำสั่งสำนักงาน ป.ป.ท. ลับ ที่ ๑๓๒/๒๕๖๒ ลงวันที่ ๑๖ พฤษภาคม ๒๕๖๒ คำสั่งสำนักงาน ป.ป.ท. ลับ ที่ ๗๔/๒๕๖๗ ลงวันที่ ๔ เมษายน ๒๕๖๗ และคำสั่งสำนักงาน ป.ป.ท. ลับ ที่ ๑๘๕/๒๕๖๘ ลงวันที่ ๓๐ กรกฎาคม ๒๕๖๘',
        resolution_summary:'ชี้มูลความผิดทางอาญาแก่ผู้ถูกกล่าวหาที่ ๑ ตามประมวลกฎหมายอาญา มาตรา ๑๔๗ มาตรา ๑๕๗ มาตรา ๑๖๑ ประกอบมาตรา ๙๑ รวม ๙ กรรม และผู้ถูกกล่าวหาที่ ๒ ฐานสนับสนุน ตามมาตรา ๑๔๗ ประกอบมาตรา ๘๖ และมาตรา ๙๑ สำหรับข้อกล่าวหาผู้ถูกกล่าวหาที่ ๓ ให้ตกไปเนื่องจากไม่ปรากฏพยานหลักฐานเพียงพอ',
        discipline_finding:'ผู้ถูกกล่าวหาที่ ๑ มีมูลความผิดวินัยอย่างร้ายแรง ฐานปฏิบัติหรือละเว้นการปฏิบัติหน้าที่ราชการโดยมิชอบ เพื่อให้ตนเองหรือผู้อื่นได้รับประโยชน์ที่มิควรได้ อันเป็นการทุจริตต่อหน้าที่ราชการ ตามข้อบังคับว่าด้วยการบริหารงานบุคคลของส่วนราชการต้นสังกัด ประกอบพระราชบัญญัติระเบียบข้าราชการพลเรือนในสถาบันอุดมศึกษา พ.ศ. ๒๕๔๗ มาตรา ๓๙ วรรคสาม',
        assign_facts:'กลุ่มงานกิจการคณะกรรมการได้รับมติฉบับสมบูรณ์เมื่อวันที่ ๑๙ สิงหาคม ๒๕๖๙ ผู้อำนวยการกลุ่มงานฯ มอบหมายให้ผู้รับผิดชอบจัดทำรายงานการไต่สวนเพื่อวินิจฉัยชี้มูลและหนังสือแจ้งต้นสังกัดเมื่อวันที่ ๒๐ สิงหาคม ๒๕๖๙ และจัดทำแล้วเสร็จในวันที่ ๒๔ สิงหาคม ๒๕๖๙ ภายในกำหนดระยะเวลา ๒๐ วันทำการ',
        prepared_by_name:'ร้อยเอก จ. (นามสมมติ)', prepared_by_position:'นิติกรชำนาญการ',
        group_director_name:'นาง ฉ. (นามสมมติ)', kbc_director_name:'นาง ช. (นามสมมติ)'
      },
      ruling_report:{
        ruling_date:'2569-08-19',
        inquiry_orders:'คำสั่งสำนักงาน ป.ป.ท. ลับ ที่ ๑๓๒/๒๕๖๒ ลงวันที่ ๑๖ พฤษภาคม ๒๕๖๒ คำสั่งสำนักงาน ป.ป.ท. ลับ ที่ ๗๔/๒๕๖๗ ลงวันที่ ๔ เมษายน ๒๕๖๗ และคำสั่งสำนักงาน ป.ป.ท. ลับ ที่ ๑๘๕/๒๕๖๘ ลงวันที่ ๓๐ กรกฎาคม ๒๕๖๘',
        accused_summary:'๑. นาง ก. (นามสมมติ) ขณะเกิดเหตุเป็นพนักงานมหาวิทยาลัย ตำแหน่งนักวิชาการพัสดุชำนาญการ สังกัดสถาบันอุดมศึกษาแห่งหนึ่ง ผู้ถูกกล่าวหาที่ ๑ (ปัจจุบันถูกลงโทษไล่ออกจากราชการ)  ๒. นาย ข. (นามสมมติ) ขณะเกิดเหตุไม่มีสถานะเป็นเจ้าหน้าที่ของรัฐ ผู้ถูกกล่าวหาที่ ๒  ๓. นาง ค. (นามสมมติ) ขณะเกิดเหตุไม่มีสถานะเป็นเจ้าหน้าที่ของรัฐ ผู้ถูกกล่าวหาที่ ๓',
        board_present:'กรรมการ ป.ป.ท. ที่มาประชุม จำนวน ๖ คน (ประธานกรรมการ ป.ป.ท. และกรรมการ ป.ป.ท. ๕ คน)',
        board_absent:'กรรมการ ป.ป.ท. ที่ไม่มาประชุม (ติดราชการ) จำนวน ๑ คน',
        issue_procedure:'คณะพนักงานไต่สวนได้ดำเนินการไต่สวนและรวบรวมพยานหลักฐานถูกต้องตามกฎหมายและระเบียบที่เกี่ยวข้องเรียบร้อยแล้ว',
        issue_status:'ผู้ถูกกล่าวหาที่ ๑ ขณะกระทำความผิดมีสถานะเป็นเจ้าหน้าที่ของรัฐและเป็นเจ้าพนักงานตามประมวลกฎหมายอาญา  ผู้ถูกกล่าวหาที่ ๒ และที่ ๓ ไม่มีสถานะเป็นเจ้าหน้าที่ของรัฐ แต่กระทำการอันเป็นการสนับสนุนผู้ถูกกล่าวหาที่ ๑ จึงอยู่ในอำนาจพิจารณาของคณะกรรมการ ป.ป.ท. ตาม พ.ร.บ. มาตรการฯ พ.ศ. ๒๕๕๑ มาตรา ๓ ประกอบมาตรา ๑๗/๑ วรรคหนึ่ง',
        issue_authority:'ผู้ถูกกล่าวหาที่ ๑ มีอำนาจหน้าที่จัดหาพัสดุ จัดทำเอกสารขออนุมัติจัดซื้อจัดจ้าง ติดตามเอกสาร และตรวจเช็ครายการพัสดุให้เป็นไปตามระเบียบราชการ จึงมีอำนาจหน้าที่เกี่ยวข้องกับเรื่องที่กล่าวหา  ผู้ถูกกล่าวหาที่ ๒ และที่ ๓ ไม่มีอำนาจหน้าที่เกี่ยวข้อง แต่กระทำการสนับสนุน',
        issue_conduct:'ระหว่างวันที่ ๓ พฤศจิกายน ๒๕๕๗ ถึงวันที่ ๑๔ กันยายน ๒๕๕๙ ผู้ถูกกล่าวหาที่ ๑ อาศัยอำนาจหน้าที่ร่วมกับผู้ถูกกล่าวหาที่ ๒ จัดตั้งร้านค้าและบัญชีธนาคารในชื่อบุคคลอื่นเพื่อใช้เป็นช่องทางรับเงินค่าเบิกจ่ายพัสดุจากสถาบัน โดยไม่มีการส่งมอบสินค้าจริง',
        board_opinion:'คณะกรรมการ ป.ป.ท. พิจารณาข้อเท็จจริงและพยานหลักฐานแล้วเห็นว่าการกระทำของผู้ถูกกล่าวหาที่ ๑ และที่ ๒ มีมูลความผิด',
        resolution_criminal:'ผู้ถูกกล่าวหาที่ ๑ มีความผิดตามประมวลกฎหมายอาญา มาตรา ๑๔๗ มาตรา ๑๕๗ มาตรา ๑๖๑ ประกอบมาตรา ๙๑ (๙ กรรม)  ผู้ถูกกล่าวหาที่ ๒ มีความผิดฐานสนับสนุน ตามมาตรา ๑๔๗ ประกอบมาตรา ๘๖ และมาตรา ๙๑ ทั้งนี้ ความผิดตามมาตรา ๑๕๗ มาตรา ๑๖๑ และ พ.ร.ป. ทุจริตฯ มาตรา ๑๒๓/๑ บางกรรมขาดอายุความ  ข้อกล่าวหาผู้ถูกกล่าวหาที่ ๓ ให้ตกไป',
        resolution_discipline:'ผู้ถูกกล่าวหาที่ ๑ มีมูลความผิดวินัยอย่างร้ายแรง ฐานทุจริตต่อหน้าที่ราชการ ตามข้อบังคับว่าด้วยการบริหารงานบุคคลของส่วนราชการต้นสังกัด ประกอบ พ.ร.บ. ระเบียบข้าราชการพลเรือนในสถาบันอุดมศึกษา พ.ศ. ๒๕๔๗ มาตรา ๓๙ วรรคสาม',
        chair_name:'นาย ฌ. (นามสมมติ)',
        recorder_note:'ฝ่ายเลขานุการการประชุมคณะกรรมการ ป.ป.ท.'
      },
      notify_discipline:{
        doc_ref_no:'ป ๓๑๒', doc_date:'2569-08-28',
        recipient_title:'อธิการบดีสถาบันอุดมศึกษาแห่งหนึ่ง',
        agency_name:'แห่งหนึ่ง',
        accused_1_name:'นาง ก. (นามสมมติ)',
        accused_1_affiliation:'พนักงานมหาวิทยาลัย ตำแหน่งนักวิชาการพัสดุชำนาญการ',
        accused_2_name:'นาย ข. (นามสมมติ)', accused_3_name:'',
        offense_summary:'๑. เบิกจ่ายเงินตามฎีกาที่ ๑๐๐ จำนวน ๓,๖๐๐ บาท  ๒. จ่ายเงิน ๓,๕๐๐ บาท โดยไม่จัดทำฎีกา  ๙. สั่งซื้อวัสดุจากบริษัทแห่งหนึ่ง รวม ๗๖,๐๐๐ บาท แต่มีการเบิกจ่ายให้ร้านค้าแห่งหนึ่ง ๕๐,๐๐๐ บาท (รวมทั้งสิ้น ๙ กรรม)',
        criminal_code_section:'มาตรา ๑๔๗ มาตรา ๑๕๗ มาตรา ๑๖๑',
        univ_regulation:'ข้อบังคับว่าด้วยการบริหารงานบุคคลสำหรับพนักงานของสถาบันอุดมศึกษาต้นสังกัด และที่แก้ไขเพิ่มเติม',
        signatory_name:'นาย ฌ. (นามสมมติ)', signatory_position:'ประธานกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ',
        contact_phone:'๐ ๕๕๓๐ ๔๑๑๗'
      },
      timebar_secgen:{
        doc_ref_no:'ป ๓๑๕', doc_date:'2569-08-29',
        prior_meeting_no:'21/2567', prior_meeting_date:'2567-04-18',
        accused_summary:'๑. นาง ก. (นามสมมติ) เลขประจำตัวประชาชน 3-XXXX-XXXXX-XX-X ขณะเกิดเหตุเป็นพนักงานมหาวิทยาลัย ตำแหน่งนักวิชาการพัสดุชำนาญการ ผู้ถูกกล่าวหาที่ ๑ (ปัจจุบันถูกไล่ออกจากราชการ)  ๒. นาย ข. (นามสมมติ) ผู้ถูกกล่าวหาที่ ๒  ๓. นาง ค. (นามสมมติ) ผู้ถูกกล่าวหาที่ ๓',
        case_facts:'ผู้ถูกกล่าวหาที่ ๑ เบิกจ่ายเงินค่าพัสดุของสถาบันโดยนำไปใช้ประโยชน์ส่วนตัว ผ่านร้านค้าและบัญชีธนาคารที่จัดตั้งขึ้นร่วมกับผู้ถูกกล่าวหาที่ ๒ โดยไม่มีการส่งมอบสินค้าจริง มูลค่าความเสียหายรวมประมาณ ๙๑,๑๔๒ บาท',
        resolution_summary:'ชี้มูลความผิดทางอาญาแก่ผู้ถูกกล่าวหาที่ ๑ และที่ ๒ ตามประมวลกฎหมายอาญา มาตรา ๑๔๗ ประกอบมาตรา ๘๖/๙๑  ข้อกล่าวหาผู้ถูกกล่าวหาที่ ๓ ให้ตกไป',
        lapsed_offences:'ประมวลกฎหมายอาญา มาตรา ๑๕๗ มาตรา ๑๖๑ และพระราชบัญญัติประกอบรัฐธรรมนูญว่าด้วยการป้องกันและปราบปรามการทุจริต พ.ศ. ๒๕๔๒ และที่แก้ไขเพิ่มเติม มาตรา ๑๒๓/๑ (บางกรรม)',
        case_officer_position:'นักสืบสวนสอบสวนชำนาญการ',
        signatory_name:'นาง ช. (นามสมมติ)', signatory_position:'กบค.กลุ่มงานบริหารคดีและบริหารทั่วไป'
      }
    }
  },
  {
    id:'1525/2558',
    subject:'กล่าวหาผู้บริหารสถานศึกษาแห่งหนึ่ง จัดซื้อครุภัณฑ์คอมพิวเตอร์ราคาสูงเกินจริง',
    legalBase:'ม.18/4',
    status:'AGENDA_SET',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'นายพิชิต รักชาติ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายบัณฑิต ศึกษาดี', pos:'ผู้อำนวยการสถานศึกษา', idcard:'3-1102-0xxxx-xx-x', agency:'โรงเรียนแห่งหนึ่ง' } ],
    allegation:'อนุมัติจัดซื้อครุภัณฑ์คอมพิวเตอร์จำนวน 40 เครื่อง ในราคาสูงกว่าราคากลางที่กระทรวงดิจิทัลฯ กำหนด รวม 1,240,000 บาท',
    receivedDate:'2568-10-08', deadline60:'2568-12-07', deadline2y:'2570-10-08', prescription:'2570-06-30',
    docRef:'ปป 0020/0912 ลงวันที่ 24 เมษายน 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'คณะที่ 1',
    meetingNo:'37/2569', agendaNo:'5.1', meetingDate:'2569-08-20',
    docType:'213', signPhase:'COMPLETE'
  },
  {
    id:'1547/2568',
    subject:'กล่าวหาเจ้าหน้าที่องค์การบริหารส่วนตำบลแห่งหนึ่ง จัดซื้อจัดจ้างโครงการก่อสร้างถนน คสล. โดยมิชอบ',
    legalBase:'ม.18/4',
    status:'IN_MEETING',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'นายวิรัตน์ ศรีสุข (ผู้ร้อง)',
    accused:[
      { no:1, name:'นายก้องภพ ทองแท้', pos:'นายกองค์การบริหารส่วนตำบล', idcard:'3-1009-0xxxx-xx-x', agency:'อบต.บางแสน' },
      { no:2, name:'นางมาลี เรืองรอง', pos:'ปลัดองค์การบริหารส่วนตำบล', idcard:'3-1012-0xxxx-xx-x', agency:'อบต.บางแสน' }
    ],
    allegation:'ร่วมกันกำหนดคุณลักษณะเฉพาะของงานก่อสร้างเพื่อเอื้อประโยชน์ให้ผู้เสนอราคารายหนึ่งเป็นผู้ชนะการเสนอราคา',
    receivedDate:'2568-11-14', deadline60:'2569-01-13', deadline2y:'2570-11-14', prescription:'2571-03-20',
    docRef:'ปป 0020/1028 ลงวันที่ 7 พฤษภาคม 2569',
    urgent:false, complex:true, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:null,
    meetingNo:'37/2569', agendaNo:'5.2', meetingDate:'2569-08-20',
    docType:'213', signPhase:'COMPLETE'
  },
  {
    id:'1189/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานที่ดินแห่งหนึ่ง ออกโฉนดที่ดินทับที่สาธารณประโยชน์',
    legalBase:'ม.62',
    status:'RESOLVED',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'องค์การบริหารส่วนตำบลแห่งหนึ่ง',
    accused:[ { no:1, name:'นายมนตรี ที่ดินงาม', pos:'เจ้าพนักงานที่ดินชำนาญการ', idcard:'3-1201-0xxxx-xx-x', agency:'สนง.ที่ดินจังหวัด' } ],
    allegation:'ดำเนินการออกโฉนดที่ดินเลขที่ 12345 เนื้อที่ 8 ไร่ ทับที่สาธารณประโยชน์ โดยมิได้ตรวจสอบระวางแผนที่',
    receivedDate:'2568-09-15', deadline60:'2568-11-14', deadline2y:'2570-09-15', prescription:'2571-08-15',
    docRef:'ปป 0020/0855 ลงวันที่ 10 เมษายน 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:1, slaLimit:15, subCommittee:'คณะที่ 2',
    meetingNo:'36/2569', agendaNo:'5.4', meetingDate:'2569-08-05',
    orderNo:'ปปท 31/2569',
    resolution:'ACCEPT_S24P1', signedBySecgen: true, secgenSignedAt:'04 ส.ค. 2569',
    resolutionStage: 3, resolvedAtIso: '2026-08-05T03:00:00.000Z'
  },
  {
    id:'1609/2568',
    subject:'กล่าวหาพนักงานรัฐวิสาหกิจแห่งหนึ่ง ทุจริตการเบิกจ่ายค่าน้ำมันเชื้อเพลิง',
    legalBase:'ม.18/4',
    status:'IN_MEETING',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'ความปรากฏต่อสำนักงาน',
    accused:[ { no:1, name:'นายวีระ ขับขี่ดี', pos:'พนักงานขับรถยนต์', idcard:'3-1301-0xxxx-xx-x', agency:'รัฐวิสาหกิจแห่งหนึ่ง' } ],
    allegation:'เบิกจ่ายค่าน้ำมันเชื้อเพลิงโดยใช้ใบเสร็จรับเงินอันเป็นเท็จ',
    receivedDate:'2568-12-20', deadline60:'2569-02-18', deadline2y:'2570-12-20', prescription:'2573-02-01',
    docRef:'ปป 0020/1380 ลงวันที่ 12 สิงหาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:5, slaLimit:15, subCommittee:'คณะที่ 3',
    meetingNo:'37/2569', agendaNo:'5.3', meetingDate:'2569-08-20',
    docType:'213', signPhase:'COMPLETE'
  },
  {
    id:'1396/2564',
    subject:'กล่าวหาข้าราชการสังกัดกรมโยธาธิการฯ เรียกรับเงินจากผู้ประกอบการเพื่อแลกกับการออกใบอนุญาต (ม.62)',
    legalBase:'ม.62',
    /* เดิมใช้ 'AGENDA_SET' (รหัสสายหลัก 7.1) ทั้งที่ procType เป็น 7.2 — ทำให้ ECMIS.pageForCase72()/
       PAGE_FOR_72 หาไม่เจอ (ไม่มีคีย์ 'AGENDA_SET' ในนั้น) แล้ว fallback ไป case-register.html แทน
       ที่ควรจะเป็น agenda-registry.html ตัวจริง แก้ให้ใช้รหัสสาย 7.2 ที่ตรงกัน (ระเบียบวาระ = รอทำ
       หนังสือเชิญประชุม) */
    status:'PENDING_INVITE_72',
    procType:'7.2',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'สำนักงาน ป.ป.ช. (ส่งเรื่องมอบหมาย)',
    accused:[ { no:1, name:'นายเอกชัย รุ่งเรือง', pos:'นายช่างโยธาชำนาญงาน', idcard:'3-1005-0xxxx-xx-x', agency:'กรมโยธาธิการฯ' } ],
    allegation:'เรียกรับเงินจำนวน 50,000 บาท จากผู้ประกอบการเพื่อแลกกับการเร่งรัดออกใบอนุญาตก่อสร้าง',
    receivedDate:'2568-12-02', deadline60:'2569-01-31', deadline2y:'2570-12-02', prescription:'2569-09-18',
    docRef:'ปป 0020/1104 ลงวันที่ 20 พฤษภาคม 2569',
    urgent:true, urgent72:true, urgentReason:'คดีใกล้ขาดอายุความภายใน 45 วัน และผู้ถูกร้องมีพฤติการณ์จะโอนย้ายหน่วยงาน (กบค. รับรองใบด่วนแล้ว)',
    complex:false, dupWarning:false,
    slaDays:1, slaLimit:15, subCommittee:null,
    meetingNo:'37/2569', agendaNo:'5.4', meetingDate:'2569-08-20',
    docType:'RULING', signPhase:'COMPLETE'
  },
  {
    id:'1119/2565',
    subject:'กล่าวหาเจ้าหน้าที่โรงพยาบาลรัฐแห่งหนึ่ง เบิกจ่ายค่าตอบแทนล่วงเวลาอันเป็นเท็จ',
    legalBase:'ม.18/4',
    /* เดิมใช้ 'RESOLVED' (รหัสสายหลัก 7.1) ทั้งที่ procType/docType เป็น 7.2 (RULING) — สาเหตุจริง
       ที่ปุ่ม "ดำเนินการ" ใน inbox.html พาไปหน้า case-register.html แทน ruling-report.html จริง
       (ECMIS.pageForCase72() หาคีย์ 'RESOLVED' ไม่เจอใน PAGE_FOR_72 ซึ่งมีแต่ 'RESOLVED_PENDING_72'
       จึง fallback ไปหน้าทะเบียนสำนวนเฉยๆ) — ตรงกับที่ note เก่าบันทึกไว้ว่าสำนวนนี้ควรมีสถานะ
       RESOLVED_PENDING_72 (รอจัดทำรายงานวินิจฉัยชี้มูล) แต่ข้อมูลจริงไม่ตรงกันมาตลอด */
    status:'RESOLVED_PENDING_72',
    procType:'7.2',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'บัตรสนเท่ห์ (ความปรากฏต่อสำนักงาน)',
    accused:[
      { no:1, name:'นายสุรชัย พัฒนา', pos:'นักจัดการงานทั่วไปชำนาญการ', idcard:'3-3007-0xxxx-xx-x', agency:'รพ.ศูนย์แห่งหนึ่ง' },
      { no:2, name:'นางวราภรณ์ สุขใจ', pos:'เจ้าพนักงานการเงินและบัญชี', idcard:'3-3009-0xxxx-xx-x', agency:'รพ.ศูนย์แห่งหนึ่ง' }
    ],
    allegation:'ร่วมกันจัดทำเอกสารเบิกจ่ายค่าตอบแทนการปฏิบัติงานนอกเวลาราชการอันเป็นเท็จ รวม 47 ครั้ง เป็นเงิน 382,400 บาท',
    receivedDate:'2568-11-25', deadline60:'2569-01-24', deadline2y:'2570-11-25', prescription:'2572-01-10',
    docRef:'ปป 0021/0987 ลงวันที่ 2 พฤษภาคม 2569',
    urgent:false, complex:true, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'คณะที่ 3',
    meetingNo:'36/2569', agendaNo:'5.1', meetingDate:'2569-08-05',
    resolution72:'GUILTY_72', resolutionStage:4, resolvedAtIso: '2026-08-05T03:00:00.000Z',
    docType:'RULING'
  },
  {
    id:'1402/2565',
    subject:'กล่าวหาเจ้าหน้าที่ด่านศุลกากร ตรวจปล่อยสินค้าโดยมิชอบ',
    legalBase:'ม.18/4',
    status:'IN_MEETING_72',
    procType:'7.2',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'กรมศุลกากร (ผู้แจ้งเรื่อง)',
    accused:[ { no:1, name:'นายภัทร ศุลกากร', pos:'นักวิชาการศุลกากรชำนาญการ', idcard:'3-1004-0xxxx-xx-x', agency:'ด่านศุลกากรแห่งหนึ่ง' } ],
    allegation:'ร่วมมือกับบริษัทนำเข้าสินค้าประเมินราคาต่ำกว่าความเป็นจริง เสียหายรวม 2.4 ล้านบาท',
    receivedDate:'2568-11-10', deadline60:'2569-01-09', deadline2y:'2570-11-10', prescription:'2572-04-15',
    docRef:'ปป 0020/1210 ลงวันที่ 05 สิงหาคม 2569',
    urgent:false, complex:true, dupWarning:false,
    slaDays:4, slaLimit:15, subCommittee:'คณะที่ 1',
    meetingNo:'37/2569', agendaNo:'5.5', meetingDate:'2569-08-20',
    docType:'RULING', signPhase:'COMPLETE'
  },
  {
    id:'0807/2568',
    subject:'กล่าวหาเจ้าหน้าที่แขวงทางหลวงแห่งหนึ่ง ทุจริตงบประมาณค่าซ่อมบำรุงทางหลวงแผ่นดิน (ม.62)',
    legalBase:'ม.62',
    status:'IN_MEETING',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'ประชาชนผู้ใช้ทางหลวง (ผู้ร้องเรียน)',
    accused:[
      { no:1, name:'นายสมศักดิ์ ทางหลวงดี', pos:'นายช่างโยธาชำนาญงาน', idcard:'3-1008-0xxxx-xx-x', agency:'แขวงทางหลวงแห่งหนึ่ง' },
      { no:2, name:'นายประดิษฐ์ ซ่อมบำรุง', pos:'นายช่างเครื่องกลปฏิบัติงาน', idcard:'3-1011-0xxxx-xx-x', agency:'แขวงทางหลวงแห่งหนึ่ง' }
    ],
    allegation:'ร่วมกันจัดทำเอกสารเบิกจ่ายงบประมาณซ่อมแซมผิวจราจรอันเป็นเท็จ โดยมิได้มีการปฏิบัติงานจริง',
    receivedDate:'2568-11-20', deadline60:'2569-01-19', deadline2y:'2570-11-20', prescription:'2571-06-15',
    docRef:'ปป 0020/1028 ลงวันที่ 7 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'คณะที่ 6',
    meetingNo:'37/2569', agendaNo:'5.6', meetingDate:'2569-08-20',
    docType:'213', signPhase:'COMPLETE'
  },
  {
    id:'1855/2568',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีกล่าวหาเจ้าหน้าที่รัฐปฏิบัติหน้าที่โดยมิชอบ (พยานหลักฐานไม่พอรับฟัง)',
    legalBase:'ม.18/4',
    status:'IN_MEETING_72',
    procType:'7.2',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 1',
    complainant:'นายธนพล มุ่งมั่น (ผู้กล่าวหา)',
    accused:[
      { no:1, name:'นายบัณฑิต ศึกษาดี', pos:'ผู้อำนวยการสถานศึกษา', idcard:'3-1102-0xxxx-xx-x', agency:'โรงเรียนแห่งหนึ่ง' }
    ],
    allegation:'กล่าวหาว่าละเว้นการปฏิบัติหน้าที่ในการตรวจรับพัสดุโครงการก่อสร้างอาคารเรียน',
    receivedDate:'2568-12-10', deadline60:'2569-02-08', deadline2y:'2570-12-10', prescription:'2571-12-30',
    docRef:'ปป 0020/1455 ลงวันที่ 15 สิงหาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:null,
    meetingNo:'37/2569', agendaNo:'5.7', meetingDate:'2569-08-20',
    docType:'RULING', signPhase:'COMPLETE'
  },
  {
    id:'9422/2569',
    subject:'บันทึกขอความเห็นทางข้อกฎหมายกรณีการบังคับใช้มาตรา ๑๘/๑ แห่ง พ.ร.บ. มาตรการของฝ่ายบริหารฯ',
    legalBase:'ม.18/1',
    status:'AGENDA_SET',
    procType:'7.3',
    owner:'นางสาวรัชนี นิติการ', ownerOrg:'กองกฎหมาย',
    complainant:'กองกฎหมาย (เสนอความเห็นข้อกฎหมาย)',
    accused:[],
    allegation:'ขอความเห็นทางข้อกฎหมายเกี่ยวกับการคัดสำเนาสำนวนและการส่งเรื่องให้ ป.ป.ช. ตามมาตรา ๑๘/๑ เพื่อเสนอที่ประชุมคณะกรรมการ ป.ป.ท. พิจารณาให้แนวปฏิบัติ',
    receivedDate:'2569-07-10', deadline60:'2569-09-08', deadline2y:'2571-07-10', prescription:'—',
    docRef:'ปป 0005/0421 ลงวันที่ 10 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'GENERAL', signPhase:'COMPLETE',
    slaDays:2, slaLimit:5, subCommittee:null,
    meetingNo:'37/2569', agendaNo:'4.1', meetingDate:'2569-08-20'
  },
  {
    id:'9423/2569',
    subject:'บันทึกขอทบทวนมติพนักงานอัยการสั่งไม่ฟ้องผู้ถูกกล่าวหาในคดีทุจริตจัดซื้อจัดจ้างโครงการก่อสร้างระบบประปา (ม.33)',
    legalBase:'ม.33',
    status:'RESOLVED',
    procType:'7.3',
    owner:'นายวิชาญ ปราบปราม', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 1',
    complainant:'พนักงานอัยการ (แจ้งคำสั่งไม่ฟ้อง)',
    accused:[
      { no:1, name:'นายสมศักดิ์ มั่นคง', pos:'อดีตนายกเทศมนตรี', idcard:'3-1002-0xxxx-xx-x', agency:'เทศบาลตำบลแห่งหนึ่ง' }
    ],
    allegation:'พนักงานอัยการมีคำสั่งไม่ฟ้องผู้ถูกกล่าวหา กองปราบปรามฯ พิจารณาแล้วเห็นว่ามีพยานหลักฐานสมบูรณ์ จึงเสนอคณะกรรมการ ป.ป.ท. พิจารณาทบทวนมติหรือมีมติฟ้องคดีเองตาม ม.33',
    receivedDate:'2569-06-15', deadline60:'2569-08-14', deadline2y:'2571-06-15', prescription:'2573-05-20',
    docRef:'ปป 0015/0789 ลงวันที่ 15 มิถุนายน 2569',
    urgent:false, complex:true, dupWarning:false,
    docType:'GENERAL', signPhase:'COMPLETE',
    slaDays:3, slaLimit:5, subCommittee:null,
    meetingNo:'36/2569', agendaNo:'4.2', meetingDate:'2569-08-05',
    resolution:'REVIEW_PROSECUTOR_73', resolutionStage: 5, resolvedAtIso: '2026-08-05T03:00:00.000Z',
    generalType:'PROSECUTOR_NO_INDICT'
  },
  {
    id:'9424/2569',
    subject:'บันทึกขออนุมัติแต่งตั้งคณะทำงานเฉพาะกิจตรวจสอบข้อเท็จจริงกรณีโครงการเร่งด่วนเพื่อความโปร่งใส',
    legalBase:'ระเบียบฯ',
    status:'IN_MEETING',
    procType:'7.3',
    owner:'นายพงษ์ศักดิ์ ตรวจการ', ownerOrg:'กองบริหารคดี',
    complainant:'กองบริหารคดี (เสนอตามภารกิจ)',
    accused:[],
    allegation:'ขออนุมัติแต่งตั้งคณะทำงานเฉพาะกิจเพื่อสนับสนุนการตรวจสอบข้อมูลเชิงลึกในพื้นที่เสี่ยงสูง',
    receivedDate:'2569-08-01', deadline60:'2569-09-30', deadline2y:'2571-08-01', prescription:'—',
    docRef:'ปป 0002/0991 ลงวันที่ 1 สิงหาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'GENERAL', signPhase:'COMPLETE',
    slaDays:1, slaLimit:5, subCommittee:null,
    meetingNo:'37/2569', agendaNo:'4.3', meetingDate:'2569-08-20',
    generalType:'SPECIAL_TASK_73'
  },
  {
    id:'9404/2569',
    subject:'บันทึกขอให้คณะกรรมการ ป.ป.ท. พิจารณาจัดให้มีมาตรการคุ้มครองพยานในคดีทุจริตจัดซื้อจัดจ้าง',
    legalBase:'ระเบียบฯ',
    status:'AGENDA_SET',
    procType:'7.3',
    owner:'นางสาวอรวรรณ คุ้มครองสิทธิ์', ownerOrg:'กองคุ้มครองพยาน',
    complainant:'กองคุ้มครองพยาน (เสนอตามภารกิจ)',
    accused:[],
    allegation:'พยานในคดีทุจริตจัดซื้อจัดจ้างเรื่องที่ 1547/2568 ได้รับการข่มขู่จากบุคคลที่เกี่ยวข้องกับผู้ถูกกล่าวหา เห็นควรจัดให้มีมาตรการคุ้มครองตามกฎหมายว่าด้วยการคุ้มครองพยานในคดีอาญา (ตามระเบียบฯ ข้อ 14, ม.๕๔)',
    receivedDate:'2569-08-10', deadline60:'—', deadline2y:'—', prescription:'—',
    docRef:'ปป 0018/1122 ลงวันที่ 10 สิงหาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'GENERAL', signPhase:'COMPLETE',
    slaDays:2, slaLimit:5, subCommittee:null,
    meetingNo:'37/2569', agendaNo:'4.4', meetingDate:'2569-08-20',
    generalType:'WITNESS_PROTECTION'
  },
  {
    id:'9405/2569',
    subject:'บันทึกขออนุมัติแยกเลขสำนวน กรณีผู้ถูกกล่าวหาหลายคนและหลายพฤติการณ์',
    legalBase:'ระเบียบฯ',
    status:'RESOLVED',
    procType:'7.3',
    owner:'นายกิตติ แยกสำนวนดี', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 3',
    complainant:'กองปราบปรามการทุจริตในภาครัฐ 3 (เสนอตามภารกิจ)',
    accused:[],
    allegation:'สำนวนเรื่องที่ 0654/2569 มีผู้ถูกกล่าวหาหลายคนและพฤติการณ์แยกจากกันชัดเจน คณะผู้ไต่สวนเห็นควรขออนุมัติแยกเลขสำนวนเพื่อความสะดวกในการดำเนินคดีแต่ละราย',
    receivedDate:'2569-07-20', deadline60:'—', deadline2y:'—', prescription:'—',
    docRef:'ปป 0009/0876 ลงวันที่ 20 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'GENERAL', signPhase:'COMPLETE',
    slaDays:1, slaLimit:5, subCommittee:null,
    meetingNo:'36/2569', agendaNo:'4.5', meetingDate:'2569-08-05',
    resolution:'APPROVE_73', resolutionStage: 5, resolvedAtIso: '2026-08-05T03:00:00.000Z',
    generalType:'SPLIT_CASE'
  },
  {
    id:'9406/2569',
    subject:'บันทึกขอให้พิจารณากรณี ก.พ.ค. ส่งคำวินิจฉัยอุทธรณ์ เพื่อทบทวนมติชี้มูลความผิดวินัยตามมาตรา ๔๓',
    legalBase:'ระเบียบฯ',
    status:'IN_MEETING',
    procType:'7.3',
    owner:'นางสาวนภวรรณ ทบทวนคดี', ownerOrg:'กองบริหารคดี',
    complainant:'ก.พ.ค. (ส่งคำวินิจฉัยอุทธรณ์กลับ)',
    accused:[
      { no:1, name:'นายประสิทธิ์ ราชการดี', pos:'อดีตปลัดเทศบาล', idcard:'3-1301-0xxxx-xx-x', agency:'เทศบาลตำบลแห่งหนึ่ง' }
    ],
    allegation:'ก.พ.ค. มีคำวินิจฉัยอุทธรณ์ของผู้ถูกลงโทษทางวินัยส่งกลับมา เห็นว่าเป็นกรณีที่คณะกรรมการ ป.ป.ท. มีมติชี้มูลความผิดวินัยที่สามารถรับไว้พิจารณาทบทวนตามมาตรา ๔๓ (ใหม่) ได้ ตามบทเฉพาะกาลมาตรา ๒๐ แห่ง พ.ร.บ. มาตรการฯ (ฉบับที่ ๔) พ.ศ. ๒๕๖๘',
    receivedDate:'2569-07-28', deadline60:'—', deadline2y:'—', prescription:'—',
    docRef:'ปป 0011/0940 ลงวันที่ 28 กรกฎาคม 2569',
    urgent:false, complex:true, dupWarning:false,
    docType:'GENERAL', signPhase:'COMPLETE',
    slaDays:4, slaLimit:5, subCommittee:null,
    meetingNo:'37/2569', agendaNo:'4.6', meetingDate:'2569-08-20',
    generalType:'DISCIPLINE_REVIEW_M43'
  },
  {
    id:'1015/2568',
    subject:'กล่าวหาเจ้าหน้าที่เทศบาลแห่งหนึ่ง เรียกรับผลประโยชน์จากผู้ขออนุญาตประกอบกิจการ',
    legalBase:'ม.18/4',
    status:'RETURNED',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'นางสมหญิง ค้าขาย (ผู้ร้อง)',
    accused:[ { no:1, name:'นายอรรถพล เทศบาล', pos:'หัวหน้าฝ่ายพัฒนารายได้', idcard:'3-1405-0xxxx-xx-x', agency:'เทศบาลแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากผู้ประกอบการเพื่อแลกกับการออกใบอนุญาตประกอบกิจการที่เป็นอันตรายต่อสุขภาพ',
    receivedDate:'2568-11-01', deadline60:'2568-12-31', deadline2y:'2570-11-01', prescription:'2570-12-05',
    docRef:'ปป 0020/0978 ลงวันที่ 28 เมษายน 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:4, slaLimit:5, subCommittee:null,
    meetingNo:null, agendaNo:null,
    returnedBy:'director', returnedByName:'นายประเสริฐ มั่นคง (ผอ.สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1)',
    returnReason:'DOC_INCOMPLETE',
    returnNote:'เอกสารพยานหลักฐานประกอบข้อ 3 (สำเนาใบอนุญาต) ยังไม่ครบถ้วน และยังไม่ได้แนบบันทึกถ้อยคำผู้ร้อง กรุณาแนบเพิ่มเติมแล้วเสนอกลับ',
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'0012/2565',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานเขตแห่งหนึ่ง ละเว้นการบังคับใช้กฎหมายควบคุมอาคาร',
    legalBase:'ม.18/4',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'นายธีรพงษ์ รักษ์เมือง (ผู้ร้อง)',
    accused:[ { no:1, name:'นายฉัตรชัย ตรวจการ', pos:'นายช่างโยธาอาวุโส', idcard:'3-1502-0xxxx-xx-x', agency:'สำนักงานเขตแห่งหนึ่ง' } ],
    allegation:'ละเว้นไม่ดำเนินการตามอำนาจหน้าที่กับอาคารที่ก่อสร้างผิดแบบแปลนที่ได้รับอนุญาต รวม 6 หลัง ต่อเนื่องกว่า 2 ปี',
    receivedDate:'2568-12-08', deadline60:'2569-02-06', deadline2y:'2570-12-08', prescription:'2572-05-30',
    docRef:'ปป 0021/1131 ลงวันที่ 26 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:11, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },

  /* ── ชุดเคสทดสอบเริ่มต้นที่เลขาธิการฯ (5 combo ครบสาย 7.1/7.2 ด่วน-ไม่ด่วน/7.3)
     เพิ่มเพื่อให้เล่น flow ต่อเนื่องจากขั้นเลขาธิการฯ ไปจนจบได้ครบทุกเส้นทาง —
     ตั้งใจไม่ตั้งค่า subCommittee ล่วงหน้า (ต่างจากเคส seed เดิมบางตัว) เพื่อให้
     กองบริหารคดีเป็นผู้กำหนดตอนถึงชั้นกลั่นกรองจริงตาม flow */
  {
    id:'9201/2569',
    subject:'กล่าวหาเจ้าหน้าที่องค์การบริหารส่วนตำบลแห่งหนึ่ง เรียกรับผลประโยชน์จากผู้ประกอบการก่อนอนุมัติใบอนุญาต',
    legalBase:'ม.18/4',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'ผู้ประกอบการในพื้นที่ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายประดิษฐ์ มากเงิน', pos:'ปลัดองค์การบริหารส่วนตำบล', idcard:'3-1010-0xxxx-xx-x', agency:'องค์การบริหารส่วนตำบลแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากผู้ประกอบการเป็นการตอบแทนการอนุมัติใบอนุญาตประกอบกิจการ รวม 3 ราย',
    receivedDate:'2569-08-01', deadline60:'2569-09-30', deadline2y:'2571-08-01', prescription:'2572-12-01',
    docRef:'ปป 0021/9201 ลงวันที่ 1 สิงหาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9202/2569',
    subject:'กล่าวหาเจ้าหน้าที่กรมทางหลวงชนบทแห่งหนึ่ง เร่งรัดเบิกจ่ายเงินงบประมาณก่อสร้างถนนก่อนตรวจรับงานจริง ใกล้ขาดอายุความ',
    legalBase:'ม.18/4',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'ผู้ตรวจสอบภายในหน่วยงาน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายวิรัตน์ เร่งรัด', pos:'ผู้อำนวยการแขวงทางหลวงชนบท', idcard:'3-1020-0xxxx-xx-x', agency:'กรมทางหลวงชนบทแห่งหนึ่ง' } ],
    allegation:'อนุมัติเบิกจ่ายเงินงบประมาณโครงการก่อสร้างถนนทั้งที่งานยังไม่แล้วเสร็จตามสัญญา คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-06-01', deadline60:'2569-07-31', deadline2y:'2571-06-01', prescription:'2569-10-15',
    docRef:'ปป 0021/9202 ลงวันที่ 1 มิถุนายน 2569',
    urgent:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 34 วัน เห็นควรเสนอเร่งรัดพิจารณา',
    complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9203/2569',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีกล่าวหาเจ้าหน้าที่สำนักงานที่ดินจังหวัดแห่งหนึ่ง ออกโฉนดทับที่สาธารณประโยชน์',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายอภิสิทธิ์ สุจริตกร (นิติกรปฏิบัติการ)', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 4',
    complainant:'ราษฎรในพื้นที่ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายบุญมี ออกโฉนด', pos:'เจ้าพนักงานที่ดินจังหวัด', idcard:'3-1030-0xxxx-xx-x', agency:'สำนักงานที่ดินจังหวัดแห่งหนึ่ง' } ],
    allegation:'ออกโฉนดที่ดินทับที่สาธารณประโยชน์โดยมิชอบ เอื้อประโยชน์ให้เอกชนรายหนึ่งเข้าครอบครองพื้นที่',
    receivedDate:'2569-04-10', deadline60:'2569-06-09', deadline2y:'2571-04-10', prescription:'2573-04-10',
    docRef:'ปป 0021/9203 ลงวันที่ 10 เมษายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:0, slaLimit:15, subCommittee:null,
    docType:'644', signPhase:'WAIT'
  },
  {
    id:'9204/2569',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่คลังจังหวัดแห่งหนึ่ง ยักยอกเงินภาษี ใกล้ขาดอายุความ',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายวรพล ตรวจสอบ (เจ้าพนักงานป้องกันการทุจริตชำนาญการ)', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'สำนักงานคลังจังหวัด (ผู้ร้อง)',
    accused:[ { no:1, name:'นางสาวจิราพร เก็บเงิน', pos:'เจ้าพนักงานการเงินและบัญชีชำนาญงาน', idcard:'3-1040-0xxxx-xx-x', agency:'สำนักงานคลังจังหวัดแห่งหนึ่ง' } ],
    allegation:'ยักยอกเงินภาษีที่จัดเก็บได้ไปใช้ประโยชน์ส่วนตัวต่อเนื่องหลายเดือน คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-03-05', deadline60:'2569-05-04', deadline2y:'2571-03-05', prescription:'2569-10-20',
    docRef:'ปป 0021/9204 ลงวันที่ 5 มีนาคม 2569',
    urgent:true, urgent72:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 39 วัน เห็นควรเสนอบรรจุวาระด่วน',
    complex:false, complex72:false, dupWarning:false,
    slaDays:0, slaLimit:15, subCommittee:null,
    docType:'644', signPhase:'WAIT'
  },
  {
    id:'9427/2569',
    subject:'ขออนุมัติแต่งตั้งคณะทำงานเฉพาะกิจตรวจสอบข้อเท็จจริงกรณีร้องเรียนหน่วยงานภาครัฐจัดซื้อจัดจ้างล่าช้าผิดปกติ (กิจกรรม 7.3)',
    legalBase:'ระเบียบฯ',
    status:'PENDING_SECGEN',
    procType:'7.3',
    generalType:'SPECIAL_TASK_73',
    owner:'กลุ่มงานกิจการคณะกรรมการ',
    ownerOrg:'กองบริหารคดี',
    complainant:'-',
    accused:[],
    allegation:'พบความล่าช้าผิดปกติในการจัดซื้อจัดจ้างหลายหน่วยงานภาครัฐในช่วงเวลาใกล้เคียงกัน จึงเห็นควรแต่งตั้งคณะทำงานเฉพาะกิจตรวจสอบข้อเท็จจริงเบื้องต้นก่อนพิจารณาดำเนินการต่อไป',
    receivedDate:'2569-08-05', deadline60:'2569-10-04', deadline2y:'2571-08-05', prescription:'-',
    docRef:'กจ 0001/0201 ลงวันที่ 5 สิงหาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:0, slaLimit:5, subCommittee:null,
    docType:'GENERAL', signPhase:'WAIT'
  },

  /* ── ชุดเคสทดสอบ 7.1 ไต่สวนเบื้องต้นเพิ่มเติม 5 รายการที่เลขาธิการฯ (PENDING_SECGEN)
     ผสมด่วน/ไม่ด่วน 2/3 และมาตรา ม.18/4 / ม.62 — ต่อจากชุด 9201-9204/2569 ด้วย
     เลขคดี 9206-9210/2569 (ข้าม 9205/2569 เพราะมีเคสทดสอบเดิมใช้เลขนี้อยู่แล้ว)
     ไม่ตั้งค่า subCommittee ล่วงหน้าเช่นเดียวกับชุดก่อนหน้า */
  {
    id:'9210/2569',
    subject:'กล่าวหาเจ้าหน้าที่เทศบาลตำบลแห่งหนึ่ง เรียกรับเงินจากผู้รับเหมาก่อนเบิกจ่ายค่างานก่อสร้างศาลาประชาคม',
    legalBase:'ม.18/4',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นายสุรชัย มั่นคง', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 3',
    complainant:'ผู้รับเหมาก่อสร้าง (ผู้ร้อง)',
    accused:[ { no:1, name:'นายไพโรจน์ รับทรัพย์', pos:'ผู้อำนวยการกองช่าง เทศบาลตำบล', idcard:'3-1050-0xxxx-xx-x', agency:'เทศบาลตำบลแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากผู้รับเหมาก่อสร้างเป็นการตอบแทนการเบิกจ่ายเงินค่างวดงานก่อสร้างศาลาประชาคม',
    receivedDate:'2569-07-10', deadline60:'2569-09-08', deadline2y:'2571-07-10', prescription:'2572-07-10',
    docRef:'ปป 0021/9210 ลงวันที่ 10 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9206/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานสาธารณสุขจังหวัดแห่งหนึ่ง จัดซื้อเวชภัณฑ์ราคาสูงกว่าตลาดเอื้อประโยชน์บริษัทเอกชน ใกล้ขาดอายุความ',
    legalBase:'ม.18/4',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นางสาวพิมพ์ใจ ตรงต่อหน้าที่', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 4',
    complainant:'เจ้าหน้าที่พัสดุภายในหน่วยงาน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายเกรียงศักดิ์ จัดซื้อ', pos:'หัวหน้ากลุ่มงานพัสดุ สำนักงานสาธารณสุขจังหวัด', idcard:'3-1060-0xxxx-xx-x', agency:'สำนักงานสาธารณสุขจังหวัดแห่งหนึ่ง' } ],
    allegation:'จัดซื้อเวชภัณฑ์และครุภัณฑ์ทางการแพทย์ในราคาสูงกว่าท้องตลาดอย่างผิดปกติ เอื้อประโยชน์ให้บริษัทเอกชนรายหนึ่ง คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-05-15', deadline60:'2569-07-14', deadline2y:'2571-05-15', prescription:'2569-11-01',
    docRef:'ปป 0021/9206 ลงวันที่ 15 พฤษภาคม 2569',
    urgent:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 30 วัน เห็นควรเสนอเร่งรัดพิจารณา',
    complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9207/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานขนส่งจังหวัดแห่งหนึ่ง เรียกรับเงินเพื่ออำนวยความสะดวกในการออกใบอนุญาตขับขี่',
    legalBase:'ม.62',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นายธีรพงษ์ ซื่อสัตย์', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 5',
    complainant:'ประชาชนผู้มาติดต่อราชการ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายสมพงษ์ เร่งงาน', pos:'นายทะเบียนใบอนุญาตขับรถ', idcard:'3-1070-0xxxx-xx-x', agency:'สำนักงานขนส่งจังหวัดแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากประชาชนผู้มาติดต่อขอรับใบอนุญาตขับรถเพื่อแลกกับการอำนวยความสะดวกและลัดคิว',
    receivedDate:'2569-07-20', deadline60:'2569-09-18', deadline2y:'2571-07-20', prescription:'2572-07-20',
    docRef:'ปป 0021/9207 ลงวันที่ 20 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9208/2569',
    subject:'กล่าวหาเจ้าหน้าที่โรงพยาบาลส่งเสริมสุขภาพตำบลแห่งหนึ่ง เบิกค่าตอบแทนเวรนอกเวลาราชการโดยไม่ได้ปฏิบัติงานจริง',
    legalBase:'ม.62',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นางสาวอรทัย ตรวจตรา', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 6',
    complainant:'เจ้าหน้าที่ภายในหน่วยงานเดียวกัน (ผู้ร้อง)',
    accused:[ { no:1, name:'นางสาวกัลยา เบิกเกิน', pos:'พยาบาลวิชาชีพชำนาญการ', idcard:'3-1080-0xxxx-xx-x', agency:'โรงพยาบาลส่งเสริมสุขภาพตำบลแห่งหนึ่ง' } ],
    allegation:'เบิกจ่ายค่าตอบแทนการปฏิบัติงานนอกเวลาราชการโดยไม่ได้มาปฏิบัติงานจริงตามที่เบิก รวมหลายครั้ง',
    receivedDate:'2569-08-02', deadline60:'2569-10-01', deadline2y:'2571-08-02', prescription:'2572-08-02',
    docRef:'ปป 0021/9208 ลงวันที่ 2 สิงหาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9209/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานที่ดินสาขาแห่งหนึ่ง เรียกรับเงินเร่งรัดการจดทะเบียนสิทธิและนิติกรรม ใกล้ขาดอายุความ',
    legalBase:'ม.62',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นายวุฒิชัย เที่ยงธรรม', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 7',
    complainant:'ประชาชนผู้มาติดต่อขอจดทะเบียน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายสุเมธ จดทะเบียน', pos:'เจ้าพนักงานที่ดินสาขา', idcard:'3-1090-0xxxx-xx-x', agency:'สำนักงานที่ดินสาขาแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากประชาชนเพื่อเร่งรัดขั้นตอนการจดทะเบียนสิทธิและนิติกรรมที่ดินให้เร็วกว่าคิวปกติ คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-06-25', deadline60:'2569-08-24', deadline2y:'2571-06-25', prescription:'2569-10-25',
    docRef:'ปป 0021/9209 ลงวันที่ 25 มิถุนายน 2569',
    urgent:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 43 วัน เห็นควรเสนอบรรจุวาระด่วน',
    complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },

  /* ── ชุดเคสทดสอบเพิ่มเติม 9211-9222/2569 (สร้างตามคำขอผู้ใช้ เพื่อทดสอบหน้า approval-review.html)
     สร้างตามแม่แบบ 9203-9204/2569 (7.2 วินิจฉัยชี้มูล) และ 9206-9210/2569 (7.1 ไต่สวนเบื้องต้น)
     - 9211-9216/2569: สาย 7.1 (ไต่สวนเบื้องต้น) 6 รายการ แบ่งด่วน 3 / ไม่ด่วน 3
     - 9217-9222/2569: สาย 7.2 (วินิจฉัยชี้มูล) 6 รายการ แบ่งด่วน 3 / ไม่ด่วน 3
     ไม่ตั้งค่า subCommittee ล่วงหน้าเช่นเดียวกับชุดก่อนหน้า */
  {
    id:'9211/2569',
    subject:'กล่าวหาเจ้าหน้าที่เทศบาลนครแห่งหนึ่ง เรียกรับเงินจากผู้ประกอบการก่อสร้างเพื่อออกใบอนุญาตก่อสร้างอาคารสูง ใกล้ขาดอายุความ',
    legalBase:'ม.18/4',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นายกิตติศักดิ์ มั่นคงธรรม', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 8',
    complainant:'ผู้ประกอบการก่อสร้างในพื้นที่ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายประสิทธิ์ ออกใบอนุญาต', pos:'ผู้อำนวยการกองช่าง เทศบาลนคร', idcard:'3-1110-0xxxx-xx-x', agency:'เทศบาลนครแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากผู้ประกอบการก่อสร้างเป็นการตอบแทนการออกใบอนุญาตก่อสร้างอาคารสูง คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-01-12', deadline60:'2569-03-13', deadline2y:'2571-01-12', prescription:'2569-10-14',
    docRef:'ปป 0021/9211 ลงวันที่ 12 มกราคม 2569',
    urgent:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 28 วัน เห็นควรเสนอเร่งรัดพิจารณา',
    complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9212/2569',
    subject:'กล่าวหาเจ้าหน้าที่องค์การบริหารส่วนจังหวัดแห่งหนึ่ง ทุจริตการจัดซื้อจัดจ้างครุภัณฑ์การแพทย์ ใกล้ขาดอายุความ',
    legalBase:'ม.62',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นางสาวรัชนี ตรวจสอบ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'เจ้าหน้าที่พัสดุภายในหน่วยงาน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายอนันต์ ฮั้วประมูล', pos:'หัวหน้าฝ่ายพัสดุ องค์การบริหารส่วนจังหวัด', idcard:'3-1120-0xxxx-xx-x', agency:'องค์การบริหารส่วนจังหวัดแห่งหนึ่ง' } ],
    allegation:'ร่วมกันกำหนดสเปกและฮั้วประมูลการจัดซื้อครุภัณฑ์การแพทย์ เอื้อประโยชน์ให้บริษัทเอกชนรายหนึ่ง คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-02-08', deadline60:'2569-04-09', deadline2y:'2571-02-08', prescription:'2569-10-22',
    docRef:'ปป 0021/9212 ลงวันที่ 8 กุมภาพันธ์ 2569',
    urgent:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 36 วัน เห็นควรเสนอเร่งรัดพิจารณา',
    complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9213/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานโยธาธิการและผังเมืองจังหวัดแห่งหนึ่ง เรียกรับเงินเพื่อออกใบอนุญาตจัดสรรที่ดิน ใกล้ขาดอายุความ',
    legalBase:'ม.18/4',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นายชาญวิทย์ รักษ์กฎหมาย', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'ผู้ประกอบการจัดสรรที่ดิน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายพิเชษฐ์ ผังเมือง', pos:'หัวหน้ากลุ่มงานควบคุมอาคาร', idcard:'3-1130-0xxxx-xx-x', agency:'สำนักงานโยธาธิการและผังเมืองจังหวัดแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากผู้ประกอบการเพื่อออกใบอนุญาตจัดสรรที่ดินโดยไม่ตรวจสอบผังเมืองตามระเบียบ คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-03-20', deadline60:'2569-05-19', deadline2y:'2571-03-20', prescription:'2569-10-27',
    docRef:'ปป 0021/9213 ลงวันที่ 20 มีนาคม 2569',
    urgent:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 41 วัน เห็นควรเสนอเร่งรัดพิจารณา',
    complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9214/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานประมงจังหวัดแห่งหนึ่ง ยักยอกเงินอุดหนุนเกษตรกรผู้เพาะเลี้ยงสัตว์น้ำ',
    legalBase:'ม.62',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นายวสันต์ ซื่อธรรม', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 3',
    complainant:'กลุ่มเกษตรกรผู้เพาะเลี้ยงสัตว์น้ำ (ผู้ร้อง)',
    accused:[ { no:1, name:'นางสาวสุกัญญา เบิกจ่ายเกิน', pos:'นักวิชาการประมงชำนาญการ', idcard:'3-1140-0xxxx-xx-x', agency:'สำนักงานประมงจังหวัดแห่งหนึ่ง' } ],
    allegation:'ยักยอกเงินอุดหนุนโครงการส่งเสริมเกษตรกรผู้เพาะเลี้ยงสัตว์น้ำโดยจัดทำเอกสารเบิกจ่ายเท็จ รวมหลายราย',
    receivedDate:'2569-04-15', deadline60:'2569-06-14', deadline2y:'2571-04-15', prescription:'2572-04-15',
    docRef:'ปป 0021/9214 ลงวันที่ 15 เมษายน 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9215/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานปศุสัตว์จังหวัดแห่งหนึ่ง ใช้อำนาจโดยมิชอบออกใบรับรองฟาร์มปศุสัตว์โดยไม่ตรวจสอบจริง',
    legalBase:'ม.18/4',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นางสาวนภาพร ตรงไปตรงมา', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 4',
    complainant:'เกษตรกรผู้เลี้ยงสัตว์รายอื่นในพื้นที่ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายบรรจง รับรองเท็จ', pos:'นายสัตวแพทย์ชำนาญการ', idcard:'3-1150-0xxxx-xx-x', agency:'สำนักงานปศุสัตว์จังหวัดแห่งหนึ่ง' } ],
    allegation:'ใช้อำนาจในตำแหน่งหน้าที่ออกใบรับรองมาตรฐานฟาร์มปศุสัตว์ให้แก่ผู้ประกอบการรายหนึ่งโดยไม่ได้ลงตรวจสอบสถานที่จริง',
    receivedDate:'2569-05-22', deadline60:'2569-07-21', deadline2y:'2571-05-22', prescription:'2572-05-22',
    docRef:'ปป 0021/9215 ลงวันที่ 22 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9216/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานเกษตรจังหวัดแห่งหนึ่ง เรียกรับเงินจากเกษตรกรเพื่ออนุมัติสิทธิ์รับปุ๋ยอุดหนุนราคาพิเศษ',
    legalBase:'ม.62',
    status:'PENDING_SECGEN',
    procType:'7.1',
    owner:'นายทวีศักดิ์ มั่นในธรรม', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 5',
    complainant:'กลุ่มเกษตรกรในพื้นที่ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายสมบูรณ์ ปุ๋ยพิเศษ', pos:'นักวิชาการส่งเสริมการเกษตรชำนาญการ', idcard:'3-1160-0xxxx-xx-x', agency:'สำนักงานเกษตรจังหวัดแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากเกษตรกรเพื่อแลกกับการอนุมัติสิทธิ์เข้าร่วมโครงการปุ๋ยอุดหนุนราคาพิเศษของรัฐ รวมหลายราย',
    receivedDate:'2569-06-10', deadline60:'2569-08-09', deadline2y:'2571-06-10', prescription:'2572-06-10',
    docRef:'ปป 0021/9216 ลงวันที่ 10 มิถุนายน 2569',
    urgent:false, complex:false, dupWarning:false,
    docType:'213', signPhase:'WAIT',
    slaDays:0, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null
  },
  {
    id:'9217/2569',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่หน่วยป้องกันรักษาป่าแห่งหนึ่ง เรียกรับเงินแลกใบอนุญาตทำไม้ ใกล้ขาดอายุความ',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายเอกชัย รักษาป่า (นิติกรชำนาญการ)', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 5',
    complainant:'ราษฎรในพื้นที่ป่าอนุรักษ์ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายสมโภชน์ ทำไม้', pos:'หัวหน้าหน่วยป้องกันรักษาป่า', idcard:'3-1170-0xxxx-xx-x', agency:'หน่วยป้องกันรักษาป่าแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากผู้ประกอบการเพื่อออกใบอนุญาตทำไม้ในเขตป่าสงวนแห่งชาติโดยมิชอบ เอื้อประโยชน์ให้เอกชนหลายราย คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-01-25', deadline60:'2569-03-26', deadline2y:'2571-01-25', prescription:'2569-10-19',
    docRef:'ปป 0021/9217 ลงวันที่ 25 มกราคม 2569',
    urgent:true, urgent72:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 33 วัน เห็นควรเสนอบรรจุวาระด่วน',
    complex:false, complex72:false, dupWarning:false,
    slaDays:0, slaLimit:15, subCommittee:null,
    docType:'644', signPhase:'WAIT'
  },
  {
    id:'9218/2569',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่สำนักงานสรรพากรพื้นที่แห่งหนึ่ง เรียกรับเงินแลกลดหย่อนภาษี ใกล้ขาดอายุความ',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นางสาวพรทิพย์ ตรวจภาษี (เจ้าพนักงานป้องกันการทุจริตชำนาญการ)', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 1',
    complainant:'ผู้ประกอบการที่ถูกเรียกรับเงิน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายอำนาจ ลดหย่อนให้', pos:'สรรพากรพื้นที่สาขา', idcard:'3-1180-0xxxx-xx-x', agency:'สำนักงานสรรพากรพื้นที่แห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินจากผู้ประกอบการเพื่อแลกกับการลดหย่อนการประเมินภาษีและละเว้นการตรวจสอบบัญชี คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-02-18', deadline60:'2569-04-19', deadline2y:'2571-02-18', prescription:'2569-10-13',
    docRef:'ปป 0021/9218 ลงวันที่ 18 กุมภาพันธ์ 2569',
    urgent:true, urgent72:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 27 วัน เห็นควรเสนอบรรจุวาระด่วน',
    complex:false, complex72:false, dupWarning:false,
    slaDays:0, slaLimit:15, subCommittee:null,
    docType:'644', signPhase:'WAIT'
  },
  {
    id:'9219/2569',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่สำนักงานจัดหางานจังหวัดแห่งหนึ่ง เรียกรับเงินค่าธรรมเนียมอนุญาตทำงานเกินอัตรา ใกล้ขาดอายุความ',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายกฤษดา จัดหางานสุจริต (นิติกรปฏิบัติการ)', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 6',
    complainant:'แรงงานต่างด้าวที่ถูกเรียกเก็บเงิน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายประยุทธ เก็บค่าธรรมเนียม', pos:'เจ้าพนักงานแรงงานชำนาญงาน', idcard:'3-1190-0xxxx-xx-x', agency:'สำนักงานจัดหางานจังหวัดแห่งหนึ่ง' } ],
    allegation:'เรียกเก็บค่าธรรมเนียมการออกใบอนุญาตทำงานของแรงงานต่างด้าวเกินอัตราที่กฎหมายกำหนด นำเงินส่วนต่างเข้ากระเป๋าตนเอง รวมหลายราย คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-03-05', deadline60:'2569-05-04', deadline2y:'2571-03-05', prescription:'2569-10-30',
    docRef:'ปป 0021/9219 ลงวันที่ 5 มีนาคม 2569',
    urgent:true, urgent72:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 44 วัน เห็นควรเสนอบรรจุวาระด่วน',
    complex:false, complex72:false, dupWarning:false,
    slaDays:0, slaLimit:15, subCommittee:null,
    docType:'644', signPhase:'WAIT'
  },
  {
    id:'9220/2569',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่การประปาส่วนภูมิภาคสาขาแห่งหนึ่ง ฮั้วประมูลจัดซื้อท่อประปา',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายวิชัย ตรวจการประปา (นิติกรชำนาญการ)', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 3',
    complainant:'ผู้เสนอราคารายอื่นที่ไม่ได้รับความเป็นธรรม (ผู้ร้อง)',
    accused:[ { no:1, name:'นายสุรพล ฮั้วท่อ', pos:'ผู้จัดการการประปาส่วนภูมิภาคสาขา', idcard:'3-1200-0xxxx-xx-x', agency:'การประปาส่วนภูมิภาคสาขาแห่งหนึ่ง' } ],
    allegation:'ร่วมกันกำหนดคุณสมบัติผู้เสนอราคาและฮั้วประมูลการจัดซื้อท่อประปาให้แก่พวกพ้อง เป็นเหตุให้ทางราชการเสียหาย',
    receivedDate:'2569-04-28', deadline60:'2569-06-27', deadline2y:'2571-04-28', prescription:'2572-04-28',
    docRef:'ปป 0021/9220 ลงวันที่ 28 เมษายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:0, slaLimit:15, subCommittee:null,
    docType:'644', signPhase:'WAIT'
  },
  {
    id:'9221/2569',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่การไฟฟ้าส่วนภูมิภาคสาขาแห่งหนึ่ง ยักยอกเงินค่าไฟฟ้าที่จัดเก็บจากผู้ใช้ไฟ',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นางสาวอังคณา ตรวจสอบบัญชี (เจ้าพนักงานป้องกันการทุจริตชำนาญการ)', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 4',
    complainant:'ฝ่ายตรวจสอบภายในหน่วยงาน (ผู้ร้อง)',
    accused:[ { no:1, name:'นางสาวรุ่งนภา เก็บเงินไฟ', pos:'พนักงานจัดเก็บรายได้', idcard:'3-1210-0xxxx-xx-x', agency:'การไฟฟ้าส่วนภูมิภาคสาขาแห่งหนึ่ง' } ],
    allegation:'ยักยอกเงินค่าไฟฟ้าที่จัดเก็บจากผู้ใช้ไฟไปใช้ประโยชน์ส่วนตัวโดยไม่นำส่งหน่วยงาน ต่อเนื่องหลายเดือน',
    receivedDate:'2569-05-10', deadline60:'2569-07-09', deadline2y:'2571-05-10', prescription:'2572-05-10',
    docRef:'ปป 0021/9221 ลงวันที่ 10 พฤษภาคม 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:0, slaLimit:15, subCommittee:null,
    docType:'644', signPhase:'WAIT'
  },
  {
    id:'9222/2569',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่สำนักงานพัฒนาสังคมและความมั่นคงของมนุษย์จังหวัดแห่งหนึ่ง ยักยอกเงินสงเคราะห์ผู้ยากไร้',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายธนกร คุ้มครองสิทธิ์ (นิติกรปฏิบัติการ)', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 7',
    complainant:'ผู้รับสิทธิ์สวัสดิการที่ไม่ได้รับเงิน (ผู้ร้อง)',
    accused:[ { no:1, name:'นางสาวมาลี เบียดบังเงิน', pos:'นักพัฒนาสังคมชำนาญการ', idcard:'3-1220-0xxxx-xx-x', agency:'สำนักงานพัฒนาสังคมและความมั่นคงของมนุษย์จังหวัดแห่งหนึ่ง' } ],
    allegation:'จัดทำบัญชีรายชื่อผู้รับเงินสงเคราะห์ผู้ยากไร้อันเป็นเท็จ แล้วเบิกจ่ายเงินไปใช้ประโยชน์ส่วนตัว รวมหลายราย',
    receivedDate:'2569-06-15', deadline60:'2569-08-14', deadline2y:'2571-06-15', prescription:'2572-06-15',
    docRef:'ปป 0021/9222 ลงวันที่ 15 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:0, slaLimit:15, subCommittee:null,
    docType:'644', signPhase:'WAIT'
  },

  {
    id:'0921/2569',
    subject:'กล่าวหาเจ้าหน้าที่สหกรณ์ออมทรัพย์แห่งหนึ่ง ยักยอกเงินฝากสมาชิกโดยทุจริต',
    legalBase:'ม.18/4',
    status:'IN_SUPPORT_SUB',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'สมาชิกสหกรณ์ออมทรัพย์ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายเจริญ เงินดี', pos:'ผู้จัดการสหกรณ์ออมทรัพย์', idcard:'3-1601-0xxxx-xx-x', agency:'สหกรณ์ออมทรัพย์แห่งหนึ่ง' } ],
    allegation:'ยักยอกเงินฝากของสมาชิกสหกรณ์ไปใช้ประโยชน์ส่วนตัว รวมมูลค่าความเสียหายกว่า 3.6 ล้านบาท ความเห็นในสายบังคับบัญชาไม่ตรงกัน',
    receivedDate:'2569-06-18', deadline60:'2569-08-17', deadline2y:'2571-06-18', prescription:'2572-11-10',
    docRef:'ปป 0020/0777 ลงวันที่ 18 มิถุนายน 2569',
    urgent:false, complex:true, dupWarning:false,
    slaDays:6, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1203/2569',
    subject:'กล่าวหาเจ้าหน้าที่กรมที่ดินแห่งหนึ่ง เร่งรัดออกเอกสารสิทธิ์โดยมิชอบ ก่อนคดีขาดอายุความ',
    legalBase:'ม.18/4',
    status:'PENDING_CHAIRMAN',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'นายสุรพล ที่ดินทอง (ผู้ร้อง)',
    accused:[ { no:1, name:'นายวิรัช เขตที่ดิน', pos:'เจ้าพนักงานที่ดินอาวุโส', idcard:'3-1701-0xxxx-xx-x', agency:'สนง.ที่ดินจังหวัด' } ],
    allegation:'ออกเอกสารสิทธิ์ที่ดินโดยมิชอบให้กับพวกพ้อง คดีใกล้ครบกำหนดอายุความ 2 ปี เห็นควรเสนอขอบรรจุวาระด่วน',
    receivedDate:'2569-06-25', deadline60:'2569-08-24', deadline2y:'2569-09-15', prescription:'2569-09-15',
    docRef:'ปป 0020/0801 ลงวันที่ 25 มิถุนายน 2569',
    urgent:true, urgentReason:'คดีใกล้ครบกำหนดอายุความ 2 ปี ภายใน 21 วัน เห็นควรเสนอบรรจุวาระด่วน',
    complex:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1277/2569',
    subject:'กล่าวหาเจ้าหน้าที่เทศบาลนครแห่งหนึ่ง ทุจริตการจัดเก็บภาษีป้าย',
    legalBase:'ม.18/4',
    status:'PENDING_CHAIRMAN',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'ความปรากฏต่อสำนักงาน',
    accused:[ { no:1, name:'นางสาวพิมพ์ใจ จัดเก็บดี', pos:'นักวิชาการจัดเก็บรายได้ชำนาญการ', idcard:'3-1801-0xxxx-xx-x', agency:'เทศบาลนครแห่งหนึ่ง' } ],
    allegation:'ละเว้นการจัดเก็บภาษีป้ายจากผู้ประกอบการรายใหญ่หลายราย เป็นเหตุให้ทางราชการเสียหาย',
    receivedDate:'2569-07-01', deadline60:'2569-08-30', deadline2y:'2571-07-01', prescription:'2572-06-20',
    docRef:'ปป 0020/0842 ลงวันที่ 1 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    /* คิวสั่งการของประธานฯ ใน inbox.html เคยแสดงสำนวนนี้เป็น mock row ที่ไม่มีใน CASES
       คลิกแล้ว getCase() หลุดไป Supabase fallback → canAct() ไม่ผ่าน → actionBar ขึ้นข้อความล็อก
       ไม่มีปุ่มลงนาม/บันทึก — เติมเป็นสำนวนจริงในชุด mock (สาย 7.1 วาระด่วน เสนอตรงประธานฯ) */
    id:'2016/2569',
    subject:'กล่าวหาเจ้าหน้าที่องค์การบริหารส่วนจังหวัดแห่งหนึ่ง เอื้อประโยชน์ในการจัดซื้อครุภัณฑ์ ก่อนคดีขาดอายุความ',
    legalBase:'ม.18/4',
    status:'PENDING_CHAIRMAN',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'ความปรากฏต่อสำนักงาน',
    accused:[ { no:1, name:'นายประสงค์ พัสดุมั่น', pos:'ผู้อำนวยการกองพัสดุและทรัพย์สิน', idcard:'3-1901-0xxxx-xx-x', agency:'อบจ. แห่งหนึ่ง' } ],
    allegation:'กำหนดคุณลักษณะเฉพาะครุภัณฑ์เพื่อเอื้อประโยชน์ให้ผู้เสนอราคารายหนึ่งเป็นการเฉพาะ มูลค่าโครงการ 12.4 ล้านบาท',
    receivedDate:'2569-06-30', deadline60:'2569-08-29', deadline2y:'2569-09-20', prescription:'2569-09-20',
    docRef:'ปป 0020/0855 ลงวันที่ 30 มิถุนายน 2569',
    urgent:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 18 วัน และผู้ถูกร้องมีคำสั่งโอนย้ายหน่วยงาน',
    complex:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    /* สำนวนคู่ของ 2016/2569 ที่ handover ระบุว่าหายจาก CASES เช่นกัน — สาย 7.1 วาระปกติ */
    id:'2020/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานเขตพื้นที่การศึกษาแห่งหนึ่ง ทุจริตการเบิกจ่ายงบประมาณอาหารกลางวัน',
    legalBase:'ม.18/4',
    status:'PENDING_CHAIRMAN',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'บัตรสนเท่ห์ (ความปรากฏต่อสำนักงาน)',
    accused:[ { no:1, name:'นางสาวอุบล บัญชีชอบ', pos:'นักวิชาการเงินและบัญชีชำนาญการ', idcard:'3-2001-0xxxx-xx-x', agency:'สพป. แห่งหนึ่ง' } ],
    allegation:'จัดทำเอกสารเบิกจ่ายค่าอาหารกลางวันนักเรียนสูงกว่าจำนวนที่ดำเนินการจริง รวม 32 ครั้ง เป็นเงิน 486,000 บาท',
    receivedDate:'2569-07-04', deadline60:'2569-09-02', deadline2y:'2571-07-04', prescription:'2572-08-15',
    docRef:'ปป 0020/0866 ลงวันที่ 4 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1330/2569',
    subject:'กล่าวหาเจ้าหน้าที่การประปาส่วนภูมิภาคแห่งหนึ่ง ทุจริตการจัดซื้อวัสดุประปา',
    legalBase:'ม.18/4',
    status:'IN_SCREENING',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'พนักงานการประปาฯ (ผู้แจ้งเบาะแส)',
    accused:[ { no:1, name:'นายอนุสรณ์ วัสดุดี', pos:'หัวหน้างานพัสดุ', idcard:'3-1901-0xxxx-xx-x', agency:'การประปาส่วนภูมิภาคแห่งหนึ่ง' } ],
    allegation:'ร่วมกำหนดสเปควัสดุประปาเพื่อเอื้อประโยชน์ผู้เสนอราคารายหนึ่ง ความเสียหายรวม 1.8 ล้านบาท',
    receivedDate:'2569-07-08', deadline60:'2569-09-06', deadline2y:'2571-07-08', prescription:'2572-05-02',
    docRef:'ปป 0020/0868 ลงวันที่ 8 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:4, slaLimit:15, subCommittee:'คณะที่ 4',
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1401/2569',
    subject:'กล่าวหาเจ้าหน้าที่แขวงทางหลวงแห่งหนึ่ง ทุจริตโครงการซ่อมแซมถนนลาดยางแอสฟัลต์',
    legalBase:'ม.18/4',
    status:'IN_SCREENING',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'ประชาชนผู้ใช้เส้นทาง (ผู้ร้องเรียน)',
    accused:[ { no:1, name:'นายธนาธิป ทางหลวงดี', pos:'วิศวกรโยธาชำนาญการ', idcard:'3-1001-0xxxx-xx-x', agency:'แขวงทางหลวงชนบทแห่งหนึ่ง' } ],
    allegation:'ดำเนินการตรวจรับงานก่อสร้างปรับปรุงผิวทางแอสฟัลต์ทั้งที่ไม่ได้มาตรฐานและไม่ครบตามแบบแปลน ทำให้ทางราชการเสียหาย',
    receivedDate:'2569-07-15', deadline60:'2569-09-13', deadline2y:'2571-07-15', prescription:'2572-06-30',
    docRef:'ปป 0020/0912 ลงวันที่ 15 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:4, slaLimit:15, subCommittee:'คณะที่ 1',
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1405/2569',
    subject:'กล่าวหาผู้บริหารโรงพยาบาลส่งเสริมสุขภาพตำบลแห่งหนึ่ง เบิกจ่ายงบประมาณจัดซื้อเวชภัณฑ์อันเป็นเท็จ',
    legalBase:'ม.18/4',
    status:'SCREENING_MORE_INFO',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'เจ้าหน้าที่ รพ.สต. (ผู้แจ้งเบาะแส)',
    accused:[ { no:1, name:'นางสาวสุดารัตน์ พยาบาลดี', pos:'ผู้อำนวยการ รพ.สต.', idcard:'3-1003-0xxxx-xx-x', agency:'โรงพยาบาลส่งเสริมสุขภาพตำบลแห่งหนึ่ง' } ],
    allegation:'จัดทำเอกสารเบิกจ่ายค่ายาและเวชภัณฑ์มิใช่ยาเกินจำนวนที่ใช้จริง คดีอยู่ระหว่างกรอบเวลาใกล้ครบกำหนด',
    receivedDate:'2569-07-03', deadline60:'2569-09-01', deadline2y:'2571-07-03', prescription:'2572-05-15',
    docRef:'ปป 0020/0855 ลงวันที่ 3 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:11, slaLimit:15, subCommittee:'คณะที่ 1',
    onHoldDays:3,
    history:[
      { ts:'2026-07-20T03:00:00.000Z', actor:'subcommittee', team:'คณะที่ 1', from:'IN_SCREENING', to:'IN_SCREENING', event:'ASSIGN', note:'มอบอนุกรรมการผู้รับผิดชอบ' },
      { ts:'2026-07-24T07:30:00.000Z', actor:'subcommittee', team:'คณะที่ 1', from:'IN_SCREENING', to:'SCREENING_MORE_INFO', event:'REQUEST_MORE_INFO', note:'ขอเอกสารการตรวจรับและภาพถ่ายหน้างานเพิ่มเติม' }
    ],
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1288/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่ อบต. แห่งหนึ่ง จัดซื้อเสาไฟโซลาร์เซลล์ราคาสูงเกินจริง',
    legalBase:'ม.18/4',
    status:'RETURNED_72',
    subOutcome:'NEED_MORE',
    procType:'7.2',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'กลุ่มธรรมาภิบาลชุมชน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายเกรียงไกร ท้องถิ่นดี', pos:'นายก อบต.', idcard:'3-1007-0xxxx-xx-x', agency:'องค์การบริหารส่วนตำบลแห่งหนึ่ง' } ],
    allegation:'ร่วมกันจัดทำสเปคและกำหนดราคากลางโครงการติดตั้งเสาไฟฟ้าส่องสว่างพลังงานแสงอาทิตย์สูงกว่าราคาตลาดอย่างมีนัยสำคัญ',
    receivedDate:'2569-06-22', deadline60:'2569-08-21', deadline2y:'2571-06-22', prescription:'2572-09-10',
    docRef:'ปป 0021/0805 ลงวันที่ 22 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:8, slaLimit:15, subCommittee:'คณะที่ 1', onHoldDays:2,
    subOutcomeNote:'พยานหลักฐานยังไม่ครบถ้วนในประเด็นการกำหนดราคากลาง เห็นควรให้ไต่สวนเพิ่มเติมก่อนเสนอที่ประชุม',
    subOutcomeAt:'2026-07-15T04:00:00.000Z', subOutcomeBy:'subcommittee', subOutcomeTeam:'คณะที่ 1',
    history:[
      { ts:'2026-07-05T02:00:00.000Z', actor:'subcommittee', team:'คณะที่ 1', from:'IN_SCREENING_72', to:'IN_SCREENING_72', event:'ASSIGN', note:'มอบอนุกรรมการผู้รับผิดชอบ' },
      { ts:'2026-07-15T04:00:00.000Z', actor:'subcommittee', team:'คณะที่ 1', from:'IN_SCREENING_72', to:'RETURNED_72', event:'SCREENING_RETURN_72', outcome:'NEED_MORE', lawRef:'ม.๖๗ พ.ร.ป. ป.ป.ช. ๒๕๖๑', note:'ส่งคืนเจ้าของสำนวนเพื่อไต่สวนเพิ่มเติม' }
    ],
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1412/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานประปาเทศบาลเมืองแห่งหนึ่ง เรียกรับเงินค่าติดตั้งมิเตอร์น้ำประปา',
    legalBase:'ม.18/4',
    status:'AGENDA_SET',
    subOutcome:'PROPOSE_AS_IS',
    subOutcomeNote:'สำนวนครบถ้วน เห็นควรเสนอ กก.ป.ป.ท. พิจารณาตามความเห็นของผู้รับผิดชอบสำนวน',
    subOutcomeAt:'2026-07-18T06:00:00.000Z', subOutcomeBy:'subcommittee', subOutcomeTeam:'คณะที่ 2',
    history:[
      { ts:'2026-07-18T06:00:00.000Z', actor:'subcommittee', team:'คณะที่ 2', from:'IN_SCREENING', to:'AGENDA_SET', event:'SCREENING_RESOLVED', outcome:'PROPOSE_AS_IS', lawRef:'ม.๓๘ พ.ร.บ. มาตรการฯ', note:'กลั่นกรองแล้วเสร็จ — เสนอบรรจุวาระ' }
    ],
    procType:'7.1',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'ผู้ใช้น้ำในเขตเทศบาล (ผู้ร้อง)',
    accused:[ { no:1, name:'นายสถาพร ท่อน้ำดี', pos:'นายช่างประปาอาวุโส', idcard:'3-2101-0xxxx-xx-x', agency:'เทศบาลเมืองแห่งหนึ่ง' } ],
    allegation:'เรียกรับผลประโยชน์ตอบแทนจากผู้ขอใช้น้ำประปาเพื่อแลกกับการเร่งรัดลงพื้นที่ติดตั้งมาตรวัดน้ำ',
    receivedDate:'2569-07-12', deadline60:'2569-09-10', deadline2y:'2571-07-12', prescription:'2572-07-20',
    docRef:'ปป 0021/0890 ลงวันที่ 12 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:5, slaLimit:15, subCommittee:'คณะที่ 2',
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1370/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีผู้อำนวยการโรงเรียนมัธยมแห่งหนึ่ง ทุจริตเงินอุดหนุนรายหัวนักเรียน',
    legalBase:'ม.18/4',
    status:'PENDING_INVITE_72',
    subOutcome:'INDICT',
    subOutcomeNote:'พยานหลักฐานเพียงพอสนับสนุนว่ามีมูลความผิด เห็นควรเสนอที่ประชุมชี้มูลความผิดตาม ม.๗๒',
    subOutcomeAt:'2026-07-10T03:30:00.000Z', subOutcomeBy:'subcommittee', subOutcomeTeam:'คณะที่ 2',
    history:[
      { ts:'2026-07-10T03:30:00.000Z', actor:'subcommittee', team:'คณะที่ 2', from:'IN_SCREENING_72', to:'PENDING_INVITE_72', event:'SCREEN_DONE_72', outcome:'INDICT', lawRef:'ม.๗๒ พ.ร.ป. ป.ป.ช. ๒๕๖๑', note:'กลั่นกรองแล้วเสร็จ — เสนอบรรจุวาระวินิจฉัยชี้มูล' }
    ],
    procType:'7.2',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'คณะกรรมการสถานศึกษาขั้นพื้นฐาน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายสมเกียรติ การศึกษาดี', pos:'ผู้อำนวยการโรงเรียนมัธยมศึกษา', idcard:'3-2105-0xxxx-xx-x', agency:'สำนักงานเขตพื้นที่การศึกษามัธยมศึกษา' } ],
    allegation:'จัดทำข้อมูลจำนวนนักเรียนอันเป็นเท็จเพื่อเบิกจ่ายเงินอุดหนุนรายหัวจากทางราชการแล้วนำไปใช้ประโยชน์ส่วนตน',
    receivedDate:'2569-06-25', deadline60:'2569-08-24', deadline2y:'2571-06-25', prescription:'2572-08-10',
    docRef:'ปป 0021/0820 ลงวันที่ 25 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'คณะที่ 2',
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1420/2569',
    subject:'กล่าวหาเจ้าหน้าที่ฝ่ายปกครองอำเภอแห่งหนึ่ง ออกบัตรประจำตัวประชาชนโดยมิชอบด้วยกฎหมาย',
    legalBase:'ม.18/4',
    status:'IN_SCREENING',
    procType:'7.1',
    owner:'นายวรพล ตรวจสอบ', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'สำนักทะเบียนอำเภอ (ตรวจพบ)',
    accused:[ { no:1, name:'นายบุญส่ง ทะเบียนดี', pos:'เจ้าหน้าที่ปกครองชำนาญงาน', idcard:'3-3101-0xxxx-xx-x', agency:'ที่ว่าการอำเภอแห่งหนึ่ง' } ],
    allegation:'เพิ่มชื่อและทำรายการออกบัตรประจำตัวประชาชนให้แก่บุคคลต่างด้าวโดยมิชอบด้วยระเบียบและกฎหมาย',
    receivedDate:'2569-07-16', deadline60:'2569-09-14', deadline2y:'2571-07-16', prescription:'2572-09-05',
    docRef:'ปป 0021/0925 ลงวันที่ 16 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:'คณะที่ 3',
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1375/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่โครงการชลประทานแห่งหนึ่ง ทุจริตเบิกจ่ายน้ำมันเชื้อเพลิงเครื่องจักรกล',
    legalBase:'ม.18/4',
    status:'IN_SCREENING_72',
    procType:'7.2',
    owner:'นายวรพล ตรวจสอบ', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'เจ้าหน้าที่ตรวจสอบภายใน (ผู้ตรวจพบ)',
    accused:[ { no:1, name:'นายพงษ์ศักดิ์ น้ำมันดี', pos:'หัวหน้าหมวดเครื่องจักรกล', idcard:'3-3108-0xxxx-xx-x', agency:'โครงการส่งน้ำและบำรุงรักษาแห่งหนึ่ง' } ],
    allegation:'เบิกจ่ายน้ำมันดีเซลสำหรับเครื่องจักรกลสูบน้ำเกินปริมาณการใช้งานจริงแล้วลักลอบนำออกไปจำหน่าย',
    receivedDate:'2569-06-26', deadline60:'2569-08-25', deadline2y:'2571-06-26', prescription:'2572-10-01',
    docRef:'ปป 0021/0830 ลงวันที่ 26 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:6, slaLimit:15, subCommittee:'คณะที่ 3',
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1385/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าพนักงานจัดเก็บรายได้ อบต. ยักยอกเงินภาษีที่ดินและสิ่งปลูกสร้าง',
    legalBase:'ม.18/4',
    status:'IN_SCREENING_72',
    procType:'7.2',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'สำนักงานการตรวจเงินแผ่นดิน (สตง.)',
    accused:[ { no:1, name:'นางสาวพิมพา ภาษีดี', pos:'เจ้าพนักงานจัดเก็บรายได้ชำนาญงาน', idcard:'3-4102-0xxxx-xx-x', agency:'องค์การบริหารส่วนตำบลแห่งหนึ่ง' } ],
    allegation:'ออกใบเสร็จรับเงินภาษีที่ดินและสิ่งปลูกสร้างให้ประชาชนแต่ไม่นำเงินส่งเข้าบัญชีของ อบต. เสียหายกว่า 8 แสนบาท',
    receivedDate:'2569-06-27', deadline60:'2569-08-26', deadline2y:'2571-06-27', prescription:'2572-07-15',
    docRef:'ปป 0020/0845 ลงวันที่ 27 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:4, slaLimit:15, subCommittee:'คณะที่ 4',
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1425/2569',
    subject:'กล่าวหาเจ้าหน้าที่ด่านกักกันสัตว์แห่งหนึ่ง เรียกรับผลประโยชน์จากรถบรรทุกสุกรข้ามเขตจังหวัด',
    legalBase:'ม.18/4',
    status:'IN_SCREENING',
    procType:'7.1',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'สหกรณ์ผู้เลี้ยงสุกร (ผู้ร้อง)',
    accused:[ { no:1, name:'นายประเสริฐ ด่านดี', pos:'สารวัตรกรมปศุสัตว์', idcard:'3-5101-0xxxx-xx-x', agency:'ด่านกักกันสัตว์ประจำจังหวัดแห่งหนึ่ง' } ],
    allegation:'เรียกเก็บเงินจากผู้ขับรถบรรทุกสัตว์มีชีวิตคันละ 1,000 บาท เพื่อแลกกับการละเว้นการตรวจใบอนุญาตเคลื่อนย้ายสัตว์',
    receivedDate:'2569-07-18', deadline60:'2569-09-16', deadline2y:'2571-07-18', prescription:'2572-08-25',
    docRef:'ปป 0021/0940 ลงวันที่ 18 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'คณะที่ 5',
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1430/2569',
    subject:'กล่าวหาเจ้าหน้าที่ฝ่ายรายได้สำนักงานเขตแห่งหนึ่ง ละเว้นการประเมินและเรียกเก็บภาษีป้ายโฆษณาขนาดใหญ่',
    legalBase:'ม.18/4',
    status:'IN_SCREENING',
    procType:'7.1',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'เบาะแสภายในสำนักงานเขต',
    accused:[ { no:1, name:'นายวิชัย รายได้ดี', pos:'เจ้าพนักงานเทศกิจชำนาญการ', idcard:'3-6101-0xxxx-xx-x', agency:'สำนักงานเขตแห่งหนึ่ง' } ],
    allegation:'เอื้อประโยชน์ให้แก่บริษัทเอกชนติดตั้งป้ายโฆษณาขนาดใหญ่ริมทางด่วนโดยไม่ลงทะเบียนและไม่ประเมินภาษีป้าย',
    receivedDate:'2569-07-19', deadline60:'2569-09-17', deadline2y:'2571-07-19', prescription:'2572-06-15',
    docRef:'ปป 0021/0955 ลงวันที่ 19 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:4, slaLimit:15, subCommittee:'คณะที่ 6',
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1390/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าพนักงานป่าไม้อำเภอแห่งหนึ่ง ออกใบเบิกทางไม้ท่อนโดยมิชอบ',
    legalBase:'ม.18/4',
    status:'IN_SCREENING_72',
    procType:'7.2',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'ชุดปฏิบัติการพญาเสือ กรมอุทยานฯ',
    accused:[ { no:1, name:'นายสุรชัย ป่าไม้ดี', pos:'เจ้าพนักงานป่าไม้อาวุโส', idcard:'3-6105-0xxxx-xx-x', agency:'สำนักจัดการทรัพยากรป่าไม้แห่งหนึ่ง' } ],
    allegation:'ออกเอกสารรับรองไม้และใบเบิกทางนำไม้เคลื่อนที่ให้แก่ขบวนการลักลอบตัดไม้มีค่าในเขตป่าอนุรักษ์',
    receivedDate:'2569-06-29', deadline60:'2569-08-28', deadline2y:'2571-06-29', prescription:'2572-09-18',
    docRef:'ปป 0021/0845 ลงวันที่ 29 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:5, slaLimit:15, subCommittee:'คณะที่ 6',
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  /* ── สำนวนถึงชั้นกลั่นกรองแล้ว แต่ กบค. (กลุ่มงานบริหารคดีและบริหารทั่วไป) ยังไม่ได้กระจายเข้าคณะ
     — subCommittee ว่าง = "รอส่งเข้าคณะอนุกลั่นกรองฯ" (คิวงานของ role case_admin) ── */
  {
    id:'1450/2569',
    subject:'กล่าวหาเจ้าหน้าที่พัสดุองค์การบริหารส่วนจังหวัดแห่งหนึ่ง จัดซื้อครุภัณฑ์การแพทย์ราคาสูงเกินจริง',
    legalBase:'ม.18/4',
    status:'IN_SCREENING',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'กลุ่มตรวจสอบภาคประชาชน (ผู้ร้องเรียน)',
    accused:[ { no:1, name:'นายพิชิต พัสดุการ', pos:'หัวหน้าฝ่ายพัสดุ', idcard:'3-1201-0xxxx-xx-x', agency:'องค์การบริหารส่วนจังหวัดแห่งหนึ่ง' } ],
    allegation:'กำหนดคุณลักษณะเฉพาะครุภัณฑ์การแพทย์เพื่อเอื้อผู้เสนอราคารายหนึ่ง จัดซื้อสูงกว่าราคากลางรวม 4.2 ล้านบาท',
    receivedDate:'2569-07-22', deadline60:'2569-09-20', deadline2y:'2571-07-22', prescription:'2572-07-01',
    docRef:'ปป 0020/0980 ลงวันที่ 22 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1452/2569',
    subject:'กล่าวหาเจ้าหน้าที่สำนักงานที่ดินอำเภอแห่งหนึ่ง เรียกรับเงินเพื่อเร่งรัดการรังวัดและออกโฉนดที่ดิน',
    legalBase:'ม.18/4',
    status:'IN_SCREENING',
    procType:'7.1',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'ประชาชนผู้ขอรังวัดที่ดิน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายอนันต์ ที่ดินงาม', pos:'ช่างรังวัดชำนาญงาน', idcard:'3-2201-0xxxx-xx-x', agency:'สำนักงานที่ดินอำเภอแห่งหนึ่ง' } ],
    allegation:'เรียกรับผลประโยชน์จากผู้ขอรังวัดที่ดินเพื่อแลกกับการจัดคิวและเร่งออกเอกสารสิทธิ',
    receivedDate:'2569-07-24', deadline60:'2569-09-22', deadline2y:'2571-07-24', prescription:'2572-08-10',
    docRef:'ปป 0021/0988 ลงวันที่ 24 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:1, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1455/2569',
    subject:'กล่าวหาผู้บริหารสถานศึกษาแห่งหนึ่ง เบิกจ่ายค่าจ้างเหมาบริการทำความสะอาดอันเป็นเท็จ',
    legalBase:'ม.18/4',
    status:'IN_SCREENING',
    procType:'7.1',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'บัตรสนเท่ห์ (ความปรากฏต่อสำนักงาน)',
    accused:[ { no:1, name:'นางสาวมาลี บริหารดี', pos:'ผู้อำนวยการสถานศึกษา', idcard:'3-1205-0xxxx-xx-x', agency:'โรงเรียนแห่งหนึ่ง' } ],
    allegation:'จัดทำเอกสารเบิกจ่ายค่าจ้างเหมาบริการทำความสะอาดโดยไม่มีการปฏิบัติงานจริง รวม 18 งวด เป็นเงิน 540,000 บาท',
    receivedDate:'2569-07-11', deadline60:'2569-09-09', deadline2y:'2571-07-11', prescription:'2572-04-30',
    docRef:'ปป 0020/0902 ลงวันที่ 11 กรกฎาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:12, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'213', signPhase:'WAIT'
  },
  {
    id:'1460/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีนายกเทศมนตรีตำบลแห่งหนึ่ง ทุจริตโครงการก่อสร้างระบบประปาหมู่บ้าน',
    legalBase:'ม.18/4',
    status:'IN_SCREENING_72',
    procType:'7.2',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'กลุ่มธรรมาภิบาลชุมชน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายบุญส่ง เทศบาลดี', pos:'นายกเทศมนตรีตำบล', idcard:'3-1207-0xxxx-xx-x', agency:'เทศบาลตำบลแห่งหนึ่ง' } ],
    allegation:'ร่วมกันกำหนดราคากลางและตรวจรับงานก่อสร้างระบบประปาหมู่บ้านทั้งที่ไม่ได้ดำเนินการจริงตามแบบ',
    receivedDate:'2569-06-18', deadline60:'2569-08-17', deadline2y:'2571-06-18', prescription:'2572-10-05',
    docRef:'ปป 0021/0798 ลงวันที่ 18 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1465/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่โรงพยาบาลชุมชนแห่งหนึ่ง ทุจริตจัดซื้อยาและเวชภัณฑ์',
    legalBase:'ม.18/4',
    status:'IN_SCREENING_72',
    procType:'7.2',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'เจ้าหน้าที่โรงพยาบาล (ผู้แจ้งเบาะแส)',
    accused:[ { no:1, name:'นายวีระ เวชภัณฑ์ดี', pos:'หัวหน้างานเภสัชกรรม', idcard:'3-2209-0xxxx-xx-x', agency:'โรงพยาบาลชุมชนแห่งหนึ่ง' } ],
    allegation:'จัดทำเอกสารจัดซื้อยาและเวชภัณฑ์มิใช่ยาเกินความจำเป็น และแบ่งซื้อเพื่อหลีกเลี่ยงวิธี e-bidding',
    receivedDate:'2569-06-24', deadline60:'2569-08-23', deadline2y:'2571-06-24', prescription:'2572-07-28',
    docRef:'ปป 0021/0818 ลงวันที่ 24 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:6, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1088/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่กรมชลประทานแห่งหนึ่ง ทุจริตโครงการขุดลอกคลอง',
    legalBase:'ม.18/4',
    status:'IN_SUPPORT_SUB_72',
    procType:'7.2',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'ประชาชนในพื้นที่ (ผู้ร้องเรียน)',
    accused:[ { no:1, name:'นายไพศาล ขุดลอกดี', pos:'นายช่างชลประทานชำนาญงาน', idcard:'3-2001-0xxxx-xx-x', agency:'โครงการชลประทานแห่งหนึ่ง' } ],
    allegation:'ร่วมกับผู้รับเหมาเบิกจ่ายค่าขุดลอกคลองเกินปริมาณงานจริง ความเห็นในสายบังคับบัญชาไม่ตรงกัน จึงเสนอคณะอนุกรรมการสนับสนุนเลขาธิการฯ พิจารณา',
    receivedDate:'2569-06-05', deadline60:'2569-08-04', deadline2y:'2571-06-05', prescription:'2572-08-14',
    docRef:'ปป 0021/0742 ลงวันที่ 5 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:true, complex72:true, dupWarning:false,
    slaDays:5, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1177/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่กรมสรรพากรแห่งหนึ่ง เรียกรับสินบนก่อนคดีขาดอายุความ',
    legalBase:'ม.18/4',
    status:'PENDING_CHAIRMAN_URGENT_72',
    procType:'7.2',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'ผู้ประกอบการ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายสมพงษ์ สรรพากรดี', pos:'นักตรวจสอบภาษีชำนาญการ', idcard:'3-2101-0xxxx-xx-x', agency:'สนง.สรรพากรพื้นที่' } ],
    allegation:'เรียกรับเงินจากผู้ประกอบการเพื่อแลกกับการลดยอดประเมินภาษี คดีใกล้ครบกำหนดอายุความ เห็นควรเสนอขอวาระด่วน',
    receivedDate:'2569-06-12', deadline60:'2569-08-11', deadline2y:'2569-09-20', prescription:'2569-09-20',
    docRef:'ปป 0021/0760 ลงวันที่ 12 มิถุนายน 2569',
    urgent:false, urgent72:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 25 วัน เห็นควรเสนอบรรจุวาระด่วน',
    complex:false, complex72:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1210/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่กรมทางหลวงชนบทแห่งหนึ่ง ทุจริตงานก่อสร้างสะพาน',
    legalBase:'ม.18/4',
    status:'PENDING_CHAIRMAN_URGENT_72',
    procType:'7.2',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'ผู้รับเหมารายอื่น (ผู้ร้อง)',
    accused:[ { no:1, name:'นายบุญเลิศ สะพานดี', pos:'ผู้อำนวยการแขวงทางหลวงชนบท', idcard:'3-2201-0xxxx-xx-x', agency:'แขวงทางหลวงชนบทแห่งหนึ่ง' } ],
    allegation:'กำหนดคุณสมบัติผู้เสนอราคางานก่อสร้างสะพานเพื่อเอื้อประโยชน์ผู้รับเหมารายหนึ่ง คดีใกล้ครบกำหนดอายุความ',
    receivedDate:'2569-06-15', deadline60:'2569-08-14', deadline2y:'2569-09-25', prescription:'2569-09-25',
    docRef:'ปป 0021/0771 ลงวันที่ 15 มิถุนายน 2569',
    urgent:false, urgent72:true, urgentReason:'คดีใกล้ครบกำหนดอายุความภายใน 30 วัน',
    complex:false, complex72:false, dupWarning:false,
    slaDays:1, slaLimit:15, subCommittee:null,
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1233/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่องค์การบริหารส่วนจังหวัดแห่งหนึ่ง ทุจริตจัดซื้อรถบรรทุกขยะ',
    legalBase:'ม.18/4',
    status:'IN_SCREENING_72',
    procType:'7.2',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'สมาชิกสภาองค์การบริหารส่วนจังหวัด (ผู้ร้อง)',
    accused:[ { no:1, name:'นายวิเชียร ขยะดี', pos:'หัวหน้าฝ่ายพัสดุ', idcard:'3-2301-0xxxx-xx-x', agency:'องค์การบริหารส่วนจังหวัดแห่งหนึ่ง' } ],
    allegation:'จัดซื้อรถบรรทุกขยะราคาสูงกว่าราคากลางอย่างมีนัยสำคัญ อยู่ระหว่างการพิจารณาของคณะอนุกรรมการกลั่นกรองฯ',
    receivedDate:'2569-06-20', deadline60:'2569-08-19', deadline2y:'2571-06-20', prescription:'2572-09-01',
    docRef:'ปป 0021/0790 ลงวันที่ 20 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:'คณะที่ 5',
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1366/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่กรมประมงแห่งหนึ่ง ออกใบอนุญาตประมงโดยมิชอบ',
    legalBase:'ม.18/4',
    status:'PENDING_INVITE_72',
    procType:'7.2',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'สมาคมประมงพื้นบ้าน (ผู้ร้อง)',
    accused:[ { no:1, name:'นายประมวล ประมงดี', pos:'ประมงอำเภอ', idcard:'3-2401-0xxxx-xx-x', agency:'สนง.ประมงจังหวัด' } ],
    allegation:'ออกใบอนุญาตทำการประมงในเขตอนุรักษ์โดยมิชอบให้กับพวกพ้อง กลั่นกรองแล้วเสร็จ รอจัดทำหนังสือเชิญประชุม',
    receivedDate:'2569-06-28', deadline60:'2569-08-27', deadline2y:'2571-06-28', prescription:'2572-10-11',
    docRef:'ปป 0021/0815 ลงวันที่ 28 มิถุนายน 2569',
    urgent:false, urgent72:false, complex:false, complex72:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'คณะที่ 6',
    meetingNo:null, agendaNo:null,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1299/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่การไฟฟ้าส่วนภูมิภาคแห่งหนึ่ง ทุจริตค่าติดตั้งมิเตอร์ไฟฟ้า',
    legalBase:'ม.18/4',
    status:'RESOLVED_PENDING_72',
    procType:'7.2',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'ผู้ใช้ไฟฟ้า (ผู้ร้อง)',
    accused:[ { no:1, name:'นายจตุพร มิเตอร์ดี', pos:'ช่างไฟฟ้าอาวุโส', idcard:'3-2501-0xxxx-xx-x', agency:'การไฟฟ้าส่วนภูมิภาคแห่งหนึ่ง' } ],
    allegation:'เรียกรับเงินค่าติดตั้งมิเตอร์ไฟฟ้านอกเหนือจากค่าธรรมเนียมทางราชการ ที่ประชุมมีมติแล้ว อยู่ระหว่างจัดทำรายงานวินิจฉัยชี้มูล',
    receivedDate:'2569-05-20', deadline60:'2569-07-19', deadline2y:'2571-05-20', prescription:'2572-07-30',
    docRef:'ปป 0021/0688 ลงวันที่ 20 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:1, slaLimit:15, subCommittee:'คณะที่ 2',
    meetingNo:'36/2569', agendaNo:'5.2', meetingDate:'2569-08-05',
    quorumOk72:true,
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1311/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่กรมพัฒนาที่ดินแห่งหนึ่ง ทุจริตแจกจ่ายปุ๋ยอินทรีย์',
    legalBase:'ม.18/4',
    status:'PENDING_SIGN_RULING_72',
    procType:'7.2',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'เกษตรกรในพื้นที่ (ผู้ร้อง)',
    accused:[ { no:1, name:'นางสาวรัตนา ปุ๋ยดี', pos:'นักวิชาการเกษตรชำนาญการ', idcard:'3-2601-0xxxx-xx-x', agency:'สนง.พัฒนาที่ดินจังหวัด' } ],
    allegation:'แจกจ่ายปุ๋ยอินทรีย์ไม่ครบตามจำนวนที่ได้รับงบประมาณ และนำส่วนที่เหลือไปจำหน่ายเป็นประโยชน์ส่วนตัว ร่างรายงานวินิจฉัยชี้มูลเสร็จแล้ว รอประธานฯ ลงนาม',
    receivedDate:'2569-05-10', deadline60:'2569-07-09', deadline2y:'2571-05-10', prescription:'2572-06-18',
    docRef:'ปป 0021/0655 ลงวันที่ 10 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'คณะที่ 1',
    meetingNo:'35/2569', agendaNo:'5.3', meetingDate:'2569-07-22',
    quorumOk72:true, resolution72:'GUILTY_72',
    docType:'RULING', signPhase:'WAIT'
  },
  {
    id:'1322/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่สำนักงานสาธารณสุขจังหวัดแห่งหนึ่ง (ข้อกล่าวหาไม่มีมูล)',
    legalBase:'ม.18/4',
    status:'PENDING_AREA_NOTICE_72',
    procType:'7.2',
    owner:'นายสมชาย ใจซื่อ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 1',
    complainant:'บัตรสนเท่ห์ (ความปรากฏต่อสำนักงาน)',
    accused:[ { no:1, name:'นายเกรียงศักดิ์ สาธารณสุขดี', pos:'นักวิชาการสาธารณสุขชำนาญการ', idcard:'3-2701-0xxxx-xx-x', agency:'สนง.สาธารณสุขจังหวัด' } ],
    allegation:'ถูกกล่าวหาเบิกจ่ายค่าตอบแทนโดยมิชอบ ไต่สวนแล้วพยานหลักฐานไม่พอรับฟัง คณะกรรมการ ป.ป.ท. มีมติว่าข้อกล่าวหาไม่มีมูล รอพื้นที่บันทึกรับมติและแจ้งผลผู้ถูกกล่าวหา',
    receivedDate:'2569-04-18', deadline60:'2569-06-17', deadline2y:'2571-04-18', prescription:'2572-05-02',
    docRef:'ปป 0020/0590 ลงวันที่ 18 เมษายน 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:1, slaLimit:15, subCommittee:'คณะที่ 3',
    meetingNo:'34/2569', agendaNo:'5.5', meetingDate:'2569-07-08',
    quorumOk72:true, resolution72:'NO_MERIT_72',
    docType:'RULING', signPhase:'COMPLETE'
  },
  {
    id:'1344/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่กรมบัญชีกลางแห่งหนึ่ง (นอกอำนาจหน้าที่ ป.ป.ท.)',
    legalBase:'ม.19(ข)(1)',
    status:'DISPATCHING_NACC_72',
    procType:'7.2',
    owner:'นายฉัตรชัย ตรวจการ', ownerOrg:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต 2',
    complainant:'สำนักงาน ป.ป.ช. (ส่งเรื่องมอบหมาย)',
    accused:[ { no:1, name:'นายอมร บัญชีดี', pos:'ผู้อำนวยการกองการเงิน', idcard:'3-2801-0xxxx-xx-x', agency:'กรมบัญชีกลาง' } ],
    allegation:'ถูกกล่าวหาทุจริตเบิกจ่ายงบประมาณระดับกรม คณะกรรมการ ป.ป.ท. พิจารณาแล้วเห็นว่าอยู่นอกอำนาจหน้าที่ตาม ม.19(ข)(1) มีมติส่งเรื่องให้ ป.ป.ช. รอส่งมอบสำนวน',
    receivedDate:'2569-04-25', deadline60:'2569-06-24', deadline2y:'2571-04-25', prescription:'2572-08-19',
    docRef:'ปป 0021/0602 ลงวันที่ 25 เมษายน 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'คณะที่ 4',
    meetingNo:'34/2569', agendaNo:'5.6', meetingDate:'2569-07-08',
    quorumOk72:true, resolution72:'FORWARD_NACC',
    docType:'RULING', signPhase:'COMPLETE'
  },
  {
    id:'1355/2566',
    subject:'รายงานผลการไต่สวนเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่กรมทรัพยากรน้ำแห่งหนึ่ง ทุจริตโครงการขุดเจาะบ่อบาดาล',
    legalBase:'ม.18/4',
    status:'PENDING_DISPATCH_GUILTY_72',
    procType:'7.2',
    owner:'นางสาวปรียา ตั้งมั่น', ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'ประชาชนในพื้นที่ (ผู้ร้อง)',
    accused:[ { no:1, name:'นายสุเทพ บาดาลดี', pos:'วิศวกรทรัพยากรน้ำชำนาญการ', idcard:'3-2901-0xxxx-xx-x', agency:'สนง.ทรัพยากรน้ำภาค' } ],
    allegation:'ร่วมกับผู้รับเหมาเบิกจ่ายค่าขุดเจาะบ่อบาดาลเกินจำนวนบ่อที่ขุดจริง คณะกรรมการ ป.ป.ท. มีมติชี้มูลความผิดแล้ว รอส่งเรื่องดำเนินคดีทั้งสายอาญาและสายวินัย',
    receivedDate:'2569-04-05', deadline60:'2569-06-04', deadline2y:'2571-04-05', prescription:'2572-04-22',
    docRef:'ปป 0021/0570 ลงวันที่ 5 เมษายน 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:'คณะที่ 7',
    meetingNo:'33/2569', agendaNo:'5.4', meetingDate:'2569-06-24',
    quorumOk72:true, resolution72:'GUILTY_72',
    docType:'RULING', signPhase:'COMPLETE'
  },
  {
    id:'1150/2566',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีกล่าวหาเจ้าหน้าที่จัดซื้อจัดจ้างพัสดุครุภัณฑ์คอมพิวเตอร์โดยมิชอบ',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายสมชาย ใจซื่อ (นิติกรชำนาญการ)',
    ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 1',
    complainant:'บัตรสนเท่ห์/เบาะแสภายในสำนักงาน (ผู้ร้อง)',
    accused:[
      { no:1, name:'นายเกรียงไกร สุขเกษม', pos:'หัวหน้าเจ้าหน้าที่พัสดุ', idcard:'3-1002-0xxxx-xx-x', agency:'สำนักงาน ป.ป.ท.' },
      { no:2, name:'นางรัตนา ชื่นใจ', pos:'เจ้าพนักงานพัสดุชำนาญงาน', idcard:'3-1005-0xxxx-xx-x', agency:'สำนักงาน ป.ป.ท.' }
    ],
    allegation:'ร่วมกันจัดทำเอกสารจัดซื้อจัดจ้างพัสดุครุภัณฑ์คอมพิวเตอร์อันเป็นเท็จ เอื้อประโยชน์ให้แก่ผู้เสนอราคารายหนึ่ง และตรวจรับพัสดุทั้งที่อุปกรณ์ไม่ครบถ้วนตามสัญญา',
    receivedDate:'2569-05-10', deadline60:'2569-07-09', deadline2y:'2571-05-10', prescription:'2573-05-10',
    docRef:'ปป 0021/0722 ลงวันที่ 10 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:'คณะที่ 2',
    docType:'RULING', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'ตรวจสอบสำนวนไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูลแล้วเห็นชอบตามเสนอ', date:'2569-05-12' },
      { roleId:'director', type:'ACCEPT', note:'พิจารณาแล้วเห็นชอบตามรายงานการไต่สวนเพื่อวินิจฉัยชี้มูล เสนอรองเลขาธิการฯ', date:'2569-05-14' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบตามเสนอ เสนอเลขาธิการคณะกรรมการ ป.ป.ท. เพื่อโปรดพิจารณา', date:'2569-05-15' }
    ]
  },
  {
    id:'9407/2569',
    subject:'ขอความเห็นชอบร่างระเบียบคณะกรรมการ ป.ป.ท. ว่าด้วยการคุ้มครองพยานในคดีทุจริตในภาครัฐ พ.ศ. .... (กิจกรรม 7.3)',
    legalBase:'ระเบียบฯ',
    status:'PENDING_SECGEN',
    procType:'7.3',
    generalType:'POLICY_INQUIRY_73',
    owner:'กลุ่มงานนโยบายและยุทธศาสตร์',
    ownerOrg:'กองกฎหมายและระเบียบ',
    complainant:'-',
    accused:[],
    allegation:'เนื่องด้วยระเบียบฉบับเดิมบังคับใช้มาเป็นเวลานาน จึงเห็นควรปรับปรุงหลักเกณฑ์การคุ้มครองพยานให้สอดคล้องกับมาตรฐานสากลและเพิ่มประสิทธิภาพการปฏิบัติงาน จึงเสนอเพื่อโปรดพิจารณาให้ความเห็นชอบ',
    receivedDate:'2569-05-18', deadline60:'2569-07-17', deadline2y:'2571-05-18', prescription:'-',
    docRef:'กจ 0001/0107 ลงวันที่ 18 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:5, subCommittee:'-',
    docType:'GENERAL', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'ตรวจสอบร่างระเบียบและความจำเป็นแล้ว เห็นชอบตามเสนอ', date:'2569-05-19' },
      { roleId:'director', type:'ACCEPT', note:'พิจารณาแล้วเห็นชอบ เสนอรองเลขาธิการฯ พิจารณา', date:'2569-05-20' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบ เสนอเลขาธิการคณะกรรมการ ป.ป.ท. ลงนามเสนอประธานฯ บรรจุวาระต่อไป', date:'2569-05-21' }
    ]
  },
  {
    id:'1151/2566',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีกล่าวหาเจ้าหน้าที่โรงพยาบาลศูนย์ทุจริตจัดซื้อเวชภัณฑ์และอุปกรณ์ทางการแพทย์',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายวรพล ตรวจสอบ (เจ้าพนักงานป้องกันการทุจริตชำนาญการ)',
    ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'บุคลากรทางการแพทย์ภายในโรงพยาบาล (ผู้ร้อง)',
    accused:[
      { no:1, name:'นายแพทย์ชานนท์ สุขภาพดี', pos:'ผู้อำนวยการโรงพยาบาลศูนย์', idcard:'3-1004-0xxxx-xx-x', agency:'โรงพยาบาลศูนย์ประจำจังหวัด' },
      { no:2, name:'นางสาวกานดา สมบูรณ์ทรัพย์', pos:'หัวหน้าฝ่ายการเงินและพัสดุ', idcard:'3-1006-0xxxx-xx-x', agency:'โรงพยาบาลศูนย์ประจำจังหวัด' }
    ],
    allegation:'ร่วมกันจัดซื้อเวชภัณฑ์และอุปกรณ์ทางการแพทย์ราคาสูงเกินจริงโดยไม่ผ่านกระบวนการประกวดราคาอิเล็กทรอนิกส์ (e-Bidding) สร้างความเสียหายแก่ราชการกว่า 8 ล้านบาท',
    receivedDate:'2569-05-11', deadline60:'2569-07-10', deadline2y:'2571-05-11', prescription:'2573-05-11',
    docRef:'ปป 0021/0735 ลงวันที่ 11 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'คณะที่ 3',
    docType:'RULING', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'ตรวจสอบสำนวนไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูลแล้วเห็นชอบตามเสนอ', date:'2569-05-13' },
      { roleId:'director', type:'ACCEPT', note:'พิจารณาแล้วเห็นชอบตามรายงานการไต่สวนเพื่อวินิจฉัยชี้มูล เสนอรองเลขาธิการฯ', date:'2569-05-15' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบตามเสนอ เสนอเลขาธิการคณะกรรมการ ป.ป.ท. เพื่อโปรดพิจารณา', date:'2569-05-16' }
    ]
  },
  {
    id:'1152/2566',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีกล่าวหานายช่างชลประทานเรียกรับผลประโยชน์โครงการก่อสร้างแก้มลิง (เร่งด่วน)',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นางสาวปรียา ตั้งมั่น (นักสืบสวนสอบสวนชำนาญการ)',
    ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 3',
    complainant:'ผู้ประกอบการรับเหมาก่อสร้าง (ผู้ร้อง)',
    accused:[
      { no:1, name:'นายชวลิต ชลมารค', pos:'วิศวกรชลประทานชำนาญการพิเศษ', idcard:'3-1008-0xxxx-xx-x', agency:'สำนักงานชลประทานที่ 9' }
    ],
    allegation:'เรียกรับเงินสินบนร้อยละ 5 จากผู้รับเหมาเพื่อแลกกับการลงนามตรวจรับงานงวดสุดท้าย โครงการใกล้ครบกำหนดอายุความทางอาญา จึงขอเสนอเป็นวาระเร่งด่วน',
    receivedDate:'2569-05-12', deadline60:'2569-07-11', deadline2y:'2571-05-12', prescription:'2569-09-30',
    docRef:'ปป 0021/0740 ลงวันที่ 12 พฤษภาคม 2569',
    urgent:true, urgent72:true, complex:false, dupWarning:false,
    slaDays:1, slaLimit:15, subCommittee:'คณะที่ 5',
    docType:'RULING', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'เห็นชอบตามเสนอ เป็นกรณีเร่งด่วนเนื่องจากใกล้ขาดอายุความ', date:'2569-05-13' },
      { roleId:'director', type:'ACCEPT', note:'เห็นชอบตามเสนอ เสนอเป็นวาระด่วนเพื่อป้องกันความเสียหายต่อคดี', date:'2569-05-14' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบเสนอเลขาธิการฯ พิจารณาเป็นกรณีเร่งด่วน', date:'2569-05-15' }
    ]
  },
  {
    id:'1153/2566',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีทุจริตโครงการจัดสรรงบประมาณอุดหนุน อปท. เครือข่ายข้ามเขตจังหวัด (เรื่องซับซ้อน)',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายสมชาย ใจซื่อ (นิติกรชำนาญการ)',
    ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 1',
    complainant:'สำนักงานการตรวจเงินแผ่นดิน (สตง.) (ผู้ร้อง)',
    accused:[
      { no:1, name:'นายธนพล เจริญการ', pos:'ผู้อำนวยการกองคลัง อบจ.', idcard:'3-1011-0xxxx-xx-x', agency:'องค์การบริหารส่วนจังหวัด' },
      { no:2, name:'นายกิตติ มุ่งเจริญ', pos:'นายกเทศมนตรีตำบล', idcard:'3-1014-0xxxx-xx-x', agency:'เทศบาลตำบลแห่งหนึ่ง' },
      { no:3, name:'นางมยุรา มีทรัพย์', pos:'ผู้จัดการห้างหุ้นส่วนจำกัด', idcard:'3-1017-0xxxx-xx-x', agency:'หจก. รับเหมาคู่สัญญา' }
    ],
    allegation:'ร่วมกันทุจริตจัดสรรเงินอุดหนุนเฉพาะกิจและฮั้วประมูลข้ามเขตจังหวัด มีเส้นทางการเงินเชื่อมโยงหลายบัญชี เข้าข่ายคดียุ่งยากซับซ้อนตามหลักเกณฑ์ G1',
    receivedDate:'2569-05-14', deadline60:'2569-07-13', deadline2y:'2571-05-14', prescription:'2574-05-14',
    docRef:'ปป 0021/0755 ลงวันที่ 14 พฤษภาคม 2569',
    urgent:false, complex:true, complex72:true, dupWarning:false,
    slaDays:3, slaLimit:15, subCommittee:'คณะที่ 1',
    docType:'RULING', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'ตรวจสอบแล้วมีพยานหลักฐานเชื่อมโยงซับซ้อน เห็นชอบตามเสนอ', date:'2569-05-16' },
      { roleId:'director', type:'ACCEPT', note:'เห็นชอบตามเสนอ เสนอเลขาธิการฯ พิจารณาส่งอนุสนับสนุนฯ ตรวจสอบ', date:'2569-05-17' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบ เป็นเรื่องซับซ้อนทางเส้นทางการเงิน เสนอเลขาธิการฯ โปรดพิจารณา', date:'2569-05-18' }
    ]
  },
  {
    id:'1154/2566',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีเจ้าพนักงานที่ดินออกหนังสือรับรองการทำประโยชน์ (น.ส. 3 ก.) ทับซ้อนแนวเขตป่าสงวน',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_SECGEN_72',
    procType:'7.2',
    owner:'นายอภิสิทธิ์ สุจริตกร (นิติกรปฏิบัติการ)',
    ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 4',
    complainant:'กรมป่าไม้ (ผู้ร้อง)',
    accused:[
      { no:1, name:'นายชลิต แผ่นดินทอง', pos:'เจ้าพนักงานที่ดินจังหวัด สาขา', idcard:'3-1022-0xxxx-xx-x', agency:'สำนักงานที่ดินจังหวัด' },
      { no:2, name:'นายวีระ ช่างรังวัด', pos:'นายช่างรังวัดอาวุโส', idcard:'3-1025-0xxxx-xx-x', agency:'สำนักงานที่ดินจังหวัด' }
    ],
    allegation:'ร่วมกันออก น.ส. 3 ก. โดยอาศัยหลักฐาน ส.ค. 1 บิน ทับซ้อนเขตป่าสงวนแห่งชาติเนื้อที่ 120 ไร่ ความเห็นในสายอนุมัติมีความเห็นต่างเรื่องเจตนาของเจ้าพนักงาน',
    receivedDate:'2569-05-15', deadline60:'2569-07-14', deadline2y:'2571-05-15', prescription:'2573-08-20',
    docRef:'ปป 0021/0762 ลงวันที่ 15 พฤษภาคม 2569',
    urgent:false, complex:true, complex72:true, dupWarning:false,
    slaDays:4, slaLimit:15, subCommittee:'คณะที่ 6',
    docType:'RULING', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'พยานหลักฐานเบื้องต้นรับฟังได้ว่ามีเจตนาทุจริต เห็นชอบชี้มูล', date:'2569-05-17' },
      { roleId:'director', type:'MORE', note:'เห็นว่าพยานหลักฐานภาพถ่ายทางอากาศยังไม่ชัดเจน อาจเป็นความประมาทเลินเล่อ', date:'2569-05-19' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นพ้องกับหัวหน้ากลุ่มงานว่ามีมูลความผิดทางอาญาชัดเจน จึงเสนอเลขาธิการฯ วินิจฉัย', date:'2569-05-20' }
    ]
  },
  {
    id:'1155/2566',
    subject:'รายงานการไต่สวนข้อเท็จจริงเพื่อวินิจฉัยชี้มูล กรณีเจ้าหน้าที่ศูนย์พัฒนาฝีมือแรงงานทุจริตเบิกจ่ายเงินเบี้ยเลี้ยงโครงการฝึกอบรมอาชีพ',
    legalBase:'ม.24 วรรคท้าย',
    status:'PENDING_CASE_ADMIN_SCREEN_72', /* 18/12/2569: เดิม PENDING_CHAIRMAN_72 (ขั้นประธานฯ ซ้อนหลัง 2.1 ไม่มีใน flow) */
    procType:'7.2',
    owner:'นางสาวปรียา ตั้งมั่น (นักสืบสวนสอบสวนชำนาญการ)',
    ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 2',
    complainant:'ประชาชนผู้เข้ารับการอบรม (ผู้ร้อง)',
    accused:[
      { no:1, name:'นายประสิทธิ์ ฝึกดี', pos:'ผู้อำนวยการศูนย์พัฒนาฝีมือแรงงาน', idcard:'3-1031-0xxxx-xx-x', agency:'ศูนย์พัฒนาฝีมือแรงงานจังหวัด' }
    ],
    allegation:'จัดทำรายชื่อผู้เข้ารับการอบรมอันเป็นเท็จเพื่อเบิกจ่ายเงินเบี้ยเลี้ยงและค่าอาหารว่างโครงการฝึกอบรมอาชีพ เสียหายแก่ราชการ 450,000 บาท',
    receivedDate:'2569-05-16', deadline60:'2569-07-15', deadline2y:'2571-05-16', prescription:'2574-01-10',
    docRef:'ปป 0021/0770 ลงวันที่ 16 พฤษภาคม 2569',
    urgent:false, complex:false, complex72:false, urgent72:false, dupWarning:false,
    slaDays:2, slaLimit:15, subCommittee:'',
    docType:'RULING', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'ตรวจสอบหลักฐานการเบิกจ่ายเปรียบเทียบกับพยานบุคคลแล้วมีมูลตามข้อกล่าวหา', date:'2569-05-18' },
      { roleId:'director', type:'ACCEPT', note:'เห็นชอบตามรายงานการไต่สวนเพื่อวินิจฉัยชี้มูล เสนอรองเลขาธิการฯ', date:'2569-05-20' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบตามเสนอ เสนอเลขาธิการคณะกรรมการ ป.ป.ท. เพื่อโปรดพิจารณา', date:'2569-05-21' }
    ]
  },
  {
    id:'9408/2569',
    subject:'ขอความเห็นชอบแต่งตั้งคณะอนุกรรมการเฉพาะกิจเพื่อตรวจสอบคดีทุจริตการเงินและบัญชีทรัพย์สินภาครัฐ (กิจกรรม 7.3)',
    legalBase:'ระเบียบฯ',
    status:'PENDING_SECGEN',
    procType:'7.3',
    generalType:'APPOINT_SUBCOMMITTEE',
    owner:'กลุ่มงานกิจการคณะกรรมการ',
    ownerOrg:'กองบริหารคดี',
    complainant:'-',
    accused:[],
    allegation:'เนื่องด้วยมีคดีที่มีความซับซ้อนด้านธุรกรรมทางการเงินและเทคโนโลยีดิจิทัลเพิ่มขึ้น จึงจำเป็นต้องแต่งตั้งคณะอนุกรรมการผู้เชี่ยวชาญเฉพาะด้านขึ้นปฏิบัติหน้าที่ตามระเบียบฯ จึงเสนอเพื่อโปรดพิจารณาแต่งตั้ง',
    receivedDate:'2569-05-19', deadline60:'2569-07-18', deadline2y:'2571-05-19', prescription:'-',
    docRef:'กจ 0001/0108 ลงวันที่ 19 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:1, slaLimit:5, subCommittee:'-',
    docType:'GENERAL', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'ตรวจสอบคุณสมบัติและอำนาจหน้าที่ของคณะอนุกรรมการแล้วถูกต้อง เห็นชอบตามเสนอ', date:'2569-05-20' },
      { roleId:'director', type:'ACCEPT', note:'เห็นชอบตามเสนอ เสนอรองเลขาธิการฯ พิจารณา', date:'2569-05-21' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบ เสนอเลขาธิการคณะกรรมการ ป.ป.ท. ลงนามเสนอประธานฯ บรรจุวาระต่อไป', date:'2569-05-22' }
    ]
  },
  {
    id:'9409/2569',
    subject:'ขออนุมัติมาตรการคุ้มครองพยานบุคคลและครอบครัวในคดีทุจริตจัดซื้อจัดจ้างโครงการก่อสร้างขนาดใหญ่ ตามมาตรา ๕๔ (กิจกรรม 7.3)',
    legalBase:'ระเบียบฯ',
    status:'PENDING_SECGEN',
    procType:'7.3',
    generalType:'WITNESS_PROTECTION',
    owner:'กลุ่มงานคุ้มครองพยานและสิทธิประโยชน์',
    ownerOrg:'กองปราบปรามการทุจริตในภาครัฐ 1',
    complainant:'-',
    accused:[],
    allegation:'พยานบุคคลสำคัญถูกข่มขู่คุกคามสวัสดิภาพและความปลอดภัยจากการให้ถ้อยคำในคดีจัดซื้อจัดจ้าง เข้าเกณฑ์ตามมาตรา ๕๔ แห่ง พ.ร.บ. มาตรการของฝ่ายบริหารฯ จึงเสนอขออนุมัติมาตรการคุ้มครองความปลอดภัยขั้นพิเศษ',
    receivedDate:'2569-05-20', deadline60:'2569-07-19', deadline2y:'2571-05-20', prescription:'-',
    docRef:'กจ 0001/0109 ลงวันที่ 20 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:1, slaLimit:5, subCommittee:'-',
    docType:'GENERAL', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'ประเมินระดับความเสี่ยงของพยานแล้วอยู่ในระดับสูง เห็นควรอนุมัติมาตรการคุ้มครองด่วน', date:'2569-05-21' },
      { roleId:'director', type:'ACCEPT', note:'เห็นชอบตามเสนอ เป็นเรื่องความปลอดภัยในชีวิตของพยาน เสนอรองเลขาธิการฯ', date:'2569-05-22' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบ เสนอเลขาธิการคณะกรรมการ ป.ป.ท. โปรดพิจารณาลงนามเสนอประธานฯ บรรจุวาระด่วน', date:'2569-05-23' }
    ]
  },
  {
    id:'9410/2569',
    subject:'รายงานพิจารณาทบทวนมติกรณีพนักงานอัยการมีคำสั่งเด็ดขาดไม่ฟ้องคดีอาญาตามมาตรา ๓๓ (กิจกรรม 7.3)',
    legalBase:'ม.33',
    status:'PENDING_SECGEN',
    procType:'7.3',
    generalType:'PROSECUTOR_NO_INDICT',
    owner:'กลุ่มงานประสานคดีและคดีในศาล',
    ownerOrg:'กองกฎหมายและระเบียบ',
    complainant:'-',
    accused:[],
    allegation:'พนักงานอัยการมีคำสั่งเด็ดขาดไม่ฟ้องผู้ถูกกล่าวหาในคดีทุจริตจัดซื้อที่ดิน สปสช. คณะทำงานได้พิจารณาข้อกฎหมายแล้วเห็นควรเสนอคณะกรรมการ ป.ป.ท. พิจารณาว่าจะฟ้องคดีเองหรือไม่ตามมาตรา ๓๓',
    receivedDate:'2569-05-21', deadline60:'2569-07-20', deadline2y:'2571-05-21', prescription:'-',
    docRef:'กจ 0001/0110 ลงวันที่ 21 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:5, subCommittee:'-',
    docType:'GENERAL', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'วิเคราะห์เหตุผลของพนักงานอัยการและข้อเท็จจริงในสำนวนแล้ว เห็นควรเสนอคณะกรรมการ ป.ป.ท.', date:'2569-05-22' },
      { roleId:'director', type:'ACCEPT', note:'เห็นชอบตามรายงานการทบทวนมติ เสนอรองเลขาธิการฯ พิจารณา', date:'2569-05-23' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบ เสนอเลขาธิการคณะกรรมการ ป.ป.ท. ลงนามเพื่อเสนอประธานฯ บรรจุวาระ', date:'2569-05-24' }
    ]
  },
  {
    id:'9425/2569',
    subject:'รายงานติดตามผลและทบทวนมติการลงโทษทางวินัยตามคำวินิจฉัยอุทธรณ์ของ ก.พ.ค. ตามมาตรา ๔๓ (กิจกรรม 7.3)',
    legalBase:'ระเบียบฯ',
    status:'PENDING_SECGEN',
    procType:'7.3',
    generalType:'DISCIPLINE_REVIEW_M43',
    owner:'กลุ่มงานติดตามผลการปฏิบัติตามมติ',
    ownerOrg:'กองบริหารคดี',
    complainant:'-',
    accused:[],
    allegation:'คณะกรรมการพิทักษ์ระบบคุณธรรม (ก.พ.ค.) มีคำวินิจฉัยอุทธรณ์ลดโทษทางวินัยข้าราชการที่ถูกชี้มูล จึงรายงานเพื่อคณะกรรมการ ป.ป.ท. ทราบและพิจารณาดำเนินการตามมาตรา ๔๓',
    receivedDate:'2569-05-22', deadline60:'2569-07-21', deadline2y:'2571-05-22', prescription:'-',
    docRef:'กจ 0001/0111 ลงวันที่ 22 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:2, slaLimit:5, subCommittee:'-',
    docType:'GENERAL', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'สรุปคำวินิจฉัยของ ก.พ.ค. เปรียบเทียบกับมติเดิมของคณะกรรมการ ป.ป.ท. แล้วถูกต้อง', date:'2569-05-23' },
      { roleId:'director', type:'ACCEPT', note:'เห็นชอบตามสรุปรายงาน เสนอรองเลขาธิการฯ พิจารณา', date:'2569-05-24' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบ เสนอเลขาธิการคณะกรรมการ ป.ป.ท. โปรดพิจารณาลงนามเสนอประธานฯ บรรจุวาระ', date:'2569-05-25' }
    ]
  },
  {
    id:'9426/2569',
    subject:'ข้อหารือเชิงนโยบายและแนวทางปฏิบัติเกี่ยวกับการประสานส่งต่อสำนวนคดีกับสำนักงาน ป.ป.ช. (กิจกรรม 7.3)',
    legalBase:'นโยบาย',
    status:'PENDING_SECGEN',
    procType:'7.3',
    generalType:'POLICY_INQUIRY_73',
    owner:'กลุ่มงานนโยบายและยุทธศาสตร์',
    ownerOrg:'กองกฎหมายและระเบียบ',
    complainant:'-',
    accused:[],
    allegation:'เพื่อกำหนดแนวทางปฏิบัติที่เป็นเอกภาพและรวดเร็วในการส่งต่อสำนวนคดีที่เกี่ยวเนื่องกับผู้ดำรงตำแหน่งระดับสูงให้แก่ ป.ป.ช. จึงจัดทำร่างแนวทางปฏิบัติเสนอคณะกรรมการ ป.ป.ท. พิจารณาให้ความเห็นชอบ',
    receivedDate:'2569-05-23', deadline60:'2569-07-22', deadline2y:'2571-05-23', prescription:'-',
    docRef:'กจ 0001/0112 ลงวันที่ 23 พฤษภาคม 2569',
    urgent:false, complex:false, dupWarning:false,
    slaDays:1, slaLimit:5, subCommittee:'-',
    docType:'GENERAL', signPhase:'IN_PROGRESS',
    chainOpinions:[
      { roleId:'section_head', type:'ACCEPT', note:'ตรวจสอบความสอดคล้องกับ พ.ร.บ. ประกอบรัฐธรรมนูญฯ แล้ว เห็นชอบตามเสนอ', date:'2569-05-24' },
      { roleId:'director', type:'ACCEPT', note:'เห็นชอบตามร่างแนวทางปฏิบัติ เสนอรองเลขาธิการฯ พิจารณา', date:'2569-05-25' },
      { roleId:'deputy', type:'ACCEPT', note:'เห็นชอบ เสนอเลขาธิการคณะกรรมการ ป.ป.ท. โปรดพิจารณาลงนามเสนอประธานฯ บรรจุวาระ', date:'2569-05-26' }
    ]
  }
];

/* ---------- ที่มาของสำนวน: ความเห็นตามลำดับชั้น (owner→section_head→director→deputy→secgen) ----------
   สร้างจากสถานะปัจจุบันของแต่ละสำนวนแบบเดียวกันทุกสำนวน แทนข้อมูลเดิมที่บางสำนวนมีบันทึกไว้
   บางสำนวนไม่มี — เลขาธิการฯ มีหน้าที่เพียงลงนามให้ความเห็นเมื่อถึงชั้นนี้ จึงใช้ ACCEPT เสมอ */
const CHAIN_ROLE_ORDER = ['owner', 'section_head', 'director', 'deputy', 'secgen'];
const CHAIN_ROLE_NOTE = {
  owner:        'พิจารณาสำนวนแล้วเห็นว่าเข้าหลักเกณฑ์รับไว้ดำเนินการ เห็นควรเสนอตามลำดับชั้น',
  section_head: 'ตรวจสอบสำนวนแล้วเห็นพ้องกับผู้รับผิดชอบสำนวน เห็นควรเสนอผู้บังคับบัญชาลำดับถัดไป',
  director:     'พิจารณาแล้วเห็นชอบตามที่เสนอ เห็นควรเสนอลำดับชั้นถัดไป',
  deputy:       'ตรวจสอบสำนวนแล้วเห็นชอบตามที่เสนอ เห็นควรนำเสนอเลขาธิการฯ พิจารณา',
  secgen:       'เห็นชอบตามที่เสนอ ลงนามและเสนอขั้นตอนถัดไปตามลำดับ'
};
const CHAIN_STEP_OFFSET_DAYS = [10, 16, 23, 30, 45];

function addDaysToDateStr(dateStr, days) {
  if (!dateStr) return '';
  const parts = String(dateStr).split('-');
  let yr = parseInt(parts[0], 10);
  const isBuddhist = yr > 2400;
  if (isBuddhist) yr -= 543;
  const d = new Date(yr, parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  d.setDate(d.getDate() + days);
  const outYr = isBuddhist ? d.getFullYear() + 543 : d.getFullYear();
  return `${outYr}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function chainStepsDone(status) {
  const suffix = status.endsWith('_72') ? '_72' : '';
  const base = suffix ? status.slice(0, -3) : status;
  if (base === 'DRAFT' || base === 'RETURNED') return 0;
  const ladder = ['PENDING_SECTION', 'PENDING_DIRECTOR', 'PENDING_DEPUTY', 'PENDING_SECGEN'];
  const idx = ladder.indexOf(base);
  return idx === -1 ? 5 : idx + 1;
}

function buildChainOpinions(c) {
  /* ไม่มีวันที่รับเรื่อง = สร้างแถวตัวอย่างไม่ได้ แต่ความเห็นจริงของรองเลขาฯ (Task 190) ยังต้องแสดง */
  if (!c.receivedDate) {
    return c.deputyOpinion
      ? [{ roleId: 'deputy', type: 'ACCEPT', mock: false, date: c.deputySignedAt || '', note: c.deputyOpinion, name: c.deputyName || '' }]
      : [];
  }
  const steps = chainStepsDone(c.status);
  /* mock:true — ความเห็นชุดนี้ระบบสร้างขึ้นเองจากสถานะ (ไม่มีข้อมูลจริงของชั้นกอง/เขต ต้นทาง กจ.5)
     การ์ด "ที่มาของสำนวน" จึงแสดงเป็นตัวอย่างประกอบ ไม่แสดงป้ายความเห็น (Task 179) */
  return CHAIN_ROLE_ORDER.slice(0, steps).map((roleId, i) => (roleId === 'deputy' && c.deputyOpinion)
    /* ความเห็นรองเลขาธิการฯ เป็นข้อมูลจริงของ กจ.7 (Task 190) — ชั้นก่อนหน้ายังเป็นตัวอย่างประกอบ */
    ? { roleId, type: 'ACCEPT', mock: false, date: c.deputySignedAt || '', note: c.deputyOpinion, name: c.deputyName || '' }
    : {
      roleId, type: 'ACCEPT', mock: true,
      date: addDaysToDateStr(c.receivedDate, CHAIN_STEP_OFFSET_DAYS[i]),
      note: CHAIN_ROLE_NOTE[roleId]
    });
}

CASES.forEach(c => {
  if(!c.docType)   c.docType = '213';
  if(!c.signPhase) c.signPhase = 'WAIT';
  c.chainOpinions = buildChainOpinions(c);
});

/* ---------- ตัวช่วยแปลงข้อมูลระหว่าง Supabase (tbl_res_request/tbl_cmp_case) กับรูปแบบ kase
   ที่หน้าเว็บทุกหน้าใช้ร่วมกัน (เดิมมีสำเนาเฉพาะใน inbox.html — ย้ายมาไว้ที่นี่เพื่อให้
   หน้าอื่น เช่น approval-review.html ใช้ตรรกะเดียวกัน ไม่เขียนซ้ำแยกกัน) ---------- */
function addYearsToDateStr(dateStr, years) {
  const [y, m, d] = String(dateStr).split('-');
  return `${parseInt(y, 10) + years}-${m}-${d}`;
}

function toBuddhistFakeIso(realIso) {
  if (!realIso) return null;
  const [y, m, d] = String(realIso).split('-');
  return `${parseInt(y, 10) + 543}-${m}-${d}`;
}

function supabaseRowToCase(row) {
  const cc = row.tbl_cmp_case;
  if (!cc) return null;
  const kase = {
    trr_id: row.trr_id, tcc_id: cc.tcc_id,
    id: cc.tcc_no, subject: cc.tcc_subject, allegation: cc.tcc_allegation,
    legalBase: cc.tcc_legal_base, complainant: cc.tcc_complainant,
    owner: cc.tcc_owner, ownerOrg: cc.tcc_owner_org,
    receivedDate: toBuddhistFakeIso(cc.tcc_received_date),
    prescription: toBuddhistFakeIso(cc.tcc_prescription_date),
    docRef: cc.tcc_doc_ref, docType: cc.tcc_doc_type || '213',
    complex: !!cc.tcc_complex,
    accused: (cc.tbl_cmp_case_accused || [])
      .filter(a => !a.is_deleted)
      /* 18/12/2569 (รอบ 2): ข้อมูลตัวอย่างบางเรื่องมีแถวผู้ถูกกล่าวหาซ้ำ (ลำดับ/ชื่อ/เลขบัตรเดียวกัน) — แสดงครั้งเดียว (แถวในฐานข้อมูลไม่เปลี่ยน) */
      .filter((a, i, arr) => arr.findIndex(b => b.tcca_no === a.tcca_no && b.tcca_name === a.tcca_name && b.tcca_idcard === a.tcca_idcard) === i)
      .sort((a, b) => (a.tcca_no || 0) - (b.tcca_no || 0))
      .map(a => ({ no: a.tcca_no, name: a.tcca_name || '', pos: a.tcca_position || '', idcard: a.tcca_idcard || '', agency: a.tcca_agency || '' })),
    status: CODE_STATUS[row.trr_status] || row.trr_status,
    slaDays: row.trr_sla_days, slaLimit: row.trr_sla_limit,
    urgent: !!row.trr_urgent, urgent72: !!row.trr_urgent,
    signedBySecgen: !!row.trr_signed_secgen, subCommittee: row.trr_sub_committee,
    signPhase: row.trr_signed_secgen ? 'COMPLETE' : 'WAIT',
    resolutionStage: row.trr_resolution_stage || null,
    recordedDocHtml: row.trr_recorded_doc_html || null,
    meetingNo: row.trr_meeting_no || null, agendaNo: row.trr_agenda_no || null,
    meetingDate: toBuddhistFakeIso(row.trr_meeting_date)
  };
  /* trr_resolution_data เก็บ payload มติแบบเต็มเป็น JSON เดียว (รหัสมติ + ฟิลด์ความเห็น/ข้อหา
     ของสาย 7.2) — spread เข้า kase ตรงๆ ก่อน memCase fallback ด้านล่าง เพื่อให้ค่าจริงจาก DB
     ชนะ mock array เสมอเมื่อมีข้อมูลจริงแล้ว */
  if (row.trr_resolution_data) {
    kase.resolutionData = Object.assign({}, row.trr_resolution_data);
    Object.assign(kase, row.trr_resolution_data);
  }
  /* trr_resolution_data มักมีฟิลด์ .status ติดมาด้วย (เช่น patch object ที่ resolution-72.html/
     board-resolution.html เขียนตอน lock มติ — ถูกบันทึกไว้ ณ ตอนนั้นเท่านั้น ไม่เคยอัปเดตซ้ำอีกหลังจากนั้น
     แม้ trr_status คอลัมน์จริงจะเปลี่ยนต่อไปกี่ครั้งก็ตาม เช่นตอน btnDraftDone/btnSignRuling ใน
     ruling-report.html) ห้ามปล่อยให้ค่าเก่านั้นทับสถานะจริงที่คำนวณจาก trr_status ไว้ข้างบนแล้ว —
     trr_status คือแหล่งความจริงของสถานะเสมอ */
  kase.status = CODE_STATUS[row.trr_status] || row.trr_status;
  if (kase.receivedDate) {
    kase.deadline60 = addDaysToDateStr(kase.receivedDate, 60);
    kase.deadline2y = addYearsToDateStr(kase.receivedDate, 2);
  }
  const memCase = (Array.isArray(CASES) ? CASES : []).find(x => x.id === cc.tcc_no);
  if (memCase) {
    if (memCase.procType) kase.procType = memCase.procType;
    if (memCase.docType) kase.docType = memCase.docType;
    if (memCase.legalBase) kase.legalBase = memCase.legalBase;
    if (memCase.resolution) kase.resolution = memCase.resolution;
    if (memCase.boardOpinion) kase.boardOpinion = memCase.boardOpinion;
    if (memCase.resolvedAtIso) kase.resolvedAtIso = memCase.resolvedAtIso;
    if (memCase.ownerClarification) kase.ownerClarification = memCase.ownerClarification;
    if (memCase.order24Members) kase.order24Members = memCase.order24Members;
    if (memCase.order24Done) kase.order24Done = memCase.order24Done;
    if (memCase.order24Signed) kase.order24Signed = memCase.order24Signed;
    if (memCase.recordedDocHtml && !kase.recordedDocHtml) kase.recordedDocHtml = memCase.recordedDocHtml;
  }
  /* เคสตามชีตที่สลับสายด้วย K×3 (Task 254): สายที่บันทึกใน DB ชนะค่าตั้งต้นของ mock array */
  const lineSw = row.trr_resolution_data && row.trr_resolution_data.lineSwitch;
  if (lineSw && row.trr_resolution_data.procType) {
    kase.procType = row.trr_resolution_data.procType;
    if (row.trr_resolution_data.docType) kase.docType = row.trr_resolution_data.docType;
  }
  if (!kase.procType) {
    if (isCase73(kase)) kase.procType = '7.3';
    else if (isCase72(kase)) kase.procType = '7.2';
    else kase.procType = '7.1';
  }
  /* tbl_cmp_case_doc_type_check รับแค่ 213/644/RULING จึงเก็บ GENERAL ใน DB ไม่ได้ — เคส 7.3 ที่ไม่มี docType
     (หรือเป็นค่าเริ่มต้น 213) ใช้เอกสารเรื่องทั่วไป ไม่ใช่รายงานแบบ ปปท. ๒-๑๓ (Task 160, 9413/2569) */
  if (kase.procType === '7.3' && (!cc.tcc_doc_type || kase.docType === '213')) kase.docType = 'GENERAL';
  kase.chainOpinions = buildChainOpinions(kase);
  try{ set2NormalizeCase(kase); }catch(e){}
  return rootLinkedCase(kase);
}

/* ---------- แจ้งเตือนล่วงหน้าก่อนครบกำหนด 60 วัน / 2 ปี (deadline60/deadline2y) ----------
   deadline60/deadline2y เป็นวันที่แบบ "fake ISO ปีพุทธศักราช" เดียวกับ receivedDate ทั้งระบบ
   (เช่น "2569-01-13" คือปี พ.ศ. เขียนแทนที่ตำแหน่งปี ค.ศ. ตรงๆ) จึงต้องเทียบกับ "วันนี้" ที่แปลง
   เป็นรูปแบบเดียวกันก่อน ไม่ใช่ new Date() ตรงๆ ไม่เช่นนั้นจะต่างกัน 543 ปีทันที */
function fakeTodayIso() {
  const real = new Date();
  const realIso = `${real.getFullYear()}-${String(real.getMonth() + 1).padStart(2, '0')}-${String(real.getDate()).padStart(2, '0')}`;
  return toBuddhistFakeIso(realIso);
}
function daysUntilFakeIso(fakeIsoStr) {
  const today = new Date(fakeTodayIso() + 'T00:00:00');
  const target = new Date(fakeIsoStr + 'T00:00:00');
  return Math.round((target - today) / 86400000);
}
/* คืนรายการ { kase, deadlineType, daysLeft } ของสำนวนที่ deadline60/deadline2y อยู่ในช่วง
   0-15 วันข้างหน้า (เตือนล่วงหน้า 15 วัน) เรียงจากใกล้ครบกำหนดที่สุดก่อน */
function upcomingDeadlines(cases) {
  const out = [];
  (cases || []).forEach(kase => {
    ['deadline60', 'deadline2y'].forEach(dt => {
      const val = kase[dt];
      if (!val) return;
      const daysLeft = daysUntilFakeIso(val);
      if (daysLeft >= 0 && daysLeft <= 15) out.push({ kase, deadlineType: dt, daysLeft });
    });
  });
  out.sort((a, b) => a.daysLeft - b.daysLeft);
  return out;
}
/* ปลายทางของสำนวนตาม role ปัจจุบัน (สายหลัก 213/644) — คัดลอกจาก mapping เดิมที่ใช้ใน
   command-palette (ค้นหาสำนวนคดี) ด้านล่าง เพื่อให้ badge แจ้งเตือนคลิกแล้วพาไปหน้าเดียวกัน */
const PAGE_FOR_MAIN = {
  owner:'approval-review.html', section_head:'approval-review.html',
  director:'approval-review.html', deputy:'approval-review.html',
  secgen:'approval-review.html', support_sub:'support-subcommittee.html',
  chairman:'chairman-agenda.html', subcommittee:'subcommittee-screening.html',
  board_sec:'agenda-registry.html', affairs:'board-resolution.html',
  board:'board-resolution.html', board_ex:'board-resolution.html',
  legal:'board-resolution.html', admin:'case-register.html'
};
function pageForCase(kase, roleId) {
  if (kase && typeof kase === 'object') return pageForCaseByStatus(kase);
  const target = isCase72(kase) ? pageForCase72(kase) : (PAGE_FOR_MAIN[roleId] || 'approval-review.html');
  return resolvePage(target);
}

const M28_LOG = {
  '1396/2564': { orderType:'ACCEPT', orderedDate:'2569-05-22', reported:false, dueDate:'2569-06-06' },
  '1119/2565': { orderType:'ACCEPT', orderedDate:'2569-05-26', reported:false, dueDate:'2569-06-10' },
  '1525/2558': { orderType:'ACCEPT', orderedDate:'2569-04-30', reported:true,  dueDate:'2569-05-15',
                 boardOutcome:'บอร์ดไม่มีมติเป็นอย่างอื่นภายใน 15 วัน — ถือว่ามีมติตามคำสั่งเลขาธิการฯ' },
  '1015/2568': { orderType:'REJECT', orderedDate:'2569-05-28', reported:false, dueDate:'2569-06-12' }
};
CASES.forEach(c => { if(M28_LOG[c.id]) c.m28 = M28_LOG[c.id]; });

/* ---------- รายชื่อคณะอนุกรรมการกลั่นกรองฯ 1-8 (ฐานข้อมูลบุคลากรจำลอง) ----------
   ใช้ดึงชื่อ-ตำแหน่งอนุกรรมการมาลงแบบฟอร์มคำสั่ง ม.24 โดยอัตโนมัติตาม kase.subCommittee
   แทนการกรอกชื่อซ้ำเดิมทุกสำนวน ตามมติที่ประชุม 13/08/2569 ระเบียบวาระที่ 3 */
const SUBCOMMITTEE_ROSTER = {
  'คณะที่ 1': [
    { name:'นายสุเมธ นิติธรรม', pos:'ผู้ทรงคุณวุฒิด้านกฎหมาย', rank:'chair' },
    { name:'นายสมชาย ใจซื่อ', pos:'นิติกรชำนาญการ', rank:'member' },
    { name:'นางสาวปรียา ตั้งมั่น', pos:'นักสืบสวนสอบสวนชำนาญการ', rank:'secretary' }
  ],
  'คณะที่ 2': [
    { name:'นายวรพล ตรวจสอบ', pos:'ผู้ทรงคุณวุฒิด้านบัญชี', rank:'chair' },
    { name:'นางสาวณัฐฐา เที่ยงธรรม', pos:'นิติกรชำนาญการ', rank:'member' },
    { name:'นายอนุชา สืบสวน', pos:'นักสืบสวนสอบสวนชำนาญการ', rank:'secretary' }
  ],
  'คณะที่ 3': [
    { name:'นายประดิษฐ์ ยุติธรรม', pos:'ผู้ทรงคุณวุฒิด้านการจัดซื้อจัดจ้าง', rank:'chair' },
    { name:'นางสาวศิริพร ซื่อตรง', pos:'นิติกรชำนาญการ', rank:'member' },
    { name:'นายกิตติ ไต่สวน', pos:'นักสืบสวนสอบสวนชำนาญการ', rank:'secretary' }
  ],
  'คณะที่ 4': [
    { name:'นายชัยวัฒน์ พิทักษ์สิทธิ์', pos:'ผู้ทรงคุณวุฒิด้านปกครองท้องถิ่น', rank:'chair' },
    { name:'นางสาวรัชนี บริสุทธิ์', pos:'นิติกรชำนาญการ', rank:'member' },
    { name:'นายธีระพงษ์ เสาะหา', pos:'นักสืบสวนสอบสวนชำนาญการ', rank:'secretary' }
  ],
  'คณะที่ 5': [
    { name:'นายพิสิษฐ์ รอบรู้', pos:'ผู้ทรงคุณวุฒิด้านทรัพยากรธรรมชาติ', rank:'chair' },
    { name:'นางสาวจุฑามาศ แจ้งจริง', pos:'นิติกรชำนาญการ', rank:'member' },
    { name:'นายวุฒิชัย ค้นหา', pos:'นักสืบสวนสอบสวนชำนาญการ', rank:'secretary' }
  ],
  'คณะที่ 6': [
    { name:'นายอรรถพล วินิจฉัย', pos:'ผู้ทรงคุณวุฒิด้านการแพทย์', rank:'chair' },
    { name:'นางสาวเบญจวรรณ มั่นคง', pos:'นิติกรชำนาญการ', rank:'member' },
    { name:'นายศักดิ์ดา เจนจัด', pos:'นักสืบสวนสอบสวนชำนาญการ', rank:'secretary' }
  ],
  'คณะที่ 7': [
    { name:'นายเอกภพ ธรรมนูญ', pos:'ผู้ทรงคุณวุฒิด้านภาษีอากร', rank:'chair' },
    { name:'นางสาวปวีณา สุจริตกุล', pos:'นิติกรชำนาญการ', rank:'member' },
    { name:'นายบุญเลิศ พากเพียร', pos:'นักสืบสวนสอบสวนชำนาญการ', rank:'secretary' }
  ],
  'คณะที่ 8': [
    { name:'นายไพศาล ยึดมั่น', pos:'ผู้ทรงคุณวุฒิด้านวิศวกรรม', rank:'chair' },
    { name:'นางสาวกาญจนา ถูกต้อง', pos:'นิติกรชำนาญการ', rank:'member' },
    { name:'นายสุรพงษ์ ตามรอย', pos:'นักสืบสวนสอบสวนชำนาญการ', rank:'secretary' }
  ]
};

function __hubBridgeCases() {
  if (typeof window === 'undefined' || !window.ECMISHub) return;
  const hub = window.ECMISHub;
  const activeId = (typeof hub.activeCaseId === 'function') ? hub.activeCaseId() : null;
  const shared = activeId && (typeof hub.getCase === 'function') ? hub.getCase(activeId) : null;
  if (!shared) return;
  /* ทะเบียนกลาง (cases.js) เก็บเคสทุกกิจกรรมในรูปแบบของตัวเอง — สถานะที่ไม่ใช่ของ ก7 (เช่น ข้อความไทยของกิจกรรมอื่น)
     ทำให้หน้า ก7 พัง จึงรับเฉพาะเคสที่สถานะเป็นของ ก7 (Task 155) ส่วน accused ที่เป็นข้อความแปลงเป็นรายการด้านล่าง
     (ตัวแปลงของ main f93ae44 — ตกลงรวมตอน merge main เข้า activity-7, Task 181) */
  if (!STATUS[shared.status]) return;
  const index = CASES.findIndex(item => (typeof hub.normId === 'function' ? hub.normId(item.id) === hub.normId(shared.id) : item.id === shared.id));
  // Hub เก็บผู้ถูกกล่าวหาเป็นข้อความ แต่ ก7 ใช้เป็นรายการ — ไม่ให้ข้อความทับรายการ
  const accused = Array.isArray(shared.accused) ? shared.accused
    : index !== -1 && Array.isArray(CASES[index].accused) ? CASES[index].accused
    : (shared.accused && shared.accused !== '-' ? [{ no:1, name:String(shared.accused), pos:'', idcard:'', agency:shared.agency || '' }] : []);
  if (index === -1) CASES.push({ ...shared, accused });
  else {
    const native = CASES[index];
    Object.entries(shared).forEach(([key,value])=>{if(native[key]===undefined||native[key]===null||native[key]==='')native[key]=value;});
    native.accused=accused;
  }
}

/* ชุดที่ 2 ตามภาพรวม swimlane V2 (14/12/2569): ไม่มีใบด่วน/วาระด่วน และการกลั่นกรองสำนวนซับซ้อน
   โดยคณะอนุกรรมการสนับสนุนเลขาธิการฯ อยู่ในกิจกรรมที่ 5 แล้ว — สำนวนซับซ้อนในกิจกรรมที่ 7 ไปคณะอนุกรรมการกลั่นกรองชุดที่ 1–8 */
/* 18/12/2569 (Process Final 17/12 หน้า 01): คืนใบด่วน — เลขาธิการฯ 1.1 → ด่วน → 1.2 ให้ความเห็นกำกับใบด่วน → ประธานฯ 4.1
   ไม่ผ่าน ผอ.กบค. และไม่ต้องยืนยันซ้ำ: สถานะด่วนเดิม (PENDING_URGENT / …_CONFIRM) แปลงไปรอประธานฯ ลงนามบรรจุวาระแทน
   และเลิกล้าง urgent/urgentReason (ยังล้าง complex/support* เพราะคำถามซับซ้อนอยู่กิจกรรมที่ 5)
   เดิม: PENDING_URGENT→PENDING_SECGEN, PENDING_SECGEN_URGENT_CONFIRM→PENDING_SECGEN, PENDING_URGENT_72→PENDING_SECGEN_72,
         PENDING_SECGEN_URGENT_CONFIRM_72→PENDING_SECGEN_72, PENDING_CHAIRMAN_URGENT_72→PENDING_CHAIRMAN_72 และบังคับ urgent=false */
const SET2_MAP={IN_SUPPORT_SUB:'IN_SCREENING',PENDING_URGENT:'PENDING_CHAIRMAN',PENDING_SECGEN_URGENT_CONFIRM:'PENDING_CHAIRMAN',IN_SUPPORT_SUB_72:'IN_SCREENING_72',PENDING_URGENT_72:'PENDING_CHAIRMAN_URGENT_72',PENDING_SECGEN_URGENT_CONFIRM_72:'PENDING_CHAIRMAN_URGENT_72'};
function set2NormalizeCase(c){
  if(!c) return c;
  c.urgentCertified=false; c.complex=false; c.complex72=false;
  Object.keys(c).forEach(k=>{ if(/^support/.test(k)) delete c[k]; });
  if(!SHOW_DEPUTY_STEP && (c.status==='PENDING_DEPUTY' || c.status==='PENDING_DEPUTY_72')) c.status = c.status==='PENDING_DEPUTY' ? 'PENDING_SECGEN' : 'PENDING_SECGEN_72';
  /* 18/12/2569: ไต่สวนเบื้องต้น สำนวนเขตพื้นที่ (ไม่ด่วน) ไม่ผ่านประธานฯ — ไป 2.3 ตรง (Process Final 17/12 หน้า 01–02)
     ข้อมูลตัวอย่างเดิมที่ค้าง PENDING_CHAIRMAN จึงแสดงเป็น IN_SCREENING (รอกองบริหารคดีจ่ายงาน) */
  if(c.status==='PENDING_CHAIRMAN' && !c.urgent && !isCase72(c) && !isCase73(c) && String(c.ownerOrg||'').includes('เขต')) c.status='IN_SCREENING';
  /* 18/12/2569 (รอบ 2): ขั้นประธานฯ ลงนามมอบหมาย (PENDING_CHAIRMAN_72) ไม่มีใน Process Final 17/12 หน้า 02 (2.1 ยุ่งยาก → 2.3)
     เมื่อปิดด้วย SHOW_CHAIR_ASSIGN_72=false ให้แสดงเป็นรอกองบริหารคดีจ่ายงาน (2.3) แบบเดียวกับแถบขั้นตอน */
  if(!SHOW_CHAIR_ASSIGN_72 && c.status==='PENDING_CHAIRMAN_72') c.status='IN_SCREENING_72';
  if(SET2_MAP[c.status]){
    if(/URGENT/.test(c.status)){ if(/_72$/.test(c.status)) c.urgent72=true; else c.urgent=true; }
    c.status=SET2_MAP[c.status];
  }
  return c;
}
function set2Normalize(){
  const MAP=SET2_MAP;
  CASES.forEach(c=>{
    set2NormalizeCase(c);
    if(typeof c.allegation==='string') c.allegation=c.allegation.replace('จึงเสนอคณะอนุกรรมการสนับสนุนเลขาธิการฯ พิจารณา','จึงเสนอคณะอนุกรรมการกลั่นกรองพิจารณา');
  });
  Object.keys(MAP).forEach(k=>{ if(STATUS[k] && STATUS[MAP[k]]) STATUS[k].label=STATUS[MAP[k]].label; });
}
set2Normalize();

/* Task 242: 0005/2569 เป็นสาย 7.2 แบบ 644 ตาม DB (ข้อมูลตั้งต้นเดิม 213/7.1 ทับค่า DB ทำให้เอกสารขึ้น ปปท. ๒-๑๓) */
const CASES_VERSION = '2026-12-18-pf17'; /* เดิม '2026-12-14-set2' — เปลี่ยนเพื่อล้างข้อมูลเก่าใน sessionStorage หลังคืนใบด่วน */
if (typeof sessionStorage !== 'undefined') {
  const savedVersion = sessionStorage.getItem('ecmis_cases_version');
  const savedCases = sessionStorage.getItem('ecmis_cases');
  if (savedCases && savedVersion === CASES_VERSION) {
    try {
      const parsed = JSON.parse(savedCases);
      CASES.length = 0;
      parsed.forEach(c => CASES.push(c));
    } catch (e) {
      console.error('Failed to load CASES from sessionStorage:', e);
    }
  } else if (savedCases) {
    sessionStorage.removeItem('ecmis_cases');
  }
  __hubBridgeCases();
}
function saveCases() {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem('ecmis_cases', JSON.stringify(CASES));
    sessionStorage.setItem('ecmis_cases_version', CASES_VERSION);
  }
}

const RETURN_REASONS = [
  { code:'DOC_INCOMPLETE', label:'เอกสาร/พยานหลักฐานไม่ครบถ้วน' },
  { code:'FACT_UNCLEAR',   label:'ข้อเท็จจริงยังไม่ชัดเจน ต้องแสวงหาเพิ่มเติม' },
  { code:'LAW_DISAGREE',   label:'ความเห็นข้อกฎหมายไม่ตรงกัน' },
  { code:'WRONG_FORM',     label:'รูปแบบรายงานไม่ถูกต้องตามแบบที่กำหนด' },
  { code:'WRONG_ROUTE',    label:'เสนอผิดสายงาน / ผิดหน่วยงานรับผิดชอบ' },
  { code:'OTHER',          label:'อื่น ๆ (ระบุเหตุผล)' }
];

const RESOLUTIONS = [
  { code:'ACCEPT_S24P1', group:'รับไว้ไต่สวน',
    label:'รับไว้ไต่สวน — ดำเนินการเป็นองค์คณะ (ม.24 วรรคหนึ่ง)',
    doc:'คำสั่งแต่งตั้งองค์คณะพนักงาน ป.ป.ท. (ปปท. ๕-๐๑)', signer:'เลขาธิการฯ' },
  { code:'ACCEPT_S24P3', group:'รับไว้ไต่สวน',
    label:'รับไว้ไต่สวน — ดำเนินการเป็นคณะอนุกรรมการไต่สวน (ม.24 วรรคสาม)',
    doc:'คำสั่งแต่งตั้งคณะอนุกรรมการไต่สวน (ปปท. ๕-๐๔)', signer:'ประธานกรรมการ ป.ป.ท.' },

  { code:'NOT_ACCEPTED', group:'ไม่รับเรื่องไว้พิจารณา',
    label:'ไม่รับเรื่องไว้พิจารณา (ม.25 ห้ามเด็ดขาด / ม.26 ดุลพินิจ)',
    doc:'หนังสือแจ้งผลการพิจารณา (ระบุมาตราที่อ้าง)', signer:'—',
    needsLawRef:true, legalBasis:'ม.25 / ม.26' },

  { code:'DISMISS', group:'ไม่รับเรื่องไว้พิจารณา',
    label:'สั่งจำหน่ายเรื่อง (ม.26)',
    doc:'หนังสือแจ้งคำสั่งจำหน่ายเรื่อง', signer:'—',
    needsLawRef:true, legalBasis:'ม.26 (ประกอบ ม.28)' },

  { code:'NO_GROUND', group:'ข้อกล่าวหาไม่มีมูล',
    label:'ข้อกล่าวหาไม่มีมูล — ข้อกล่าวหาเป็นอันตกไป (ม.32)',
    doc:'หนังสือแจ้งผลผู้ถูกกล่าวหา (ม.32 ไม่ช้ากว่า 15 วัน)', signer:'—',
    noticeDays:15, noticeBasis:'ม.32 — แจ้งผู้ถูกกล่าวหาไม่ช้ากว่า 15 วันนับแต่วันที่บอร์ดมีมติ',
    legalBasis:'ม.32' },
  { code:'MORE_INVESTIGATE', group:'ให้ไต่สวนเพิ่มเติม',
    label:'ให้ผู้รับผิดชอบสำนวนไต่สวนเบื้องต้นเพิ่มเติม',
    doc:'บันทึกแจ้งมติให้ไต่สวนเพิ่มเติม', signer:'—' },
  /* เล่ม 4 V2.4 (30/12/2569) ข้อ 2.1.5.4 และ 2.1.5.6 — เก็บสำนวนแจ้งผลมติที่ขั้น 5.6 อ้างหนังสือ 5.3.1 เหตุผลอยู่ในความเห็นที่ประชุม
     เล่มและกฎหมายไม่ได้ผูกมตินี้กับมาตราเฉพาะ จึงไม่มี legalBasis */
  { code:'FILE_CLOSED', group:'เก็บสำนวน',
    label:'เก็บสำนวน',
    doc:'บันทึกแจ้งผลมติ (5.6)', signer:'—' },

  { code:'FORWARD', group:'มติอื่น ๆ',
    label:'ส่งเรื่องให้หน่วยงาน / คณะอนุกลั่นกรองฯ พิจารณา',
    doc:'หนังสือนำส่งเรื่อง', signer:'—', needsDestination:true },

  { code:'OTHER', group:'มติอื่น ๆ',
    label:'อื่น ๆ (ระบุรายละเอียด)',
    doc:'บันทึกมติที่ประชุม', signer:'—', isCustomText:true }
];

function resolutionOf(code){ return RESOLUTIONS.find(r => r.code === code) || null; }

const FORWARD_TARGETS = [
  { code:'NACC',      label:'สำนักงาน ป.ป.ช. (นอกอำนาจ ป.ป.ท.)',
    external:true,  requireSignedScan:true, requireArchiveCopy:true,
    statutorySlaDays:15,
    statutoryBasis:'ม.18/1 (ก)(3) / (ข)(1) / (ข)(3) — ส่งสำนวนภายใน 15 วัน · กำหนดตายตัวตามกฎหมาย ขยายไม่ได้',
    trackingSlaDays:30,
    trackingBasis:'เล่ม 6 กิจกรรมที่ 8 · CHK011 — กรอบกำกับติดตาม 30 วันนับแต่วันที่ได้รับมติ (มิใช่กำหนดส่ง)',
    archiveBasis:'ม.18/1 — ต้องคัดสำเนาสำนวนเก็บรักษาไว้เป็นหลักฐาน',
    doc:'หนังสือนำส่งสำนวนถึงสำนักงาน ป.ป.ช.' },
  /* เล่ม 4 V2.4 (30/12/2569) RES-016/RES-034: ผลมติส่งหน่วยงานต้นสังกัด แจ้งผู้รับผิดชอบสำนวนที่ขั้น 5.6 แล้วสิ้นสุด
     จึงไม่ต้องรอฉบับลงนามกลับ (ต่างจาก ป.ป.ช. ที่ ม.18/1 บังคับ) */
  { code:'AGENCY',    label:'หน่วยงานต้นสังกัด',
    external:false, requireSignedScan:false, requireArchiveCopy:false,
    trackingSlaDays:15,
    trackingBasis:'กรอบกำกับติดตามเชิงบริหารภายในสำนักงาน — กฎหมายไม่ได้กำหนดเส้นตายไว้',
    doc:'บันทึกแจ้งผลมติ (5.6)' },
  { code:'SCREENING', label:'คณะอนุกรรมการกลั่นกรองเรื่องไต่สวนข้อเท็จจริง',
    external:false, requireSignedScan:false, requireArchiveCopy:false,
    trackingSlaDays:15,
    trackingBasis:'กรอบกำกับติดตามเชิงบริหารภายในสำนักงาน — กฎหมายไม่ได้กำหนดเส้นตายไว้',
    doc:'บันทึกส่งเรื่องเข้าคณะอนุกลั่นกรองฯ' },
  { code:'LEGAL',     label:'กองกฎหมาย (กกม.)',
    external:false, requireSignedScan:false, requireArchiveCopy:false,
    trackingSlaDays:15,
    trackingBasis:'กรอบกำกับติดตามเชิงบริหารภายในสำนักงาน — กฎหมายไม่ได้กำหนดเส้นตายไว้',
    doc:'บันทึกขอความเห็นทางกฎหมาย' },
  /* Flow เจ้าของกิจกรรม (มติอื่น ๆ): ส่งสำนักงานเลขาธิการพิจารณา — ปลายทางภายใน กติกาเดียวกับกองกฎหมาย */
  { code:'SECRETARIAT', label:'สำนักงานเลขาธิการ',
    external:false, requireSignedScan:false, requireArchiveCopy:false,
    trackingSlaDays:15,
    trackingBasis:'กรอบกำกับติดตามเชิงบริหารภายในสำนักงาน — กฎหมายไม่ได้กำหนดเส้นตายไว้',
    doc:'บันทึกส่งเรื่องให้สำนักงานเลขาธิการพิจารณา' },
  { code:'OTHER',     label:'อื่นๆ (ระบุปลายทาง)',
    external:false, requireSignedScan:false, requireArchiveCopy:false,
    trackingSlaDays:15,
    trackingBasis:'กรอบกำกับติดตามเชิงบริหารภายในสำนักงาน — ปลายทางนอกรายการมาตรฐาน ผู้บันทึกกำหนดกรอบเองตามความเหมาะสม',
    doc:'บันทึกส่งเรื่อง (ระบุปลายทางเอง)' }
];
function forwardTarget(code){ return FORWARD_TARGETS.find(t => t.code === code) || null; }

/* หน้าจอบันทึกมติสาย 7.1 จัดตัวเลือกเป็น 7 ทางตามเล่ม 4 V2.4 (30/12/2569) หน้าจอ RES-016:
   รับไว้ไต่สวน / ไม่รับไว้ไต่สวน / ให้ไต่สวนเพิ่มเติม / เก็บสำนวน / ส่งหน่วยงานต้นสังกัด / ส่ง ป.ป.ช. / มติอื่น ๆ
   แล้วค่อยเลือกชั้นที่สอง — เป็นการจัดกลุ่มบนหน้าจอเท่านั้น รหัสมติ/ปลายทางที่บันทึกยังเป็นรหัสเดิม
   (เดิม 4 ทาง: รับ / ไม่รับ / ส่ง ป.ป.ช. / มติอื่น ๆ)
   มติอื่น ๆ เลือกผลมติต่อ (รับทราบ / อนุมัติตามคำขอ / ไม่อนุมัติ / อื่น ๆ) ใน assets/a7-other-result.js
   รหัสที่ไม่อยู่ในกลุ่ม (NO_GROUND, ปลายทาง LEGAL/SECRETARIAT/SCREENING/OTHER) เลือกใหม่ไม่ได้ แต่ RESOLUTIONS/FORWARD_TARGETS
   ยังเก็บไว้ครบเพื่อให้เคสเก่าแสดง label และผ่าน guard ได้เหมือนเดิม */
const RESOLUTION_GROUPS_71 = [
  { key:'ACCEPT', label:'รับไว้ไต่สวน', hint:'เลือกรูปแบบการไต่สวน — ใช้กำหนดแบบคำสั่งและผู้ลงนาม',
    options:[
      { code:'ACCEPT_S24P1', label:'ดำเนินการเป็นองค์คณะ (ม.24 วรรคหนึ่ง)' },
      { code:'ACCEPT_S24P3', label:'ดำเนินการเป็นคณะอนุกรรมการไต่สวน (ม.24 วรรคสาม)' }
    ] },
  { key:'REJECT', label:'ไม่รับไว้ไต่สวน', hint:'เลือกลักษณะคำสั่ง',
    options:[
      { code:'NOT_ACCEPTED', label:'ไม่รับเรื่องไว้พิจารณา (ม.25 ห้ามเด็ดขาด / ม.26 ดุลพินิจ)' },
      { code:'DISMISS', label:'สั่งจำหน่ายเรื่อง (ม.26)' }
    ] },
  { key:'MORE', label:'ให้ไต่สวนเพิ่มเติม',
    options:[ { code:'MORE_INVESTIGATE', label:'ผู้รับผิดชอบสำนวนไต่สวนเบื้องต้นเพิ่มเติม' } ] },
  { key:'FILE', label:'เก็บสำนวน',
    options:[ { code:'FILE_CLOSED', label:'เก็บสำนวน' } ] },
  { key:'AGENCY', label:'ส่งหน่วยงานต้นสังกัด',
    options:[ { code:'FORWARD', forwardTo:'AGENCY', label:'ส่งเรื่องให้หน่วยงานต้นสังกัด' } ] },
  { key:'NACC', label:'ส่ง ป.ป.ช.',
    options:[ { code:'FORWARD', forwardTo:'NACC', label:'ส่งเรื่องให้สำนักงาน ป.ป.ช. (นอกอำนาจ ป.ป.ท.)' } ] },
  { key:'OTHER', label:'มติอื่น ๆ',
    hint:'เลื่อนหรือถอนเรื่องไม่ใช่ผลมติ — ใช้ขั้นตอนเลื่อน/ถอนวาระของฝ่ายเลขานุการฯ แยกต่างหาก',
    options:[
      { code:'OTHER', label:'มติอื่น ๆ' }
    ] }
];
const SELECTABLE_FORWARD_71 = ['AGENCY', 'NACC'];
/* กลุ่มของมติที่บันทึกไว้ — รหัสที่เลือกใหม่ไม่ได้แล้ว (NO_GROUND, ส่งกองกฎหมาย/สำนักงานเลขาธิการ/คณะอนุกลั่นกรองฯ/ปลายทางอื่น) จัดไว้ใต้ "มติอื่น ๆ" */
function resolutionGroup71(code, forwardTo){
  const hit = RESOLUTION_GROUPS_71.find(g => g.options.some(o => o.code === code && (code !== 'FORWARD' || o.forwardTo === forwardTo)));
  if (hit) return hit.key;
  return resolutionOf(code) ? 'OTHER' : null;
}

/* 5 ตัวเลือกตามลำดับในเล่ม 4 V2.4 (30/12/2569) หน้าจอ RES-030 */
const RESOLUTIONS_72 = [
  { code:'FORWARD_NACC', group:'ส่ง ป.ป.ช. (นอกอำนาจ)',
    label:'ส่งเรื่องให้คณะกรรมการ ป.ป.ช. เนื่องจากอยู่ในหน้าที่และอำนาจของ ป.ป.ช.',
    doc:'หนังสือนำส่งเรื่องถึงสำนักงาน ป.ป.ช.', signer:'ประธานกรรมการ ป.ป.ท.',
    legalBasis:'ม.19 (ข)(1)',
    noticeDays:15, noticeBasis:'ม.19 (ข)(1) — ส่งเรื่องพร้อมสำนวนให้คณะกรรมการ ป.ป.ช. ภายใน 15 วันนับแต่วันที่ได้รับเรื่อง' },
  { code:'MORE_INVESTIGATE_72', group:'ให้ไต่สวนเพิ่มเติม',
    label:'ให้ไต่สวนเพิ่มเติม หรือไต่สวนเองใหม่ทั้งหมดหรือบางส่วน',
    doc:'บันทึกแจ้งมติให้ไต่สวนเพิ่มเติม (ระบุเหตุผล)', signer:'—',
    legalBasis:'ม.24 วรรคท้าย', requiresReason:true,
    reasonNote:'"ให้ระบุเหตุผลของการดำเนินการดังกล่าวไว้ด้วย" — ม.24 วรรคท้าย บังคับให้มีเหตุผลกำกับเสมอ' },
  { code:'NO_MERIT_72', group:'ยุติเรื่อง',
    label:'ข้อกล่าวหาไม่มีมูล — ข้อกล่าวหาเป็นอันตกไป',
    doc:'หนังสือแจ้งผลผู้ถูกกล่าวหา', signer:'—',
    legalBasis:'ม.32',
    noticeDays:15, noticeBasis:'ม.32 — แจ้งให้ผู้ถูกกล่าวหาทราบโดยเร็ว ไม่ช้ากว่า 15 วันนับแต่วันที่คณะกรรมการ ป.ป.ท. มีมติ' },
  { code:'TO_AGENCY_72', group:'ส่งหน่วยงานต้นสังกัด',
    label:'ส่งหน่วยงานต้นสังกัด',
    doc:'บันทึกแจ้งผลมติ (5.6)', signer:'—' },
  { code:'GUILTY_72', group:'ชี้มูลความผิด',
    label:'วินิจฉัยชี้มูลความผิด (อาญา และ/หรือ วินัย)',
    doc:'รายงานการไต่สวนและวินิจฉัยชี้มูล', signer:'ประธานกรรมการ ป.ป.ท.',
    legalBasis:'ม.17(3)(4) · ม.38 · ม.44', needsGuiltyTrack:true }
];
function resolution72(code){ return RESOLUTIONS_72.find(r => r.code === code) || null; }

/* ประเภทมติของข้อมูลหลัก (tbl_res_resolution_type) จากมติที่บันทึก — ชื่ออ่านจาก A7MasterData ชุด resolution_type */
const RESOLUTION_TYPE_OF = {
  ACCEPT_S24P1:'PRELIM_ACCEPT', ACCEPT_S24P3:'PRELIM_ACCEPT', NOT_ACCEPTED:'PRELIM_REJECT', DISMISS:'PRELIM_REJECT', NO_GROUND:'PRELIM_REJECT',
  MORE_INVESTIGATE:'PRELIM_MORE', FILE_CLOSED:'PRELIM_FILE_CLOSED',
  GUILTY_72:'FINDING_GUILTY', NO_MERIT_72:'FINDING_NO_GROUND', MORE_INVESTIGATE_72:'FINDING_MORE', FORWARD_NACC:'FINDING_TO_NACC', TO_AGENCY_72:'FINDING_TO_AGENCY'
};
const RESOLUTION_TYPE_OF_GENERAL = {
  WITNESS_PROTECTION:'OTHER_WITNESS_PROTECT', WITNESS_EXEMPTION:'OTHER_WITNESS_IMMUNITY',
  PROSECUTOR_NO_INDICT:'OTHER_PROSECUTOR', PROSECUTOR_NO_APPEAL:'OTHER_PROSECUTOR', PROSECUTOR_NO_CASSATION:'OTHER_PROSECUTOR',
  SPLIT_CASE:'OTHER_SPLIT_MERGE', MERGE_CASE:'OTHER_SPLIT_MERGE'
};
function resolutionTypeCode(kase, code, forwardTo){
  if (code === 'FORWARD' && forwardTo === 'NACC') return 'PRELIM_TO_NACC';
  if (code === 'FORWARD' && forwardTo === 'AGENCY') return 'PRELIM_TO_AGENCY';
  if (RESOLUTION_TYPE_OF[code]) return RESOLUTION_TYPE_OF[code];
  if (String(code || '').startsWith('KKM_')) return 'OTHER_PROSECUTOR';
  return RESOLUTION_TYPE_OF_GENERAL[kase && kase.generalType] || 'OTHER_GENERAL';
}

const RESOLUTIONS_73 = [
  { code:'APPROVE_73', group:'อนุมัติ',
    label:'อนุมัติ / เห็นชอบตามเสนอ',
    doc:'บันทึกแจ้งมติอนุมัติ', signer:'ประธานกรรมการ ป.ป.ท.' },
  { code:'REJECT_73', group:'ไม่อนุมัติ',
    label:'ไม่อนุมัติ / ให้ยุติเรื่อง',
    doc:'บันทึกแจ้งมติไม่อนุมัติ', signer:'—' },
  { code:'REVIEW_PROSECUTOR_73', group:'ทบทวนมติอัยการ',
    label:'ขอทบทวนมติพนักงานอัยการ (ยืนยันข้อกล่าวหา / มีมติฟ้องคดีเอง)',
    doc:'หนังสือขอให้ทบทวนมติถึงพนักงานอัยการ', signer:'ประธานกรรมการ ป.ป.ท.',
    legalBasis:'พ.ร.บ. มาตรการของฝ่ายบริหารฯ ม.๓๓' },
  { code:'LEGAL_DIVISION_73', group:'ส่งกองกฎหมาย',
    label:'ส่งกองกฎหมายเพื่อตรวจสอบและให้ความเห็นทางข้อกฎหมายก่อน',
    doc:'บันทึกส่งกองกฎหมายพิจารณา', signer:'—' },
  { code:'SPECIAL_TASK_73', group:'เฉพาะกิจอื่น ๆ',
    label:'แต่งตั้งคณะทำงานเฉพาะกิจ / มอบหมายดำเนินการเฉพาะเรื่อง',
    doc:'คำสั่งแต่งตั้ง / บันทึกมอบหมายงาน', signer:'ประธานกรรมการ ป.ป.ท.' }
];
function resolution73(code){ return RESOLUTIONS_73.find(r => r.code === code) || null; }
/* ชิปคำแนะนำการเขียนของช่อง "ความเห็นที่ประชุม" เรื่องทั่วไป (Task 261 — ชีต "กจ10 ที่7ต้องตอบกลับ" F15:J19)
   label = ชื่อบนชิป, text = ข้อความที่แทรก ({caseNo} แทนด้วยเลขสำนวนที่เปิดอยู่) — เป็นตัวช่วยพิมพ์ ไม่ใช่รหัสมติ */
const GENERAL_73_OPINION_SUGGESTIONS = [
  { label:'เห็นชอบให้ทำความเห็นแย้ง',
    text:'คณะกรรมการ ป.ป.ท. พิจารณาแล้ว เห็นชอบให้ทำความเห็นแย้งคำสั่งไม่ฟ้องของพนักงานอัยการ และส่งเรื่องให้อัยการสูงสุดพิจารณาชี้ขาดตามกฎหมาย' },
  { label:'ไม่อนุญาตให้เปิดเผยข้อมูล',
    text:'คณะกรรมการ ป.ป.ท. พิจารณาแล้ว ไม่อนุญาตให้เปิดเผยรายงานผลการตรวจสอบข้อเท็จจริงในสำนวน {caseNo} เนื่องจากคดียังอยู่ระหว่างไต่สวน การเปิดเผยอาจกระทบต่อการไต่สวนและพยาน' },
  { label:'อุทธรณ์-ไม่เปิดเผยข้อมูล',
    text:'คณะกรรมการ ป.ป.ท. พิจารณาคำอุทธรณ์แล้ว เห็นพ้องกับคำวินิจฉัยของคณะอนุกรรมการวินิจฉัยอุทธรณ์ ยืนตามคำสั่งเดิม ไม่เปิดเผยข้อมูล เนื่องจากคดียังอยู่ระหว่างไต่สวน' },
  { label:'มอบอำนาจให้กองกฎหมายดำเนินการแทน',
    text:'คณะกรรมการ ป.ป.ท. มีมติมอบอำนาจให้กองกฎหมาย สำนักงาน ป.ป.ท. ดำเนินคดีปกครองแทนคณะกรรมการ ป.ป.ท. ในคดีหมายเลขดำที่ บ. 145/2569 ที่ณัฐกานต์ แพนดอร่า เป็นผู้ฟ้องคดี' },
  { label:'ให้ยื่นอุทธรณ์ต่อศาลปกครองสูงสุด',
    text:'คณะกรรมการ ป.ป.ท. พิจารณาแล้ว ไม่เห็นพ้องกับความเห็นของนิติกร ให้ยื่นอุทธรณ์คำพิพากษาศาลปกครองกลาง คดีหมายเลขแดงที่ บ. 211/2570 ต่อศาลปกครองสูงสุด' }
];

/* ตัวเลือกมติเฉพาะแม่แบบ "มติการประชุม เรื่องของ กกม.docx" (legal73 — ทบทวนมติอัยการ ม.33)
   ถอดคำมาตรงตัวจากส่วน "มติที่ประชุม" ของเอกสารต้นฉบับจริง (คนละชุดกับ RESOLUTIONS_73 ซึ่งเป็น
   taxonomy กว้าง ๆ ที่ยังไม่ได้ใช้งานจริงที่ไหน) — board-resolution.html ใช้ชุดนี้เฉพาะกรณี
   pickTemplate().kind === 'legal73' เท่านั้น */
const RESOLUTIONS_LEGAL_KKM = [
  { code:'KKM_NO_APPEAL', group:'เห็นชอบตามอัยการ',
    label:'เห็นชอบไม่อุทธรณ์คำพิพากษาของศาลอาญาคดีทุจริตและประพฤติมิชอบ ตามความเห็นของพนักงานอัยการ',
    doc:'บันทึกแจ้งมติเห็นชอบไม่อุทธรณ์', signer:'—' },
  { code:'KKM_NO_DIKA', group:'เห็นชอบตามอัยการ',
    label:'เห็นชอบไม่ฎีกาคำพิพากษาของศาลอุทธรณ์ ตามความเห็นของพนักงานอัยการ',
    doc:'บันทึกแจ้งมติเห็นชอบไม่ฎีกา', signer:'—' },
  { code:'KKM_DISAGREE_AG', group:'ไม่เห็นพ้องกับอัยการ',
    label:'ไม่เห็นพ้องด้วยกับความเห็นของพนักงานอัยการ — ส่งอัยการสูงสุดพิจารณาตามมาตรา 43',
    doc:'หนังสือนำส่งเรื่องถึงอัยการสูงสุด', signer:'ประธานกรรมการ ป.ป.ท.', legalBasis:'ม.43' },
  { code:'KKM_OTHER', group:'มติอื่น ๆ',
    label:'อื่น ๆ (ระบุตามความเห็นที่ประชุม)',
    doc:'บันทึกแจ้งมติ', signer:'—' }
];
function resolutionLegalKkm(code){ return RESOLUTIONS_LEGAL_KKM.find(r => r.code === code) || null; }

/* ประเภทเรื่องทั่วไป (7.3) — แยกจาก RESOLUTIONS_73 ซึ่งเป็น "มติ/ผลการพิจารณา" (อนุมัติ/
   ไม่อนุมัติ/ทบทวนอัยการ/ส่งกฎหมาย/เฉพาะกิจ) ส่วนนี้คือ "ประเภทคำขอ" ที่เสนอเข้าบอร์ด —
   สืบค้นจากคู่มือ As-Is กิจกรรมที่ 7 มติคณะกรรมการ, เล่ม 5 กิจกรรมที่ 7 ระบบมติคณะกรรมการ
   ป.ป.ท., ระเบียบวาระการประชุมจริง และ Use Case กิจกรรมที่ 4/5/10 (NotebookLM "E-CMIS",
   2026-08-25) — เรื่องทั่วไปคิดเป็นเกือบ 50% ของวาระทั้งหมดที่เสนอเข้าบอร์ด ไม่ใช่ส่วนน้อย */
const GENERAL_TYPES_73 = [
  { code:'APPOINT_SUBCOMMITTEE', group:'บริหารจัดการ/บุคคลในคดี',
    label:'ขอตั้งอนุกรรมการ/ที่ปรึกษาพิเศษ/คณะทำงานชุดย่อย' },
  { code:'WITNESS_PROTECTION', group:'บริหารจัดการ/บุคคลในคดี',
    label:'ขอคุ้มครองพยาน (ม.๕๔)' },
  { code:'WITNESS_EXEMPTION', group:'บริหารจัดการ/บุคคลในคดี',
    label:'ขอกันบุคคลไว้เป็นพยาน' },
  { code:'ADD_ACCUSED_73', group:'บริหารจัดการ/บุคคลในคดี',
    label:'ขอเพิ่มผู้ถูกกล่าวหาในสำนวน' },
  { code:'SPECIAL_TASK_73', group:'บริหารจัดการ/บุคคลในคดี',
    label:'มติเฉพาะกิจอื่น ๆ (ม.๑๗ / ตั้งคณะทำงานพิเศษตามคำสั่งประธานฯ / เลื่อน-ถอนวาระ)' },
  { code:'PROSECUTOR_NO_INDICT', group:'คดีชั้นอัยการ/ศาล',
    label:'ทบทวนมติกรณีอัยการสั่งไม่ฟ้อง (ม.๓๓)' },
  { code:'PROSECUTOR_NO_APPEAL', group:'คดีชั้นอัยการ/ศาล',
    label:'ความเห็นแย้งกรณีอัยการไม่อุทธรณ์' },
  { code:'PROSECUTOR_NO_CASSATION', group:'คดีชั้นอัยการ/ศาล',
    label:'ความเห็นแย้งกรณีอัยการไม่ฎีกา' },
  { code:'DISCIPLINE_REVIEW_M43', group:'ติดตามมติทางวินัย',
    label:'ทบทวนมติวินัยตาม ม.๔๓ (จาก ก.พ.ค./ก.พ.ค.ตร.)' },
  { code:'DISCIPLINE_REVIEW_SUPERVISOR', group:'ติดตามมติทางวินัย',
    label:'ทบทวนมติชี้มูลวินัยตามคำขอผู้บังคับบัญชา' },
  { code:'AMEND_RESOLUTION_73', group:'ติดตามมติทางวินัย',
    label:'ขอแก้ไขรายละเอียดมติเดิม (พิมพ์ผิด/แก้ฐานความผิด)' },
  { code:'OVERDUE_REPORT_73', group:'ติดตามมติทางวินัย',
    label:'รายงานผลกรณีดำเนินการเกินกรอบเวลาไต่สวนเบื้องต้น' },
  { code:'SPLIT_CASE', group:'โครงสร้างสำนวน',
    label:'ขออนุมัติแยกเลขสำนวน' },
  { code:'MERGE_CASE', group:'โครงสร้างสำนวน',
    label:'ขออนุมัติรวมสำนวน' },
  { code:'POLICY_INQUIRY_73', group:'ข้อหารือเชิงนโยบาย',
    label:'ข้อหารือขอบเขตอำนาจหน้าที่ / ประเด็นข้อกฎหมาย' }
];
function generalType73(code){ return GENERAL_TYPES_73.find(t => t.code === code) || null; }

/* กิจกรรมที่ 7 (ตาม TOR) เริ่มนับเมื่อรายงานมาถึงเลขาธิการฯ — สาย 3 ชั้น
   (ผอ.กอง/ผอ.สำนักงาน ป.ป.ท. เขต/รองเลขาธิการฯ) เป็นขั้นก่อนหน้านั้น จึงไม่แยก
   เป็นสเต็ปของตัวเอง ให้สเต็ปที่ 1 เริ่มที่ "เลขาธิการฯ ลงนาม" เลย */
const FLOW_STEPS_72 = [
  { key:'deputy72',  label:'รองเลขาธิการฯ พิจารณา',          ref:'รองเลขาธิการฯ ลงความเห็น' },
  { key:'secgen72',  label:'เลขาธิการฯ ลงนาม',               ref:'เลขาธิการฯ ลงนาม' },
  { key:'agenda72',  label:'กลั่นกรอง / บรรจุวาระ',          ref:'กลั่นกรองและบรรจุวาระ' },
  { key:'meeting72', label:'ประชุม / บันทึกมติ',             ref:'ประชุมและบันทึกมติ' },
  { key:'ruling72',  label:'จัดทำ / ลงนามรายงานวินิจฉัยชี้มูล', ref:'จัดทำรายงานวินิจฉัยชี้มูล' },
  { key:'dispatch72',label:'แจ้งผล / ส่งดำเนินการต่อ',        ref:'แจ้งผลและส่งเรื่องดำเนินการ' }
];
/* board-resolution.html ใช้ FLOW_STEPS เดิม (7 สเต็ปสายไต่สวน) กับทุก kind เหมือนกันหมด
   ทั้งที่ legal73/general73 ("เรื่องของ กกม." / "เรื่องทั่วไป") ไม่เคยผ่านใบด่วน/อนุกลั่นกรองฯ
   เลยตาม CLAUDE.md §4 (คนละ workflow กับสาย 7.1) และจบที่การแจ้งมติ/ปิดเรื่อง ไม่ใช่ "ออกคำสั่ง
   ม.24" (ม.24 เป็นคำสั่งแต่งตั้งองค์คณะไต่สวน ใช้เฉพาะสาย 7.1 เท่านั้น) — เพิ่มชุดสเต็ปแยกสำหรับ
   7.3 ตามรูปแบบเดียวกับ FLOW_STEPS_72 ด้านบน */
const FLOW_STEPS_73 = [
  { key:'deputy73',    label:'รองเลขาธิการฯ พิจารณา',      ref:'รองเลขาธิการฯ ลงความเห็น' },
  { key:'secgen73',    label:'เลขาธิการฯ พิจารณา / ลงนาม', ref:'เสนอเลขาธิการฯ' },
  { key:'chairman73',  label:'ประธานฯ สั่งการ',            ref:'ประธานฯ สั่งการ' },
  { key:'agenda73',    label:'บรรจุวาระ',                 ref:'บรรจุวาระการประชุม' },
  { key:'resolution73',label:'บอร์ดลงมติ',                ref:'คณะกรรมการลงมติ' },
  { key:'dispatch73',  label:'แจ้งมติ / ปิดเรื่อง',         ref:'แจ้งมติและปิดเรื่อง' }
];
const STATUS_STEP_73 = {
  DRAFT:'secgen73', RETURNED:'secgen73',
  PENDING_SECTION:'secgen73', PENDING_DIRECTOR:'secgen73', PENDING_DEPUTY:'deputy73',
  PENDING_SECGEN:'secgen73', PENDING_SUPPORT_ASSIGN:'secgen73', IN_SUPPORT_SUB:'secgen73',
  PENDING_URGENT:'secgen73', PENDING_SECGEN_URGENT_CONFIRM:'secgen73', IN_SCREENING:'chairman73', // ไม่ควรเกิดกับเคส 7.3 จริง กันไว้เผื่อข้อมูลผิดสาย
  PENDING_CHAIRMAN:'chairman73',
  AGENDA_SET:'agenda73', IN_MEETING:'agenda73', DEFERRED:'agenda73',
  RESOLVED_PENDING:'resolution73', RESOLVED:'resolution73',
  DISPATCHING:'dispatch73', CLOSED:'dispatch73'
};

const STATUS_STEP_72 = {
  PENDING_SECTION_72:'secgen72', PENDING_DIRECTOR_72:'secgen72', PENDING_DEPUTY_72:'deputy72', RETURNED_72:'secgen72',
  PENDING_SECGEN_72:'secgen72',
  PENDING_SUPPORT_ASSIGN_72:'agenda72', IN_SUPPORT_SUB_72:'agenda72', PENDING_URGENT_72:'agenda72', PENDING_SECGEN_URGENT_CONFIRM_72:'agenda72', PENDING_CHAIRMAN_URGENT_72:'agenda72', PENDING_CHAIRMAN_72:'agenda72', IN_SCREENING_72:'agenda72', SCREENING_MORE_INFO_72:'agenda72', PENDING_SIGN_AGENDA_72:'agenda72',
  PENDING_CASE_ADMIN_SCREEN_72:'agenda72', PENDING_CHAIRMAN_ASSIGN_72:'agenda72', PENDING_AFFAIRS_OPINION_72:'agenda72',
  PENDING_INVITE_72:'meeting72', IN_MEETING_72:'meeting72',
  RESOLVED_PENDING_72:'ruling72', PENDING_SIGN_RULING_72:'ruling72',
  PENDING_AREA_NOTICE_72:'dispatch72', DISPATCHING_NACC_72:'dispatch72', PENDING_DISPATCH_GUILTY_72:'dispatch72',
  CLOSED_72:'dispatch72'
};

/* สายอาญา/สายวินัยของมติชี้มูล 7.2 — มติที่บันทึกก่อนมีช่องเลือกสาย (ค่า undefined) ถือว่ามีทั้งสองสาย
   ตรงกับที่ ruling-report เติมข้อความรายงานและ Dashboard นับ (Task 219) */
function hasCriminalTrack72(k){ return k.guiltyCriminal72 !== undefined ? !!k.guiltyCriminal72 : k.resolution72 === 'GUILTY_72'; }
function hasDisciplineTrack72(k){ return k.guiltyDiscipline72 !== undefined ? !!k.guiltyDiscipline72 : k.resolution72 === 'GUILTY_72'; }
function trackStatus72(kase, kind){
  const track = kind === 'criminal' ? kase.criminalTrack72 : kase.disciplinaryTrack72;
  const active = kind === 'criminal' ? hasCriminalTrack72(kase) : hasDisciplineTrack72(kase); // Task 220: ใช้กติกาเดียวกับ bothTracksDone72
  if(!active) return 'N/A';
  return (track && track.status) || 'PENDING';
}
/* สถานะสาย: PENDING / DISPATCHED / RETURNED (Task 282: กจ.8 ปฏิเสธการรับ — นับเป็นยังไม่ส่ง) */
function bothTracksDone72(kase){
  const crimOk = !hasCriminalTrack72(kase) || trackStatus72(kase,'criminal') === 'DISPATCHED';
  const discOk = !hasDisciplineTrack72(kase) || trackStatus72(kase,'disciplinary') === 'DISPATCHED';
  return crimOk && discOk;
}

const CONFIG = {

  returnAllLevels: true,

  urgentAutoDays: 90,

  subQuorumRatio: 0.5,
  subMemberCount: 7,

  eMeetingMode: 'AFTER'
};

const RETURN_SCOPES = [
  { code:'TO_DIRECTOR', label:'ส่งคืน ผอ.กอง / ผอ.สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต',
    note:'ใช้กรณีข้อบกพร่องอยู่ที่การกลั่นกรองของหน่วยงาน เช่น ความเห็นตามลำดับชั้นไม่ครบ' },
  { code:'TO_OWNER', label:'ส่งคืนเจ้าของสำนวนโดยตรง',
    note:'ใช้กรณีข้อบกพร่องอยู่ที่ตัวรายงานแบบ ปปท. ๒-๑๓ หรือพยานหลักฐานต้นทาง' }
];

const MATERIAL_FIELDS = [
  { id:'f_allegation', label:'ข้อกล่าวหา' },
  { id:'f_finding',    label:'ผลการแสวงหาข้อเท็จจริงและพยานหลักฐาน' },
  { id:'f_opinionType',label:'ความเห็นของผู้รับผิดชอบสำนวน' }
];

const DEMO_TODAY = new Date(2026, 7, 4);

function daysUntil(thaiIso){
  const p = String(thaiIso).split('-');
  if(p.length !== 3) return null;
  const target = new Date(+p[0] - 543, +p[1] - 1, +p[2]);
  return Math.round((target - DEMO_TODAY) / 86400000);
}

/* ---------- วันทำการ (หักเสาร์-อาทิตย์อัตโนมัติ, ยังไม่รวมวันหยุดราชการพิเศษ) ----------
   ใช้คำนวณกำหนดเวลาออกมติ 15 วันทำการ ตามมติที่ประชุม 13/08/2569 */
function isWeekend(d){ const day = d.getDay(); return day === 0 || day === 6; }

function addBusinessDays(startDate, days){
  const d = new Date(startDate.getTime());
  let added = 0;
  while (added < days) {
    d.setDate(d.getDate() + 1);
    if (!isWeekend(d)) added++;
  }
  return d;
}

function parseIsoToDate(iso) {
  if (!iso) return null;
  if (iso instanceof Date) return new Date(iso.getTime());
  const str = String(iso).split('T')[0];
  const parts = str.split('-');
  if (parts.length < 3) return new Date(iso);
  let yr = parseInt(parts[0], 10);
  if (yr > 2400) yr -= 543;
  return new Date(yr, parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
}

function businessDaysBetween(startDate, endDate){
  let count = 0;
  const s = parseIsoToDate(startDate);
  const e = parseIsoToDate(endDate);
  if (!s || !e || isNaN(s.getTime()) || isNaN(e.getTime())) return 0;
  s.setHours(0, 0, 0, 0);
  e.setHours(0, 0, 0, 0);
  const d = new Date(s.getTime());
  while (d < e) {
    d.setDate(d.getDate() + 1);
    if (!isWeekend(d)) count++;
  }
  return count;
}

const RESOLUTION_SLA_LIMIT_DAYS = 15;

/* สถานะ "ระหว่างจัดทำมติ" (resolutionStage 1-5) มีกำหนด 15 วันทำการนับจากวันที่บอร์ดมีมติ (resolvedAtIso)
   คืน null เมื่อไม่เข้าเงื่อนไขนี้ (เช่น จัดทำรายงานเสร็จแล้ว) เพื่อให้ slaBadge() ใช้ SLA ปกติของสำนวนแทน */
function resolutionSlaInfo(kase){
  if (kase && kase.status === 'RESOLVED' && kase.resolutionStage && kase.resolutionStage < 6 && kase.resolvedAtIso) {
    const start = parseIsoToDate(kase.resolvedAtIso);
    return { used: businessDaysBetween(start, DEMO_TODAY), limit: RESOLUTION_SLA_LIMIT_DAYS };
  }
  return null;
}
const THAI_MONTHS = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน',
                     'กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];

function thaiDate(iso){
  if(!iso || iso === '—') return '—';
  const p = String(iso).split('-');
  if(p.length !== 3) return iso;
  let year = parseInt(p[0], 10);
  if (!isNaN(year) && year < 2400) {
    year += 543; // แปลงปี ค.ศ. เป็น พ.ศ. เสมอ
  }
  return `${parseInt(p[2],10)} ${THAI_MONTHS[parseInt(p[1],10)-1]} ${year}`;
}
const THAI_DAYS = ['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'];
function thaiDayName(iso){
  const p = String(iso).split('-');
  if(p.length !== 3) return '';
  let year = parseInt(p[0], 10);
  if (year > 2400) year -= 543;
  const d = new Date(year, parseInt(p[1],10) - 1, parseInt(p[2],10));
  return THAI_DAYS[d.getDay()];
}
function slaClass(used, limit){
  if(used > limit) return 'sla-late';
  if(used >= limit - 2) return 'sla-warn';
  return 'sla-ok';
}
function slaLabel(used, limit){
  if(used > limit) return `เกินกำหนด ${used - limit} วัน`;
  return `ใช้ไป ${used}/${limit} วัน`;
}
/* เลขสำนวนที่แสดงให้ผู้ใช้เห็น: เคสที่รับจากกระบวนการไต่สวนใช้ id ของทะเบียนกลางเป็น key จึงต้องแสดงเลขสำนวนจาก payload */
/* เคสตามชีตที่ไม่มีเลขสำนวน (scenarioSource.parallelOf = "ไม่มีเลขสำนวน") แสดง "— (เลขรับเรื่อง …)" ทั้งหน้าจอและแบบพิมพ์
   แต่ kase.id (tcc_no เช่น 9507/2569) ยังเป็นรหัสเคสใน DB / URL ?case= / ปุ่มลัดเหมือนเดิม (Task 227) */
function hasNoCaseNumber(kase){
  const src = kase && kase.scenarioSource;
  return !!src && /ไม่มีเลขสำนวน/.test(String(src.parallelOf || ''));
}
function caseNo(kase){
  if (hasNoCaseNumber(kase)) {
    const recv = kase.scenarioSource['เลขรับเรื่องร้องเรียน'];
    return recv ? `— (เลขรับเรื่อง ${recv})` : '—';
  }
  return (kase && (kase.junction?.payload?.caseNumber || kase.id)) || '';
}
/* ประเภทเลขอ้างอิง (tbl_res_source_ref_type) — kase.sourceRef = { type, no } */
const SOURCE_REF_TYPES = {
  WITNESS_REQUEST:'เลขคำขอคุ้มครองพยาน', PROSECUTOR_CASE:'เลขคดีของพนักงานอัยการ', ADMIN_CASE:'เลขคดีปกครอง',
  DISCLOSURE_REQUEST:'เลขคำขอเปิดเผยข้อมูล', DOCUMENT_NO:'เลขที่หนังสือ', OTHER:'เลขอ้างอิงอื่น'
};
/* เลขที่ใช้แทนเลขสำนวนในหน้ารายการ (เล่ม 4 V2.4 30/12/2569): เลขเรื่อง → ประเภทและเลขอ้างอิง → "—" */
function caseNoSubstitute(kase){
  const recv = kase.scenarioSource && kase.scenarioSource['เลขรับเรื่องร้องเรียน'];
  if (recv) return `เลขเรื่อง ${recv}`;
  const ref = kase.sourceRef || (kase.resolutionData && kase.resolutionData.sourceRef);
  return ref && ref.no ? `${SOURCE_REF_TYPES[ref.type] || SOURCE_REF_TYPES.OTHER} ${ref.no}` : '—';
}
function caseNoListHtml(kase){
  if (hasNoCaseNumber(kase)) {
    return `<span title="ไม่มีเลขสำนวน">${escapeHtml(caseNoSubstitute(kase))}</span>`;
  }
  return escapeHtml(caseNo(kase));
}
/* เลขเรื่องที่เก็บเป็นข้อความ (เช่น case_ref ของวาระ "9507/2569, 3011/2569") — แทนเลขของเคสที่ไม่มีเลขสำนวน
   ด้วยรูปแบบเดียวกับ caseNo() (mode 'full') หรือเลขเรื่อง/เลขอ้างอิง (mode 'list') · ค่าที่เก็บจริงไม่เปลี่ยน (Task 235) */
/* หน้าวาระ/เอกสารประชุมไม่ได้โหลดเคสเข้า CASES — agenda-registry-data.js ส่ง scenarioSource ของสำนวนที่ผูกวาระมาจด
   ไว้ตรงนี้ (มาจาก trr_resolution_data ใน DB) เพื่อให้รู้ว่าเลขไหนเป็นเคสที่ไม่มีเลขสำนวน */
const CASE_REF_SOURCES = {};
function noteCaseRefSource(ref, scenarioSource){
  if (ref && scenarioSource) CASE_REF_SOURCES[ref] = scenarioSource;
}
function caseByRef(ref){
  return CASES.find(c => c.id === ref) || (CASE_REF_SOURCES[ref] ? { id: ref, scenarioSource: CASE_REF_SOURCES[ref] } : null);
}
function caseRefText(text, mode){
  if (isBlankValue(text)) return '';
  return String(text).replace(/\d{1,7}\/\d{4}/g, ref => {
    const kase = caseByRef(ref);
    if (!kase || !hasNoCaseNumber(kase)) return ref;
    return mode === 'list' ? caseNoSubstitute(kase) : caseNo(kase);
  });
}
/* ข้อความที่ใช้ค้นหาเลขเคสในหน้ารายการ — รวมเลขรับเรื่องของเคสที่ไม่มีเลขสำนวน (ค้น 9507 หรือ 0007 ก็เจอ) */
function caseSearchText(kase){
  const recv = hasNoCaseNumber(kase) ? (kase.scenarioSource['เลขรับเรื่องร้องเรียน'] || '') : '';
  return `${(kase && kase.id) || ''} ${recv}`.toLowerCase();
}
/* บันทึกสั่งบรรจุวาระการประชุม (ด่วน) — เอกสารที่ประธานฯ ลงนามในขั้น "สั่งการ" ของเคสด่วนสาย 7.1/7.3 (Task 229)
   ตามไฟล์ลงนามในระบบ v2 ข้อ 5 — แทนคำสั่งแต่งตั้ง ปปท. ๕-๐๒ ที่ออกหลังมีมติ (ลงนามสดนอกระบบ ข้อ ก) */
function isUrgentAgendaCase(kase){
  return !!kase && !isCase72(kase) && !!(kase.urgent || kase.urgentCertified);
}
function urgentAgendaMemoHtml(kase, o){
  const M = mergeField;
  const opt = o || {};
  const reason = String(kase.urgentReason || (kase.resolutionData && kase.resolutionData.urgentReason) || '').trim();
  /* 18/12/2569: ใบด่วนตาม Process Final 17/12 — ความเห็นกำกับใบด่วนของเลขาธิการฯ (1.2) แทนการรับรองของ ผอ.กบค.
     opt.normal=true ใช้เป็นบันทึกเสนอบรรจุวาระทั่วไป (4.1 เรื่องอื่น ๆ) */
  const normal = !!opt.normal;
  const opinion = String(kase.urgentOpinion || (kase.resolutionData && kase.resolutionData.urgentOpinion) || kase.secgenUrgentOpinion || '').trim();
  const sig = opt.signed && opt.sigImg ? `<img class="doc-sig-img" src="${opt.sigImg}" alt="ลายมือชื่อ" style="max-height:56px;margin:0 auto 4px;"><br>` : '';
  return `
    <div class="doc-paper a4-paper active-page" id="docPaperPage">
      <div class="text-center mb-2"><img src="assets/doc_logo.jpg" alt="ตราครุฑ" style="width:62px; height:auto;"></div>
      <div class="doc-secret">ลับ</div>
      <div class="doc-title" style="font-size:20pt;font-weight:700;text-align:center;line-height:1.3;margin-top:4px;">บันทึกข้อความ</div>
      <div style="margin-top:12px;font-size:16pt;line-height:1.5;">
        <div><strong>ส่วนราชการ</strong>&nbsp; สำนักงาน ป.ป.ท. &nbsp; กองบริหารคดี</div>
        <div style="display:flex;gap:2.5em;flex-wrap:wrap;">
          <div><strong>ที่</strong>&nbsp; ปปท ๐๐๐๔/${M('')}</div>
          <div><strong>วันที่</strong>&nbsp; ${M(thaiDate(new Date().toISOString()))}</div>
        </div>
        <div><strong>เรื่อง</strong>&nbsp; ขอบรรจุเรื่องเข้าระเบียบวาระการประชุมคณะกรรมการ ป.ป.ท.${normal ? '' : ' เป็นวาระด่วน'}</div>
      </div>
      <div style="margin-top:12px;font-size:16pt;">เรียน&nbsp; ประธานกรรมการ ป.ป.ท.</div>
      <div class="doc-indent" style="margin-top:12px;font-size:16pt;line-height:1.4;text-indent:2.5em;">
        ตามที่ ${M(kase.ownerOrg || '')} ได้เสนอสำนวนเรื่องที่ <strong>${M(caseNo(kase))}</strong> เรื่อง ${M(kase.subject || '')}${normal ? ' นั้น' : `
        พร้อมเหตุผลความเร่งด่วนว่า ${M(reason || '—')}`}
      </div>
      <div class="doc-indent" style="margin-top:10px;font-size:16pt;line-height:1.4;text-indent:2.5em;">
        ${normal ? 'เลขาธิการคณะกรรมการ ป.ป.ท. ได้พิจารณาให้ความเห็นและลงนามแล้ว (1.1)'
          : `เลขาธิการคณะกรรมการ ป.ป.ท. ได้ให้ความเห็นกำกับใบด่วน (1.2) ว่า ${M(opinion || '—')}`}
      </div>
      <div class="doc-indent" style="margin-top:10px;font-size:16pt;line-height:1.4;text-indent:2.5em;">
        จึงเรียนมาเพื่อโปรดพิจารณาลงนามสั่งบรรจุเรื่องดังกล่าวเข้าระเบียบวาระการประชุมคณะกรรมการ ป.ป.ท.${normal ? '' : ' เป็นวาระด่วน'}ต่อไป
      </div>
      <div style="margin-top:28px; width:60%; margin-left:auto; text-align:center; font-size:16pt; line-height:1.4;">
        ${sig}<div>(ลงชื่อ)...................................................................</div>
        <div style="margin-top:4px;">(${opt.signerName || ''})</div>
        <div style="font-weight:600;">${opt.signerTitle || ''}</div>
        ${opt.signed ? `<div style="font-size:0.8rem; color:#16A34A; margin-top:4px;"><i class="fa-solid fa-certificate me-1"></i>Digital Signature Verified (${opt.cert || ''})</div>` : ''}
      </div>
    </div>`;
}

function getCase(id){
  if (!id) return undefined;
  let found = CASES.find(c => c.id === id);
  if (found) return found;

  // Check localStorage cache
  if (typeof localStorage !== 'undefined') {
    try {
      const cached = JSON.parse(localStorage.getItem('ecmis_live_cases') || '[]');
      if (Array.isArray(cached)) {
        found = cached.find(c => c.id === id);
        if (found) {
          CASES.push(found);
          return found;
        }
      }
    } catch (e) {}
  }
  // Check sessionStorage cache
  if (typeof sessionStorage !== 'undefined') {
    try {
      const cached = JSON.parse(sessionStorage.getItem('ecmis_live_cases') || '[]');
      if (Array.isArray(cached)) {
        found = cached.find(c => c.id === id);
        if (found) {
          CASES.push(found);
          return found;
        }
      }
    } catch (e) {}
  }

  // Local DB (assets/ecmis-localdb.js) is synchronous underneath — same query as the XHR below
  if (typeof window !== 'undefined' && window.ECMISLocalDB && window.ECMISLocalDB.enabled && typeof supabaseRowToCase === 'function') {
    try {
      const { data } = window.ECMISLocalDB.client.from('tbl_res_request')
        .select('*, tbl_cmp_case!inner(*, tbl_cmp_case_accused(*))')
        .eq('tbl_cmp_case.tcc_no', id).eq('is_deleted', false).execSync();
      found = data && data[0] ? supabaseRowToCase(data[0]) : null;
      if (found) {
        CASES.push(found);
        return found;
      }
    } catch (e) { console.error('local getCase lookup failed:', e); }
    return undefined;
  }

  // Synchronous XHR fallback to Supabase if in browser
  if (typeof XMLHttpRequest !== 'undefined' && typeof window !== 'undefined' && typeof supabaseRowToCase === 'function') {
    try {
      const xhr = new XMLHttpRequest();
      const url = `${DEFAULT_SUPABASE_URL}/rest/v1/tbl_res_request?select=*,tbl_cmp_case!inner(*,tbl_cmp_case_accused(*))&tbl_cmp_case.tcc_no=eq.${encodeURIComponent(id)}&is_deleted=eq.false`;
      xhr.open('GET', url, false);
      xhr.setRequestHeader('apikey', DEFAULT_SUPABASE_KEY);
      xhr.setRequestHeader('Authorization', `Bearer ${DEFAULT_SUPABASE_KEY}`);
      xhr.send();
      if (xhr.status >= 200 && xhr.status < 300) {
        const rows = JSON.parse(xhr.responseText);
        if (rows && rows[0]) {
          found = supabaseRowToCase(rows[0]);
          if (found) {
            CASES.push(found);
            return found;
          }
        }
      }
    } catch (e) {}
  }

  return undefined;
}

function rootLinkedCase(kase) {
  return window.ECMISJunctionBridgeA7?.applyLinkedCase?.(kase) || kase;
}
function cacheLiveCases(list) {
  if (!Array.isArray(list) || !list.length) return;
  /* 18/12/2569 (รอบ 2): เรื่องที่โหลดจากฐานข้อมูลต้องผ่าน set2NormalizeCase() ด้วย ไม่งั้นสถานะเก่า (ยืนยันวาระด่วน / เขตรอประธานฯ)
     ทับค่าที่ปรับตาม Process Final แล้ว — เดิม: list = list.map(rootLinkedCase); */
  list = list.map(rootLinkedCase).map(c => { try { set2NormalizeCase(c); } catch (e) {} return c; });
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('ecmis_live_cases', JSON.stringify(list));
    }
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('ecmis_live_cases', JSON.stringify(list));
    }
  } catch (e) {}
  list.forEach(c => {
    if (!c || !c.id) return;
    const idx = CASES.findIndex(x => x.id === c.id);
    if (idx >= 0) {
      Object.assign(CASES[idx], c);
    } else {
      CASES.push(c);
    }
  });
}
/* ใช้แทนการ guard ซ้ำ ๆ ในแต่ละหน้า: ถ้าไม่พบสำนวนตาม id ที่ระบุ จะแจ้งเตือนด้วย
   Flash Toast แล้วพากลับหน้าหลักของบทบาทปัจจุบันทันที (รูปแบบเดียวกับ Page Guard
   ใน renderShell()) — หน้าที่เรียกใช้ยังต้องเช็ก `if (!kase) return;` ต่อเอง
   เพราะ JS ไม่มีทางให้ helper ตัดตอน caller function แทนได้ */
/* Task 244: หน้าที่เรนเดอร์ด้วยข้อมูลในเครื่องก่อนแล้วค่อยโหลดสถานะจริงจาก DB (หน้าบันทึกมติ) — ถ้าสถานะจริงต่างจากที่เรนเดอร์ไป
   แถบปุ่ม/สิทธิ์แก้ไข/ป้ายสถานะ/แถบขั้นตอนจะค้างตามสถานะเก่า (เช่น 0012/2565 DB = รอบรรจุวาระ แต่หน้าล็อกว่า "อยู่ที่เลขาฯ")
   จึงเก็บข้อมูลจริงลงเครื่องแล้วโหลดหน้าใหม่ครั้งเดียว · คืน true เมื่อกำลังโหลดใหม่ (กันวนด้วย sessionStorage) */
function applyLiveCase(kase, live){
  const stale = kase.status !== live.status;
  Object.assign(kase, live);
  const stored = CASES.find(c => c.id === kase.id);
  if (stored && stored !== kase) Object.assign(stored, live);
  saveCases();
  if (!stale) return false;
  const key = 'ecmis_live_reload_' + kase.id;
  try {
    if (sessionStorage.getItem(key) === live.status) return false;
    sessionStorage.setItem(key, live.status);
  } catch (e) { return false; }
  location.reload();
  return true;
}
/* Task 248: ช่องวันที่ประชุมคณะอนุกลั่นกรองฯ ใช้ปฏิทินของเบราว์เซอร์ (type=date) เหมือนช่องวันที่อื่นของ กจ.7
   ระบบเก็บวันที่แบบ ISO ปี พ.ศ. (เช่น 2569-05-28) — ปฏิทินคืนปี ค.ศ. จึงบวก 543 ให้ทันทีที่เลือก และแปลงค่าเดิมแบบ วว/ดด/ปปปป */
function toBuddhistIsoDate(v){
  const t = String(v || '').trim();
  let m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (m) return Number(m[1]) < 2400 ? `${Number(m[1]) + 543}-${m[2]}-${m[3]}` : t;
  m = /^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/.exec(t);
  if (m) {
    const y = Number(m[3]) < 2400 ? Number(m[3]) + 543 : Number(m[3]);
    return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  }
  return t;
}
function initMeetingDateInput(el){
  if (!el) return;
  el.type = 'date';
  el.removeAttribute('placeholder');
  el.value = toBuddhistIsoDate(el.value);
  el.addEventListener('change', () => { el.value = toBuddhistIsoDate(el.value); });
}
function requireCase(id){
  const kase = getCase(id);
  if (!kase) {
    sessionStorage.setItem('ecmis_flash_toast', JSON.stringify({
      type: 'warn',
      message: `ไม่พบสำนวน "${id}" ในระบบ — ระบบได้นำท่านกลับมายังหน้าหลัก`
    }));
    location.href = homeHref();
  }
  return kase;
}
function getRole(id){
  const found = ROLES.find(r => r.id === id);
  if (found) return found;
  if (id === 'chair_office') return ROLES.find(r => r.id === 'chairman') || ROLES[0];
  if (id === 'board_ex') return ROLES.find(r => r.id === 'board') || ROLES[0];
  if (id === 'sup_chair' || id === 'sup_sec' || id === 'sup_asst') return ROLES.find(r => r.id === 'support_sub') || ROLES[0];
  if (id === 'board_sec') return ROLES.find(r => r.id === 'board_sec') || ROLES[0];
  if (id === 'secgen' || id === 'deputy_sg') return ROLES.find(r => r.id === 'secgen') || ROLES[0];
  return ROLES.find(r => r.id === 'affairs') || ROLES[0];
}

// ผู้ใช้งานที่ได้รับอนุญาตให้เข้าสู่ระบบ (Cleansed 6 Users)
/* 18/12/2569 (Process Final 17/12): ซ่อน deputy และ dir_case จากตัวสลับบทบาท/การเข้าสู่ระบบ (ไม่มีในเลน flow) · เพิ่ม anon_sub (กระบวนการ 3)
   เปิดกลับ: เติม 'deputy' และ 'dir_case' กลับเข้ารายการ (และตั้ง SHOW_DEPUTY_STEP=true) */
const LOGIN_ALLOWED_ROLE_IDS = [
  ...(SHOW_DEPUTY_STEP ? ['deputy'] : []),
  'secgen',
  /* ชุดที่ 2: ซ่อน support_sub (คณะอนุสนับสนุนฯ ย้ายไปกิจกรรมที่ 5) */
  'subcommittee',
  'anon_sub',
  'chairman',
  'board_sec',
  'board',
  'affairs',
  'case_admin',
  /* 30/12/2569: เปิด ผอ.กบค. กลับ (RES-039/RES-040) และเพิ่มผู้ดูแลระบบ (RES-044) ตามเล่ม 4 V2.4 */
  'dir_case',
  'sysadmin'
];

function roleIdForLogin(username){
  const u = String(username || '').trim().toLowerCase();
  if(!u) return null;
  const role = ROLES.find(r => LOGIN_ALLOWED_ROLE_IDS.includes(r.id) && r.login && r.login.toLowerCase() === u);
  return role ? role.id : null;
}

/* Centralized Page Permissions Matrix (RBAC & Page Guard)
   30/12/2569: หน้ารายการ/เมนูตาม "บทบาทการใช้โปรแกรม กิจกรรมที่ 7" ฉบับ 30/12/2569
   หน้ารายละเอียดยังให้บทบาทอื่นเปิดดูได้อย่างเดียวตามเงื่อนไขการเข้าถึงในเล่ม 4 V2.4 */
const OFFICE_STAFF_ROLES = ['owner', 'director', 'deputy', 'section_head', 'legal', 'admin']; // บุคลากรสำนักงาน ป.ป.ท.
const REGISTRY_ROLES = ['dir_case', 'affairs', 'case_admin', 'board_sec', 'secgen', ...OFFICE_STAFF_ROLES]; // RES-021, RES-022
const PAGE_PERMISSIONS = {
  // Main Inbox Screens
  'inbox.html': ['secgen', 'chairman', 'affairs', 'owner', 'director', 'deputy', 'section_head', 'legal', 'admin', 'dir_case'],
  'support-subcommittee-inbox.html': ['support_sub', 'sup_chair', 'sup_sec', 'sup_asst'],
  'subcommittee-inbox.html': ['subcommittee'],  // RES-012
  'board-inbox.html': ['board', 'board_ex', 'chairman'],  // RES-010
  'resolution-inbox.html': ['board_sec'], // หน้านี้เฉพาะ board_sec เท่านั้น — บังคับซ้ำในตัวหน้าเองด้วย (ดูคอมเมนต์ resolution-inbox.html)
  'meeting-report.html': ['board_sec'],  // RES-017
  'dashboard.html': REGISTRY_ROLES,  // RES-022
  'director-list.html': ['dir_case'],   // RES-039
  'director-sign.html': ['dir_case'],   // RES-040
  'master-data.html': ['sysadmin'],     // RES-044
  'followup-dashboard.html': REGISTRY_ROLES,  // RES-022 ส่วนติดตามผลมติ
  'case-register.html': REGISTRY_ROLES,  // RES-021
  'number-registry.html': ['affairs', 'board_sec', 'case_admin'],  // RES-029 ทะเบียนคุมเลขสารบรรณ
  'resolution-dispatch.html': ['board_sec'],  // RES-033 / RES-034 (5.5 / 5.6)
  'additional-inquiry.html': ['affairs', 'board_sec', 'case_admin'],          // 6.4 รายงานการไต่สวนเพิ่มเติม (Option B)
  'm38-inbox.html': ['deputy', 'secgen'],   // Task 240 รายงานผล ม.38
  'm38-review.html': ['deputy', 'secgen'],
  'register.html': REGISTRY_ROLES,  // RES-021

  // หน้ารายการ/รายละเอียดของ role กองบริหารคดี (case_admin)
  'case-admin-inbox.html': ['case_admin'],
  'case-admin-detail.html': ['case_admin'],
  'affairs-case-detail.html': ['chairman'],  // 2026-09-30: ประธานฯ ลงรับ/คัดกรองสาย 7.2 แทน affairs (ชื่อไฟล์คงเดิมเพื่อไม่ให้ลิงก์/route แตก)
  'affairs-opinion.html': ['affairs'],  // 2026-09-30: กลุ่มงานกิจการฯ ทำความเห็นเสนอ (ทางไม่ยุ่งยาก 7.2)

  // Registry Screens (Strictly removed for chairman & affairs per rules — case_admin ก็ไม่ให้ เพื่อความปลอดภัย มี home ของตัวเองแล้ว)
  'agenda-registry.html': ['board_sec'],  // RES-005
  /* 18/12/2569: กระบวนการ 3 บัตรสนเท่ห์ */
  'anonymous-inbox.html': ['anon_sub'],  // RES-031
  'anonymous-review.html': ['anon_sub'],  // RES-032
  'agenda-registry-detail.html': ['board_sec', 'board', 'board_ex', 'support_sub'],
  'agenda-detail.html': ['board_sec', 'board', 'board_ex', 'support_sub'],

  // Detail / Document Screens (Comprehensive coverage with Edit Gate inside page)
  'approval-review.html': ['secgen', 'affairs', 'owner', 'director', 'deputy', 'section_head', 'board_sec', 'chairman', 'board', 'board_ex', 'case_admin', 'dir_case'],
  'review.html': ['secgen', 'affairs', 'owner', 'director', 'deputy', 'section_head', 'board_sec', 'chairman', 'board', 'board_ex', 'case_admin'],
  'support-subcommittee.html': ['support_sub', 'sup_chair', 'sup_sec', 'sup_asst', 'affairs', 'secgen', 'board_sec', 'chairman', 'board', 'board_ex', 'case_admin'],
  'chairman-agenda.html': ['chairman', 'affairs', 'board_sec', 'secgen', 'board', 'board_ex', 'case_admin'],
  'chairman.html': ['chairman', 'affairs', 'board_sec', 'secgen', 'board', 'board_ex', 'case_admin'],
  'subcommittee-screening.html': ['subcommittee', 'affairs', 'chairman', 'secgen', 'board_sec', 'board', 'board_ex', 'case_admin'],
  'screening.html': ['subcommittee', 'affairs', 'chairman', 'secgen', 'board_sec', 'board', 'board_ex', 'case_admin'],
  'order-m24.html': ['secgen', 'chairman', 'affairs', 'board_sec', 'board', 'board_ex', 'owner', 'director', 'deputy', 'section_head', 'case_admin'],
  'order.html': ['secgen', 'chairman', 'affairs', 'board_sec', 'board', 'board_ex', 'owner', 'director', 'deputy', 'section_head', 'case_admin'],
  'board-resolution.html': ['board_sec', 'affairs', 'chairman', 'board', 'board_ex', 'secgen', 'case_admin'],
  'resolution.html': ['board_sec', 'affairs', 'chairman', 'board', 'board_ex', 'secgen', 'case_admin'],
  'resolution-72.html': ['board_sec', 'affairs', 'chairman', 'board', 'board_ex', 'secgen', 'case_admin'],
  'ruling-report.html': ['board_sec', 'affairs', 'chairman', 'secgen', 'board', 'board_ex', 'case_admin'],
  'urgent-agenda.html': ['dir_case', 'chairman', 'affairs', 'secgen', 'board_sec', 'board', 'board_ex', 'case_admin'],
  // ผอ.กบค. ออกเลขทะเบียนคุม/มอบหมายคณะอนุสนับสนุน (2026-09-28) — role อื่นเปิดดูใบบันทึกซับซ้อนได้อย่างเดียว
  'dir-case-support-assign.html': ['dir_case', 'secgen', 'support_sub', 'sup_chair', 'sup_sec', 'sup_asst'],
  // ผอ.กบค. พิจารณาเห็นชอบคำสั่ง 6.1.4/6.2.1 และหนังสือลงโทษ 7.2.1 ก่อนเสนอผู้ลงนาม (22/11/2569) — role อื่นเปิดอ่าน
  'dir-case-approve.html': ['dir_case', 'affairs', 'secgen', 'chairman', 'case_admin'],
  'agenda-set.html': ['board_sec', 'affairs', 'chairman', 'board', 'board_ex', 'secgen', 'case_admin'],
  'agenda.html': ['board_sec', 'affairs', 'chairman', 'board', 'board_ex', 'secgen', 'case_admin'],
  'agenda-meeting-docs.html': ['board_sec', 'affairs', 'chairman', 'board', 'board_ex', 'secgen', 'case_admin'],
  'meeting-docs.html': ['board_sec', 'affairs', 'chairman', 'board', 'board_ex', 'secgen', 'case_admin'],
  'login.html': null,
  'index.html': null
};

function canAccessPage(pageName, roleId){
  const cleanPage = (pageName || '').split('?')[0].split('#')[0];
  const perms = PAGE_PERMISSIONS[cleanPage];
  if (perms === undefined || perms === null) return true;
  return Array.isArray(perms) && perms.includes(roleId);
}

/* current role — เก็บใน sessionStorage เพื่อให้สลับข้ามหน้าได้ */
function currentRoleId(){ return sessionStorage.getItem('ecmis_role') || 'affairs'; }
function setRole(id, opts){
  sessionStorage.setItem('ecmis_role', id);
  noteDemoRoleSwitch(id, 'topbar');
  const r = getRole(id);
  if (r && r.login) {
    sessionStorage.setItem('ecmis_username', r.login);
  }
  const page = (location.pathname.split('/').pop() || '').split('?')[0];
  /* ตัวสลับบน topbar (Task 207): ไปหน้าแรกของบทบาทใหม่เสมอ */
  if ((opts && opts.home) || !canAccessPage(page, id)) {
    location.href = homeHref(id);
    return;
  }
  location.reload();
}
function currentRole(){ return getRole(currentRoleId()); }

/* คณะที่ role 'subcommittee' กำลังดูอยู่ — role เดียวสลับดูได้ทั้ง 8 คณะ (เก็บใน sessionStorage
   แยกจาก ecmis_role เพราะไม่ใช่ identity เปลี่ยนแค่ scope ข้อมูลที่มองเห็น) */
const SUBCOMMITTEE_TEAMS = ['คณะที่ 1','คณะที่ 2','คณะที่ 3','คณะที่ 4','คณะที่ 5','คณะที่ 6','คณะที่ 7','คณะที่ 8'];
function currentSubTeam(){
  return sessionStorage.getItem('ecmis_subcommittee_team')
    || (getRole('subcommittee') || {}).defaultTeam
    || SUBCOMMITTEE_TEAMS[0];
}
function setSubTeam(team){
  if (!SUBCOMMITTEE_TEAMS.includes(team)) return;
  sessionStorage.setItem('ecmis_subcommittee_team', team);
  location.reload();
}

/* กลุ่มงานที่ role 'support_sub' (และ alias sup_chair/sup_sec/sup_asst) กำลังดูอยู่ — มิเรอร์
   currentSubTeam/setSubTeam ของ 'subcommittee' ทุกประการ (sessionStorage-only + reload) */
const SUPPORT_GROUPS = ['group1', 'group2'];
const SUPPORT_GROUP_LABELS = { group1: 'กลุ่มงานสนับสนุนฯ 1', group2: 'กลุ่มงานสนับสนุนฯ 2' };
function currentSupportGroup(){
  return sessionStorage.getItem('ecmis_support_sub_group')
    || (getRole('support_sub') || {}).defaultGroup
    || SUPPORT_GROUPS[0];
}
function setSupportGroup(group){
  if (!SUPPORT_GROUPS.includes(group)) return;
  sessionStorage.setItem('ecmis_support_sub_group', group);
  location.reload();
}

function isAuthed(){ return sessionStorage.getItem('ecmis_authed') === '1'; }
function currentUsername(){ return sessionStorage.getItem('ecmis_username') || ''; }
function logout(){
  sessionStorage.removeItem('ecmis_authed');
  sessionStorage.removeItem('ecmis_role');
  sessionStorage.removeItem('ecmis_username');
  sessionStorage.removeItem('ecmis_flash_toast');
  window.ECMISAuth?.logout?.();
  localStorage.removeItem('ecmis-transform-auth-v1');
  localStorage.removeItem('ecmis-auth');
  /* ไม่ส่ง next — หน้า login กลางพาบัญชี ก7 ไป board-resolution/inbox.html เอง (ACT_ENTRY ใน auth.js) */
  location.href = hubLoginHref();
}
/* หน้า login กลาง (root) ของ Hub — ออกจากระบบ/ยังไม่ login ใน ก7 ไปที่นี่ แล้ว next พากลับ (Task 264)
   board-resolution/login.html ยังอยู่ แต่ไม่ถูกเรียกจากระบบแล้ว */
function hubLoginHref(next){
  return '../login.html' + (next ? '?next=' + encodeURIComponent(next) : '');
}

function inboxFor(roleId){
  return CASES.filter(c => STATUS[c.status] && STATUS[c.status].owner === roleId);
}

function canAct(kase, roleId){
  const st = STATUS[kase.status];
  if(!st || st.scope === 'UPSTREAM') return false;
  if(roleId === 'support_sub' || roleId === 'sup_chair' || roleId === 'sup_sec' || roleId === 'sup_asst') {
    return st.owner === 'support_sub' || kase.status === 'IN_SUPPORT_SUB' || kase.status === 'IN_SUPPORT_SUB_72';
  }
  return st.owner === roleId;
}

function canRecall(kase, roleId){
  if(roleId !== 'owner') return false;
  return ['PENDING_SECTION','PENDING_DIRECTOR'].includes(kase.status);
}

function inResFolder() {
  return (typeof location !== 'undefined') && (
    (location.pathname || '').includes('/res/') ||
    (location.pathname || '').endsWith('/res')
  );
}

/* Dynamic Asset Path Resolver */
function assetUrl(relPath) {
  const p = (relPath || '').replace(/^\/+/, '');
  return inResFolder() ? `../assets/${p}` : `assets/${p}`;
}

/* Supabase Singleton Provider */
const DEFAULT_SUPABASE_URL = 'https://ljhabbwjxnoucrcrsoii.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_2Bps-dWMZHz_7cs3BppF6A_ul1_A_xd';

/* ===== Demo Mode (คู่มือเดิน Flow / ผังกระบวนงาน) — ใช้กับต้นแบบเท่านั้น ไม่ใช่การยืนยันตัวตนจริง =====
   - ?demo_role=<id> : สลับบทบาททันทีโดยไม่ต้องออกจากระบบ (เฉพาะ 10 บทบาทสาธิต)
   - หน้าที่เปิดในกรอบของ flow-guide.html (window.name = 'a7guide-frame') ในโหมดสาธิต ได้ Supabase client
     ที่ไม่ส่งคำขอเขียน (POST/PATCH/PUT/DELETE) แต่ตอบกลับเหมือนสำเร็จ และแจ้งกรอบแม่ว่ามีการกดดำเนินการ
   - สถานะคู่มือเก็บใน localStorage 'ecmis_a7_demo' (ดู assets/a7-flow-common.js) */
const A7_DEMO_KEY = 'ecmis_a7_demo';
function readDemoSession(){ try { return JSON.parse(localStorage.getItem(A7_DEMO_KEY) || 'null'); } catch (e) { return null; } }
function applyDemoRoleParam(){
  try {
    const r = new URLSearchParams(location.search).get('demo_role');
    if (!r || !LOGIN_ALLOWED_ROLE_IDS.includes(r)) return;
    const ro = getRole(r);
    sessionStorage.setItem('ecmis_role', r);
    sessionStorage.setItem('ecmis_username', (ro && ro.login) || r);
    sessionStorage.setItem('ecmis_authed', '1');
    noteDemoRoleSwitch(r, 'deep-link');
  } catch (e) { /* ignore */ }
}
function noteDemoRoleSwitch(roleId, via){
  try {
    const s = readDemoSession();
    if (!s || !s.scenario_id || s.active_role === roleId) return;
    s.active_role = roleId;
    s.active_account = (getRole(roleId) || {}).login || roleId;
    (s.workflow_history = s.workflow_history || []).push({ t: new Date().toISOString(), type: 'role-switch', role: roleId, via });
    localStorage.setItem(A7_DEMO_KEY, JSON.stringify(s));
  } catch (e) { /* ignore */ }
}
function inGuideFrame(){ try { return window.name === 'a7guide-frame' && window.parent !== window; } catch (e) { return false; } }
function demoReadOnly(){
  if (!inGuideFrame()) return false;
  const s = readDemoSession();
  return !s || s.mode !== 'live';
}
function demoGuardFetch(baseFetch){
  return function (input, init) {
    const method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    const url = String((input && input.url) || input || '');
    const write = /^(POST|PATCH|PUT|DELETE)$/.test(method) && !/\/rpc\//.test(url);
    if (write && inGuideFrame()) { try { window.parent.postMessage({ type: 'a7-supabase-write', method, url: url.split('?')[0].slice(-60), blocked: demoReadOnly() }, '*'); } catch (e) { /* ignore */ } }
    if (write && demoReadOnly()) {
      return Promise.resolve(new Response('[]', { status: 200, headers: { 'Content-Type': 'application/json' } }));
    }
    return baseFetch(input, init);
  };
}
/* ===== ตัวช่วยสาธิตบนหน้าจอจริง (assets/a7-demo-helper.js) =====
   - ปุ่มลอยมุมซ้ายล่าง กดแล้วจึงโหลดแผง · ซ่อนถาวรด้วย ?helper=0 หรือปุ่มในแผง เรียกกลับด้วย ?helper=1 หรือปุ่มในคู่มือ
   - เปิดตัวช่วย = พื้นที่ลองกด: ทุกปุ่มทำงานตามปกติ แต่ข้อมูลที่บันทึกอยู่ในหน่วยความจำของหน้านี้เท่านั้น เปลี่ยนหน้าแล้วกลับเป็นค่าเดิม
   - สถานะแยกตามแท็บ (sessionStorage) */
const A7H_KEY = 'a7_helper', A7H_HIDE = 'a7_helper_hidden';
const A7H_SRC = (document.currentScript && document.currentScript.src) || '';
let a7hState = null;
const demoHelper = (function(){
  const read = () => { try { return JSON.parse(sessionStorage.getItem(A7H_KEY) || '{}') || {}; } catch (e) { return {}; } };
  const state = () => a7hState || (a7hState = read());
  const save = p => { a7hState = Object.assign(state(), p); try { sessionStorage.setItem(A7H_KEY, JSON.stringify(a7hState)); } catch (e) { /* ignore */ } return a7hState; };
  const top = () => { try { return window.top === window; } catch (e) { return false; } };
  const sandbox = () => { const s = state(); return !!s.on && !s.live && top(); };
  const hidden = () => { try { return localStorage.getItem(A7H_HIDE) === '1'; } catch (e) { return false; } };
  /* แถบปุ่มลอยด้านล่างต้องไม่ถูกบัง */
  const bottomGap = () => { const b = document.querySelector('.action-bar'); if (!b) return 16; const r = b.getBoundingClientRect(); return r.height && r.bottom > innerHeight - 40 && r.top < innerHeight ? Math.round(innerHeight - r.top) + 8 : 16; };

  /* พื้นที่ลองกด */
  let touched = false;
  const overlay = new Map();
  /* ค่าหน้าตาของจอ การเข้าสู่ระบบ และสถานะตัวช่วย เก็บตามปกติ */
  const pass = (k, v) => k === A7H_HIDE || k === A7_DEMO_KEY || /auth|color_mode|sidebar|font_step/i.test(k) || v === '0' || v === '1';
  (function install(){
    try {
      const P = Storage.prototype, g = P.getItem, s = P.setItem, r = P.removeItem, ls = window.localStorage;
      P.getItem = function (k) { return this === ls && overlay.has(String(k)) ? overlay.get(String(k)) : g.call(this, k); };
      P.setItem = function (k, v) { if (this === ls && sandbox() && !pass(String(k), String(v))) { overlay.set(String(k), String(v)); touched = true; return; } if (this === ls) overlay.delete(String(k)); return s.call(this, k, v); };
      P.removeItem = function (k) { if (this === ls && sandbox() && !pass(String(k), '')) { overlay.set(String(k), null); touched = true; return; } if (this === ls) overlay.delete(String(k)); return r.call(this, k); };
      if (window.IDBObjectStore) ['put', 'add', 'delete', 'clear'].forEach(m => { const o = IDBObjectStore.prototype[m]; IDBObjectStore.prototype[m] = function () { return sandbox() ? this.count() : o.apply(this, arguments); }; });
      if (typeof window.fetch === 'function') { const f = window.fetch; window.fetch = function (i, n) { const m = String((n && n.method) || (i && i.method) || 'GET').toUpperCase(); return sandbox() && /^(POST|PATCH|PUT|DELETE)$/.test(m) ? Promise.resolve(new Response('[]', { status: 200, headers: { 'Content-Type': 'application/json' } })) : f.apply(this, arguments); }; }
    } catch (e) { console.error('demo sandbox', e); }
  })();

  let loading = null;
  const base = A7H_SRC.replace(/[^/]*$/, '');
  const js = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + f + '?v=20261230-h4'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  function load(){
    return loading || (loading = (async () => { if (!window.A7FLOW) await js('a7-flow-data.js'); if (!window.A7Flow) await js('a7-flow-common.js'); if (!window.A7HelperUI) await js('a7-demo-helper.js'); })().catch(e => { loading = null; throw e; }));
  }
  function open(){
    save({ on: true, min: false });
    const c = document.getElementById('a7HelperChip'); if (c) c.remove();
    const had = !!window.A7HelperUI;
    return load().then(() => { if (had) window.A7HelperUI.open(); }).catch(() => { save({ on: false }); chip(); toast('เปิดตัวช่วยไม่สำเร็จ ลองใหม่อีกครั้ง', 'danger'); });
  }
  /* ข้อมูลที่ลองกดค้างอยู่ในหน้านี้ ต้องโหลดใหม่ก่อนกลับไปบันทึกจริง */
  function leave(){ if (touched) location.reload(); }
  function close(){ save({ on: false, live: false, spot: false }); if (window.A7HelperUI) window.A7HelperUI.close(); if (touched) leave(); else chip(); }
  function hide(){ try { localStorage.setItem(A7H_HIDE, '1'); } catch (e) { /* ignore */ } close(); const c = document.getElementById('a7HelperChip'); if (c) c.remove(); }
  async function setLive(on){
    if (on) {
      const r = await Swal.fire({ icon: 'warning', title: 'เปลี่ยนเป็นบันทึกจริง?', text: 'ปุ่มบันทึกและลงนามจะเปลี่ยนข้อมูลของต้นแบบในเบราว์เซอร์นี้ เรื่องตัวอย่างบางเรื่องอาจใช้กับขั้นเดิมไม่ได้', showCancelButton: true, confirmButtonText: 'บันทึกจริง', cancelButtonText: 'ยกเลิก', reverseButtons: true });
      if (!r.isConfirmed) return false;
    }
    save({ live: on }); location.reload(); return true;
  }
  /* วางข้างเมนูซ้าย ไม่บังปุ่มออกจากระบบ */
  const chipLeft = () => { const s = document.getElementById('appSidebar'); return Math.max(0, s ? Math.round(s.getBoundingClientRect().right) : 0) + 16; };
  function chip(){
    if (hidden() || state().on || document.getElementById('a7HelperChip')) return;
    const b = document.createElement('button');
    b.id = 'a7HelperChip'; b.type = 'button'; b.className = 'no-print';
    b.style.cssText = `position:fixed;left:${chipLeft()}px;bottom:${bottomGap()}px;z-index:1080;background:#0a2647;color:#fff;border:2px solid #c9a227;border-radius:999px;padding:.4rem .85rem;font:600 .85rem Sarabun,sans-serif;box-shadow:0 6px 18px rgba(8,43,80,.25)`;
    b.innerHTML = '<i class="fa-solid fa-route me-1"></i>ตัวช่วยสาธิต';
    b.addEventListener('click', open);
    document.body.appendChild(b);
    const g = document.getElementById('a7GuideChip'); if (g) g.style.bottom = (bottomGap() + 46) + 'px';
  }
  function mount(){
    if (!top()) return;
    const q = new URLSearchParams(location.search).get('helper');
    try { if (q === '0') localStorage.setItem(A7H_HIDE, '1'); if (q === '1') localStorage.removeItem(A7H_HIDE); } catch (e) { /* ignore */ }
    if (q === '0') { save({ on: false }); return; }
    if (hidden()) return;
    if (q === '1' || state().on) open(); else { chip(); setTimeout(() => { const c = document.getElementById('a7HelperChip'); if (c) { c.style.bottom = bottomGap() + 'px'; c.style.left = chipLeft() + 'px'; } }, 1500); }
  }
  return { state, save, sandbox, hidden, bottomGap, open, close, hide, setLive, mount };
})();
function renderDemoGuideChip(){
  try {
    if (window.top !== window) return;
    const s = readDemoSession();
    if (!s || !s.scenario_id || document.getElementById('a7GuideChip')) return;
    const a = document.createElement('a');
    a.id = 'a7GuideChip';
    a.href = 'flow-guide.html?resume=1';
    a.className = 'no-print';
    a.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:1080;background:#0a2647;color:#fff;border-radius:999px;padding:.4rem .85rem;font:600 .8rem Sarabun,sans-serif;box-shadow:0 6px 18px rgba(8,43,80,.25);text-decoration:none';
    a.innerHTML = '<i class="fa-solid fa-route me-1"></i>กลับคู่มือเดิน Flow' + (s.scenario_name ? ' · ' + escapeHtml(String(s.scenario_name).slice(0, 40)) : '');
    document.body.appendChild(a);
  } catch (e) { /* ignore */ }
}

function getSupabaseClient(url, key, customOpts) {
  if (window.__ecmisSupabaseClient) {
    return window.__ecmisSupabaseClient;
  }
  const targetUrl = url || DEFAULT_SUPABASE_URL;
  const targetKey = key || DEFAULT_SUPABASE_KEY;
  const defaultOpts = {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  };
  const opts = customOpts ? Object.assign({}, defaultOpts, customOpts) : defaultOpts;
  if (inGuideFrame() && typeof fetch === 'function') {
    opts.global = Object.assign({}, opts.global || {}, { fetch: demoGuardFetch(fetch.bind(window)) });
  }
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    window.__ecmisSupabaseClient = window.supabase.createClient(targetUrl, targetKey, opts);
    return window.__ecmisSupabaseClient;
  }
  return null;
}

/* Central audit-trail writer for tbl_res_request_event (the "audit trail กลาง" documented
   on the table itself — timeline/dashboard/public-status features read from here).
   Call this right after any successful real trr_status write to Supabase; never call it
   from ECMIS.Model.CaseStore.update() paths, since those don't touch the real row at all.
   Best-effort: a logging failure must never block the caller's actual state transition. */
/* Task 239: หน้าที่เปลี่ยนไปหน้าถัดไปทันทีหลังบันทึก (ไม่มี popup ให้รอกดแล้ว) ต้องรอคำขอบันทึกที่ยังค้างก่อน
   ไม่งั้นเบราว์เซอร์ตัดคำขอทิ้งกลางทาง — รอสูงสุด 3 วินาทีแล้วไปต่อ */
const PENDING_SAVES = new Set();
function trackSave(promise){
  const p = Promise.resolve(promise);
  PENDING_SAVES.add(p);
  p.then(() => PENDING_SAVES.delete(p), () => PENDING_SAVES.delete(p));
  return p;
}
async function goAfterSaves(href){
  if (PENDING_SAVES.size) {
    await Promise.race([Promise.allSettled([...PENDING_SAVES]), new Promise(r => setTimeout(r, 3000))]);
  }
  location.href = href;
}
function logRequestEvent(trrId, fromStatus, toStatus, opts) {
  return trackSave(logRequestEventNow(trrId, fromStatus, toStatus, opts));
}
async function logRequestEventNow(trrId, fromStatus, toStatus, opts) {
  if (!trrId) return null;
  const sb = getSupabaseClient();
  if (!sb) return null;
  const o = opts || {};
  let eventType = o.type;
  if (!eventType && fromStatus && toStatus) {
    const matches = transitionsBetween(fromStatus, toStatus);
    eventType = (matches[0] && matches[0].event) || 'STATUS_CHANGE';
  }
  const role = (typeof currentRole === 'function') ? currentRole() : null;
  try {
    // trre_from_status/trre_to_status are CHAR(3) columns mirroring STATUS_CODE
    // (same encoding as trr_status), not the readable ECMIS.STATUS key names.
    const { error } = await sb.from('tbl_res_request_event').insert({
      trr_id: trrId,
      trre_type: eventType || 'STATUS_CHANGE',
      trre_from_status: (fromStatus && STATUS_CODE[fromStatus]) || null,
      trre_to_status: (toStatus && STATUS_CODE[toStatus]) || null,
      trre_actor_role: o.actorRole || (role && role.id) || null,
      trre_note: o.note || null,
      trre_data: o.data || null
    });
    if (error) throw error;
  } catch (e) {
    console.error('logRequestEvent failed (non-blocking):', e);
  }
  return null;
}

/* Shared status-write helper (เดิมโค้ดซ้ำอยู่ใน resolution-inbox.html/inbox.html แยกกัน) — เขียน
   trr_status จริงถ้ามี sb+trr_id แล้ว log audit event ทันทีที่เขียนสำเร็จ, mutate kase.status ในหน่วย
   ความจำเสมอ (แม้ไม่มี sb/trr_id) เพื่อให้ UI ในหน้าปัจจุบันอัปเดตทันทีเหมือนพฤติกรรมเดิม */
/* ---------- เริ่มเคสใหม่ (เล่นซ้ำ) — กด R สามครั้งบนหน้าที่มี ?case= (Task 191) ----------
   คืนเคสไปต้นสายของ กจ.7 (รองเลขาธิการฯ: 004 สาย 7.1/7.3, 102 สาย 7.2) โดยเก็บเฉพาะข้อมูลต้นทาง
   (procType, scenarioSource, junction*, source* ยกเว้น sourceReturn) ล้างทุกอย่างที่เกิดระหว่างเล่น
   ไม่แตะข้อมูล Hub/กิจกรรมอื่น · เคสใน RESET_PROTECTED_CASES รีเซ็ตไม่ได้
   Task 200: 0001/0005 เป็นเคสหลักที่ใช้เล่นแล้ว (แทน 9501/9505) จึงเลิกกัน แต่กล่องยืนยันเตือนว่าเป็นเคสตามชีต */
const RESET_PROTECTED_CASES = [];
const SCENARIO_SHEET_CASES = ['0001/2569', '0005/2569'];
const resetKeepKey = k => k === 'procType' || k === 'lineSwitch' || k === 'scenarioSource' || k === 'staleAgendaLinks' || /^junction/.test(k) || (/^source/.test(k) && k !== 'sourceReturn');

/* แถวผูกวาระ (tbl_res_calendar_item_case) ที่ค้างจากการเล่นรอบก่อน — DB ไม่ให้ soft-delete จึงจำ trcic_id
   ไว้ใน trr_resolution_data.staleAgendaLinks แล้วทุกหน้าที่อ่านแถวผูกวาระข้ามแถวเหล่านี้ (Task 196)
   link ต้องมี trcic_id และ trr_resolution_data ของคำขอ (embed tbl_res_request หรือส่ง resolutionData มาเอง) */
function isStaleAgendaLink(link, resolutionData) {
  if (!link) return false;
  const rd = resolutionData || (link.tbl_res_request && link.tbl_res_request.trr_resolution_data) || {};
  return Array.isArray(rd.staleAgendaLinks) && rd.staleAgendaLinks.includes(link.trcic_id);
}

function resetTargetStatus(kase) {
  return isCase72(kase) ? 'PENDING_DEPUTY_72' : 'PENDING_DEPUTY';
}

/* สลับสายเคสตามชีต (K×3) — เอกสารต้นทางของแต่ละสาย และขั้นเริ่ม (รองเลขาฯ) */
const SWITCH_LINE_DOC = { '7.1': '213', '7.2': '644', '7.3': 'GENERAL' };
const SWITCH_LINE_DEFAULT_GENERAL = 'SPECIAL_TASK_73';
const SWITCH_LINE_NAME = {
  '7.1': '7.1 ไต่สวนเบื้องต้น (แบบ ปปท. ๒-๑๓)',
  '7.2': '7.2 ไต่สวนเพื่อวินิจฉัยชี้มูล (รายงานแบบ ปปท. ๖-๔๔)',
  '7.3': '7.3 เรื่องทั่วไป (บันทึกเสนอเรื่อง)'
};
function caseLineOf(kase) { return isCase73(kase) ? '7.3' : (isCase72(kase) ? '7.2' : '7.1'); }
function switchLineStartStatus(line) { return line === '7.2' ? 'PENDING_DEPUTY_72' : 'PENDING_DEPUTY'; }
async function resetCaseFlow(caseNo, opts = {}) {
  const sb = getSupabaseClient();
  if (!sb) throw new Error('เชื่อมต่อฐานข้อมูลไม่ได้');
  if (RESET_PROTECTED_CASES.includes(caseNo)) throw new Error(`สำนวน ${caseNo} เป็นเคสจริงที่ใช้ร่วมกับกิจกรรมอื่น — รีเซ็ตไม่ได้`);
  const { data: cc, error: ccErr } = await sb.from('tbl_cmp_case').select('*').eq('tcc_no', caseNo).eq('is_deleted', false).maybeSingle();
  if (ccErr || !cc) throw new Error(`ไม่พบสำนวน ${caseNo} ในฐานข้อมูล`);
  const { data: req, error: reqErr } = await sb.from('tbl_res_request').select('*').eq('tcc_id', cc.tcc_id).eq('is_deleted', false).maybeSingle();
  if (reqErr || !req) throw new Error(`ไม่พบคำขอของสำนวน ${caseNo}`);

  const kase = supabaseRowToCase({ ...req, tbl_cmp_case: cc });
  const fromStatus = kase.status;
  const kept = Object.fromEntries(Object.entries(req.trr_resolution_data || {}).filter(([k]) => resetKeepKey(k)));
  if (!kept.procType) kept.procType = kase.procType;
  /* K×3 (Task 254): สลับสาย 7.1 ↔ 7.2 ของเคสตามชีตก่อนเริ่มใหม่ — เปลี่ยนเฉพาะ กจ.7 (trr_resolution_data)
     ไม่แตะ tbl_cmp_case/Hub; docType เก็บคู่กับ lineSwitch เพื่อให้หน้าเอกสารเลือกแบบ 213/644 ตามสายใหม่ */
  let lineFrom = null, lineTo = null;
  if (opts.switchLine) {
    if (!SCENARIO_SHEET_CASES.includes(caseNo)) throw new Error(`สลับสายได้เฉพาะเคสตามชีต (${SCENARIO_SHEET_CASES.join(', ')})`);
    lineFrom = caseLineOf(kase);
    /* Task 256: เลือกสายปลายทางได้ 7.1 / 7.2 / 7.3 (ไม่ระบุ = สลับ 7.1 ↔ 7.2 แบบเดิม) */
    lineTo = opts.toLine || (lineFrom === '7.2' ? '7.1' : '7.2');
    if (!SWITCH_LINE_DOC[lineTo]) throw new Error('สายปลายทางไม่ถูกต้อง: ' + lineTo);
    if (lineTo === lineFrom) throw new Error(`สำนวนนี้อยู่สาย ${lineFrom} อยู่แล้ว`);
    kept.procType = lineTo;
    kept.docType = SWITCH_LINE_DOC[lineTo];
    if (lineTo === '7.3') kept.generalType = generalType73(opts.generalType) ? opts.generalType : SWITCH_LINE_DEFAULT_GENERAL;
    kept.lineSwitch = { from: lineFrom, to: lineTo, at: new Date().toISOString(), by: currentRoleId() };
  } else if (kept.lineSwitch && req.trr_resolution_data) {
    /* R×3 หลังสลับสาย: คงสายที่สลับไว้ */
    if (req.trr_resolution_data.docType) kept.docType = req.trr_resolution_data.docType;
    if (req.trr_resolution_data.generalType) kept.generalType = req.trr_resolution_data.generalType;
  }
  const toStatus = lineTo ? switchLineStartStatus(lineTo) : resetTargetStatus(kase);
  /* จำแถวผูกวาระที่ยังเปิดอยู่ไว้เป็น "ค้าง" — ถ้า soft-delete ด้านล่างไม่ผ่าน ทุกหน้าก็ยังข้ามแถวเหล่านี้ได้ */
  const { data: openLinks } = await sb.from('tbl_res_calendar_item_case').select('trcic_id').eq('trr_id', req.trr_id).eq('is_deleted', false);
  const prevStale = new Set(kept.staleAgendaLinks || []);
  const newStale = (openLinks || []).map(l => l.trcic_id).filter(id => !prevStale.has(id));
  const stale = new Set([...prevStale, ...newStale]);
  if (stale.size) kept.staleAgendaLinks = [...stale];

  const { error: upErr } = await sb.from('tbl_res_request').update({
    trr_status: STATUS_CODE[toStatus], trr_resolution_data: kept,
    trr_signed_secgen: false, trr_urgent: false, trr_sub_committee: null,
    trr_subcmt_meeting_date: null, trr_subcmt_resolved_date: null, trr_subcmt_sent_board_date: null,
    trr_resolution_stage: null, trr_recorded_doc_html: null,
    trr_meeting_no: null, trr_agenda_no: null, trr_meeting_date: null
  }).eq('trr_id', req.trr_id);
  if (upErr) throw new Error('บันทึกสถานะใหม่ไม่สำเร็จ: ' + upErr.message);
  await sb.from('tbl_cmp_case').update({ tcc_urgent: false, tcc_complex: false }).eq('tcc_id', cc.tcc_id);

  /* ถอดออกจากวาระการประชุม / ซ่อนไฟล์แนบ — soft-delete เท่าที่ DB อนุญาต แล้วรายงานผลตามจริง */
  const notes = [];
  /* สิทธิ์ของ DB บางตารางบล็อก UPDATE แบบเงียบ (ไม่มี error แต่ได้ 0 แถว) — นับก่อน/หลังเพื่อรายงานตามจริง */
  const softDelete = async (table, idCol, col, val, label) => {
    const { data: before } = await sb.from(table).select(idCol).eq(col, val).eq('is_deleted', false);
    if (!before || !before.length) return;
    const { data: done, error } = await sb.from(table).update({ is_deleted: true }).eq(col, val).eq('is_deleted', false).select(idCol);
    const n = (!error && done) ? done.length : 0;
    if (n === before.length) notes.push(`${label} ${n} รายการ`);
    else notes.push(`${label}ได้ ${n}/${before.length} รายการ (ฐานข้อมูลไม่อนุญาตส่วนที่เหลือ)`);
  };
  /* แถวผูกวาระ: DB ไม่ให้ซ่อน แต่ถูกจำไว้ใน staleAgendaLinks แล้ว ทุกหน้าจึงไม่นับ — รายงานผลตามนั้น (Task 196) */
  const { data: linkDone } = (openLinks && openLinks.length)
    ? await sb.from('tbl_res_calendar_item_case').update({ is_deleted: true }).eq('trr_id', req.trr_id).eq('is_deleted', false).select('trcic_id')
    : { data: [] };
  if (newStale.length) {
    notes.push((linkDone || []).length === openLinks.length
      ? `ถอดออกจากวาระเดิม ${newStale.length} รายการ`
      : `ถอดออกจากวาระเดิม ${newStale.length} รายการ (จำไว้ไม่ให้นับในทะเบียนวาระ/คิว)`);
  }
  await softDelete('tbl_res_attachment', 'trat_id', 'tcc_id', cc.tcc_id, 'ซ่อนไฟล์แนบ');

  await logRequestEvent(req.trr_id, fromStatus, toStatus, {
    type: lineTo ? 'SWITCH_LINE' : 'RESET', actorRole: currentRoleId(),
    note: lineTo ? `สลับสาย ${lineFrom} → ${lineTo} และเริ่มเคสใหม่` : 'เริ่มเคสใหม่ (เล่นซ้ำ)',
    data: { from: fromStatus, kept: Object.keys(kept), lineFrom, lineTo }
  });

  /* ล้าง cache ของเคสนี้ในเบราว์เซอร์ */
  const memCase = (Array.isArray(CASES) ? CASES : []).find(x => x.id === caseNo);
  if (memCase) {
    Object.keys(memCase).forEach(k => { if (!['id', 'subject', 'legalBase', 'owner', 'ownerOrg', 'complainant', 'accused', 'allegation', 'receivedDate', 'deadline60', 'deadline2y', 'prescription', 'docRef', 'docType', 'procType', 'scenario'].includes(k) && !resetKeepKey(k)) delete memCase[k]; });
    memCase.status = toStatus; memCase.urgent = false; memCase.complex = false; memCase.subCommittee = null;
    if (lineTo) {
      memCase.procType = lineTo; memCase.docType = kept.docType;
      if (lineTo === '7.3') memCase.generalType = kept.generalType; else delete memCase.generalType;
    }
    memCase.chainOpinions = buildChainOpinions(memCase);
    saveCases();
  }
  ['localStorage', 'sessionStorage'].forEach(store => {
    try {
      const st = typeof window !== 'undefined' && window[store];
      const raw = st && st.getItem('ecmis_live_cases');
      if (raw) st.setItem('ecmis_live_cases', JSON.stringify(JSON.parse(raw).filter(x => x && x.id !== caseNo)));
    } catch (e) { /* cache เสียหาย — ข้ามได้ หน้าถัดไปโหลดจาก DB อยู่แล้ว */ }
  });
  return { caseNo, fromStatus, toStatus, linked: !!kase.junction, notes, lineFrom, lineTo };
}

/* R×3 บนหน้ารายงานผล ม.38 (Task 240): คืนรายงานเป็น "รอรองเลขาธิการฯ อนุมัติ" ตามข้อมูลชีต */
function openResetM38Dialog() {
  if (typeof Swal === 'undefined') return;
  const reportNo = new URLSearchParams(location.search).get('report');
  Swal.fire({
    icon: 'warning', title: 'เริ่มรายงานผล ม.38 ใหม่ (เล่นซ้ำ)',
    html: `<div class="text-start" style="font-size:.92rem">${reportNo ? `รายงานเลขที่ <strong>${escapeHtml(reportNo)}</strong>` : 'รายงานผล ม.38 ทุกรายการ'} จะกลับไปที่ <strong>${M38_STATUS.PENDING_DEPUTY.label}</strong> และล้างการอนุมัติ/ส่งคืนที่บันทึกระหว่างเล่น (เก็บในเบราว์เซอร์นี้เท่านั้น)</div>`,
    showCancelButton: true, confirmButtonText: 'ยืนยันเริ่มใหม่', cancelButtonText: 'ยกเลิก',
    confirmButtonColor: '#a52c25', cancelButtonColor: '#7C8CA3', reverseButtons: true, focusCancel: true
  }).then(res => {
    if (!res.isConfirmed) return;
    m38Reset(reportNo);
    toastOk('เริ่มรายงานผล ม.38 ใหม่แล้ว', M38_STATUS.PENDING_DEPUTY.label);
    location.reload();
  });
}
function openResetCaseDialog() {
  if (/m38-(inbox|review)\.html$/.test(location.pathname)) { openResetM38Dialog(); return; }
  const caseNo = new URLSearchParams(location.search).get('case');
  if (!caseNo || typeof Swal === 'undefined') return;
  if (RESET_PROTECTED_CASES.includes(caseNo)) {
    Swal.fire({ icon: 'info', title: 'รีเซ็ตเคสนี้ไม่ได้', text: `สำนวน ${caseNo} เป็นเคสจริงที่ใช้ร่วมกับกิจกรรมอื่น`, confirmButtonColor: '#082b50' });
    return;
  }
  const known = (Array.isArray(CASES) ? CASES : []).find(x => x.id === caseNo) || {};
  const is72 = isCase72(known);
  const target = is72 ? 'PENDING_DEPUTY_72' : 'PENDING_DEPUTY';
  const line = isCase73(known) ? '7.3' : (is72 ? '7.2' : '7.1');
  Swal.fire({
    icon: 'warning', title: 'เริ่มเคสใหม่ (เล่นซ้ำ)',
    html: `<div class="text-start" style="font-size:.92rem">
      <p class="mb-2">สำนวน <strong>${escapeHtml(caseNo)}</strong>${known.status ? ` · สาย ${line} · สถานะตอนนี้ ${escapeHtml(STATUS[known.status] ? STATUS[known.status].label : known.status)}` : ''}</p>
      <p class="mb-2">จะกลับไปเริ่มที่ <strong>${escapeHtml(STATUS[target].label)}</strong> และล้างความเห็น มติ คำสั่ง ลายเซ็น เลขวาระ ที่บันทึกระหว่างเล่น
        (เก็บไว้เฉพาะข้อมูลต้นทางของสำนวน) · ถอดออกจากวาระประชุมและซ่อนไฟล์แนบเท่าที่ทำได้</p>
      ${known.junction ? '<div class="ws-callout mb-0" style="font-size:.85rem"><i class="fa-solid fa-triangle-exclamation me-1"></i>เคสนี้เชื่อมกับกิจกรรมอื่นผ่าน Hub — ผลที่เคยส่งให้ระบบกระบวนการดำเนินงานเรื่องร้องเรียนกล่าวหา / ระบบบริหารจัดการ การตรวจสอบประวัติบุคคลและกระบวนงานภายหลังที่คณะกรรมการ ป.ป.ท. มีมติ ยังค้างอยู่ฝั่งนั้น ระบบรีเซ็ตเฉพาะฝั่ง กจ.7</div>' : ''}
      ${SCENARIO_SHEET_CASES.includes(caseNo) ? '<div class="ws-callout mt-2 mb-0" style="font-size:.85rem"><i class="fa-solid fa-triangle-exclamation me-1"></i>เคสตามชีตที่กิจกรรมอื่นอ้างถึง (ใช้ฐานข้อมูลร่วมกับ main) — กิจกรรมอื่นจะเห็นสถานะที่รีเซ็ตทันที</div>' : ''}
    </div>`,
    showCancelButton: true, confirmButtonText: 'ยืนยันเริ่มใหม่', cancelButtonText: 'ยกเลิก',
    confirmButtonColor: '#a52c25', cancelButtonColor: '#7C8CA3', reverseButtons: true, focusCancel: true,
    showLoaderOnConfirm: true, allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => resetCaseFlow(caseNo).catch(err => { Swal.showValidationMessage(err.message || String(err)); return false; })
  }).then(res => {
    if (!res.isConfirmed || !res.value) return;
    const r = res.value;
    toastOk(`เริ่มเคส ${r.caseNo} ใหม่แล้ว — ${STATUS[r.toStatus].label}${r.notes.length ? ' · ' + r.notes.join(' · ') : ''}`);
    setTimeout(() => { location.href = resolvePage('approval-review.html') + '?case=' + encodeURIComponent(r.caseNo); }, 1200);
  });
}

/* ---------- โหมดดูอย่างเดียว (Task 224) ----------
   หน้าที่เปิดดูเคส (?case=) ถ้าบทบาทที่เปิดไม่ใช่บทบาทของขั้นปัจจุบันในแถบขั้นตอน (STEP_ROLE_IDS ชุดเดียวกับป้ายใต้ขั้น)
   หรือเคสปิด/ส่งไต่สวนแล้ว → ล็อกช่องกรอก/แก้เอกสาร/อัปโหลด และซ่อนปุ่มบันทึก/ส่ง/ลงนาม/ปฏิเสธการรับ
   ยังใช้แท็บเอกสาร ซูม เปลี่ยนหน้า พิมพ์ ส่งออก DOCX ดูไฟล์แนบ พับการ์ด กลับรายการ และ R×3 ได้ */
const READONLY_DONE_ST = /^CLOSED/;
function caseStepActorIds(kase){
  if (!kase || !kase.status) return null;
  if (READONLY_DONE_ST.test(kase.status) || kase.status === 'UNDER_INVESTIGATION') return [];
  const steps = caseFlowSteps(kase);
  const step = steps.find(st => (st.match ? st.match(kase.status) : st.st.includes(kase.status)));
  if (step && STEP_ROLE_IDS[step.key]) return STEP_ROLE_IDS[step.key];
  const st = STATUS[kase.status];
  return st && st.owner ? [st.owner] : null; // สถานะนอกแถบ (เช่น ปฏิเสธการรับ) ใช้เจ้าของสถานะ
}
/* ขั้นปัจจุบันของเคสตามแถบขั้นตอน (Task 260 — ทะเบียนสำนวนอิงการไหลจริง)
   { step, idx, total, actorIds, holderTitle } — สถานะนอกแถบใช้เจ้าของสถานะ, ปิด/ส่งไต่สวนแล้ว holderTitle = '' */
function caseStepInfo(kase){
  if (!kase || !kase.status) return null;
  const steps = caseFlowSteps(kase);
  const idx = steps.findIndex(st => (st.match ? st.match(kase.status) : st.st.includes(kase.status)));
  const actorIds = caseStepActorIds(kase);
  const step = idx >= 0 ? steps[idx] : null;
  const ownerRole = STATUS[kase.status] && STATUS[kase.status].owner ? getRole(STATUS[kase.status].owner) : null;
  const holderTitle = actorIds && !actorIds.length ? '' : (step ? step.role : (ownerRole ? ownerRole.title : ''));
  return { step, idx, total: steps.length, actorIds, holderTitle };
}
/* บทบาทนี้เป็นผู้รับผิดชอบขั้นปัจจุบันหรือไม่ — กติกาเดียวกับตัวล็อกอ่านอย่างเดียว (คณะอนุสนับสนุนฯ ทุกตำแหน่งนับเป็น support_sub) */
function isCaseStepActor(kase, roleId){
  const ids = caseStepActorIds(kase);
  if (ids === null) return canAct(kase, roleId);
  if (ids.includes(roleId)) return true;
  return ids.includes('support_sub') && /^(sup_|support_sub)/.test(String(roleId || ''));
}
function isCaseReadOnlyFor(kase, roleId){
  const ids = caseStepActorIds(kase);
  if (ids === null) return false;
  if (roleId === 'support_sub' && ids.includes('support_sub')) return false;
  return !ids.includes(roleId);
}
const READONLY_KEEP_BTN = /กลับ|DOCX|พิมพ์|ดาวน์โหลด|ดูไฟล์|เปิดไฟล์|ดูทีละหน้า|ดูทุกหน้า|ดูมาตรา|ดูรายละเอียด/;
const READONLY_EDIT_ICON = /fa-(plus|trash|xmark|microphone|pen-to-square|pen|upload|file-arrow-up|signature|floppy-disk|paper-plane|rotate-left|circle-check|check)\b/;
/* Task 233: ตัวล็อกต้องอ่านสถานะจริงจาก DB — CASES ในเบราว์เซอร์ (sessionStorage ecmis_cases) ค้างของเก่าได้
   หลังรีเซ็ต R×3 หรือเล่นเคสจากแท็บอื่น (พบกับ 0001 ที่ DB = 004 รอรองเลขาฯ แต่ถูกล็อก)
   ระหว่างรอคำตอบไม่ล็อก และถ้า DB ตอบไม่ได้ก็ไม่ล็อก */
const LIVE_RO_CASE = { no: null, state: 'idle', kase: null };
function liveCaseForReadOnly(caseNo){
  if (LIVE_RO_CASE.no === caseNo && LIVE_RO_CASE.state !== 'idle') return LIVE_RO_CASE;
  LIVE_RO_CASE.no = caseNo; LIVE_RO_CASE.state = 'loading'; LIVE_RO_CASE.kase = null;
  const sb = getSupabaseClient();
  if (!sb) { LIVE_RO_CASE.state = 'failed'; return LIVE_RO_CASE; }
  sb.from('tbl_res_request').select('*, tbl_cmp_case!inner(*, tbl_cmp_case_accused(*))')
    .eq('tbl_cmp_case.tcc_no', caseNo).eq('is_deleted', false).limit(1)
    .then(({ data, error }) => {
      const row = !error && Array.isArray(data) ? data[0] : null;
      LIVE_RO_CASE.kase = row ? supabaseRowToCase(row) : null;
      LIVE_RO_CASE.state = LIVE_RO_CASE.kase ? 'ready' : 'failed';
      enforceCaseReadOnly();
    }, () => { LIVE_RO_CASE.state = 'failed'; enforceCaseReadOnly(); });
  return LIVE_RO_CASE;
}
/* โหลดสำนวนจริงจาก DB ตามเลขเรื่อง (หน้าที่ไม่ได้โหลด CASES เช่น ห้องอ่านสำนวนกรรมการ — Task 236) */
async function fetchCasesByNos(caseNos){
  const nos = [...new Set((caseNos || []).filter(Boolean))];
  const sb = getSupabaseClient();
  if (!nos.length || !sb) return [];
  const { data, error } = await sb.from('tbl_res_request').select('*, tbl_cmp_case!inner(*, tbl_cmp_case_accused(*))')
    .in('tbl_cmp_case.tcc_no', nos).eq('is_deleted', false);
  if (error || !Array.isArray(data)) return [];
  return data.map(supabaseRowToCase);
}
/* สำนวนผ่านขั้นบันทึกมติที่ประชุมแล้ว (7.1 014–020 / 7.2 111–116) */
const BOARD_RESOLVED_ST = /^(RESOLVED|DISPATCHING|CLOSED|PENDING_SIGN_ORDER|UNDER_INVESTIGATION|PENDING_SIGN_RULING|PENDING_AREA_NOTICE|PENDING_DISPATCH_GUILTY)/;
function isBoardResolvedCase(kase){
  return !!kase && BOARD_RESOLVED_ST.test(String(kase.status || ''));
}
/* Task 331: หน้ารายการ/กล่องงานไม่ใช่หน้าของเรื่องเดียว — ไม่ล็อกอ่านอย่างเดียวแม้ URL มี ?case= ติดมา */
/* additional-inquiry.html (ขั้น 6.4 Option B) ไม่มีขั้นในแถบสถานะเดิม — หน้าตรวจสิทธิ์เอง (กลุ่มงานกิจการฯ แก้ได้ บทบาทอื่นดูอย่างเดียว) */
const READONLY_SKIP_PAGES = /(^|-)inbox\.html$|^(register|case-register|agenda-registry|dashboard|followup-dashboard|additional-inquiry|dir-case-approve)\.html$/;
function enforceCaseReadOnly(){
  if (typeof document === 'undefined') return;
  if (READONLY_SKIP_PAGES.test((location.pathname.split('/').pop() || '').toLowerCase())) return;
  const caseNo = new URLSearchParams(location.search).get('case');
  const main = document.querySelector('.app-main');
  if (!caseNo || !main) return;
  const live = liveCaseForReadOnly(caseNo);
  const kase = live.state === 'ready' ? live.kase : null;
  /* กรรมการ ป.ป.ท. ไม่มีขั้นของตัวเองในแถบ — ดูอย่างเดียวเสมอ (board-detail) · บทบาทอื่นล็อกเมื่อได้สถานะจริงจาก DB แล้วเท่านั้น */
  const ro = currentRoleId() === 'board' ? true : (kase ? isCaseReadOnlyFor(kase, currentRoleId()) : false);
  document.body.classList.toggle('a7-readonly', ro);
  let bar = document.getElementById('a7ReadonlyBar');
  if (!ro) {
    if (bar) bar.remove();
    /* คืนสิ่งที่ตัวล็อกปิดไว้ (เผื่อสถานะจริงจาก DB มาถึงทีหลังและไม่ต้องล็อก) */
    document.querySelectorAll('[data-a7ro]').forEach(el => {
      if (el.matches('input, textarea, select')) el.disabled = false;
      if (el.hasAttribute('contenteditable')) el.setAttribute('contenteditable', 'true');
      el.classList.remove('d-none'); delete el.dataset.a7ro;
    });
    return;
  }
  if (!bar) {
    const steps = kase ? caseFlowSteps(kase) : [];
    const cur = kase ? steps.find(st => (st.match ? st.match(kase.status) : st.st.includes(kase.status))) : null;
    const done = !!kase && (READONLY_DONE_ST.test(kase.status) || kase.status === 'UNDER_INVESTIGATION');
    const where = !kase ? 'บทบาทกรรมการ ป.ป.ท. เปิดดูเอกสารประกอบการประชุม' : done ? `สำนวนนี้${escapeHtml(STATUS[kase.status] ? STATUS[kase.status].label : 'ดำเนินการเสร็จแล้ว')}`
      : `สำนวนนี้อยู่ที่ขั้น <strong>${escapeHtml(cur ? cur.label : (STATUS[kase.status] || {}).label || kase.status)}</strong>${cur ? ` (ผู้รับผิดชอบ: ${escapeHtml(cur.role)})` : ''}`;
    bar = document.createElement('div');
    bar.id = 'a7ReadonlyBar';
    bar.className = 'ws-callout mb-3';
    bar.setAttribute('role', 'status');
    bar.innerHTML = `<i class="fa-solid fa-lock me-2"></i><strong>โหมดอ่านอย่างเดียว</strong> — ${where} · ดู พิมพ์ และส่งออกเอกสารได้ แต่แก้ไขหรือส่งต่อไม่ได้`;
    const head = main.querySelector('.page-head, .ws-page-head');
    if (head && head.parentNode) head.parentNode.insertBefore(bar, head.nextSibling); else main.prepend(bar);
  }
  const keepZone = el => el.closest('#a7ReadonlyBar, .ws-doc-toolbar, #docTabs, .ws-doc-tabs, .doc-pager, .pagination, [data-a7ro-keep]') ||
    /page|zoom|search|filter/i.test(el.id || '');
  main.querySelectorAll('input, textarea, select').forEach(el => {
    if (el.type === 'hidden' || el.disabled || keepZone(el)) return;
    el.disabled = true; el.dataset.a7ro = '1';
  });
  main.querySelectorAll('[contenteditable="true"]').forEach(el => { el.setAttribute('contenteditable', 'false'); el.dataset.a7ro = '1'; });
  main.querySelectorAll('.att-drop:not(.d-none)').forEach(el => { el.classList.add('d-none'); el.dataset.a7ro = '1'; });
  document.querySelectorAll('.action-bar button, .action-bar a.btn').forEach(b => {
    if (!READONLY_KEEP_BTN.test(b.innerText || '') && !b.classList.contains('d-none')) { b.classList.add('d-none'); b.dataset.a7ro = '1'; }
  });
  main.querySelectorAll('button, a.btn').forEach(b => {
    if (b.closest('.action-bar, #docTabs, .ws-doc-tabs, [data-a7ro-keep]') || b.classList.contains('d-none')) return;
    const txt = (b.innerText || '').trim();
    if (READONLY_KEEP_BTN.test(txt)) return;
    const icon = (b.querySelector('i') || {}).className || '';
    if (/แก้ไขเอกสาร|อัปโหลด|เพิ่ม|ลบ|บันทึก|ส่ง|ลงนาม|ปฏิเสธการรับ|ยืนยัน/.test(txt) || READONLY_EDIT_ICON.test(icon)) { b.classList.add('d-none'); b.dataset.a7ro = '1'; }
  });
}
if (typeof document !== 'undefined') {
  let roTimer = null;
  const kick = () => { clearTimeout(roTimer); roTimer = setTimeout(enforceCaseReadOnly, 120); };
  document.addEventListener('DOMContentLoaded', () => {
    if (!new URLSearchParams(location.search).get('case')) return;
    const main = document.querySelector('.app-main') || document.body;
    new MutationObserver(kick).observe(main, { childList: true, subtree: true });
    [400, 1500, 3500, 7000].forEach(t => setTimeout(enforceCaseReadOnly, t));
  });
}

/* R สามครั้งภายใน 1.5 วินาที — ไม่นับตอนพิมพ์ในช่องกรอก หรือกดพร้อมปุ่ม modifier */
if (typeof document !== 'undefined') {
  let rHits = [];
  document.addEventListener('keydown', e => {
    if (e.key !== 'r' && e.key !== 'R' && e.key !== 'ร') { rHits = []; return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (document.querySelector('.swal2-container')) return;
    const now = Date.now();
    rHits = rHits.filter(x => now - x < 1500).concat(now);
    if (rHits.length >= 3) { rHits = []; openResetCaseDialog(); }
  });
}

/* K สามครั้งภายใน 1.5 วินาที (Task 254/256): สลับสายเคสตามชีต 7.1 / 7.2 / 7.3 แล้วเริ่ม Flow ใหม่ที่ขั้นรองเลขาฯ ของสายใหม่
   กติกาการกดเหมือน R×3 · แป้นไทยปุ่มเดียวกันคือ "า" */
/* สายและสถานะปัจจุบันต้องอ่านจาก DB — CASES ในเบราว์เซอร์อาจยังเป็นค่าตั้งต้นของชีต (เช่น 0001 = 7.1)
   ทำให้กล่องยืนยันบอกทิศทางสลับผิดจากที่ resetCaseFlow จะทำจริง */
async function liveCaseForSwitch(caseNo) {
  const sb = getSupabaseClient();
  if (!sb) return null;
  try {
    const { data: cc } = await sb.from('tbl_cmp_case').select('*').eq('tcc_no', caseNo).eq('is_deleted', false).maybeSingle();
    if (!cc) return null;
    const { data: req } = await sb.from('tbl_res_request').select('*').eq('tcc_id', cc.tcc_id).eq('is_deleted', false).maybeSingle();
    return req ? supabaseRowToCase({ ...req, tbl_cmp_case: cc }) : null;
  } catch (e) { return null; }
}
async function openSwitchLineDialog() {
  const caseNo = new URLSearchParams(location.search).get('case');
  if (!caseNo || typeof Swal === 'undefined') return;
  if (!SCENARIO_SHEET_CASES.includes(caseNo)) {
    Swal.fire({ icon: 'info', title: 'สลับสายไม่ได้', text: `ทางลัด K×3 ใช้ได้เฉพาะเคสตามชีต ${SCENARIO_SHEET_CASES.join(', ')} — สำนวน ${caseNo} ใช้สายตามเอกสารต้นทาง`, confirmButtonColor: '#0F2A62' });
    return;
  }
  const known = (await liveCaseForSwitch(caseNo)) || (Array.isArray(CASES) ? CASES : []).find(x => x.id === caseNo) || {};
  const from = caseLineOf(known);
  const firstTo = from === '7.1' ? '7.2' : '7.1';
  const lines = ['7.1', '7.2', '7.3'];
  const typeOpts = GENERAL_TYPES_73.map(t => `<option value="${t.code}" ${t.code === SWITCH_LINE_DEFAULT_GENERAL ? 'selected' : ''}>${escapeHtml(t.group)} — ${escapeHtml(t.label)}</option>`).join('');
  Swal.fire({
    icon: 'warning', title: 'สลับสายและเริ่มเคสใหม่',
    html: `<div class="text-start" style="font-size:.92rem">
      <p class="mb-2">สำนวน <strong>${escapeHtml(caseNo)}</strong>${known.status ? ` · สถานะตอนนี้ ${escapeHtml(STATUS[known.status] ? STATUS[known.status].label : known.status)}` : ''}</p>
      <p class="mb-1">สายเดิม: <strong>${SWITCH_LINE_NAME[from]}</strong></p>
      <fieldset class="mb-2"><legend class="form-label fw-semibold mb-1" style="font-size:.92rem">เลือกสายใหม่</legend>
        ${lines.map(l => `<div class="form-check">
          <input class="form-check-input" type="radio" name="swLine" id="swLine${l.replace('.', '')}" value="${l}" ${l === from ? 'disabled' : ''} ${l === firstTo ? 'checked' : ''}>
          <label class="form-check-label" for="swLine${l.replace('.', '')}">${SWITCH_LINE_NAME[l]}${l === from ? ' — สายปัจจุบัน' : ''}</label>
        </div>`).join('')}
      </fieldset>
      <div class="mb-2 d-none" id="swGeneralBox">
        <label class="form-label fw-semibold mb-1" for="swGeneralType">ประเภทเรื่องทั่วไป</label>
        <select class="form-select form-select-sm" id="swGeneralType">${typeOpts}</select>
      </div>
      <p class="mb-2" id="swTarget"></p>
      <div class="ws-callout mb-0" style="font-size:.85rem"><i class="fa-solid fa-triangle-exclamation me-1"></i>เปลี่ยนเฉพาะในระบบนี้ — ระบบต้นทาง (ระบบบริหารจัดการข้อมูลการรับเรื่องร้องเรียนของสำนักงาน ป.ป.ท. / ระบบกระบวนการดำเนินงานเรื่องร้องเรียนกล่าวหา) และ Hub ยังเป็นสายเดิม</div>
    </div>`,
    showCancelButton: true, confirmButtonText: 'ยืนยันสลับสาย', cancelButtonText: 'ยกเลิก',
    confirmButtonColor: '#a52c25', cancelButtonColor: '#7C8CA3', reverseButtons: true, focusCancel: true,
    showLoaderOnConfirm: true, allowOutsideClick: () => !Swal.isLoading(),
    didOpen: pop => {
      const sync = () => {
        const to = (pop.querySelector('input[name="swLine"]:checked') || {}).value;
        pop.querySelector('#swGeneralBox').classList.toggle('d-none', to !== '7.3');
        pop.querySelector('#swTarget').innerHTML = to
          ? `จะเริ่มที่ <strong>${escapeHtml(STATUS[switchLineStartStatus(to)].label)}</strong> ของสาย ${to} และล้างความเห็น มติ คำสั่ง ลายเซ็น เลขวาระ ที่บันทึกไว้ (เหมือนเริ่มเคสใหม่)`
          : '';
        Swal.getConfirmButton().textContent = to ? `ยืนยันสลับเป็นสาย ${to}` : 'ยืนยันสลับสาย';
      };
      pop.querySelectorAll('input[name="swLine"]').forEach(r => r.addEventListener('change', sync));
      sync();
    },
    preConfirm: () => {
      const pop = Swal.getPopup();
      const to = (pop.querySelector('input[name="swLine"]:checked') || {}).value;
      if (!to) { Swal.showValidationMessage('กรุณาเลือกสายใหม่'); return false; }
      const generalType = pop.querySelector('#swGeneralType').value;
      return resetCaseFlow(caseNo, { switchLine: true, toLine: to, generalType })
        .catch(err => { Swal.showValidationMessage(err.message || String(err)); return false; });
    }
  }).then(res => {
    if (!res.isConfirmed || !res.value) return;
    const r = res.value;
    toastOk(`สลับเคส ${r.caseNo} เป็นสาย ${r.lineTo} แล้ว`, `${STATUS[r.toStatus].label}${r.notes.length ? ' · ' + r.notes.join(' · ') : ''}`);
    setTimeout(() => { location.href = resolvePage('approval-review.html') + '?case=' + encodeURIComponent(r.caseNo); }, 1200);
  });
}
if (typeof document !== 'undefined') {
  let kHits = [];
  document.addEventListener('keydown', e => {
    if (e.key !== 'k' && e.key !== 'K' && e.key !== 'า') { kHits = []; return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (document.querySelector('.swal2-container')) return;
    const now = Date.now();
    kHits = kHits.filter(x => now - x < 1500).concat(now);
    if (kHits.length >= 3) { kHits = []; openSwitchLineDialog(); }
  });
}

async function updateCaseStatus(kase, newStatus, sb) {
  const fromStatus = kase.status;
  kase.status = newStatus;
  if (sb && kase.trr_id) {
    const code = STATUS_CODE[newStatus];
    if (code) {
      const { error } = await sb.from('tbl_res_request').update({ trr_status: code }).eq('trr_id', kase.trr_id);
      /* ต้อง await ตรงนี้ — ไม่งั้นถ้า caller redirect/reload ทันทีหลัง updateCaseStatus() คืนค่า
         request ของ logRequestEvent ที่ยังค้างอยู่จะโดนเบราว์เซอร์ตัดทิ้งกลางทาง (audit event หาย) */
      if (!error) await logRequestEvent(kase.trr_id, fromStatus, newStatus);
    }
  }
  const stored = CASES.find(c => c.id === kase.id);
  if (stored && stored !== kase) Object.assign(stored, kase);
  global.ECMIS.saveCases();
}

/* ---------- รายงานผล ม.38 จาก กจ.8 (Task 240) ----------
   เคสเล่นต่อของสำนวน 0005/2569 (ป.วินัย 56/2569-1) ตามชีต scenario e-cmis_v1_1.xlsx: ต้นสังกัดตอบผลกลับ → กจ.8 คีย์ผล
   และเสนอตามลำดับถึงผู้ช่วยเลขาธิการฯ → กจ.7 รองเลขาธิการฯ อนุมัติ → เลขาธิการฯ อนุมัติ → ส่งสถานะกลับ กจ.8
   เป็นรายการแยกของตัวเอง (คีย์ = เลขรายงาน) ไม่แตะสถานะ/แถบขั้นตอน/การล็อกของสำนวน 0005
   ยังไม่มีโมดูล กจ.8 ส่งเข้ามาจริง จึงเก็บสถานะในเบราว์เซอร์ (localStorage) — อ่าน/เขียนผ่าน m38Load/m38Save จุดเดียว */
const M38_STORE_KEY = 'ecmis_m38_reports_v1';
const M38_STATUS = {
  PENDING_DEPUTY: { label: 'รอรองเลขาธิการฯ อนุมัติ', cls: 'st-pending', owner: 'deputy' },
  PENDING_SECGEN: { label: 'รอเลขาธิการฯ อนุมัติ', cls: 'st-pending', owner: 'secgen' },
  APPROVED:       { label: 'เลขาธิการฯ อนุมัติแล้ว — ส่งผลกลับระบบติดตามผลภายหลังมีมติ', cls: 'st-done', owner: null },
  RETURNED:       { label: 'ส่งคืนให้แก้ไข', cls: 'st-returned', owner: null }
};
const M38_SEED = [{
  reportNo: '0004/0112', reportDate: '2569-10-16', round: 1,
  title: 'รายงานผลการดำเนินการทางวินัยตามมาตรา 38 รอบที่ 1',
  pwinai: 'ป.วินัย 56/2569-1', caseNo: '0005/2569', resolutionNo: 'มติที่ 56/2569', meeting: 'ครั้งที่ 7/2569 วาระที่ 7.4',
  subject: 'เรียกรับเงิน “แป๊ะเจี๊ยะ” จากผู้ปกครองโดยไม่ออกใบเสร็จ และนำเงินเข้ากองทุนส่วนตัว เพื่อแลกกับสิทธิ์ในการรับนักเรียนเข้าศึกษาต่อ',
  complainant: 'นายสมชาย รักความยุติธรรม',
  persons: [{ name: 'นายสมศักดิ์ หาผลประโยชน์', position: 'ผู้อำนวยการสถานศึกษา', agency: 'สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน', result: 'ไล่ออกจากราชการ', finality: 'ข้อยุติ' }],
  order: { no: 'คำสั่ง สพฐ. ที่ 1875/2569', date: '2569-10-09', effective: '2569-10-09' },
  reply: { no: 'ศธ 04009/2154', date: '2569-10-12', subject: 'แจ้งผลการพิจารณาโทษทางวินัย นายสมศักดิ์ หาผลประโยชน์', receivedAt: '2569-10-14' },
  ems: { no: 'EB 4512 7789 3 TH', sentAt: '2569-10-06', deliveredAt: '2569-10-08', receiver: 'นางสาวกนกพร รับเอกสาร', dueAt: '2570-01-06' },
  attachments: [
    'บันทึกวิเคราะห์ผล ม.38_ป.วินัย 56-2569-1.pdf',
    'สำเนาหนังสือตอบกลับต้นสังกัด ศธ 04009/2154.pdf',
    'สำเนาคำสั่ง สพฐ. ที่ 1875/2569.pdf'
  ],
  upstream: [
    { by: 'สมชาย ใจดี', role: 'เจ้าหน้าที่กองบริหารคดี (ผู้รับผิดชอบสำนวน)', act: 'คีย์ผล ม.38', at: '2569-10-14' },
    { by: 'นางวรรณา ซื่อตรง', role: 'ผู้อำนวยการกลุ่มงาน 1 (กองบริหารคดี)', act: 'อนุมัติ', at: '2569-10-15' },
    { by: 'กรรชัย กำเนิดทอง', role: 'ผู้อำนวยการกองบริหารคดี', act: 'อนุมัติ · ออกเลขสารบัญ 0004/0112', at: '2569-10-16' },
    { by: 'นายประเสริฐ ธรรมนำทาง', role: 'ผู้ช่วยเลขาธิการ', act: 'อนุมัติ · เสนอรองเลขาธิการฯ', at: '2569-10-19' }
  ]
}];
function m38Load(){
  try { return (window.ECMISAppState ? window.ECMISAppState.get(M38_STORE_KEY, {}) : JSON.parse(localStorage.getItem(M38_STORE_KEY) || '{}')) || {}; } catch (e) { return {}; }
}
function m38Save(state){
  try { if (window.ECMISAppState) window.ECMISAppState.set(M38_STORE_KEY, state); else localStorage.setItem(M38_STORE_KEY, JSON.stringify(state)); } catch (e) {}
}
function m38Reports(){
  const state = m38Load();
  return M38_SEED.map(seed => Object.assign({}, seed, { status: 'PENDING_DEPUTY', history: [] }, state[seed.reportNo] || {}));
}
function m38Get(reportNo){
  return m38Reports().find(r => r.reportNo === reportNo) || null;
}
/* รายการที่บทบาทนี้เห็นในเมนู "รายงานผล ม.38" — เลขาฯ เห็นเมื่อรองเลขาฯ อนุมัติแล้วเท่านั้น */
function m38VisibleFor(roleId){
  return m38Reports().filter(r => roleId === 'deputy'
    || (roleId === 'secgen' && (r.status !== 'PENDING_DEPUTY' && !(r.status === 'RETURNED' && !r.history.some(h => h.roleId === 'deputy' && h.action === 'APPROVE')))));
}
function m38PendingCount(roleId){
  return m38Reports().filter(r => M38_STATUS[r.status] && M38_STATUS[r.status].owner === roleId).length;
}
function m38Act(reportNo, roleId, action, note){
  const r = m38Get(reportNo);
  if (!r || !M38_STATUS[r.status] || M38_STATUS[r.status].owner !== roleId) return null;
  const role = getRole(roleId) || {};
  const next = action === 'RETURN' ? 'RETURNED' : (roleId === 'deputy' ? 'PENDING_SECGEN' : 'APPROVED');
  const state = m38Load();
  state[reportNo] = {
    status: next,
    history: r.history.concat([{ roleId, name: role.name || '', title: role.title || '', action, note: note || '', at: new Date().toISOString(), from: r.status, to: next }])
  };
  m38Save(state);
  return m38Get(reportNo);
}
/* ข้อความสถานะที่ กจ.8 จะได้รับกลับ (คอลัมน์ AO ของชีต) */
function m38FeedbackText(r){
  const last = r.history[r.history.length - 1];
  if (r.status === 'APPROVED') return `เลขาธิการฯ อนุมัติแล้ว (${thaiDate(toBuddhistFakeIso(last.at.slice(0, 10)))}) → รอเสนอคณะกรรมการ ป.ป.ท.`;
  if (r.status === 'RETURNED') return `ส่งคืนให้แก้ไขโดย${last.title} — ${last.note}`;
  return '';
}
function m38Reset(reportNo){
  const state = m38Load();
  if (reportNo) delete state[reportNo]; else Object.keys(state).forEach(k => delete state[k]);
  m38Save(state);
}

/* เอกสารค้างของ ผอ.กบค. (รอลงนาม + ส่งคืนแก้ไข) — ข้อมูลอยู่ใน assets/a7-director-docs.js ซึ่งโหลดเฉพาะหน้าของ ผอ.กบค.
   หน้าอื่นใช้จำนวนล่าสุดที่หน้านั้นบันทึกไว้ */
function directorOpenCount(){
  const DD = typeof window !== 'undefined' && window.A7DirectorDocs;
  if (DD) { const n = DD.openCount(); try { sessionStorage.setItem('a7_director_open', n); } catch (e) {} return n; }
  return Number(sessionStorage.getItem('a7_director_open')) || 0;
}

const NAV = [
  { section:'ผู้ดูแลระบบ' },
  { href:'master-data.html',           icon:'fa-database',        label:'จัดการข้อมูลหลัก',
    visible: role => !!role && role.id === 'sysadmin' },
  { section:'ภาพรวม' },
  { href: role => homeHref(role?.id),     icon:'fa-inbox',

    label: role => {
      if (!role) return 'รายการพิจารณา/ลงนาม';
      if (role.id === 'board_sec') return 'ทะเบียนวาระการประชุม';
      if (role.id === 'deputy') return 'รายการพิจารณา/ลงความเห็น';
      if (role.id === 'board' || role.id === 'board_ex') return 'รอบการประชุมและอ่านวาระล่วงหน้า';
      if (role.id === 'affairs') return 'รายการเรื่องที่ต้องจัดทำ';
      if (role.id === 'case_admin') return 'รายการคดี (กองบริหารคดี)';
      if (role.id === 'support_sub' || role.id === 'sup_chair') return 'รายการสำนวนรอกลั่นกรอง';
      if (role.id === 'subcommittee') return 'รายการสำนวนรอกลั่นกรอง (คณะของฉัน)';
      if (role.id === 'anon_sub') return 'รายการบัตรสนเท่ห์ (จาก ศรร.)';
      if (isUpstreamRole(role.id)) return 'รายการติดตามสถานะสำนวน';
      return 'รายการพิจารณา/ลงนาม';
    },
    /* board_sec's badge lives on the resolution-inbox.html item below instead — that page
       (not this home item) is what actually shows the full inboxFor() scope of cases. */
    badge: role => !role || role.id !== 'board_sec',
    badgeCount: role => role && role.id === 'dir_case' ? directorOpenCount() : (role && role.id === 'board_sec' ? 0 : inboxFor(role && role.id).length),
    visible: role => !role || role.id !== 'sysadmin' },
  { href:'case-register.html',         icon:'fa-folder-open',      label:'ทะเบียนสำนวน',
    visible: role => !role || canAccessPage('case-register.html', role.id) },
  /* ทะเบียนคุมเลขสารบรรณ (checklist สารบรรณ x Process 20/11/2569) — ผู้ขอเลข: กลุ่มงานกิจการฯ, กลุ่มงานคำวินิจฉัยฯ, กองบริหารคดี */
  { href:'number-registry.html',       icon:'fa-hashtag',          label:'ทะเบียนคุมเลขสารบรรณ',
    visible: role => !!role && canAccessPage('number-registry.html', role.id) },
  /* ขั้น 6.4 จัดทำรายงานการไต่สวนเพิ่มเติม (มติเรื่องทั่วไป) */
  /* ผอ.กบค. พิจารณาเห็นชอบเอกสารก่อนเสนอผู้ลงนาม (ผัง 6-1, 6-2, 7-2) — ไม่เปลี่ยนสถานะสำนวน */
  /* 18/12/2569: ซ่อนหน้าที่ไม่อยู่ใน Process Final 17/12 จากเมนู (คงไฟล์ไว้ เปิดตรงด้วย URL ได้)
     เดิม visible: role => !!role && role.id === 'dir_case' / ['affairs','board_sec','case_admin'].includes(role.id) */
  { href:'dir-case-approve.html',       icon:'fa-file-circle-check', label:'พิจารณาเห็นชอบเอกสาร',
    visible: () => false },
  { href:'additional-inquiry.html',    icon:'fa-file-circle-plus', label:'รายงานการไต่สวนเพิ่มเติม',
    visible: () => false },
  /* Task 240: รายงานผล ม.38 จาก กจ.8 — รองเลขาธิการฯ อนุมัติ → เลขาธิการฯ อนุมัติ → ส่งผลกลับ กจ.8 */
  /* 18/12/2569: ซ่อนจากเมนู (ไม่อยู่ใน Process Final 17/12) — เดิม visible: role => !!role && (role.id === 'deputy' || role.id === 'secgen') */
  { href:'m38-inbox.html',             icon:'fa-file-circle-check', label:'รายงานผล ม.38',
    visible: () => false, badgeCount: role => m38PendingCount(role && role.id) },

  { section:'การประชุมคณะกรรมการ ป.ป.ท.' },
  /* RES-010: ประธานกรรมการฯ อ่านวาระล่วงหน้าได้เหมือนกรรมการ (กรรมการใช้เป็นหน้าแรก) */
  { href:'board-inbox.html',           icon:'fa-book-open-reader', label:'รอบการประชุมและอ่านวาระล่วงหน้า',
    visible: role => !!role && role.id === 'chairman' },
  { href:'resolution-inbox.html',      icon:'fa-scale-balanced',   label:'รายการรอจัดทำมติ',
    /* work-inbox เดิมของ board_sec ครอบคลุมทั้ง flow (AGENDA_SET..RESOLVED/RESOLVED_PENDING)
       กว้างกว่าคิวใน agenda-registry.html (ซึ่งเป็นแค่ AGENDA_SET/PENDING_INVITE_72/DEFERRED)
       จึงยังต้องมีลิงก์แยกไว้ — badge ของ home item ด้านบนก็ย้ายมาไว้ที่นี่ด้วย */
    visible: role => !!role && role.id === 'board_sec', badge:true },
  { href:'meeting-report.html',        icon:'fa-file-contract',    label:'จัดทำรายงานมติการประชุม',
    visible: role => !!role && canAccessPage('meeting-report.html', role.id) },
  { href:'agenda-registry.html',       icon:'fa-table-list',       label:'ทะเบียนวาระการประชุม',
    /* board_sec/secgen/chairman/affairs ซ่อนลิงก์นี้ไว้ — ประธานฯ, เลขาธิการฯ และกลุ่มงานกิจการฯ ไม่มีกระบวนงานในหน้านี้ */
    /* 18/12/2569 (รอบ 2): ซ่อนจาก anon_sub ด้วย — เลนคณะอนุกรรมการบัตรสนเท่ห์ (Process Final หน้า 03) มีเพียง 3.1 / 3.2 */
    visible: () => false },  /* 30/12/2569: เฉพาะกลุ่มงานคำวินิจฉัยฯ (RES-005) ซึ่งใช้เป็นหน้าแรกอยู่แล้ว */
  /* 18/12/2569 (รอบ 2): 5.5 / 5.6 อยู่เลนกลุ่มงานคำวินิจฉัยและมติคณะกรรมการ (Process Final หน้า 05) — เดิม role.id === 'affairs' */
  { href:'resolution-dispatch.html',      icon:'fa-file-circle-check', label:'ส่งบันทึกข้อความแจ้งมติ / แจ้งผลมติ',
    visible: role => !!role && role.id === 'board_sec' },
  { href:'followup-dashboard.html',       icon:'fa-diagram-project',  label:'ติดตามผลมติ',
    /* บอร์ด/ประธานฯ ต้องเห็นหน้านี้ด้วย — ตาม design doc (สรุปการเชื่อมโยงกิจกรรมกับกิจกรรมที่7)
       กจ.8 ป้อน feedback loop กลับเข้า Dashboard เสนอบอร์ด กจ.7 พร้อมแจ้งเตือนคดีล่าช้าให้บอร์ดเร่งรัด
       ไม่ใช่แค่ฝ่ายปฏิบัติการ (affairs/board_sec) เท่านั้นที่ควรเห็น */
    /* 18/12/2569: ซ่อนจากเมนู (ไม่อยู่ใน Process Final 17/12) — เดิม visible: role => !!role && ['affairs','board_sec','chairman','board','case_admin'].includes(role.id) */
    visible: () => false },
  { href:'dashboard.html',                icon:'fa-chart-pie',        label:'Dashboard สถิติมติ',
    visible: role => !!role && canAccessPage('dashboard.html', role.id) },
  /* คู่มือต้นแบบ (Demo Mode เท่านั้น) — ผังกระบวนงานเชื่อมหน้าจอ และคู่มือเดิน Flow ตาม User Flow V1.0.14 */
  /* ชุดที่ 2 (15/12/2569): ซ่อนเมนูคู่มือต้นแบบ (สาธิต) ไม่ให้ปรากฏในภาพหน้าจอฉบับส่ง — เปิดตรงด้วย URL ได้ */
  { section:'คู่มือต้นแบบ', visible: () => false },
  { href:'flow-to-page.html',             icon:'fa-sitemap',          label:'ผังกระบวนงานและหน้าจอ',  visible: () => false },
  { href:'flow-guide.html',               icon:'fa-route',            label:'คู่มือเดิน Flow (สาธิต)', visible: () => false }
];

/* ไอคอนเมนู sidebar แบบเส้น (stroke) ตามต้นแบบ ก4/ก5 (ecmis-sidebar.js ICONS) — Task 180
   ใช้ <i> (ไม่ใช่ <span>) เพื่อไม่ให้ถูกซ่อนตอนพับเมนู (body.sidebar-collapsed ซ่อน .nav-link span)
   ไอคอนที่ไม่มีในชุดนี้ใช้ Font Awesome เดิม */
const NAV_ICON_SVG = {
  'fa-database': '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  'fa-inbox': '<path d="M4 4h16v16H4z"/><path d="M4 14h4l2 3h4l2-3h4"/>',
  'fa-folder-open': '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3z"/><path d="M3 10h18l-2 9H5z"/>',
  'fa-hashtag': '<path d="M9 3 7 21M17 3l-2 18M4 8h17M3 16h17"/>',
  'fa-file-circle-plus': '<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5"/><path d="M12 11v6M9 14h6"/>',
  'fa-sitemap': '<path d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6z"/><path d="M12 8v4M6 16v-4h12v4"/>',
  'fa-route': '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  'fa-scale-balanced': '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  'fa-file-contract': '<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M8 12h8M8 16h5"/>',
  'fa-table-list': '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M3 14h18M9 9v11"/>',
  'fa-diagram-project': '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="8.5" y="14" width="7" height="7" rx="1"/><path d="M6.5 10v2h11v-2M12 12v2"/>',
  'fa-chart-pie': '<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
  'fa-file-circle-check': '<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5"/><path d="m9 14 2 2 4-4"/>'
};
function navIconHtml(faIcon){
  const path = NAV_ICON_SVG[faIcon];
  return path
    ? `<i class="a7-nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg></i>`
    : `<i class="fa-solid ${faIcon}"></i>`;
}

function navLabel(navItem, role){
  return typeof navItem.label === 'function' ? navItem.label(role) : navItem.label;
}
function navHref(navItem, role){
  const h = typeof navItem.href === 'function' ? navItem.href(role) : navItem.href;
  return resolvePage(h);
}

function visibleNavFor(role){
  const filtered = NAV.filter(n => !n.visible || n.visible(role));
  return filtered.filter((n, i) => {
    if(!n.section) return true;
    const next = filtered[i + 1];
    return !!next && !next.section;
  });
}

/* ข้อ 46 (ชีตติดตามงาน): Read Receipt สำหรับ dropdown แจ้งเตือนเดิม
   เก็บเวลาเปิดอ่านครั้งแรกใน Supabase แยกตาม notification + ผู้ใช้ */
const MOCK_NOTIFICATIONS = [
  { id: 'demo-1', title: 'เสนอเรื่องใหม่', body: 'สำนวน 1547/2568 รอเลขาธิการฯ พิจารณา/ลงนาม', time: '10 นาทีที่แล้ว', icon: 'fa-user-check', cls: 'bg-primary text-white' },
  { id: 'demo-2', title: 'มติบอร์ดเสร็จสิ้น', body: 'บันทึกมติที่ประชุมบอร์ด สำนวน 1119/2565 แล้ว', time: '1 ชม. ที่แล้ว', icon: 'fa-scale-balanced', cls: 'bg-success text-white' },
  { id: 'demo-3', title: 'คำร้องขอใบด่วน', body: 'กบค. ส่งใบด่วนขอวาระด่วน สำนวน 1396/2564', time: '2 ชม. ที่แล้ว', icon: 'fa-bolt', cls: 'bg-warning text-dark' }
];
const notificationReadState = { userId:null, byId:{}, loadPromise:null, pending:{} };
function getReadNotifIds(){
  return notificationReadState.userId === currentRoleId() ? notificationReadState.byId : {};
}
function formatNotifReadAt(value){
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('th-TH', {
    timeZone:'Asia/Bangkok', day:'numeric', month:'numeric', year:'numeric',
    hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false
  }).replace(',', '');
}
function applyNotifReadToItem(id, readAt){
  const li = document.querySelector(`.notif-item[data-notif-id="${CSS.escape(id)}"]`);
  if (li) {
    const dot = li.querySelector('.notif-unread-dot');
    const tag = li.querySelector('.notif-read-tag');
    const time = li.querySelector('.notif-read-time');
    if (dot) dot.classList.toggle('d-none', !!readAt);
    if (tag) tag.classList.toggle('d-none', !readAt);
    if (time) time.textContent = readAt ? formatNotifReadAt(readAt) : '';
  }
}
function refreshNotifReadUi(){
  const map = getReadNotifIds();
  const ids = new Set();
  document.querySelectorAll('.notif-item[data-notif-id]').forEach(li => {
    const id = li.dataset.notifId;
    if (!id) return;
    ids.add(id);
    applyNotifReadToItem(id, map[id] || null);
  });
  const badge = document.getElementById('notifBadge');
  if (badge) {
    const remaining = [...ids].filter(id => !map[id]).length;
    badge.textContent = remaining;
    badge.classList.toggle('d-none', remaining === 0);
  }
}
let notificationSupabaseLoader = null;
function ensureNotificationSupabase(){
  const existing = getSupabaseClient();
  if (existing) return Promise.resolve(existing);
  if (notificationSupabaseLoader) return notificationSupabaseLoader;
  notificationSupabaseLoader = new Promise(resolve => {
    const script = document.createElement('script');
    script.src = 'assets/vendor/supabase/supabase.js';
    script.async = true;
    script.onload = () => resolve(getSupabaseClient());
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });
  return notificationSupabaseLoader;
}
async function loadNotifReadReceipts(userId){
  const user = userId || currentRoleId();
  if (notificationReadState.userId !== user) {
    notificationReadState.userId = user;
    notificationReadState.byId = {};
    notificationReadState.loadPromise = null;
  }
  if (notificationReadState.loadPromise) return notificationReadState.loadPromise;
  notificationReadState.loadPromise = (async () => {
    try {
      const sb = await ensureNotificationSupabase();
      if (!sb) throw new Error('Supabase client unavailable');
      const { data, error } = await sb.from('ecmis_notification_read_receipt')
        .select('notification_id,read_at').eq('user_id', user);
      if (error) throw error;
      notificationReadState.byId = Object.fromEntries((data || []).map(row => [row.notification_id, row.read_at]));
      refreshNotifReadUi();
      return true;
    } catch (error) {
      console.warn('โหลดประวัติการอ่านแจ้งเตือนไม่สำเร็จ:', error);
      return false;
    }
  })();
  return notificationReadState.loadPromise;
}
async function markNotifRead(id){
  const user = currentRoleId();
  if (notificationReadState.userId !== user) await loadNotifReadReceipts(user);
  if (notificationReadState.byId[id]) return notificationReadState.byId[id];
  if (notificationReadState.pending[id]) return notificationReadState.pending[id];
  notificationReadState.pending[id] = (async () => {
    try {
      const sb = await ensureNotificationSupabase();
      if (!sb) throw new Error('Supabase client unavailable');
      const { data, error } = await sb.rpc('ecmis_record_notification_read', {
        p_notification_id:id,
        p_user_id:user
      });
      if (error) throw error;
      if (!data) throw new Error('Read timestamp was not returned');
      notificationReadState.byId[id] = data;
      applyNotifReadToItem(id, data);
      refreshNotifReadUi();
      return data;
    } catch (error) {
      console.error('บันทึกเวลาอ่านแจ้งเตือนไม่สำเร็จ:', error);
      if (typeof toastWarn === 'function') toastWarn('ไม่สามารถบันทึกเวลาอ่านแจ้งเตือนได้ กรุณาลองใหม่');
      return null;
    } finally {
      delete notificationReadState.pending[id];
    }
  })();
  return notificationReadState.pending[id];
}
function handleNotifLinkClick(event, anchor){
  event.preventDefault();
  const item = anchor && anchor.closest('.notif-item[data-notif-id]');
  const id = item && item.dataset.notifId;
  const href = anchor && anchor.href;
  Promise.resolve(id ? markNotifRead(id) : null).finally(() => {
    if (href) location.href = href;
  });
  return false;
}

function renderShell(activeHref){
  applyDemoRoleParam();
  if(!isAuthed()){
    location.href = hubLoginHref(location.pathname.replace(/^.*(\/board-resolution\/)/, '$1') + location.search);
    return;
  }
  const role = currentRole();

  /* Page Guard Check: ป้องกันการพิมพ์ URL เข้าถึงหน้าที่ไม่มีสิทธิ์ */
  const currentPage = (location.pathname.split('/').pop() || '').split('?')[0];
  if (!canAccessPage(currentPage, role.id)) {
    sessionStorage.setItem('ecmis_flash_toast', JSON.stringify({
      type: 'warn',
      message: `คุณไม่มีสิทธิ์เข้าถึงหน้านี้ในบทบาท ${role.name} (${role.title}) — ระบบได้นำท่านกลับมายังหน้าหลัก`
    }));
    location.href = homeHref(role.id);
    return;
  }

  const inboxCount = inboxFor(role.id).length;

  const notifications = MOCK_NOTIFICATIONS;
  /* ข้อ 46 (ชีตติดตามงาน): Read Receipt + Badge ค้าง — อ่านสถานะจากฐานข้อมูลแยกตามผู้ใช้
     บันทึก timestamp ตอนอ่าน ("อ่านแล้ว") และเลข badge นับเฉพาะที่ยังไม่อ่าน
     ไม่เคลียร์เองอัตโนมัติ ต้องกดเปิดรายการนั้นๆ ถึงจะนับว่าอ่านแล้ว (ดู ECMIS.markNotifRead) */
  const readNotifIds = getReadNotifIds();
  const notifDotHtml = id => readNotifIds[id]
    ? `<span class="notif-unread-dot rounded-circle bg-primary d-none" style="width:7px;height:7px;flex:0 0 auto"></span>
       <small class="notif-read-tag text-muted" style="font-size:0.64rem"><i class="fa-solid fa-check"></i> อ่านแล้ว <span class="notif-read-time">${formatNotifReadAt(readNotifIds[id])}</span></small>`
    : `<span class="notif-unread-dot rounded-circle bg-primary" style="width:7px;height:7px;flex:0 0 auto"></span>
       <small class="notif-read-tag text-muted d-none" style="font-size:0.64rem"><i class="fa-solid fa-check"></i> อ่านแล้ว <span class="notif-read-time"></span></small>`;
  const notifItems = notifications.map(n => `
    <li class="p-2 border-bottom notif-item" data-notif-id="${n.id}" style="font-size:0.78rem;cursor:pointer" onclick="ECMIS.markNotifRead('${n.id}')">
      <div class="d-flex gap-2">
        <span class="rounded-circle d-flex align-items-center justify-content-center ${n.cls}" style="width:28px;height:28px;flex:0 0 auto">
          <i class="fa-solid ${n.icon}" style="font-size:0.75rem"></i>
        </span>
        <div class="flex-grow-1">
          <div class="d-flex align-items-center justify-content-between">
            <strong class="d-block text-dark dark-text-light" style="font-size:0.8rem">${n.title}</strong>
            ${notifDotHtml(n.id)}
          </div>
          <span class="text-muted d-block" style="font-size:0.74rem">${n.body}</span>
          <small class="text-muted" style="font-size:0.66rem">${n.time}</small>
        </div>
      </div>
    </li>`).join('');

  /* แจ้งเตือนล่วงหน้า 15 วันก่อนครบกำหนด 60 วัน/2 ปี — เฉพาะสำนวนที่ role นี้เข้าถึงได้
     (ใช้ buildDeadlineNotifItems ร่วมกับ refreshDeadlineNotificationsFromSupabase เพื่อไม่ให้
     markup ของข้อ 46 หลุดตกไปเวอร์ชันเก่าตอนรีเฟรชด้วยข้อมูลจริงทีหลัง) */
  const deadlineAlerts = upcomingDeadlines(CASES.filter(c => canViewCase(c, role.id)));
  const deadlineNotifItems = buildDeadlineNotifItems(deadlineAlerts, role);
  const allNotifIds = [...notifications.map(n => n.id), ...deadlineAlerts.map(a => `deadline-${a.kase.id}-${a.deadlineType}`)];
  const unreadNotifCount = allNotifIds.filter(id => !readNotifIds[id]).length;

  /* ตัวสลับบทบาทบน topbar แบบ ws-role-select ของ ก4/ก5 (Task 207) — ครบทุกบทบาทที่ล็อกอินได้ เรียงตามหน้าเลือกบทบาท
     เลือกแล้วไปหน้าแรกของบทบาทใหม่ทันที (ชื่อผู้ใช้และปุ่มออกจากระบบอยู่ท้ายเมนูซ้าย) */
  const roleOptionsHtml = ROLES.filter(r => LOGIN_ALLOWED_ROLE_IDS.includes(r.id))
    .map(r => `<option value="${r.id}" ${r.id === role.id ? 'selected' : ''}>${r.title}</option>`).join('');

  /* ---- topbar ---- */
  const topbar = `
  <header class="app-topbar no-print">
    <!-- โครง topbar ตามต้นแบบ ก4/ก5 (ws-topbar) — Task 180: ช่องค้นหาเปิด Command Palette เดิม (Ctrl+K) -->
    <button class="a7-topbar-icon d-lg-none" type="button" id="sbToggle" aria-label="เปิด/ปิดเมนู">
      <i class="fa-solid fa-bars"></i>
    </button>
    <button class="a7-topbar-search" type="button" onclick="ECMIS.openCommandPalette()" aria-label="ค้นหาสำนวน เมนู หรือฟังก์ชัน (Ctrl+K)">
      <span>ค้นหาสำนวน เมนู ฟังก์ชัน...</span><kbd>Ctrl K</kbd>
    </button>

    <div class="a7-topbar-profile">
      <div class="a7-font-controls" role="group" aria-label="ขนาดตัวอักษร">
        <button type="button" data-font-step="-1" onclick="ECMIS.changeFont(-1)" title="อักษรเล็กลง">A−</button>
        <button type="button" data-font-step="0" onclick="ECMIS.changeFont(0)" title="ขนาดปกติ">A</button>
        <button type="button" data-font-step="1" onclick="ECMIS.changeFont(1)" title="อักษรใหญ่ขึ้น">A+</button>
      </div>

      <!-- Color mode: วนสามโหมด ปกติ (Light) → มืด (Dark) → คอนทราสต์สูง (High Contrast) -->
      <button id="colorModeToggle" type="button" class="a7-topbar-tool" onclick="ECMIS.toggleColorMode()" title="ปรับสี">
        <i class="fa-solid fa-circle-half-stroke"></i> <span>ปรับสี</span>
      </button>

      ${role.id === 'subcommittee' ? `
      <!-- Team Switcher: role เดียวของอนุกลั่นกรองฯ สลับดูได้ทั้ง 8 คณะ -->
      <div class="d-flex align-items-center bg-white px-2 py-1 border rounded-pill shadow-sm ms-1">
        <label for="subTeamSwitcher" class="form-label mb-0 fw-semibold text-dark small me-1 text-nowrap" style="font-size:0.78rem">
          <i class="fa-solid fa-users-viewfinder text-primary me-1"></i>คณะที่:
        </label>
        <select id="subTeamSwitcher" class="form-select form-select-sm border-0 fw-semibold text-navy py-0" style="min-width:100px; background-color:transparent; cursor:pointer; font-size:0.8rem" onchange="ECMIS.setSubTeam(this.value)">
          ${SUBCOMMITTEE_TEAMS.map(t => `<option value="${t}" ${t === currentSubTeam() ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
      </div>` : ''}

      ${role.id === 'support_sub' ? `
      <!-- Group Switcher: role ของอนุกรรมการสนับสนุนเลขาธิการฯ สลับดูได้ทั้ง 2 กลุ่มงาน -->
      <div class="d-flex align-items-center bg-white px-2 py-1 border rounded-pill shadow-sm ms-1">
        <label for="supportGroupSwitcher" class="form-label mb-0 fw-semibold text-dark small me-1 text-nowrap" style="font-size:0.78rem">
          <i class="fa-solid fa-layer-group text-primary me-1"></i>กลุ่มงานที่:
        </label>
        <select id="supportGroupSwitcher" class="form-select form-select-sm border-0 fw-semibold text-navy py-0" style="min-width:170px; background-color:transparent; cursor:pointer; font-size:0.8rem" onchange="ECMIS.setSupportGroup(this.value)">
          ${SUPPORT_GROUPS.map(g => `<option value="${g}" ${g === currentSupportGroup() ? 'selected' : ''}>${SUPPORT_GROUP_LABELS[g]}</option>`).join('')}
        </select>
      </div>` : ''}

      <!-- Notification Bell -->
      <div class="dropdown">
        <button type="button" class="a7-topbar-icon position-relative" data-bs-toggle="dropdown" aria-expanded="false" title="การแจ้งเตือน" aria-label="การแจ้งเตือน">
          <i class="fa-regular fa-bell"></i>
          <span id="notifBadge" class="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger ${unreadNotifCount ? '' : 'd-none'}" style="font-size:.58rem; width:16px; height:16px; display:inline-flex; align-items:center; justify-content:center; padding:0">${unreadNotifCount}</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end p-0" style="width:290px; max-height:360px; overflow-y:auto">
          <li id="notifDeadlineSection">${deadlineAlerts.length ? `<h6 class="dropdown-header border-bottom p-2 text-danger" style="font-size: 0.82rem"><i class="fa-solid fa-clock me-1"></i>ใกล้ครบกำหนด (ภายใน 15 วัน)</h6><ul class="list-unstyled m-0">${deadlineNotifItems}</ul>` : ''}</li>
          <li><h6 class="dropdown-header border-bottom p-2 text-dark dark-text-light" style="font-size: 0.82rem">การแจ้งเตือนล่าสุด</h6></li>
          ${notifItems}
          <li class="text-center p-2"><a href="#" style="font-size:0.75rem; text-decoration:none; color:var(--ecmis-navy)">ดูการแจ้งเตือนทั้งหมด</a></li>
        </ul>
      </div>

      <!-- สิทธิ์การทำงาน: ตัวสลับบทบาทแบบ ก4/ก5 (Task 207) -->
      <label class="a7-role-label d-none d-xl-inline" for="a7RoleSelect" title="เลือกบัญชีเพื่อสลับบทบาทการทำงานทันที โดยไม่ต้องออกจากระบบ (โหมดสาธิต)">สลับบทบาท</label>
      <div class="user-profile">
        <select class="a7-role-select" id="a7RoleSelect" aria-label="สลับบทบาท — เลือกบัญชีเพื่อสลับบทบาทการทำงานทันที โดยไม่ต้องออกจากระบบ" title="${role.name} — ${role.title} · เลือกบัญชีเพื่อสลับบทบาททันที โดยไม่ต้องออกจากระบบ">${roleOptionsHtml}</select>
      </div>
    </div>
  </header>`;

  /* ---- sidebar ---- */
  const navHtml = visibleNavFor(role).map(n => {
    if(n.section) return `<div class="nav-section">${n.section}</div>`;
    const href = navHref(n, role);
    const active = href === activeHref;
    const showBadge = typeof n.badge === 'function' ? n.badge(role) : n.badge;
    const count = typeof n.badgeCount === 'function' ? n.badgeCount(role) : (showBadge ? inboxCount : 0);
    const badge = count ? `<span class="badge bg-danger rounded-pill">${count}</span>` : '';
    const step  = n.step ? `<span class="step-no">${n.step}</span>` : navIconHtml(n.icon);
    const label = navLabel(n, role);
    return `<a class="nav-link ${active?'active':''}" href="${href}" title="${label}" ${n.muted?'style="opacity:.7"':''}>
      ${step}<span>${label}</span>${badge}
    </a>`;
  }).join('');

  /* Sidebar-bottom user chip — ข้อมูลผู้ใช้งานปัจจุบัน และ Logout */
  const userChip = `
  <div class="dropdown sidebar-user-chip">
    <button class="sidebar-user-chip-btn" data-bs-toggle="dropdown" aria-expanded="false" title="${role.name} — ${role.title}">
      <span class="sidebar-user-chip-avatar">${role.name.charAt(0)}</span>
      <span class="sidebar-user-chip-text">
        <strong>${role.name}</strong>
        <small>${role.title}</small>
      </span>
    </button>
    <ul class="dropdown-menu shadow" style="min-width: 240px;">
      <li class="px-3 py-2 border-bottom bg-light">
        <div class="fw-bold text-dark" style="font-size:0.85rem">${role.name}</div>
        <div class="text-muted small">${role.title}</div>
        <span class="badge bg-primary-subtle text-primary border border-primary-subtle mt-1" style="font-size:0.68rem">ผู้ใช้งานปัจจุบัน</span>
      </li>
      <li><a class="dropdown-item text-danger py-2 px-3 fw-semibold" href="#" id="btnLogoutSidebar" style="font-size:0.82rem"><i class="fa-solid fa-right-from-bracket me-2"></i>ออกจากระบบ</a></li>
    </ul>
  </div>`;

  const isResPage = typeof location !== 'undefined' && location.pathname.includes('/res/');
  const brandLogoSrc = isResPage ? '../assets/pacc_logo.png' : 'assets/pacc_logo.png';

  const sidebar = `
  <nav class="app-sidebar no-print" id="appSidebar">
    <a class="brand text-decoration-none" href="${homeHref(role.id)}">
      <i class="a7-brand-logo"><img src="${brandLogoSrc}" onerror="this.onerror=null;this.src='${isResPage ? 'assets' : '../assets'}/pacc_logo.png';" alt="ตราสำนักงาน ป.ป.ท."></i>
      <span>E-CMIS
        <small>ระบบมติคณะกรรมการ ป.ป.ท.</small>
      </span>
    </a>
    <div class="sidebar-nav-scroll">${navHtml}</div>
    <div class="a7-sidebar-footer">
      ${userChip}
      <button type="button" class="a7-sidebar-toggle d-none d-lg-grid" id="sbCollapseToggle" aria-label="ย่อ/ขยายเมนูด้านข้าง" title="ย่อ/ขยายเมนูด้านข้าง">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <button type="button" class="a7-sidebar-logout" id="btnLogoutSidebarFooter"><i class="fa-solid fa-right-from-bracket"></i><b>ออกจากระบบ</b></button>
    </div>
  </nav>`;

  document.body.insertAdjacentHTML('afterbegin', topbar + sidebar);

  ['btnLogout', 'btnLogoutSidebar', 'btnLogoutSidebarFooter'].forEach(id => {
    const btn = document.getElementById(id);
    if(btn) btn.addEventListener('click', e => { e.preventDefault(); logout(); });
  });
  const roleSel = document.getElementById('a7RoleSelect');
  if(roleSel) roleSel.addEventListener('change', () => setRole(roleSel.value, { home: true }));
  renderDemoGuideChip();
  demoHelper.mount();
  const tog = document.getElementById('sbToggle');
  if(tog) tog.addEventListener('click', () => document.getElementById('appSidebar').classList.toggle('open'));
  const collapseTog = document.getElementById('sbCollapseToggle');
  if(collapseTog) collapseTog.addEventListener('click', () => toggleSidebarCollapse());

  /* kicker เหนือหัวเรื่องหน้า (ws-kicker ของ ก4/ก5) — ใช้ชื่อหมวดเมนูของหน้านี้ หรือชื่อระบบ ก7 (Task 180) */
  (function addPageKicker(){
    const h1 = document.querySelector('.page-head h1');
    if (!h1 || document.querySelector('.page-head .ws-kicker')) return;
    let section = '';
    for (const n of visibleNavFor(role)) {
      if (n.section) { section = n.section; continue; }
      if (navHref(n, role) === activeHref) break;
      if (n === visibleNavFor(role).slice(-1)[0]) section = '';
    }
    const isListPage = visibleNavFor(role).some(n => !n.section && navHref(n, role) === activeHref);
    const text = isListPage && section ? section : 'บริหารจัดการและติดตามสำนวนคดี / มติ';
    h1.insertAdjacentHTML('beforebegin', `<p class="ws-kicker">${text}</p>`);
  })();

  initA11yAndPref();
  initCommandPalette();
  initVoiceInput();
  initCharCounterAndCopy();
  initDocPaneToggle();

  const DETAIL_PAGES = [
    'resolution-72.html', 'resolution.html', 'board-resolution.html', 'ruling-report.html',
    'approval-review.html', 'review.html', 'agenda-set.html', 'agenda.html',
    'agenda-meeting-docs.html', 'meeting-docs.html', 'agenda-registry-detail.html', 'agenda-detail.html',
    'order-m24.html', 'order.html', 'subcommittee-screening.html', 'screening.html',
    'support-subcommittee.html', 'urgent-agenda.html', 'chairman-agenda.html', 'chairman.html'
  ];
  if (DETAIL_PAGES.includes(activeHref) && !document.querySelector('[data-no-back="true"]')) {
    renderBackButton();
  }

  document.querySelectorAll('form[id], main form').forEach(f => {
    if (f.id) initRealTimeValidation(f);
  });

  document.querySelectorAll('form[data-autosave]').forEach(f => {
    const key = f.dataset.autosave || ('draft_' + f.id);
    initAutoSave(f.id, key, 'คุณยังมีข้อมูลที่ไม่ได้บันทึก — ออกจากหน้านี้?');
  });

  document.querySelectorAll('table tbody:empty, table tbody').forEach(tbody => {
    if (!tbody.children.length) {
      const cols = tbody.closest('table')?.querySelectorAll('thead th').length || 4;
      tbody.innerHTML = Array.from({length:3}, () =>
        `<tr class="skeleton-row">${Array.from({length:cols}, () =>
          `<td><div class="skeleton-box" style="height:14px;border-radius:4px;background:#e2e8f0;width:${60+Math.random()*30|0}%"></div></td>`
        ).join('')}</tr>`
      ).join('');
    }
  });

  // Empty State: show friendly message when no data after load
  setTimeout(() => {
    document.querySelectorAll('table tbody').forEach(tbody => {
      const rows = tbody.querySelectorAll('tr:not(.skeleton-row)');
      if (!rows.length) {
        tbody.innerHTML = `<tr><td colspan="99" class="ecmis-empty-state">
          <div style="text-align:center;padding:32px 16px;color:var(--ecmis-muted)">
            <i class="fa-solid fa-inbox fa-2x mb-3" style="opacity:.4"></i>
            <div style="font-size:.92rem;font-weight:600">ไม่พบข้อมูล</div>
            <div style="font-size:.8rem;margin-top:4px">ไม่มีรายการที่ตรงกับเงื่อนไข หรือยังไม่มีข้อมูลในระบบ</div>
          </div>
        </td></tr>`;
      }
    });
  }, 800);

  const activeNav = NAV.find(n => navHref(n, role) === activeHref);
  if (activeNav) {
    let parentSection = 'ภาพรวม';
    for (let i = 0; i < NAV.length; i++) {
      if (NAV[i].section) parentSection = NAV[i].section;
      if (navHref(NAV[i], role) === activeHref) break;
    }
    const breadcrumbHtml = `
      <nav aria-label="breadcrumb" class="no-print mb-2">
        <ol class="breadcrumb ecmis-breadcrumb">
          <li class="breadcrumb-item"><a href="${homeHref(role.id)}"><i class="fa-solid fa-house me-1"></i>Home</a></li>
          <li class="breadcrumb-item text-muted">${parentSection}</li>
          <li class="breadcrumb-item active" aria-current="page">${navLabel(activeNav, role)}</li>
        </ol>
      </nav>`;
    const appMain = document.querySelector('.app-main');
    if (appMain) {
      appMain.insertAdjacentHTML('afterbegin', breadcrumbHtml);
    }
  }

  /* Flash Toast Listener */
  const flashToast = sessionStorage.getItem('ecmis_flash_toast');
  if (flashToast) {
    try {
      const ft = JSON.parse(flashToast);
      sessionStorage.removeItem('ecmis_flash_toast');
      setTimeout(() => {
        if (ft.type === 'warn') toastWarn(ft.message);
        else toastOk(ft.message);
      }, 300);
    } catch(e) {
      sessionStorage.removeItem('ecmis_flash_toast');
    }
  }

  refreshDeadlineNotificationsFromSupabase(role);
  loadNotifReadReceipts(role.id);
}

/* แจ้งเตือนใกล้ครบกำหนดใน renderShell() ด้านบนคำนวณจาก CASES (mock array) ตอน render ครั้งแรก
   เพราะ renderShell ทำงานแบบ synchronous บนทุกหน้า — ฟังก์ชันนี้ fire-and-forget รีเฟรชด้วยข้อมูล
   จริงจาก Supabase ทีหลัง (ไม่ block การ render เริ่มต้น) หน้าที่ยังไม่ได้โหลด supabase-js CDN
   script (ยัง migrate ไม่ครบทุกหน้า) จะข้ามส่วนนี้ไปเงียบๆ ไม่กระทบการทำงานอื่น */
/* ใช้ร่วมกันทั้ง refreshDeadlineNotificationsFromSupabase (สำเร็จ/fallback) กับ renderShell เดิม
   เพื่อไม่ให้ markup ของ "อ่านแล้ว/badge" (ข้อ 46) หลุดตกไปเวอร์ชันเก่าเวลารีเฟรชด้วยข้อมูลจริง */
function buildDeadlineNotifItems(alerts, role) {
  const DEADLINE_LABEL = { deadline60: 'ครบกำหนด 60 วัน', deadline2y: 'ครบกำหนด 2 ปี' };
  const readNotifIds = getReadNotifIds();
  return alerts.map(a => {
    const notifId = `deadline-${a.kase.id}-${a.deadlineType}`;
    const href = pageForCase(a.kase, role.id) + '?case=' + encodeURIComponent(a.kase.id);
    const urgentCls = a.daysLeft <= 3 ? 'bg-danger text-white' : 'bg-warning text-dark';
    const isRead = !!readNotifIds[notifId];
    return `
      <li class="p-2 border-bottom notif-item" data-notif-id="${notifId}" style="font-size:0.78rem">
        <a href="${href}" class="d-flex gap-2 text-decoration-none" onclick="return ECMIS.handleNotifLinkClick(event, this)">
          <span class="rounded-circle d-flex align-items-center justify-content-center ${urgentCls}" style="width:28px;height:28px;flex:0 0 auto">
            <i class="fa-solid fa-clock" style="font-size:0.75rem"></i>
          </span>
          <div class="flex-grow-1">
            <div class="d-flex align-items-center justify-content-between">
              <strong class="d-block text-dark dark-text-light" style="font-size:0.8rem">${DEADLINE_LABEL[a.deadlineType]}</strong>
              <span class="notif-unread-dot rounded-circle bg-primary${isRead ? ' d-none' : ''}" style="width:7px;height:7px;flex:0 0 auto"></span>
              <small class="notif-read-tag text-muted${isRead ? '' : ' d-none'}" style="font-size:0.64rem"><i class="fa-solid fa-check"></i> อ่านแล้ว <span class="notif-read-time">${isRead ? formatNotifReadAt(readNotifIds[notifId]) : ''}</span></small>
            </div>
            <span class="text-muted d-block" style="font-size:0.74rem">สำนวน ${escapeHtml(a.kase.id)} — เหลือ ${a.daysLeft} วัน</span>
          </div>
        </a>
      </li>`;
  }).join('');
}

function applyDeadlineNotifRefresh(alerts, role) {
  const itemsHtml = buildDeadlineNotifItems(alerts, role);
  const section = document.getElementById('notifDeadlineSection');
  if (section) {
    section.innerHTML = alerts.length
      ? `<h6 class="dropdown-header border-bottom p-2 text-danger" style="font-size: 0.82rem"><i class="fa-solid fa-clock me-1"></i>ใกล้ครบกำหนด (ภายใน 15 วัน)</h6><ul class="list-unstyled m-0">${itemsHtml}</ul>`
      : '';
  }
  const badge = document.getElementById('notifBadge');
  if (badge) {
    const readNotifIds = getReadNotifIds();
    const demoUnread = MOCK_NOTIFICATIONS.filter(n => !readNotifIds[n.id]).length;
    const deadlineUnread = alerts.filter(a => !readNotifIds[`deadline-${a.kase.id}-${a.deadlineType}`]).length;
    const total = demoUnread + deadlineUnread;
    badge.textContent = total;
    badge.classList.toggle('d-none', total === 0);
  }
}

async function refreshDeadlineNotificationsFromSupabase(role) {
  if (typeof window.supabase === 'undefined') return;
  try {
    const sbShell = getSupabaseClient();
    if (!sbShell) throw new Error('Supabase client unavailable');
    const { data, error } = await sbShell
      .from('tbl_res_request')
      .select('*, tbl_cmp_case!inner(*, tbl_cmp_case_accused(*))')
      .eq('is_deleted', false);
    if (error) throw error;
    const cases = (data || []).map(supabaseRowToCase).filter(Boolean);
    const alerts = upcomingDeadlines(cases.filter(c => canViewCase(c, role.id)));
    applyDeadlineNotifRefresh(alerts, role);
  } catch (err) {
    console.warn('โหลดแจ้งเตือนใกล้ครบกำหนดจาก Supabase ไม่สำเร็จ ใช้รายการสำนวนจำลอง:', err);
    try {
      const fallbackAlerts = upcomingDeadlines(CASES.filter(c => canViewCase(c, role.id)));
      applyDeadlineNotifRefresh(fallbackAlerts, role);
    } catch (e) { /* ignore fallback error */ }
  }
}

/* ---------- แถบขั้นตอนตามเส้นทางจริงของเคส (2026-10-01, docs/memory/plans/2026-10-01-case-flow-stepper.md) ----------
   caseFlowSteps(kase) สร้างขั้นจากสาย (7.1/7.2/7.3) + ทางที่เคสเดินจริง (ด่วน/ไม่ด่วน, ยุ่งยาก/ไม่ยุ่งยาก)
   แต่ละขั้น: { key, label (การดำเนินการ), role (ผู้ดำเนินการ), st: [สถานะที่อยู่ในขั้นนี้], match(s)?, warn(s)? }
   stepperHtml(kase) → HTML; วันที่ทำเสร็จเติมทีหลังแบบ async จาก tbl_res_request_event (ออกจากสถานะของขั้นนั้นครั้งล่าสุด) */
/* ป้ายขั้นหลังประชุมตามมติจริง (Task 214) — เปลี่ยนเฉพาะคำบนแถบ ไม่แตะสถานะ/ลำดับขั้น
   7.1: รับไว้ไต่สวน = ออกคำสั่ง ม.24 · มติอื่น = แจ้งมติ · ยังไม่มีมติ = คำรวมเดิม
   7.2: ชี้มูล = รายงานวินิจฉัยชี้มูล · มติอื่น = เอกสารตาม RESOLUTIONS_72[].doc · ยังไม่มีมติ = คำกลาง */
function orderStepLabel71(kase){
  const r = kase.resolution || kase.code || (kase.resolutionData && kase.resolutionData.code) || '';
  if (!r) return 'ออกคำสั่ง ม.24 / แจ้งมติ';
  return String(r).startsWith('ACCEPT') ? 'ออกคำสั่ง ม.24' : 'แจ้งมติ';
}
function rulingStepLabel72(kase, phase){
  const verb = phase === 'sign' ? 'ลงนาม' : (kase.resolution72 === 'GUILTY_72' ? 'ร่าง' : 'จัดทำ');
  if (!kase.resolution72) return verb + 'เอกสารตามมติ';
  if (kase.resolution72 === 'GUILTY_72') return verb + 'รายงานวินิจฉัยชี้มูล';
  const r = RESOLUTIONS_72.find(x => x.code === kase.resolution72);
  return verb + (r && r.doc ? String(r.doc).replace(/\s*\(.*?\)\s*$/, '') : 'เอกสารตามมติ');
}
function caseFlowSteps(kase){
  const s = kase.status;
  const is73 = isCase73(kase);
  const is72 = !is73 && isCase72(kase);
  const X = is72 ? '_72' : '';
  const step = (key, label, role, st, extra) => Object.assign({ key, label, role: stepRoleTitle(key, role), st }, extra || {});
  const hasSupport = !!(kase.supportOpinion || kase.supportOpinion72 || kase.supportDecision);
  const complexSup = hasSupport || ['PENDING_SUPPORT_ASSIGN' + X, 'IN_SUPPORT_SUB' + X].includes(s);
  const urgentSt = ['PENDING_URGENT' + X, 'PENDING_SECGEN_URGENT_CONFIRM' + X, 'PENDING_CHAIRMAN_URGENT_72'];
  const urgent = !!(kase.urgent || kase.urgent72 || kase.urgentCertified) || urgentSt.includes(s);
  /* การเสนอตามลำดับชั้นในกอง/เขตเป็นงานของกิจกรรมที่ 5 — แถบของ กจ.7 เริ่มที่เลขาธิการฯ (Task 162)
     เคสที่ยังอยู่ในสถานะ UPSTREAM_STEPPER_ST ไม่แสดงแถบเลย (ดู caseStepperHtml) */
  const steps = [];
  if (SHOW_DEPUTY_STEP) steps.push(step('deputy', 'พิจารณา / ลงความเห็น', 'รองเลขาธิการฯ', ['PENDING_DEPUTY' + X]));
  steps.push(step('secgen', '1.1 ให้ความเห็นและลงนามรายงานการไต่สวน', 'เลขาธิการฯ', ['PENDING_SECGEN' + X], {
    match: st => st === 'PENDING_SECGEN' + X && !(SHOW_COMPLEX_SUPPORT_STEP && complexSup && hasSupport)
  }));
  if (SHOW_COMPLEX_SUPPORT_STEP && complexSup) {
    steps.push(
      step('assignSup', 'มอบหมายคณะอนุสนับสนุนฯ', 'ผอ.กบค.', ['PENDING_SUPPORT_ASSIGN' + X]),
      step('supportSub', 'กลั่นกรองสำนวนซับซ้อน', 'คณะอนุสนับสนุนฯ', ['IN_SUPPORT_SUB' + X]),
      step('secgen2', 'พิจารณาอีกครั้ง / ลงนาม', 'เลขาธิการฯ', ['PENDING_SECGEN' + X], {
        match: st => st === 'PENDING_SECGEN' + X && hasSupport
      })
    );
  }
  if (urgent) {
    /* 1.2 ทำในหน้าเดียวกับ 1.1 (ไม่มีสถานะแยก) — แสดงเป็นขั้นผ่านเมื่อเลขาธิการฯ ลงนามแล้ว */
    steps.push(step('urgentOpinion', '1.2 ให้ความเห็นกำกับใบด่วน', 'เลขาธิการฯ', []));
    if (SHOW_URGENT_CERTIFY_STEP) {
      steps.push(
        step('urgentCertify', 'รับรองเหตุผลเร่งด่วน', 'ผอ.กบค.', ['PENDING_URGENT' + X]),
        step('urgentConfirm', 'ยืนยันวาระด่วน', 'เลขาธิการฯ', ['PENDING_SECGEN_URGENT_CONFIRM' + X])
      );
    }
  }
  const agendaLabel = '4.2–4.4 จัดวาระ / ปกวาระ / หนังสือเชิญประชุม';

  if (is73) {
    steps.push(
      step('chairman', urgent ? '4.1 ลงนามบรรจุวาระ (ใบด่วน)' : '4.1 ลงนามบรรจุวาระ', 'ประธานฯ', ['PENDING_CHAIRMAN']),
      step('agenda', agendaLabel, 'ฝ่ายเลขานุการฯ', ['AGENDA_SET', 'DEFERRED'], {
        warn: st => st === 'DEFERRED' ? 'เลื่อน/ถอนวาระ' : null
      }),
      step('meeting', MEETING_STEP_LABEL, 'คณะกรรมการ ป.ป.ท.', ['IN_MEETING', 'RESOLVED_PENDING'], { role: MEETING_STEP_ROLE }),
      /* 18/12/2569 (รอบ 2): มติอื่น ๆ → 5.5 ส่งบันทึกข้อความแจ้งมติ (กลุ่มงานคำวินิจฉัยฯ) — เดิม step('close', ...) ผู้รับผิดชอบกลุ่มงานกิจการฯ */
      step('notify', '5.2–5.5 จัดทำมติ / ส่งบันทึกข้อความแจ้งมติ', 'กลุ่มงานคำวินิจฉัยและมติคณะกรรมการ', ['RESOLVED', 'DISPATCHING', 'CLOSED'])
    );
    return steps;
  }

  if (!is72) {
    /* สำนวน 7.1 ของสำนักงานเขต (ownerOrg มีคำว่า "เขต") ที่ไม่ด่วน เลขาฯ ส่งตรงกองบริหารคดี (2.3) ไม่ผ่านประธานฯ
       — เงื่อนไขเดียวกับ isRegionalCase() ใน approval-review.html (Task 197) · กองปราบ → 2.2 ประธานฯ ลงนามใบบันทึก */
    const regional = !!(kase.ownerOrg && String(kase.ownerOrg).includes('เขต'));
    if (urgent) steps.push(step('chairman', '4.1 ลงนามบรรจุวาระ (ใบด่วน)', 'ประธานฯ', ['PENDING_CHAIRMAN']));
    else if (!regional) steps.push(step('chairman', '2.2 ลงนามใบบันทึกที่กองปราบเสนอ', 'ประธานฯ', ['PENDING_CHAIRMAN']));
    if (!urgent) {
      steps.push(
        step('caseAdmin', '2.3 รับเรื่องและจ่ายงานเข้าคณะอนุกรรมการกลั่นกรองฯ', 'กบค.', ['IN_SCREENING'], { match: st => st === 'IN_SCREENING' && !kase.subCommittee }),
        step('subcommittee', '2.4 กลั่นกรองและเสนอมติของคณะอนุกรรมการ', 'คณะอนุกลั่นกรองฯ', ['IN_SCREENING', 'SCREENING_MORE_INFO'], {
          match: st => st === 'SCREENING_MORE_INFO' || (st === 'IN_SCREENING' && !!kase.subCommittee),
          warn: st => st === 'SCREENING_MORE_INFO' ? 'ขอข้อมูลเพิ่มเติม' : null
        }),
        step('signAgenda', '4.1 ลงนามบรรจุวาระ', 'ประธานฯ', ['PENDING_SIGN_AGENDA'])
      );
    }
    const ol = orderStepLabel71(kase);
    steps.push(
      step('agenda', agendaLabel, 'ฝ่ายเลขานุการฯ', ['AGENDA_SET', 'DEFERRED'], { warn: st => st === 'DEFERRED' ? 'เลื่อน/ถอนวาระ' : null }),
      step('meeting', MEETING_STEP_LABEL, 'คณะกรรมการ ป.ป.ท.', ['IN_MEETING', 'RESOLVED_PENDING'], { role: MEETING_STEP_ROLE }),
      /* 18/12/2569 (รอบ 2): หลังมติแยกตาม 5.4 — รับไว้ไต่สวน → 6 (กลุ่มงานกิจการฯ) · กรณีอื่น → 5.6 (กลุ่มงานคำวินิจฉัยฯ)
         เดิม label '6 ' / '5.2–5.6 ' / '5.2–6 ' + ol และผู้รับผิดชอบกลุ่มงานกิจการฯ ทุกกรณี */
      step(ol === 'แจ้งมติ' ? 'notify' : 'order', ol === 'ออกคำสั่ง ม.24' ? '6 ดำเนินการจัดทำคำสั่ง' : ol === 'แจ้งมติ' ? '5.2–5.6 จัดทำมติ / แจ้งผลมติ' : '5.2–6 จัดทำมติ / จัดทำคำสั่ง', 'ฝ่ายเลขานุการฯ / ประธานฯ', ['RESOLVED', 'PENDING_SIGN_ORDER_SECGEN', 'PENDING_SIGN_ORDER_CHAIRMAN', 'DISPATCHING']),
      /* 18/12/2569 (รอบ 2): flow จบที่ "ส่งคำสั่งแล้ว หน่วยงานต้นสังกัดดำเนินการต่อ" — เดิม 'ปิดเรื่อง' / เจ้าของสำนวน */
      step('close', 'สิ้นสุด', 'หน่วยงานต้นสังกัด / ผู้รับผิดชอบสำนวน', ['UNDER_INVESTIGATION', 'CLOSED'], { role: 'หน่วยงานต้นสังกัด / ผู้รับผิดชอบสำนวน' })
    );
    return steps;
  }

  /* 7.2 */
  const screenSt = ['IN_SCREENING_72', 'SCREENING_MORE_INFO_72', 'PENDING_SIGN_AGENDA_72', 'PENDING_CHAIRMAN_72'];
  if (urgent && !screenSt.includes(s)) {
    steps.push(step('chairUrgent', '4.1 ลงนามบรรจุวาระ (ใบด่วน)', 'ประธานฯ', ['PENDING_CHAIRMAN_URGENT_72']));
  } else {
    steps.push(step('screen', '2.1 ลงรับและคัดกรองสำนวน', 'ประธานฯ', ['PENDING_CASE_ADMIN_SCREEN_72']));
    const scr = kase.screen72 || {};
    const decided = screenSt.includes(s) || !!kase.subCommittee || !!kase.subOutcome || scr.complex === true ? 'complex'
      : (['PENDING_AFFAIRS_OPINION_72', 'PENDING_CHAIRMAN_ASSIGN_72'].includes(s) || scr.complex === false || !!kase.affairsOpinion72 ? 'simple' : null);
    if (decided === 'simple') {
      steps.push(
        step('affairsOpinion', 'ทำความเห็นเสนอ', 'กลุ่มงานกิจการฯ', ['PENDING_AFFAIRS_OPINION_72']),
        step('signAgenda', '4.1 ลงนามบรรจุวาระ', 'ประธานฯ', ['PENDING_CHAIRMAN_ASSIGN_72'])
      );
    } else if (decided === 'complex') {
      /* Task 242: "รอประธานฯ ลงนามมอบหมาย" (PENDING_CHAIRMAN_72) — ไม่มีใน Process Final 17/12 ซ่อนด้วย SHOW_CHAIR_ASSIGN_72 */
      if (SHOW_CHAIR_ASSIGN_72) steps.push(step('chairAssign', 'ลงนามมอบหมาย ส่งคณะอนุกลั่นกรองฯ', 'ประธานฯ', ['PENDING_CHAIRMAN_72']));
      steps.push(
        step('caseAdmin', '2.3 รับเรื่องและจ่ายงานเข้าคณะอนุกรรมการกลั่นกรองฯ', 'กบค.', SHOW_CHAIR_ASSIGN_72 ? ['IN_SCREENING_72'] : ['IN_SCREENING_72', 'PENDING_CHAIRMAN_72'], {
          match: st => (st === 'IN_SCREENING_72' && !kase.subCommittee) || (!SHOW_CHAIR_ASSIGN_72 && st === 'PENDING_CHAIRMAN_72')
        }),
        step('subcommittee', '2.4 กลั่นกรองและเสนอมติของคณะอนุกรรมการ', 'คณะอนุกลั่นกรองฯ', ['IN_SCREENING_72', 'SCREENING_MORE_INFO_72'], {
          match: st => st === 'SCREENING_MORE_INFO_72' || (st === 'IN_SCREENING_72' && !!kase.subCommittee),
          warn: st => st === 'SCREENING_MORE_INFO_72' ? 'ขอข้อมูลเพิ่มเติม' : null
        }),
        step('signAgenda', '4.1 ลงนามบรรจุวาระ', 'ประธานฯ', ['PENDING_SIGN_AGENDA_72'])
      );
    } else {
      /* ยังไม่ทราบทาง: ก่อนคัดกรองเสร็จ → แสดงขั้นกลางเป็นตัวแทนไว้ก่อน; เคสเก่าที่เลยขั้นคัดกรองไปแล้วแต่ไม่มีข้อมูลทาง
         (เช่น mock 1855/2568) → ตัดขั้นกลางออก เหลือขั้น "ลงนามสั่งบรรจุวาระ" ที่ทั้งสองทางใช้ร่วมกัน (2026-10-01 Task 159) */
      const pastScreening = ['PENDING_INVITE_72', 'IN_MEETING_72', 'RESOLVED_PENDING_72', 'PENDING_SIGN_RULING_72',
        'PENDING_AREA_NOTICE_72', 'DISPATCHING_NACC_72', 'PENDING_DISPATCH_GUILTY_72', 'CLOSED_72'].includes(s);
      if (!pastScreening) steps.push(step('afterScreen', '2.3–2.4 / ทำความเห็นเสนอ (ตามผลคัดกรอง)', 'กลุ่มงานกิจการฯ / คณะอนุกลั่นกรองฯ', []));
      steps.push(step('signAgenda', '4.1 ลงนามบรรจุวาระ', 'ประธานฯ', []));
    }
  }
  const guilty = kase.resolution72 === 'GUILTY_72';
  steps.push(
    step('invite', agendaLabel, 'ฝ่ายเลขานุการฯ', ['PENDING_INVITE_72']),
    step('meeting', MEETING_STEP_LABEL, 'คณะกรรมการ ป.ป.ท.', ['IN_MEETING_72'], { role: MEETING_STEP_ROLE }),
    step('draftRuling', (guilty ? '7 ' : '5.2 ') + rulingStepLabel72(kase, 'draft'), 'กลุ่มงานกิจการฯ', ['RESOLVED_PENDING_72'])
  );
  /* 18/12/2569 (รอบ 2): ประธานฯ ลงนามรายงานชี้มูลไม่มีใน Process Final หน้า 07 — ซ่อนด้วย SHOW_SIGN_RULING_STEP (โค้ดเดิมคงไว้) */
  if (SHOW_SIGN_RULING_STEP) steps.push(step('signRuling', (guilty ? '7 ' : '5.2 ') + rulingStepLabel72(kase, 'sign'), 'ประธานฯ', ['PENDING_SIGN_RULING_72']));
  steps.push(
    step('dispatch', guilty ? '7 ส่งผู้รับผิดชอบสำนวน / กลุ่มงานบริหารติดตามคดี' : '5.6 แจ้งผลมติ / ส่งดำเนินการ', 'เจ้าของสำนวน / กลุ่มงานกิจการฯ', ['PENDING_AREA_NOTICE_72', 'DISPATCHING_NACC_72', 'PENDING_DISPATCH_GUILTY_72'], {
      warn: st => st === 'PENDING_AREA_NOTICE_72' ? 'แจ้งผลพื้นที่ (ไม่ชี้มูล)' : st === 'DISPATCHING_NACC_72' ? 'ส่ง ป.ป.ช.' : st === 'PENDING_DISPATCH_GUILTY_72' ? 'ส่งดำเนินคดี' : null,
      warnTone: 'info'
    }),
    step('close', 'สิ้นสุด', '—', ['CLOSED_72'], { role: 'ผู้รับผิดชอบสำนวน' }) // 18/12/2569 (รอบ 2): เดิม 'ปิดเรื่อง'
  );
  return steps;
}

function annotateStepperDates(){
  if (typeof document === 'undefined') return;
  /* แถบยาวเลื่อนแนวนอนได้ — เลื่อนให้ขั้นปัจจุบันอยู่กลางเสมอ */
  document.querySelectorAll('.flow-stepper-case:not([data-scrolled])').forEach(el => {
    const a = el.querySelector('.fstep.active');
    if (!a || !el.clientWidth) return;
    el.setAttribute('data-scrolled', '1');
    el.scrollLeft = Math.max(0, a.offsetLeft - el.offsetLeft - el.clientWidth / 2 + a.clientWidth / 2);
  });
  /* Task 215: ไม่แสดงวันที่ใต้ขั้นแล้ว — ประวัติสถานะบางขั้นไม่มีบันทึก ทำให้บาง box มีวันที่บาง box ไม่มี */
}

/* การ์ด KPI หน้ารายการ — รูปแบบเดียวทั้ง ก7 ตามต้นแบบ inbox.html (เลขใหญ่ + ป้าย, การ์ดที่เลือก = พื้นกรม)
   k = { n, l, active, attrs } · attrs คือ data-* / onclick ของหน้าเดิม เพื่อคงตรรกะการกรองของแต่ละหน้า */
function kpiCardHtml(k){
  return `<div class="col-12 col-sm-6 col-md-4 col-xl">
    <div class="card card-ecmis kpi-card a7-kpi h-100 ${k.active ? 'border-2 shadow-sm' : ''}" role="button" tabindex="0"
         aria-pressed="${k.active ? 'true' : 'false'}" ${k.attrs || ''}>
      <div class="card-body"><div class="a7-kpi-num">${k.n}</div><div class="a7-kpi-label">${k.l}</div></div>
    </div>
  </div>`;
}
/* ตั้งการ์ดที่เลือกใหม่โดยไม่ render ซ้ำ (หน้าที่ผูก click ไว้กับ element เดิม) */
function setActiveKpi(row, card){
  if (!row) return;
  row.querySelectorAll('.a7-kpi').forEach(el => {
    const on = el === card;
    el.classList.toggle('border-2', on); el.classList.toggle('shadow-sm', on);
    el.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}
if (typeof document !== 'undefined') document.addEventListener('keydown', e => {
  const card = (e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.a7-kpi');
  if (card) { e.preventDefault(); card.click(); }
});

const UPSTREAM_STEPPER_ST = ['DRAFT', 'PENDING_SECTION', 'PENDING_DIRECTOR', 'RETURNED',
  'PENDING_SECTION_72', 'PENDING_DIRECTOR_72', 'RETURNED_72']; // PENDING_DEPUTY(_72) เป็นขั้นแรกของ กจ.7 แล้ว (Task 190)
/* 22/12/2569 (feedback IT 18/12 ใบบันทึก 07-26121801 ข้อ 1): แถบสถานะแสดง 8 กระบวนการหลักของระบบ ชื่อสั้นบรรทัดเดียว
   ขั้นย่อย (1.1, 2.3 …) ยังแสดงในกล่อง "ขั้นตอนปัจจุบัน / ขั้นตอนถัดไป" · ไม่เปลี่ยนสถานะหรือลำดับขั้นของเคส */
const MAIN_PROCESSES = [
  { no: 1, label: 'รับและตรวจสอบรายงาน' }, { no: 2, label: 'กลั่นกรองสำนวน' }, { no: 3, label: 'พิจารณาบัตรสนเท่ห์' },
  { no: 4, label: 'บรรจุวาระการประชุม' }, { no: 5, label: 'พิจารณาและจัดทำมติ' }, { no: 6, label: 'จัดทำคำสั่ง' },
  { no: 7, label: 'จัดทำรายงานชี้มูล' }, { no: 8, label: 'ค้นหาและรายงาน' }
];
/* เลขกระบวนการหลักของขั้นย่อย: อ่านจากเลขหน้าชื่อขั้น ("2.3 …" → 2) · ขั้นที่ไม่มีเลขใช้ค่าตาม key */
function mainProcessNo(st){
  const m = /^\s*([1-8])(?:[.\s–-]|$)/.exec(String(st.label || ''));
  if (m) return Number(m[1]);
  return { secgen2: 1, urgentCertify: 1, urgentConfirm: 1, deputy: 1, affairsOpinion: 2, chairAssign: 2, assignSup: 1, supportSub: 1 }[st.key] || null;
}
function mainProcessBarHtml(path, current, closed, warnText){
  const at = path.indexOf(current);
  return `<div class="flow-stepper flow-stepper-main" role="list" aria-label="กระบวนการหลัก 8 กระบวนการ">` + MAIN_PROCESSES.map(p => {
    const i = path.indexOf(p.no);
    const active = !closed && p.no === current;
    const cls = p.no === 8 ? 'support' : i < 0 ? 'na' : active ? 'active' + (warnText ? ' warn' : '') : (closed || i < at) ? 'done' : '';
    const tip = p.no === 8 ? 'ใช้งานได้ทุกช่วงของกระบวนการ' : i < 0 ? 'เรื่องนี้ไม่ผ่านกระบวนการนี้' : active ? 'กำลังดำเนินการ' : (closed || i < at) ? 'ผ่านแล้ว' : 'รอดำเนินการ';
    return `<div class="fstep ${cls}" role="listitem" title="${tip}"${active ? ' aria-current="step"' : ''}><div class="dot">${p.no}</div><div class="lbl">${p.label}</div></div>`;
  }).join('') + `</div>`;
}

/* แถบสรุป "ขั้นตอนปัจจุบัน / ขั้นตอนถัดไป / ขั้นตอน n/N" เหนือ track ตามต้นแบบ ws-stagebar ของ ก4/ก5 — Task 180
   ข้อมูลมาจากชุดขั้นตอนเดิมของ stepper (ไม่เปลี่ยนลำดับขั้นหรือสถานะ) */
function stageSummaryHtml(steps, idx, closedAll, warn, mainNo){
  if (idx < 0 || !steps.length) return '';
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cur = steps[idx], next = closedAll ? null : steps[idx + 1];
  const done = closedAll ? steps.length : idx;
  return `<div class="a7-stage-summary">
    <div><small>ขั้นตอนปัจจุบัน</small><strong>${esc(closedAll ? 'ดำเนินการเสร็จสิ้น' : cur.label)}</strong>${warn ? `<small class="a7-stage-warn">${esc(warn)}</small>` : (cur.role ? `<small>ผู้รับผิดชอบ: ${esc(cur.role)}</small>` : '')}</div>
    <div class="a7-stage-next"><small>ขั้นตอนถัดไป</small><strong>${esc(next ? next.label : 'ไม่มีขั้นตอนถัดไป')}</strong></div>
    <b>${mainNo ? `กระบวนการที่ ${mainNo} / ${MAIN_PROCESSES.length}` : `ขั้นตอน ${closedAll ? steps.length : idx + 1} / ${steps.length}`}</b>
  </div>
  <div class="a7-stage-caption">${mainNo ? '<strong>8 กระบวนการหลัก</strong> · กระบวนการที่เรื่องนี้ไม่ผ่านแสดงเป็นสีจาง' : `แสดงลำดับการดำเนินงานของเรื่องนี้ <strong>ผ่านแล้ว ${done} ขั้น · รออีก ${steps.length - done} ขั้น</strong>`}</div>`;
}

function caseStepperHtml(kase){
  const s = kase.status;
  /* ยังอยู่ที่กิจกรรมที่ 5 (รวมทาง 7.2 ที่บอร์ดสั่งไต่สวนเพิ่ม) — คืนค่าว่าง แล้ว CSS ซ่อนการ์ดแถบทั้งใบ */
  if (UPSTREAM_STEPPER_ST.includes(s)) return '';
  const steps = caseFlowSteps(kase);
  const hit = st => (st.match ? st.match(s) : st.st.includes(s));
  let idx = steps.findIndex(hit);
  if (idx < 0 && /^CLOSED/.test(String(s))) idx = steps.length - 1;
  const closedAll = idx >= 0 && /^CLOSED/.test(String(s));
  const warnText = idx >= 0 && steps[idx].warn ? steps[idx].warn(s) : null;
  const ended0 = /^CLOSED/.test(String(s)) || s === 'UNDER_INVESTIGATION';
  const path = [];
  steps.forEach(st => { const n = mainProcessNo(st); if (n && !path.includes(n)) path.push(n); });
  /* ยังไม่มีมติ → กระบวนการ 6 (ไต่สวนเบื้องต้น) หรือ 7 (ไต่สวนชี้มูล) ยังเป็นไปได้ จึงไม่แสดงเป็นสีจาง */
  if (!isCase73(kase) && !ended0) {
    if (isCase72(kase)) { if (!kase.resolution72 && !path.includes(7)) path.push(7); }
    else if (orderStepLabel71(kase).includes('/') && !path.includes(6)) path.push(6);
  }
  path.sort((a, b) => a - b);
  /* ขั้น "สิ้นสุด" ไม่มีเลขกระบวนการ → ถือว่าผ่านครบทุกกระบวนการในเส้นทาง */
  const curNo = idx >= 0 ? mainProcessNo(steps[idx]) : null;
  const ended = closedAll || (idx >= 0 && curNo === null);
  return stageSummaryHtml(steps.map(st => ({ label: st.label, role: st.role })), idx, closedAll, warnText, curNo || path[path.length - 1])
    + mainProcessBarHtml(path, curNo, ended, warnText && steps[idx].warnTone !== 'info' ? warnText : null);
}

/* รับได้ทั้ง object เคส (แถบตามเส้นทางจริง — ใช้ทุกหน้าตั้งแต่ 2026-10-01) และ status string (ชุดขั้นตายตัวแบบเดิม) */
function stepperHtml(statusKey, stepsArr, stepMap){
  if (statusKey && typeof statusKey === 'object') return caseStepperHtml(statusKey);
  stepsArr = stepsArr || FLOW_STEPS;
  stepMap = stepMap || STATUS_STEP;
  const cur = stepMap[statusKey] || 'report';
  const idx = stepsArr.findIndex(s => s.key === cur);
  /* ขั้นที่มีเลขขั้นย่อยครบ (เช่น บัตรสนเท่ห์ 3.1 → 3.2 → 4.1) แสดงเป็น 8 กระบวนการหลักเหมือนหน้าสำนวน */
  if (idx >= 0 && stepsArr.every(st => /^\d\.\d/.test(st.label) || st.key === 'end')) {
    const path = [];
    stepsArr.forEach(st => { const n = mainProcessNo(st); if (n && !path.includes(n)) path.push(n); });
    const curNo = mainProcessNo(stepsArr[idx]);
    return stageSummaryHtml(stepsArr.map(st => ({ label: st.label, role: st.ref || '' })), idx, curNo === null, null, curNo || path[path.length - 1])
      + mainProcessBarHtml(path, curNo, curNo === null, null);
  }
  return stageSummaryHtml(stepsArr.map(st => ({ label: st.label, role: st.ref || '' })), idx, false, null)
    + `<div class="flow-stepper">` + stepsArr.map((s,i) => {
    const cls = i < idx ? 'done' : (i === idx ? 'active' : '');
    const mark = i + 1;
    return `<div class="fstep ${cls}">
      <div class="dot">${mark}</div>
      <div class="lbl">${s.label}</div>
    </div>`;
  }).join('') + `</div>`;
}

function typeBadge(c, force72){
  const is72 = force72 !== undefined ? force72 : isCase72(c);
  const is73 = isCase73(c);
  /* 18/12/2569 (รอบ 2): ข้อความป้ายตามทางแยก "ประเภทเรื่อง ?" ใน Process Final หน้า 01 (ไต่สวนชี้มูล / ไต่สวนเบื้องต้น / อื่น ๆ)
     เดิม 'เรื่องทั่วไป' / 'วินิจฉัยชี้มูล' — คลาสและค่าไม่เปลี่ยน */
  if (is73) {
    return '<span class="meet-badge meet-type-general"><i class="fa-solid fa-scale-balanced me-1"></i>เรื่องอื่น ๆ</span>';
  }
  if (is72) {
    return '<span class="meet-badge meet-type-ruling"><i class="fa-solid fa-gavel me-1"></i>ไต่สวนชี้มูล</span>';
  }
  return '<span class="meet-badge meet-type-inquiry"><i class="fa-solid fa-file-lines me-1"></i>ไต่สวนเบื้องต้น</span>';
}

function statusBadge(statusKey){
  const s = STATUS[statusKey];
  if (!s) return '';
  const icon = s.icon || 'fa-circle-dot';
  return `<span class="meet-badge ${s.cls}"><i class="fa-solid ${icon} me-1" style="font-size:0.65rem"></i>${s.label}</span>`;
}

/* เพดาน SLA ที่ใช้จริงกับสำนวน — ชั้นเลขาธิการฯ ใช้ตารางตามชนิดรายงาน/ระยะ
   (ผัง P2 โหนด t5) ส่วนชั้นอื่นยังใช้ค่าที่ติดมากับสำนวน — ครอบทั้งสาย 7.1 (PENDING_SECGEN)
   และ 7.2 (PENDING_SECGEN_72) เดิมเช็คแค่ 7.1 ทำให้เคส 7.2 ที่ชั้นนี้ไม่มี kase.slaLimit
   ติดมา (เช่น เคส seed ตรงจาก script) ได้ limit เป็น null ไปเลย */
function effectiveSlaLimit(kase){
  return (kase.status === 'PENDING_SECGEN' || kase.status === 'PENDING_SECGEN_72')
    ? secgenSlaLimit(kase) : kase.slaLimit;
}

/* เลขหลอกแบบ deterministic — สุ่มจาก id ของสำนวนเอง (ไม่ใช่วันที่จริง) จึงได้ค่าเดิมทุกครั้งที่
   โหลดหน้าซ้ำ (ไม่กะพริบเปลี่ยนไปมา) และหมุนเวียนตั้งแต่ 1 ถึง limit แทนที่จะโชว์ null หรือ
   เลขที่อิงวันที่รับเรื่องจริงซึ่งเก่ากว่าวันนี้มากจนกลายเป็น "เกินกำหนด" หลักสิบ-ร้อยวันไปเอง
   (ดู /grill-me 2026-09-25) */
function fakeSlaUsed(kase, limit){
  const id = String(kase.id || '');
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return (hash % limit) + 1;
}

/* เคสที่ seed ตรงจาก script (ไม่ผ่าน supabaseRowToCase ครบ field) มักไม่มี trr_sla_days/
   trr_sla_limit ติดมา ทำให้ป้าย SLA ขึ้น "ใช้ไป null/null วัน" — แทนที่จะปล่อย null ให้เห็น
   ใช้เลขหลอก fakeSlaUsed() แทน และ "เพดาน" fallback ไปตามตาราง DOC_TYPES ของเรื่องนั้น */
/* วันที่ใช้ไป/เพดาน SLA ชุดเดียวกับป้าย slaBadge — กันข้อความ "ใช้ไป null/5 วัน" เมื่อเคสยังไม่มี trr_sla_days (Task 167) */
function slaUsedLimit(kase){
  let lim = effectiveSlaLimit(kase);
  if (lim === null || lim === undefined) {
    const dt = DOC_TYPES[kase.docType] || DOC_TYPES['213'];
    lim = dt.sla.completeSign;
  }
  let used = kase.slaDays;
  if (used === null || used === undefined) used = fakeSlaUsed(kase, lim);
  return { used, lim };
}
function slaBadge(kase){
  const resSla = resolutionSlaInfo(kase);
  if (resSla) {
    return `<span class="sla ${slaClass(resSla.used, resSla.limit)}" title="กำหนดออกมติ 15 วันทำการนับจากวันที่บอร์ดมีมติ">
      <i class="fa-solid fa-clock me-1"></i>${slaLabel(resSla.used, resSla.limit)} (ออกมติ)</span>`;
  }
  const { used, lim } = slaUsedLimit(kase);
  return `<span class="sla ${slaClass(used, lim)}">
    <i class="fa-solid fa-clock me-1"></i>${slaLabel(used, lim)}</span>`;
}

function actionBar(kase, roleId, buttons, opts){
  const role = getRole(roleId);
  /* opts.forceAllowed — ใช้เมื่อหน้าเพจคำนวณสิทธิ์เองแล้วจากโมเดลสิทธิ์เฉพาะของหน้านั้น
     (เช่น order24.draft / role.id===SIGNER.roleId) ไม่ใช่จาก STATUS[status].owner ทั่วไป
     ค่าเริ่มต้น false เพื่อไม่กระทบพฤติกรรมเดิมของหน้าอื่นที่พึ่งพา canAct ตามสถานะ */
  const allowed = (opts && opts.forceAllowed) || canAct(kase, roleId);
  let inner;

  if(isUpstreamCase(kase)){

    const ownerRole = STATUS[kase.status] ? getRole(STATUS[kase.status].owner) : null;
    inner = `<div class="no-permission" style="border-color:#d79b00;background:#fff8ec">
      <i class="fa-solid fa-arrow-right-to-bracket me-1"></i>
      <strong>สำนวนนี้ยังไม่เข้าสู่ระบบนี้</strong> — อยู่ระหว่างการเสนอตามลำดับชั้น
      ภายในกอง / สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตในภาครัฐ เขต ซึ่งเป็นกระบวนงาน<strong>ไต่สวนข้อเท็จจริง</strong>ต้นทาง
      ${ownerRole ? `<br>ขณะนี้เรื่องอยู่ที่ <strong>${ownerRole.title}</strong>` : ''}
      <br><small>ระบบนี้เริ่มนับเมื่อรายงานมาถึง <strong>เลขาธิการคณะกรรมการ ป.ป.ท.</strong></small>
    </div>`;
  } else if(allowed && buttons.length){
    inner = buttons.map(b =>
      `<button type="button" class="btn ${b.cls} btn-sm" data-act="${b.act}">
        <i class="fa-solid ${b.icon} me-1"></i>${b.label}</button>`).join('');
  } else {
    const ownerRole = STATUS[kase.status] ? getRole(STATUS[kase.status].owner) : null;
    inner = `<div class="no-permission">
      <i class="fa-solid fa-lock me-1"></i>
      บทบาท <strong>${role.title}</strong> ไม่มีสิทธิ์ดำเนินการกับสำนวนนี้ในสถานะปัจจุบัน
      ${ownerRole ? ` — ขณะนี้เรื่องอยู่ที่ <strong>${ownerRole.title}</strong>` : ''}
    </div>`;
  }

  const scopeTag = role.scope === 'UPSTREAM'
    ? `<span class="st st-draft ms-1">นอกขอบเขตระบบนี้</span>`
    : '';
  const editTag = canEditMaster(roleId)
    ? `<span class="st st-done ms-1" title="ชีตแถว 15 — มีเพียง 7 คนที่แก้ไขมติ/คำสั่ง/รายงานได้">
         <i class="fa-solid fa-pen-to-square"></i> แก้ไขมติได้</span>`
    : `<span class="st st-closed ms-1" title="ชีตแถว 15/17 — บทบาทนี้แก้ไขมติ/คำสั่ง/รายงานไม่ได้">
         <i class="fa-solid fa-lock"></i> แก้ไขมติไม่ได้</span>`;

  return `<div class="action-bar" id="caseActionBar">
    <div class="role-hint">
      <i class="fa-solid fa-user me-1"></i>กำลังดำเนินการในบทบาท:
      <strong>${role.title}</strong> ${scopeTag} ${editTag}
    </div>${inner}
  </div>`;
}

/* เลขไทย — เอกสารราชการที่พิมพ์ออกใช้เลขไทย ต่างจากฟิลด์กรอกข้อมูลในฟอร์ม
   ซึ่งยังคงเป็นเลขอารบิกเพื่อความสะดวกในการพิมพ์/ค้นหา                    */
const THAI_DIGITS = ['๐','๑','๒','๓','๔','๕','๖','๗','๘','๙'];
function toThaiDigits(input){
  if(input === undefined || input === null) return input;
  return String(input).replace(/[0-9]/g, d => THAI_DIGITS[d]);
}

/* -------------------------------------------- Document Template Engine */
/* แทนค่าฟิลด์ลงเทมเพลต — จำลอง Document Template Engine (TOR 7.1.3.6)
   ทุกค่าที่ผ่านฟังก์ชันนี้ถือว่ากำลังลงเอกสารจริง จึงแปลงเป็นเลขไทยเสมอ    */
/* ค่าที่ไหลเข้า mergeField() มาจาก Supabase (เขียนได้โดย anon key ที่ฝังอยู่ในหน้าเว็บทุกหน้า
   โดยดีไซน์ เพราะระบบยังไม่มี auth จริง) จึงถือเป็น untrusted input เสมอ — escape ก่อน wrap
   ป้องกัน stored XSS ผ่านชื่อผู้ถูกกล่าวหา/ความเห็น/ฯลฯ ที่ render ลง docPaper.innerHTML */
/* ค่าว่างไม่แสดงเป็นคำว่า null / undefined / NaN บนหน้าจอ (Task 230) */
function isBlankValue(v){
  return v === undefined || v === null || (typeof v === 'number' && isNaN(v)) || /^(null|undefined|NaN)?$/.test(String(v).trim());
}
function dash(v){ return isBlankValue(v) ? '—' : v; }
function escapeHtml(str){
  return String(isBlankValue(str) ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* bind (ไม่บังคับ) = id ของช่องในฟอร์มที่เป็นต้นทางของค่านี้ → assets/ecmis-livedoc.js ใช้ทำ sync สองทาง
   (ฟอร์ม ↔ เอกสารขวา) ไม่ส่ง bind = ทำงานเหมือนเดิมทุกประการ */
function mergeField(value, placeholder, bind){
  const b = bind ? ` data-bind="${escapeHtml(bind)}"` : '';
  if(value === undefined || value === null || String(value).trim() === ''){
    return `<span class="mergefield empty"${b} title="ยังไม่มีข้อมูล — ต้องกรอกในฟอร์มด้านซ้าย"></span>`;
  }
  return `<span class="mergefield filled"${b} title="Auto-fill จากฟอร์ม/ฐานข้อมูลกลาง E-CMIS">${escapeHtml(toThaiDigits(value))}</span>`;
}

/* จุดไข่ปลาแบบเดิมกระจายอยู่ในเทมเพลตเอกสารหลายชุด ทั้งข้อความคงที่และ
   fallback ที่สร้างภายหลัง จึงกรองที่ขอบเขต Preview กลางแทนการไล่แก้ทีละหน้า
   (ไม่กระทบ placeholder ของ input/textarea ฝั่งฟอร์ม) */
const DOCUMENT_PREVIEW_SELECTOR = '.doc-paper, .a5-paper';
const DOCUMENT_ELLIPSIS_RE = /(?:…+|\.{3,})/g;

function removePreviewEllipses(root){
  if (typeof document === 'undefined') return;
  const scope = root || document;
  const papers = [];
  if (scope.nodeType === 1 && scope.matches && scope.matches(DOCUMENT_PREVIEW_SELECTOR)) papers.push(scope);
  if (scope.querySelectorAll) papers.push(...scope.querySelectorAll(DOCUMENT_PREVIEW_SELECTOR));

  papers.forEach(paper => {
    const walker = document.createTreeWalker(paper, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach(node => {
      if (DOCUMENT_ELLIPSIS_RE.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue.replace(DOCUMENT_ELLIPSIS_RE, '');
      }
      DOCUMENT_ELLIPSIS_RE.lastIndex = 0;
    });
  });
}

function initDocumentPreviewSanitizer(){
  removePreviewEllipses(document);
  if (typeof MutationObserver === 'undefined' || !document.body) return;
  const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
      if (mutation.type === 'characterData' && mutation.target.parentElement && mutation.target.parentElement.closest(DOCUMENT_PREVIEW_SELECTOR)) {
        if (DOCUMENT_ELLIPSIS_RE.test(mutation.target.nodeValue)) {
          mutation.target.nodeValue = mutation.target.nodeValue.replace(DOCUMENT_ELLIPSIS_RE, '');
        }
        DOCUMENT_ELLIPSIS_RE.lastIndex = 0;
      }
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === 1) {
          const containingPaper = node.closest(DOCUMENT_PREVIEW_SELECTOR);
          removePreviewEllipses(containingPaper || node);
        } else if (node.nodeType === 3 && node.parentElement && node.parentElement.closest(DOCUMENT_PREVIEW_SELECTOR)) {
          if (DOCUMENT_ELLIPSIS_RE.test(node.nodeValue)) {
            node.nodeValue = node.nodeValue.replace(DOCUMENT_ELLIPSIS_RE, '');
          }
          DOCUMENT_ELLIPSIS_RE.lastIndex = 0;
        }
      });
    });
  });
  observer.observe(document.body, { childList:true, characterData:true, subtree:true });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initDocumentPreviewSanitizer);
  else initDocumentPreviewSanitizer();
}

/* -------------------------------------------- PAGINATION (มติการประชุม / เอกสาร .doc-resolution)
   เอกสารมติจริงยาวเกิน 1 หน้าเสมอ (ผู้ถูกร้องหลายคน/ความเห็นยาว) และหน้า 2 เป็นต้นไปต้องมี
   หัวกระดาษวิ่ง + เลขหน้าซ้ำ (ขนาดอักษรในเอกสารมติ.xlsx ข้อ 7-8) — เดิมใช้เทคนิค <table><thead>
   ให้เบราว์เซอร์พิมพ์ซ้ำเอง แต่ทำเลขหน้าที่ต้องขึ้นเฉพาะหน้า 2+ (ไม่ขึ้นหน้า 1) ไม่ได้ เพราะ thead
   ซ้ำเนื้อหาเดิมทุกหน้ารวมหน้าแรกด้วย ฟังก์ชันนี้จึงวัดความสูงเนื้อหาจริงในเบราว์เซอร์ (DOM ที่ซ่อน
   ไว้ด้วย visibility:hidden ไม่ใช่ display:none จึงยัง layout จริง) แล้วตัดแบ่งเป็นหลาย .doc-paper
   ซ้อนกันเอง แทนการพึ่ง CSS paged-media (Chrome ยังไม่รองรับ margin-box ที่จำเป็นสำหรับเลขหน้าแบบนี้)

   opts:
     introBlock   — HTML คงที่ที่อยู่หัวหน้า 1 เท่านั้น ไม่ไหลข้ามหน้า (หัวเรื่อง/ข้อมูลอ้างอิงสั้นๆ)
     flowBlocks   — array ของ HTML แต่ละชิ้น ปกติเป็นหน่วยเล็กสุดที่ตัดขึ้นหน้าใหม่ระหว่างกลางไม่ได้
     signBlock    — HTML คงที่ที่อยู่ท้ายหน้าสุดท้ายเท่านั้น (ลายเซ็น + ลับท้ายกระดาษ)
     runningHeaderHtml(pageNo) — คืน HTML หัวกระดาษวิ่งของหน้านั้น (ไม่ใช้กับหน้า 1)
     allowMidSplit — (opt-in, ค่าเริ่มต้น false) เมื่อเปิด และ flowBlock ยาวเกิน 1 หน้า จะพยายาม
       แบ่งระหว่างลูกอิลิเมนต์ระดับบนสุดก่อน (เช่น รายการข้อย่อยที่มีเลขกำกับ) — ยังไม่ตัดกลางประโยค
       ภายในอิลิเมนต์เดียวกัน (ถ้าอิลิเมนต์เดียวยาวเกิน 1 หน้าเอง จะยกทั้งก้อนไปหน้าถัดไปเหมือนเดิม)
     pageCatchword — (opt-in, ค่าเริ่มต้น false) เมื่อเปิด จะแสดง "คำเชื่อมหน้า" ที่มุมขวาล่างของทุกหน้า
       ยกเว้นหน้าสุดท้าย เป็นถ้อยคำ ~15 ตัวอักษรแรกของเนื้อหาที่จะขึ้นต้นหน้าถัดไปจริง — ตัดที่ขอบเขต
       คำไทยจริงด้วย Intl.Segmenter, ข้ามเลขข้อ/bullet นำหน้า, ต่อท้าย "..." เสมอ (อ้างอิงจาก wording
       ของหน้าถัดไป ไม่ใช่การตัดข้อความของหน้าปัจจุบัน) ตามแบบฟอร์มราชการ — ปิดอยู่โดย default */
function paginateDoc(containerEl, opts){
  const { introBlock, flowBlocks, signBlock, runningHeaderHtml, docClass } = opts;
  const pageClass = `doc-paper${docClass ? ' ' + docClass : ''} a4-paper`;

  let probe = document.getElementById('docPaperProbe');
  if(!probe){
    probe = document.createElement('div');
    probe.id = 'docPaperProbe';
    document.body.appendChild(probe);
  }
  probe.className = pageClass;
  probe.style.cssText = 'position:absolute !important; visibility:hidden !important; pointer-events:none !important; left:-99999px !important; top:0 !important; width:210mm !important; box-sizing:border-box !important; padding:15mm 15mm 18mm 20mm !important; font-family:"Sarabun","Prompt",sans-serif !important; font-size:16pt !important; line-height:1.25 !important; height:auto !important; min-height:0 !important; max-height:none !important; overflow:visible !important; aspect-ratio:auto !important;';

  const mmProbe = document.createElement('div');
  mmProbe.style.cssText = 'position:absolute; visibility:hidden; left:-99999px; height:297mm; width:0; box-sizing:border-box;';
  document.body.appendChild(mmProbe);
  const PHYSICAL_A4_PX = mmProbe.getBoundingClientRect().height;
  mmProbe.remove();

  // Optimal safe budget: full A4 height minus 16px safety clearance for bottom footer "ลับ"
  const PAGE_BUDGET = PHYSICAL_A4_PX - 16;

  function measure(html){
    probe.innerHTML = html;
    return probe.offsetHeight || probe.scrollHeight;
  }

  const pages = [];
  let pageBlocks = introBlock ? [introBlock] : [];
  let isFirst = true;

  function pushPage(){
    if (pageBlocks.length > 0) {
      pages.push({ isFirst, blocks: pageBlocks });
      pageBlocks = [];
      isFirst = false;
    }
  }
  function prefixFor(estPageNo){ return isFirst ? '' : runningHeaderHtml(estPageNo); }

  function topLevelChildren(html){
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return Array.from(tmp.children);
  }

  function processBlock(block){
    if (!block) return;
    const prefix = prefixFor(pages.length + (isFirst ? 1 : 2));
    const existing = pageBlocks.join('');
    const candidate = prefix + existing + block;
    if (existing === '' || measure(candidate) <= PAGE_BUDGET) {
      pageBlocks.push(block);
      return;
    }
    if (!opts.allowMidSplit) {
      pushPage();
      pageBlocks.push(block);
      return;
    }

    // พยายามแบ่งระหว่างลูกอิลิเมนต์ระดับบนสุดก่อน (เช่น รายการข้อย่อย) — ไม่ตัดกลางประโยค
    const children = topLevelChildren(block);
    if (children.length > 1) {
      let head = '';
      let idx = 0;
      for (; idx < children.length; idx++) {
        const candHead = head + children[idx].outerHTML;
        if (measure(prefix + existing + candHead) <= PAGE_BUDGET) {
          head = candHead;
        } else {
          break;
        }
      }
      if (head) pageBlocks.push(head);
      if (idx < children.length) {
        pushPage();
        processBlock(children.slice(idx).map(c => c.outerHTML).join(''));
      }
      return;
    }

    // แบ่งเป็นข้อย่อยไม่ได้ (อิลิเมนต์เดียว/ไม่มีลูก) — ยกทั้งก้อนไปหน้าใหม่
    pushPage();
    pageBlocks.push(block);
  }

  // สร้าง "คำเชื่อมหน้า" (มุมขวาล่าง) จากถ้อยคำที่จะขึ้นต้นหน้าถัดไปจริง — ตามแบบฟอร์มราชการ
  //  1. ข้ามอักขระนำหน้าข้อ 1 ชุด: เลขข้อไทย/อารบิก (มีจุดย่อยได้ เช่น ๒.๒) หรือ bullet
  //  2. ตัดที่ ~15 ตัวอักษร บนขอบเขตคำไทยจริงด้วย Intl.Segmenter (fallback: ตัดแข็งที่ 15)
  //  3. ต่อท้าย "..." เสมอ
  function catchwordFromNextPage(html){
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    let text = (tmp.textContent || '').replace(/\s+/g, ' ').trim();
    // ข้ามเลขข้อ/สัญลักษณ์นำหน้า (ครั้งเดียว) เพื่อไปเอาคำแรกที่เป็นเนื้อหา
    text = text
      .replace(/^\(?[๐-๙0-9]+(?:\.[๐-๙0-9]+)*\)?[.)ฯ]?\s+/, '')
      .replace(/^[-•*·]\s+/, '')
      .trim();
    if (!text) return '';

    const CAP = 15;
    let base = '';
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      try {
        const seg = new Intl.Segmenter('th', { granularity: 'word' });
        for (const { segment } of seg.segment(text)) {
          if (!base && !segment.trim()) continue;          // ข้ามช่องว่างนำ
          if (base && (base.length + segment.length) > CAP) break;
          base += segment;
          if (base.length >= CAP) break;
        }
      } catch (e) { base = ''; }
    }
    if (!base) base = text;
    if (base.length > CAP) base = base.slice(0, CAP);
    base = base.trim();
    return base ? `${base}...` : '';
  }

  (flowBlocks || []).forEach(processBlock);

  if (signBlock) {
    const withSign = prefixFor(pages.length + (isFirst ? 1 : 2)) + pageBlocks.join('') + signBlock;
    const isFirstBlock = pageBlocks.length === (isFirst ? 1 : 0);
    if(isFirstBlock || measure(withSign) <= PAGE_BUDGET){
      pageBlocks.push(signBlock);
      pushPage();
    } else {
      pushPage();
      pageBlocks = [signBlock];
      pushPage();
      // หน้าสุดท้ายนี้มีแต่ส่วนลงนาม (สั่ง ณ วันที่ / ลงชื่อ / ผู้ลงนาม) ล้วน ๆ —
      // หน้าก่อนหน้าจึงไม่ต้องมี "คำเชื่อมหน้า" ชี้มาที่ถ้อยคำในบล็อกลงนาม
      const signPage = pages[pages.length - 1];
      if (signPage) signPage.signOnly = true;
    }
  } else if (pageBlocks.length > 0) {
    pushPage();
  }

  const pagesHtml = pages.map((p, i) => {
    const pageNo = i + 1;
    const header = p.isFirst ? '' : runningHeaderHtml(pageNo);
    const footSecret = (opts.secret !== false) ? '<div class="doc-secret-foot">ลับ</div>' : '';
    const hasNextPage = i < pages.length - 1;
    const nextIsSignOnly = hasNextPage && pages[i + 1].signOnly === true;
    const catchwordText = (opts.pageCatchword && hasNextPage && !nextIsSignOnly)
      ? catchwordFromNextPage(pages[i + 1].blocks.join('')) : '';
    const catchword = catchwordText ? `<div class="doc-catchword">${escapeHtml(catchwordText)}</div>` : '';
    return `<div class="${pageClass}" data-page-no="${pageNo}" style="height:297mm; max-height:297mm; overflow:hidden; box-sizing:border-box;">${header}${p.blocks.join('')}${footSecret}${catchword}</div>`;
  }).join('');
  // opts.append — เรนเดอร์เอกสารหลายชุดต่อกันใน container เดียว (เช่น บันทึกเสนอ + คำสั่ง)
  // แต่ละชุด paginate แยกกัน → ขึ้นแผ่นใหม่, เลขหน้า/คำเชื่อม/หัวกระดาษ เริ่มนับใหม่ในชุดของตัวเอง
  if (opts.append) containerEl.insertAdjacentHTML('beforeend', pagesHtml);
  else containerEl.innerHTML = pagesHtml;

  if (typeof updateDocPaginationUI === 'function') {
    updateDocPaginationUI(containerEl);
  }
}

function paginateResolutionDoc(containerEl, opts){
  return paginateDoc(containerEl, { ...opts, docClass: 'doc-resolution' });
}

/* ---------------------------------------------------------- EXPORT PDF (Direct PDF File Download) */
async function exportDocToPdf(containerEl, filename = 'document.pdf', opts = {}) {
  if (!containerEl || typeof document === 'undefined') return;

  // Check if html2pdf is available, if not dynamically load it
  if (typeof html2pdf === 'undefined') {
    await new Promise((resolve) => {
      const script = document.createElement('script');
      const isRes = typeof location !== 'undefined' && location.pathname.includes('/res/');
      script.src = isRes ? '../assets/html2pdf.bundle.min.js' : 'assets/html2pdf.bundle.min.js';
      script.onload = resolve;
      script.onerror = () => {
        console.warn('html2pdf.bundle.min.js failed to load, falling back to window.print()');
        window.print();
        resolve();
      };
      document.head.appendChild(script);
    });
  }

  if (typeof html2pdf === 'undefined') {
    window.print();
    return;
  }

  if (typeof toastOk === 'function') {
    toastOk('กำลังแปลงและสร้างไฟล์ PDF กรุณารอสักครู่...');
  }

  const pdfFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
  const opt = {
    margin: [0, 0, 0, 0],
    filename: pdfFilename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false,
      scrollY: 0,
      scrollX: 0
    },
    jsPDF: { unit: 'mm', format: 'a4', orientation: opts.orientation || 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  try {
    await html2pdf().set(opt).from(containerEl).save();
    if (typeof toastOk === 'function') {
      toastOk(`ดาวน์โหลด ${escapeHtml(pdfFilename)} สำเร็จ`);
    }
  } catch (err) {
    console.error('PDF Export error:', err);
    if (typeof toastWarn === 'function') {
      toastWarn('ไม่สามารถดาวน์โหลด PDF โดยตรงได้ กำลังเปิดหน้าพิมพ์แทน...');
    }
    window.print();
  }
}

/* ---------------------------------------------------------- EXPORT DOCX (Word Document Export) */
function exportDocToDocx(containerEl, filename = 'document.docx'){
  if (!containerEl) return;
  const pages = containerEl.querySelectorAll('.doc-paper, .a4-paper');
  let bodyContent = '';
  
  if (pages.length > 0) {
    pages.forEach((p, idx) => {
      const clone = p.cloneNode(true);
      clone.querySelectorAll('.doc-run-title, .doc-run-page').forEach(el => el.remove());
      bodyContent += clone.innerHTML;
      if (idx < pages.length - 1) {
        bodyContent += '<br clear="all" style="page-break-before:always; mso-break-type:section-break">';
      }
    });
  } else {
    bodyContent = containerEl.innerHTML;
  }

  const wordHtml = `<!DOCTYPE html>
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset="utf-8">
<title>${escapeHtml(filename.replace(/\\.docx$/i, ''))}</title>
<!--[if gte mso 9]>
<xml>
 <w:WordDocument>
  <w:View>Print</w:View>
  <w:Zoom>100</w:Zoom>
  <w:DoNotOptimizeForBrowser/>
 </w:WordDocument>
</xml>
<![endif]-->
<style>
@page Section1 {
  size: 595.3pt 841.9pt; /* A4 210mm x 297mm */
  margin: 70.85pt 56.7pt 56.7pt 70.85pt; /* Top 2.5cm, Right 2cm, Bottom 2cm, Left 2.5cm */
  mso-header-margin: 35.4pt;
  mso-footer-margin: 35.4pt;
  mso-paper-source: 0;
}
div.Section1 {
  page: Section1;
}
body {
  font-family: 'TH Sarabun New', 'TH Sarabun PSK', 'Sarabun', 'Cordia New', serif;
  font-size: 16pt;
  line-height: 1.25;
  color: #000000;
}
p {
  margin: 4pt 0;
  line-height: 1.25;
  text-align: justify;
  text-justify: inter-cluster;
}
.doc-title {
  text-align: center;
  font-size: 18pt;
  font-weight: bold;
  margin: 6pt 0 2pt;
}
.doc-sub {
  text-align: center;
  font-size: 16pt;
  margin-bottom: 8pt;
}
.doc-h {
  font-size: 16pt;
  font-weight: bold;
  margin-top: 10pt;
  margin-bottom: 2pt;
}
.doc-indent {
  text-indent: 2.5em;
  text-align: justify;
  text-justify: inter-cluster;
  font-size: 16pt;
  margin-bottom: 4pt;
}
.doc-row {
  font-size: 16pt;
  margin-bottom: 2pt;
}
.doc-sign {
  text-align: center;
  font-size: 16pt;
  margin-top: 16pt;
  line-height: 1.35;
}
.doc-dots {
  border-bottom: 1px dotted #000;
  display: inline-block;
  min-width: 140px;
}
.doc-sign-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  margin-top: 16pt;
}
img {
  max-width: 100%;
}
</style>
</head>
<body>
<div class="Section1">
${bodyContent}
</div>
</body>
</html>`;

  const blob = new Blob(['\\ufeff' + wordHtml], {
    type: 'application/msword;charset=utf-8'
  });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename.endsWith('.docx') ? filename : filename + '.docx';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    link.remove();
    URL.revokeObjectURL(link.href);
  }, 300);
}

/* ---------------------------------------------------------- PRINT DOC (Official A4 Clean Print 100% Auto-Scale) */
function printDoc(containerEl){
  let target = containerEl;
  if (!target) {
    // Check if modal doc is open and visible
    const modalDoc = document.getElementById('modalDocPaper');
    if (modalDoc && modalDoc.offsetParent !== null) {
      target = modalDoc;
    } else {
      target = document.getElementById('docPaper') || document.querySelector('.doc-paper') || document.querySelector('.a4-paper');
    }
  }

  if (!target) {
    window.print();
    return;
  }
  
  let printFrame = document.getElementById('ecmisPrintFrame');
  if (!printFrame) {
    printFrame = document.createElement('iframe');
    printFrame.id = 'ecmisPrintFrame';
    printFrame.style.cssText = 'position:fixed; top:-9999px; left:-9999px; width:0; height:0; border:0;';
    document.body.appendChild(printFrame);
  }

  const frameDoc = printFrame.contentWindow.document;
  frameDoc.open();
  frameDoc.write(`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>พิมพ์เอกสารทางการ</title>
<link rel="stylesheet" href="assets/a4-ecmis-workspace.css">
<link rel="stylesheet" href="assets/ecmis-app.css">
<style>
@page { size: A4 portrait; margin: 0; }
html, body { margin: 0; padding: 0; background: #fff; width: 210mm; }
.doc-paper, .a4-paper {
  box-shadow: none !important;
  border: none !important;
  border-radius: 0 !important;
  margin: 0 auto !important;
  width: 210mm !important;
  min-height: 297mm !important;
  box-sizing: border-box !important;
  padding: 25mm 20mm 20mm 25mm !important;
  page-break-after: always !important;
  break-after: page !important;
  transform: none !important;
}
.doc-paper:last-child, .a4-paper:last-child {
  page-break-after: auto !important;
  break-after: auto !important;
}
</style>
</head>
<body>
${target.outerHTML || target.innerHTML}
</body>
</html>`);
  frameDoc.close();

  setTimeout(() => {
    printFrame.contentWindow.focus();
    printFrame.contentWindow.print();
  }, 350);
}

// Global Lifecycle Listeners for Browser Print (Ctrl+P and window.print())
window.addEventListener('beforeprint', function () {
  const scaledElements = document.querySelectorAll('#docPaper, #modalDocPaperContainer, #docPaperContainer, .ws-paper-stage > div, .ws-paper-stage, .doc-paper-wrap');
  scaledElements.forEach(el => {
    el.setAttribute('data-print-prev-transform', el.style.transform || '');
    el.setAttribute('data-print-prev-height', el.style.height || '');
    el.style.transform = 'none';
    el.style.height = 'auto';
  });
});

window.addEventListener('afterprint', function () {
  const scaledElements = document.querySelectorAll('[data-print-prev-transform]');
  scaledElements.forEach(el => {
    const prevT = el.getAttribute('data-print-prev-transform');
    const prevH = el.getAttribute('data-print-prev-height');
    el.style.transform = prevT || '';
    if (prevH) el.style.height = prevH;
    el.removeAttribute('data-print-prev-transform');
    el.removeAttribute('data-print-prev-height');
  });
});

/* ---------------------------------------------------------- DIALOGS */
function confirmAction(opts){
  return Swal.fire({
    title: opts.title,
    html: opts.html || '',
    icon: opts.icon || 'question',
    showCancelButton: true,
    confirmButtonText: opts.confirmText || 'ยืนยัน',
    cancelButtonText: opts.cancelText || 'ยกเลิก',
    confirmButtonColor: opts.danger ? '#a5322a' : '#0a2647',
    cancelButtonColor: '#6b7280',
    reverseButtons: true,
    customClass: { popup:'text-start' }
  });
}
/* Toast ขวาบน (Task 239): แทน popup ผลสำเร็จกลางจอ — 2 บรรทัด (หัวข้อ + รายละเอียด), ค้าง 4 วิ, ชี้เมาส์ค้างไว้, มีปุ่ม ×
   ถ้าเปลี่ยนหน้าก่อนครบเวลา หน้าถัดไปแสดงต่อจนครบ (เก็บใน sessionStorage) เพื่อให้ไปหน้า Work Inbox ได้ทันทีโดยไม่ต้องรอ */
const FLOAT_TOAST_MS = 4000;
const FLOAT_TOAST_KEY = 'ecmis_float_toast';
function saveFloatToast(state){
  try { state ? sessionStorage.setItem(FLOAT_TOAST_KEY, JSON.stringify(state)) : sessionStorage.removeItem(FLOAT_TOAST_KEY); } catch (e) {}
}
function hideFloatToast(){
  const el = document.getElementById('ecmis-float-toast');
  if (el) {
    clearTimeout(el._timer);
    el.style.opacity = '0';
    el.style.transform = 'translateY(-12px)';
    el.style.pointerEvents = 'none';
  }
  saveFloatToast(null);
}
function renderFloatToast(state){
  if (typeof document === 'undefined' || !document.body) return;
  let el = document.getElementById('ecmis-float-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'ecmis-float-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.style.cssText = 'position:fixed;top:18px;right:24px;z-index:999999;max-width:min(460px,calc(100vw - 48px));padding:10px 12px 10px 18px;border-radius:14px;font-size:0.88rem;background:#0F2A62;color:#FFFFFF;box-shadow:0 8px 24px rgba(15,42,98,0.35);border:1px solid rgba(255,255,255,0.18);transition:opacity 0.25s cubic-bezier(0.4,0,0.2,1),transform 0.25s cubic-bezier(0.4,0,0.2,1);display:flex;align-items:flex-start;gap:10px;opacity:0;transform:translateY(-12px);';
    el.addEventListener('mouseenter', () => clearTimeout(el._timer));
    el.addEventListener('mouseleave', () => {
      const cur = el._state;
      if (!cur) return;
      cur.until = Math.max(cur.until, Date.now() + 1500);
      saveFloatToast(cur);
      clearTimeout(el._timer);
      el._timer = setTimeout(hideFloatToast, cur.until - Date.now());
    });
    document.body.appendChild(el);
  }
  const isOk = state.type === 'success';
  const iconHtml = isOk
    ? '<i class="fa-solid fa-circle-check text-white" style="font-size:1.1rem;margin-top:2px"></i>'
    : '<i class="fa-solid fa-triangle-exclamation text-warning" style="font-size:1.1rem;margin-top:2px"></i>';
  el.innerHTML = `${iconHtml}<div style="min-width:0;flex:1;line-height:1.45">
      <div style="color:#FFFFFF;font-weight:${state.detail ? 600 : 500};letter-spacing:0.1px">${state.msg}</div>
      ${state.detail ? `<div style="color:rgba(255,255,255,0.82);font-size:0.82rem;margin-top:2px">${state.detail}</div>` : ''}
    </div>
    <button type="button" aria-label="ปิดข้อความแจ้งเตือน" style="background:none;border:0;color:rgba(255,255,255,0.75);font-size:1rem;line-height:1;padding:2px 4px;cursor:pointer"><i class="fa-solid fa-xmark"></i></button>`;
  el.querySelector('button').addEventListener('click', hideFloatToast);
  el._state = state;
  el.style.pointerEvents = 'auto';
  requestAnimationFrame(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; });
  clearTimeout(el._timer);
  el._timer = setTimeout(hideFloatToast, Math.max(0, state.until - Date.now()));
}
function showFloatToast(msg, type = 'success', detail = '') {
  if (typeof document === 'undefined') return;
  const state = { msg, detail: detail || '', type, until: Date.now() + FLOAT_TOAST_MS };
  saveFloatToast(state);
  renderFloatToast(state);
}
/* หน้าที่เพิ่งเปิดหลังเปลี่ยนหน้า: แสดง toast ที่ยังไม่ครบเวลาต่อ */
function resumeFloatToast(){
  let state = null;
  try { state = JSON.parse(sessionStorage.getItem(FLOAT_TOAST_KEY) || 'null'); } catch (e) { state = null; }
  if (!state || !state.msg || state.until - Date.now() < 300) { saveFloatToast(null); return; }
  renderFloatToast(state);
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', resumeFloatToast);
  else resumeFloatToast();
}

function toastOk(msg, detail){
  showFloatToast(msg, 'success', detail);
}
function toastWarn(msg, detail){
  showFloatToast(msg, 'warning', detail);
}

/* Task 234: ลงนามขั้นเดียวทั้งระบบ — กล่องลงนามบอกปลายทางก่อนกด เพราะลงนามแล้วส่งต่อทันที
   opts.destination ใช้แทนค่าที่เดาจากแถบขั้นตอน (เช่น เลขาฯ ที่ปลายทางขึ้นกับตัวเลือกบนหน้า) · '' = ไม่แสดง
   opts.lead เปลี่ยนคำนำ (เช่น ทางที่ปิดเรื่อง ไม่ได้ส่งต่อใคร) */
function signDestinationText(opts){
  if (opts && typeof opts.destination === 'string') return opts.destination;
  if (typeof location === 'undefined') return '';
  const caseNo = new URLSearchParams(location.search).get('case');
  if (!caseNo) return '';
  const kase = (LIVE_RO_CASE.no === caseNo && LIVE_RO_CASE.kase) || CASES.find(c => c.id === caseNo);
  if (!kase) return '';
  const steps = caseFlowSteps(kase);
  const idx = steps.findIndex(st => (st.match ? st.match(kase.status) : st.st.includes(kase.status)));
  const next = idx >= 0 ? steps[idx + 1] : null;
  return next ? `${next.label} (${next.role})` : '';
}
function signDestinationHtml(opts){
  const dest = signDestinationText(opts);
  if (!dest) return '';
  return `<div class="p-3 mb-3 rounded-3 d-flex align-items-center gap-2" style="background:#FFF8E5; border:1px solid #F1DFA6; color:#5F5027; font-size:0.85rem;">
        <i class="fa-solid fa-share me-1"></i>
        <span>${escapeHtml((opts && opts.lead) || 'ลงนามแล้วจะส่งต่อ')}: <strong>${escapeHtml(dest)}</strong></span>
      </div>`;
}

function signDialog(docName, signerName, cert, opts){
  if (!opts && cert && typeof cert === 'object') opts = cert;
  let selectedMode = 'hand';

  return Swal.fire({
    width: 720,
    padding: '1.25rem',
    showCloseButton: true,
    showCancelButton: true,
    confirmButtonText: '<i class="fa-solid fa-pen me-1"></i> ลงนาม',
    cancelButtonText: 'ยกเลิก',
    confirmButtonColor: '#16A34A',
    cancelButtonColor: '#7C8CA3',
    reverseButtons: true,
    html: `<div class="text-start" style="font-size:0.9rem;">
      <!-- Title & Header -->
      <div class="d-flex align-items-center gap-2 mb-3 pb-2 border-bottom">
        <i class="fa-solid fa-pen-nib text-primary fa-lg"></i>
        <h5 class="m-0 fw-bold" style="color:#0F2A62;">ลงนาม${docName || 'เอกสาร'}</h5>
      </div>

      <!-- Info Banner -->
      <div class="p-3 mb-3 rounded-3 d-flex align-items-center gap-2" style="background:#EFF6FF; border:1px solid #DBEAFE; color:#1E40AF; font-size:0.85rem;">
        <i class="fa-solid fa-user me-1"></i>
        <span>ผู้ลงนามคือ <strong>${signerName || 'เจ้าหน้าที่ผู้จัดทำเอกสาร'}</strong> จึงมีเฉพาะการลงนามและไม่มีปุ่มไม่เห็นชอบ/ปฏิเสธการรับ</span>
      </div>
      ${signDestinationHtml(opts)}

      <!-- Selection Header -->
      <div class="d-flex align-items-center justify-content-between mb-2">
        <div>
          <div class="fw-bold" style="font-size:0.9rem; color:#1F2937;">เลือกวิธีลงนาม <span class="text-danger">*</span></div>
          <div class="text-muted" style="font-size:0.78rem;">เลือกได้เพียง 1 วิธีต่อการอนุมัติหนึ่งครั้ง</div>
        </div>
        <div id="swal-sig-mode-badge" class="badge rounded-pill bg-light text-primary border px-2 py-1" style="font-size:0.78rem;">
          <i class="fa-solid fa-check me-1"></i> เซ็นมือ
        </div>
      </div>

      <!-- Method Cards -->
      <div class="row g-3 mb-3">
        <div class="col-6">
          <div id="swal-card-hand" class="p-3 rounded-3 border d-flex gap-3 align-items-start" style="cursor:pointer; background:#F0F6FF; border-color:#2563EB !important; transition:all 0.2s;">
            <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width:38px; height:38px; background:#DBEAFE; color:#2563EB;">
              <i class="fa-solid fa-pen fa-lg"></i>
            </div>
            <div>
              <div class="fw-bold text-dark" style="font-size:0.88rem;">1. เซ็นมือ</div>
              <div class="text-muted" style="font-size:0.75rem; line-height:1.35;">ใช้เมาส์หรือทัชแพดลากลายเซ็น <span class="text-primary">(หากผู้ใช้มี Digital Signature จะประทับลงในเอกสารพร้อมภาพลายเซ็นอัตโนมัติ)</span></div>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div id="swal-card-cert" class="p-3 rounded-3 border d-flex gap-3 align-items-start" style="cursor:pointer; background:#FFFFFF; border-color:#E5E7EB !important; transition:all 0.2s;">
            <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width:38px; height:38px; background:#F1F5F9; color:#64748B;">
              <i class="fa-solid fa-shield-halved fa-lg"></i>
            </div>
            <div>
              <div class="fw-bold text-dark" style="font-size:0.88rem;">2. ลายเซ็น</div>
              <div class="text-muted" style="font-size:0.75rem; line-height:1.35;">หากผู้ใช้มี Digital Signature จะประทับลงในเอกสารพร้อมภาพลายเซ็นอัตโนมัติ</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Canvas Area (Option 1) -->
      <div id="swal-box-canvas" class="border rounded-3 p-3 mb-3 bg-white">
        <div class="d-flex align-items-center justify-content-between mb-2">
          <div>
            <div class="fw-bold" style="font-size:0.9rem; color:#0F172A;">เซ็นชื่อในกรอบด้านล่าง</div>
            <div class="text-muted" style="font-size:0.76rem;">กดเมาส์ค้างแล้วลาก หรือใช้นิ้วบนอุปกรณ์ระบบสัมผัส</div>
          </div>
          <button type="button" class="btn btn-sm btn-outline-secondary border px-2 py-1 rounded-2" id="swal-sig-clear" style="font-size:0.78rem;">
            <i class="fa-solid fa-eraser me-1"></i> ล้างลายเซ็น
          </button>
        </div>
        <div class="sig-canvas-wrapper" style="border: 1px dashed #94A3B8; border-radius: 8px; background:#FAFBFD;">
          <canvas id="swal-sig-canvas" width="640" height="170" style="width:100%; height:170px; touch-action:none;"></canvas>
        </div>
      </div>

      <!-- Certificate Box -->
      <div class="p-3 rounded-3" style="background-color: #ECFDF5; border: 1px solid #A7F3D0; color: #065F46; font-size: 0.82rem;">
        <div class="d-flex align-items-center gap-2 mb-1">
          <i class="fa-solid fa-circle-check text-success fa-lg"></i>
          <strong>Certificate: PACC-OFFICER-2569-001</strong>
        </div>
        <div>ผู้ถือใบรับรอง: <strong>${signerName || 'เจ้าหน้าที่'}</strong></div>
        <div class="mt-1 text-success" style="font-size:0.78rem;">หากผู้ใช้มี Digital Signature จะประทับลงในเอกสารพร้อมภาพลายเซ็นอัตโนมัติ</div>
      </div>
      <input type="hidden" id="swal-sig-input">
    </div>`,
    didOpen() {
      const cardHand = document.getElementById('swal-card-hand');
      const cardCert = document.getElementById('swal-card-cert');
      const boxCanvas = document.getElementById('swal-box-canvas');
      const badge = document.getElementById('swal-sig-mode-badge');

      function setMode(mode) {
        selectedMode = mode;
        if (mode === 'hand') {
          cardHand.style.background = '#F0F6FF';
          cardHand.style.borderColor = '#2563EB';
          cardHand.querySelector('div:first-child').style.background = '#DBEAFE';
          cardHand.querySelector('div:first-child').style.color = '#2563EB';

          cardCert.style.background = '#FFFFFF';
          cardCert.style.borderColor = '#E5E7EB';
          cardCert.querySelector('div:first-child').style.background = '#F1F5F9';
          cardCert.querySelector('div:first-child').style.color = '#64748B';

          boxCanvas.style.display = 'block';
          badge.className = 'badge rounded-pill bg-light text-primary border px-2 py-1';
          badge.innerHTML = '<i class="fa-solid fa-check me-1"></i> เซ็นมือ';

          initSignaturePad('swal-sig-canvas', 'swal-sig-clear', 'swal-sig-input');
        } else {
          cardCert.style.background = '#F0F6FF';
          cardCert.style.borderColor = '#2563EB';
          cardCert.querySelector('div:first-child').style.background = '#DBEAFE';
          cardCert.querySelector('div:first-child').style.color = '#2563EB';

          cardHand.style.background = '#FFFFFF';
          cardHand.style.borderColor = '#E5E7EB';
          cardHand.querySelector('div:first-child').style.background = '#F1F5F9';
          cardHand.querySelector('div:first-child').style.color = '#64748B';

          boxCanvas.style.display = 'none';
          badge.className = 'badge rounded-pill bg-light text-primary border px-2 py-1';
          badge.innerHTML = '<i class="fa-solid fa-shield-halved me-1"></i> Digital Signature';
        }
      }

      cardHand.addEventListener('click', () => setMode('hand'));
      cardCert.addEventListener('click', () => setMode('cert'));

      initSignaturePad('swal-sig-canvas', 'swal-sig-clear', 'swal-sig-input');
    },
    preConfirm(){
      let sigData = '';
      if (selectedMode === 'hand') {
        sigData = document.getElementById('swal-sig-input')?.value;
        if (!sigData && window.ecmis && window.ecmis.signaturePad) {
          sigData = window.ecmis.signaturePad.getDataUrl('swal-sig-canvas');
        }
      }
      return { mode: selectedMode, sig: sigData };
    }
  });
}

function sequentialSignDialog(docName, signers, opts){
  const cur = signers[0];
  const rest = signers.slice(1);
  let selectedMode = 'hand';

  const stepList = signers.map((s,i) => `
    <div class="d-flex align-items-start gap-2 mb-2" style="font-size:.82rem">
      <span class="st ${i===0?'st-pending':'st-draft'}" style="min-width:26px;text-align:center">${i+1}</span>
      <div>
        <strong>${s.name}</strong> — ${s.title}
        ${i===0
          ? '<div class="text-muted" style="font-size:.74rem"><i class="fa-solid fa-signature me-1"></i>ลงนามในขั้นตอนนี้</div>'
          : `<div class="text-muted" style="font-size:.74rem"><i class="fa-solid fa-clock me-1"></i>${s.note || 'รอดำเนินการในขั้นตอนถัดไปของผัง'}</div>`}
      </div>
    </div>`).join('');

  return Swal.fire({
    width: 720,
    padding: '1.25rem',
    showCloseButton: true,
    showCancelButton: true,
    confirmButtonText: '<i class="fa-solid fa-pen me-1"></i> ลงนาม',
    cancelButtonText: 'ยกเลิก',
    confirmButtonColor: '#16A34A',
    cancelButtonColor: '#7C8CA3',
    reverseButtons: true,
    html: `<div class="text-start" style="font-size:0.9rem;">
      <!-- Title & Header -->
      <div class="d-flex align-items-center gap-2 mb-3 pb-2 border-bottom">
        <i class="fa-solid fa-pen-nib text-primary fa-lg"></i>
        <h5 class="m-0 fw-bold" style="color:#0F2A62;">ลงนาม${docName || 'เอกสาร'}</h5>
      </div>

      <!-- Info Banner -->
      <div class="p-3 mb-3 rounded-3 d-flex align-items-center gap-2" style="background:#EFF6FF; border:1px solid #DBEAFE; color:#1E40AF; font-size:0.85rem;">
        <i class="fa-solid fa-user me-1"></i>
        <span>ผู้ลงนามคือ <strong>${cur.name}</strong> (${cur.title}) จึงมีเฉพาะการลงนามและไม่มีปุ่มไม่เห็นชอบ/ปฏิเสธการรับ</span>
      </div>
      ${signDestinationHtml(opts)}

      <div class="mb-3" style="background:#f4f8f4;border:1px solid #cfe3d4;border-radius:8px;padding:10px 12px">
        <div class="mb-1" style="font-size:.72rem;font-weight:600;color:var(--ecmis-muted,#6b7280)">
          ลำดับผู้ลงนามของเอกสารนี้ (${signers.length} ลำดับ)</div>
        ${stepList}
      </div>

      <!-- Selection Header -->
      <div class="d-flex align-items-center justify-content-between mb-2">
        <div>
          <div class="fw-bold" style="font-size:0.9rem; color:#1F2937;">เลือกวิธีลงนาม <span class="text-danger">*</span></div>
          <div class="text-muted" style="font-size:0.78rem;">เลือกได้เพียง 1 วิธีต่อการอนุมัติหนึ่งครั้ง</div>
        </div>
        <div id="swal-sig-mode-badge" class="badge rounded-pill bg-light text-primary border px-2 py-1" style="font-size:0.78rem;">
          <i class="fa-solid fa-check me-1"></i> เซ็นมือ
        </div>
      </div>

      <!-- Method Cards -->
      <div class="row g-3 mb-3">
        <div class="col-6">
          <div id="swal-card-hand" class="p-3 rounded-3 border d-flex gap-3 align-items-start" style="cursor:pointer; background:#F0F6FF; border-color:#2563EB !important; transition:all 0.2s;">
            <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width:38px; height:38px; background:#DBEAFE; color:#2563EB;">
              <i class="fa-solid fa-pen fa-lg"></i>
            </div>
            <div>
              <div class="fw-bold text-dark" style="font-size:0.88rem;">1. เซ็นมือ</div>
              <div class="text-muted" style="font-size:0.75rem; line-height:1.35;">ใช้เมาส์หรือทัชแพดลากลายเซ็น <span class="text-primary">(หากผู้ใช้มี Digital Signature จะประทับลงในเอกสารพร้อมภาพลายเซ็นอัตโนมัติ)</span></div>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div id="swal-card-cert" class="p-3 rounded-3 border d-flex gap-3 align-items-start" style="cursor:pointer; background:#FFFFFF; border-color:#E5E7EB !important; transition:all 0.2s;">
            <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width:38px; height:38px; background:#F1F5F9; color:#64748B;">
              <i class="fa-solid fa-shield-halved fa-lg"></i>
            </div>
            <div>
              <div class="fw-bold text-dark" style="font-size:0.88rem;">2. ลายเซ็น</div>
              <div class="text-muted" style="font-size:0.75rem; line-height:1.35;">หากผู้ใช้มี Digital Signature จะประทับลงในเอกสารพร้อมภาพลายเซ็นอัตโนมัติ</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Canvas Area (Option 1) -->
      <div id="swal-box-canvas" class="border rounded-3 p-3 mb-3 bg-white">
        <div class="d-flex align-items-center justify-content-between mb-2">
          <div>
            <div class="fw-bold" style="font-size:0.9rem; color:#0F172A;">เซ็นชื่อในกรอบด้านล่าง</div>
            <div class="text-muted" style="font-size:0.76rem;">กดเมาส์ค้างแล้วลาก หรือใช้นิ้วบนอุปกรณ์ระบบสัมผัส</div>
          </div>
          <button type="button" class="btn btn-sm btn-outline-secondary border px-2 py-1 rounded-2" id="swal-sig-clear" style="font-size:0.78rem;">
            <i class="fa-solid fa-eraser me-1"></i> ล้างลายเซ็น
          </button>
        </div>
        <div class="sig-canvas-wrapper" style="border: 1px dashed #94A3B8; border-radius: 8px; background:#FAFBFD;">
          <canvas id="swal-sig-canvas" width="640" height="170" style="width:100%; height:170px; touch-action:none;"></canvas>
        </div>
      </div>

      <!-- Certificate Box -->
      <div class="p-3 rounded-3" style="background-color: #ECFDF5; border: 1px solid #A7F3D0; color: #065F46; font-size: 0.82rem;">
        <div class="d-flex align-items-center gap-2 mb-1">
          <i class="fa-solid fa-circle-check text-success fa-lg"></i>
          <strong>Certificate: PACC-OFFICER-2569-001</strong>
        </div>
        <div>ผู้ถือใบรับรอง: <strong>${cur.name} (${cur.title})</strong></div>
        <div class="mt-1 text-success" style="font-size:0.78rem;">หากผู้ใช้มี Digital Signature จะประทับลงในเอกสารพร้อมภาพลายเซ็นอัตโนมัติ</div>
      </div>
      <input type="hidden" id="swal-sig-input">
    </div>`,
    didOpen() {
      const cardHand = document.getElementById('swal-card-hand');
      const cardCert = document.getElementById('swal-card-cert');
      const boxCanvas = document.getElementById('swal-box-canvas');
      const badge = document.getElementById('swal-sig-mode-badge');

      function setMode(mode) {
        selectedMode = mode;
        if (mode === 'hand') {
          cardHand.style.background = '#F0F6FF';
          cardHand.style.borderColor = '#2563EB';
          cardHand.querySelector('div:first-child').style.background = '#DBEAFE';
          cardHand.querySelector('div:first-child').style.color = '#2563EB';

          cardCert.style.background = '#FFFFFF';
          cardCert.style.borderColor = '#E5E7EB';
          cardCert.querySelector('div:first-child').style.background = '#F1F5F9';
          cardCert.querySelector('div:first-child').style.color = '#64748B';

          boxCanvas.style.display = 'block';
          badge.className = 'badge rounded-pill bg-light text-primary border px-2 py-1';
          badge.innerHTML = '<i class="fa-solid fa-check me-1"></i> เซ็นมือ';

          initSignaturePad('swal-sig-canvas', 'swal-sig-clear', 'swal-sig-input');
        } else {
          cardCert.style.background = '#F0F6FF';
          cardCert.style.borderColor = '#2563EB';
          cardCert.querySelector('div:first-child').style.background = '#DBEAFE';
          cardCert.querySelector('div:first-child').style.color = '#2563EB';

          cardHand.style.background = '#FFFFFF';
          cardHand.style.borderColor = '#E5E7EB';
          cardHand.querySelector('div:first-child').style.background = '#F1F5F9';
          cardHand.querySelector('div:first-child').style.color = '#64748B';

          boxCanvas.style.display = 'none';
          badge.className = 'badge rounded-pill bg-light text-primary border px-2 py-1';
          badge.innerHTML = '<i class="fa-solid fa-shield-halved me-1"></i> Digital Signature';
        }
      }

      cardHand.addEventListener('click', () => setMode('hand'));
      cardCert.addEventListener('click', () => setMode('cert'));

      initSignaturePad('swal-sig-canvas', 'swal-sig-clear', 'swal-sig-input');
    },
    preConfirm(){
      let sigData = '';
      if (selectedMode === 'hand') {
        sigData = document.getElementById('swal-sig-input')?.value;
        if (!sigData && window.ecmis && window.ecmis.signaturePad) {
          sigData = window.ecmis.signaturePad.getDataUrl('swal-sig-canvas');
        }
      }
      return { mode: selectedMode, signer: cur, next: rest[0] || null, sig: sigData };
    }
  });
}

const COLOR_MODES = ['light', 'dark', 'contrast'];
const COLOR_MODE_META = {
  light:    { icon:'fa-sun',                text:'ปกติ',           toast:'เปลี่ยนเป็นโหมดปกติ (Light Mode)',        nextTitle:'สลับเป็นโหมดมืด' },
  dark:     { icon:'fa-moon',                text:'โหมดมืด',        toast:'เปลี่ยนเป็นโหมดมืด (Dark Mode)',          nextTitle:'สลับเป็นโหมดคอนทราสต์สูง' },
  contrast: { icon:'fa-circle-half-stroke',  text:'คอนทราสต์สูง',   toast:'เปลี่ยนเป็นโหมดคอนทราสต์สูง (High Contrast)', nextTitle:'สลับเป็นโหมดปกติ' }
};

function applyColorMode(mode) {
  document.body.classList.remove('dark-mode', 'high-contrast');
  if (mode === 'dark') document.body.classList.add('dark-mode');
  else if (mode === 'contrast') document.body.classList.add('high-contrast');

  const btn = document.getElementById('colorModeToggle');
  if (btn) {
    const meta = COLOR_MODE_META[mode];
    const icon = btn.querySelector('i');
    const label = btn.querySelector('span');
    if (icon) icon.className = `fa-solid ${meta.icon}`;
    if (label) label.textContent = meta.text;
    btn.title = meta.nextTitle;
  }
}

function toggleColorMode() {
  const current = localStorage.getItem('ecmis_color_mode') || 'light';
  const next = COLOR_MODES[(COLOR_MODES.indexOf(current) + 1) % COLOR_MODES.length];
  localStorage.setItem('ecmis_color_mode', next);
  applyColorMode(next);
  toastOk(COLOR_MODE_META[next].toast);
}

function toggleSidebarCollapse() {
  const isCollapsed = document.body.classList.toggle('sidebar-collapsed');
  localStorage.setItem('ecmis_sidebar_collapsed', isCollapsed);
}

let fontStep = 0;
/* ตัวอักษรฐาน 1rem ≈ 17px ตามมาตรฐานกลาง E-CMIS (AGENTS.md §2) ทุกหน้าของ ก7 (Task 180)
   ปุ่ม A−/A/A+ ยังเพิ่ม/ลดทีละ 2px เหมือนเดิม */
function fontBaseSize() {
  return 17;
}
/* ปุ่ม A−/A/A+ ที่ตรงกับขนาดปัจจุบันเป็นสีทอง (ws-font-controls button.active ของ ก4/ก5) */
function syncFontButtons(step) {
  if (typeof document === 'undefined') return;
  const want = step < 0 ? '-1' : (step > 0 ? '1' : '0');
  document.querySelectorAll('.a7-font-controls [data-font-step]').forEach(b => {
    const on = b.dataset.fontStep === want;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}
function changeFont(dir) {
  if (dir === 0) fontStep = 0;
  else fontStep = Math.max(-2, Math.min(3, fontStep + dir));
  const baseSize = fontBaseSize() + fontStep * 2;
  document.documentElement.style.fontSize = baseSize + 'px';
  syncFontButtons(fontStep);
  localStorage.setItem('ecmis_font_step', fontStep);
  toastOk(`ปรับขนาดตัวอักษรเป็น: ${dir > 0 ? 'ใหญ่ขึ้น' : dir < 0 ? 'เล็กลง' : 'ปกติ'}`);
}

function initA11yAndPref() {
  if (typeof document === 'undefined') return;

  const fontStepVal = parseInt(localStorage.getItem('ecmis_font_step') || '0', 10);
  const baseSize = fontBaseSize() + fontStepVal * 2;
  document.documentElement.style.fontSize = baseSize + 'px';
  syncFontButtons(fontStepVal);

  let colorMode = localStorage.getItem('ecmis_color_mode');
  if (colorMode === null) {

    if (localStorage.getItem('ecmis_high_contrast') === 'true') colorMode = 'contrast';
    else if (localStorage.getItem('ecmis_dark_mode') === 'true') colorMode = 'dark';
    else if (localStorage.getItem('ecmis_dark_mode') === null &&
             window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) colorMode = 'dark';
    else colorMode = 'light';
    localStorage.setItem('ecmis_color_mode', colorMode);
  }
  applyColorMode(colorMode);

  const isCollapsed = localStorage.getItem('ecmis_sidebar_collapsed') === 'true';
  if (isCollapsed) {
    document.body.classList.add('sidebar-collapsed');
  }

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('reduced-motion');
  }
}

function openCommandPalette() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }));
}

function initCommandPalette() {
  if (typeof document === 'undefined') return;

  const html = `
  <div class="cmd-palette-backdrop no-print" id="cmdPalette">
    <div class="cmd-palette-box">
      <div class="cmd-palette-search-wrapper">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="text" class="cmd-palette-input" id="cmdPaletteInput" placeholder="พิมพ์ชื่อเมนู หรือ เลขสำนวนคดี (เช่น 1547/2568)..." autocomplete="off">
      </div>
      <div class="cmd-palette-results" id="cmdPaletteResults"></div>
      <div class="cmd-palette-hint">
        <span><kbd>↑↓</kbd> เลือก &nbsp; <kbd>Enter</kbd> เปิดหน้าจอ &nbsp; <kbd>Esc</kbd> ปิด</span>
        <span>Command Palette <kbd>Ctrl + K</kbd></span>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);

  const backdrop = document.getElementById('cmdPalette');
  const input = document.getElementById('cmdPaletteInput');
  const results = document.getElementById('cmdPaletteResults');

  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      backdrop.classList.toggle('show');
      if (backdrop.classList.contains('show')) {
        input.value = '';
        renderResults('');
        setTimeout(() => input.focus(), 100);
      }
    }
    if (e.key === 'Escape' && backdrop.classList.contains('show')) {
      backdrop.classList.remove('show');
    }
  });

  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) backdrop.classList.remove('show');
  });

  input.addEventListener('input', e => {
    renderResults(e.target.value);
  });

  input.addEventListener('keydown', e => {
    const items = results.querySelectorAll('.cmd-palette-item');
    if (!items.length) return;
    let activeIdx = Array.from(items).findIndex(el => el.classList.contains('active'));

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (activeIdx !== -1) items[activeIdx].classList.remove('active');
      activeIdx = (activeIdx + 1) % items.length;
      items[activeIdx].classList.add('active');
      items[activeIdx].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (activeIdx !== -1) items[activeIdx].classList.remove('active');
      activeIdx = (activeIdx - 1 + items.length) % items.length;
      items[activeIdx].classList.add('active');
      items[activeIdx].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIdx !== -1) {
        items[activeIdx].click();
      } else {
        items[0].click();
      }
    }
  });

  function renderResults(q) {
    results.innerHTML = '';
    const query = q.toLowerCase().trim();

    /* ใช้เมนูชุดเดียวกับ sidebar (กรองตามสิทธิ์บทบาทปัจจุบันแล้ว) แทนรายการ
       ตายตัว เพื่อไม่ให้ Command Palette พาไปหน้าที่เมนูข้าง ๆ ซ่อนไว้ */
    const paletteRole = currentRole();
    const menus = visibleNavFor(paletteRole)
      .filter(n => n.href)
      .map(n => {
        const lbl = navLabel(n, paletteRole);
        return { label: n.step ? `${lbl} (ขั้นตอน ${n.step})` : lbl, href: navHref(n, paletteRole), icon: n.icon, cat: 'Menu' };
      });

    const matchedMenus = menus.filter(m => m.label.toLowerCase().includes(query));
    const matchedCases = CASES.filter(c =>
      c.id.toLowerCase().includes(query) ||
      c.subject.toLowerCase().includes(query)
    );

    let html = '';

    if (matchedMenus.length) {
      html += `<div style="font-size:0.75rem;font-weight:600;color:var(--ecmis-muted);padding:6px 12px">เมนูการนำทาง</div>`;
      matchedMenus.forEach((m, idx) => {
        html += `
        <a class="cmd-palette-item ${idx===0&&!query?'active':''}" href="${m.href}">
          <i class="fa-solid ${m.icon}"></i>
          <span>${m.label}</span>
          <span class="cmd-palette-item-meta">${m.cat}</span>
        </a>`;
      });
    }

    if (matchedCases.length) {
      html += `<div style="font-size:0.75rem;font-weight:600;color:var(--ecmis-muted);padding:12px 12px 6px">สำนวนคดี</div>`;
      matchedCases.forEach((c, idx) => {
        const activeClass = !matchedMenus.length && idx === 0 ? 'active' : '';
        const targetPage = pageForCaseByStatus(c);
        html += `
        <a class="cmd-palette-item ${activeClass}" href="${targetPage}?case=${encodeURIComponent(c.id)}">
          <i class="fa-solid fa-folder-closed"></i>
          <span><strong>เลขสำนวน: ${caseNo(c)}</strong> — ${c.subject.substring(0, 50)}...</span>
          <span class="cmd-palette-item-meta">สถานะ: ${STATUS[c.status]?.label || c.status}</span>
        </a>`;
      });
    }

    if (!matchedMenus.length && !matchedCases.length) {
      html = `<div style="padding:20px;text-align:center;color:var(--ecmis-muted);font-size:0.9rem">
        <i class="fa-solid fa-circle-question fa-lg mb-2"></i><br>ไม่พบรายการที่ตรงกับคำค้นหา
      </div>`;
    }

    results.innerHTML = html;
  }
}

function initSmartCombobox(selectEl) {
  if (!selectEl || selectEl.nextElementSibling?.classList.contains('smart-combo-container')) return;

  const container = document.createElement('div');
  container.className = 'smart-combo-container';

  const toggleBtn = document.createElement('div');
  toggleBtn.className = 'smart-combo-toggle';
  toggleBtn.setAttribute('tabindex', '0');
  toggleBtn.setAttribute('role', 'combobox');
  toggleBtn.setAttribute('aria-expanded', 'false');

  const toggleContent = document.createElement('div');
  toggleContent.className = 'smart-combo-toggle-text text-truncate';
  
  const chevron = document.createElement('i');
  chevron.className = 'fa-solid fa-chevron-down smart-combo-chevron';
  
  toggleBtn.appendChild(toggleContent);
  toggleBtn.appendChild(chevron);

  const dropdown = document.createElement('div');
  dropdown.className = 'smart-combo-dropdown';

  const searchBox = document.createElement('div');
  searchBox.className = 'smart-combo-search';
  const inputGroup = document.createElement('div');
  inputGroup.className = 'input-group input-group-sm';
  inputGroup.innerHTML = `
    <span class="input-group-text"><i class="fa-solid fa-magnifying-glass"></i></span>
    <input type="text" class="form-control" placeholder="ค้นหารายการ..." autocomplete="off">
  `;
  searchBox.appendChild(inputGroup);
  const searchInput = inputGroup.querySelector('input');

  const itemsContainer = document.createElement('div');
  itemsContainer.className = 'smart-combo-items';

  let currentHighlightedIndex = -1;
  let currentFilteredList = [];

  function getOptions() {
    return Array.from(selectEl.options).map(opt => {
      let title = opt.textContent.trim();
      let sub = opt.dataset.sub || opt.dataset.title || opt.dataset.desc || '';
      if (!sub && (title.includes(' — ') || title.includes(' - '))) {
        const parts = title.split(/\s+[—-]\s+/);
        if (parts.length >= 2) {
          title = parts[0];
          sub = parts.slice(1).join(' — ');
        }
      }
      return {
        value: opt.value,
        text: opt.textContent.trim(),
        title: title,
        sub: sub,
        selected: opt.selected || opt.value === selectEl.value,
        disabled: opt.disabled
      };
    });
  }

  function updateToggleDisplay() {
    const opts = getOptions();
    const curVal = selectEl.value;
    const matched = opts.find(o => o.value === curVal) || opts.find(o => o.selected) || opts[0];
    if (!matched || !matched.value) {
      toggleContent.innerHTML = `<span class="text-muted">${selectEl.getAttribute('placeholder') || '— เลือกรายการ —'}</span>`;
    } else {
      toggleContent.innerHTML = `
        <span class="smart-combo-toggle-title fw-medium">${matched.title}</span>
        ${matched.sub ? `<span class="text-muted ms-1 small">(${matched.sub})</span>` : ''}
      `;
    }
  }

  function renderItems(filterText) {
    itemsContainer.innerHTML = '';
    const q = (filterText || '').trim().toLowerCase();
    const opts = getOptions().filter(o => o.value !== "");
    currentFilteredList = opts.filter(o => 
      !q || o.text.toLowerCase().includes(q) || o.title.toLowerCase().includes(q) || o.sub.toLowerCase().includes(q)
    );

    currentHighlightedIndex = -1;

    if (!currentFilteredList.length) {
      itemsContainer.innerHTML = `<div class="text-muted text-center py-3" style="font-size:0.82rem"><i class="fa-solid fa-circle-question d-block mb-1 opacity-50"></i>ไม่พบข้อมูลที่ค้นหา</div>`;
      return;
    }

    currentFilteredList.forEach((o, idx) => {
      const item = document.createElement('div');
      item.className = 'smart-combo-item';
      const isCur = selectEl.value === o.value;
      if (isCur) {
        item.classList.add('active');
        currentHighlightedIndex = idx;
      }
      item.dataset.index = idx;
      item.innerHTML = `
        <div class="smart-combo-item-content">
          <div class="smart-combo-item-title">${o.title}</div>
          ${o.sub ? `<div class="smart-combo-item-sub">${o.sub}</div>` : ''}
        </div>
        ${isCur ? `<i class="fa-solid fa-check text-primary ms-2"></i>` : ''}
      `;
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        selectOption(o);
      });
      itemsContainer.appendChild(item);
    });
  }

  function selectOption(opt) {
    if (!opt) return;
    selectEl.value = opt.value;
    updateToggleDisplay();
    closeDropdown();
    selectEl.dispatchEvent(new Event('change', { bubbles: true }));
    selectEl.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function openDropdown() {
    document.querySelectorAll('.smart-combo-dropdown').forEach(d => d.style.display = 'none');
    document.querySelectorAll('.smart-combo-toggle').forEach(t => t.classList.remove('is-open'));
    dropdown.style.display = 'flex';
    toggleBtn.classList.add('is-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    searchInput.value = '';
    renderItems('');
    setTimeout(() => searchInput.focus(), 50);
  }

  function closeDropdown() {
    dropdown.style.display = 'none';
    toggleBtn.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  dropdown.appendChild(searchBox);
  dropdown.appendChild(itemsContainer);
  container.appendChild(toggleBtn);
  container.appendChild(dropdown);

  selectEl.style.display = 'none';
  selectEl.parentNode.insertBefore(container, selectEl.nextSibling);
  updateToggleDisplay();

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.style.display === 'flex';
    if (isOpen) closeDropdown();
    else openDropdown();
  });

  toggleBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      openDropdown();
    }
  });

  searchInput.addEventListener('input', (e) => {
    renderItems(e.target.value);
  });
  searchInput.addEventListener('click', e => e.stopPropagation());

  searchInput.addEventListener('keydown', (e) => {
    const items = itemsContainer.querySelectorAll('.smart-combo-item');
    if (!items.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      currentHighlightedIndex = (currentHighlightedIndex + 1) % items.length;
      highlightItem(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      currentHighlightedIndex = (currentHighlightedIndex - 1 + items.length) % items.length;
      highlightItem(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (currentHighlightedIndex >= 0 && currentFilteredList[currentHighlightedIndex]) {
        selectOption(currentFilteredList[currentHighlightedIndex]);
      } else if (currentFilteredList.length === 1) {
        selectOption(currentFilteredList[0]);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeDropdown();
      toggleBtn.focus();
    }
  });

  function highlightItem(items) {
    items.forEach((it, idx) => {
      it.classList.toggle('keyboard-focus', idx === currentHighlightedIndex);
      if (idx === currentHighlightedIndex) {
        it.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  }

  selectEl.addEventListener('change', updateToggleDisplay);

  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      closeDropdown();
    }
  });

  container.smartComboRefresh = () => {
    updateToggleDisplay();
    renderItems(searchInput.value);
  };
}

function initMultiSelectCombo(inputEl, candidates, opts) {
  if (!inputEl || inputEl.nextElementSibling?.classList.contains('smart-combo-container')) return;
  opts = opts || {};
  const placeholder = opts.placeholder || '— เลือกผู้ชี้แจง (เลือกได้มากกว่า 1 คน) —';
  const searchPlaceholder = opts.searchPlaceholder || 'ค้นหาหรือพิมพ์ชื่อผู้ชี้แจงเพิ่ม แล้วกด Enter...';
  const selectAll = !!opts.selectAll;

  let selected = inputEl.value.split(',').map(s => s.trim()).filter(Boolean);

  const container = document.createElement('div');
  container.className = 'smart-combo-container smart-combo-multi';

  const toggleBtn = document.createElement('div');
  toggleBtn.className = 'form-control smart-combo-toggle';
  toggleBtn.style.cursor = 'pointer';

  const dropdown = document.createElement('div');
  dropdown.className = 'smart-combo-dropdown';

  const searchBox = document.createElement('div');
  searchBox.className = 'smart-combo-search';
  const inputGroup = document.createElement('div');
  inputGroup.className = 'input-group input-group-sm';
  inputGroup.innerHTML = `
    <span class="input-group-text"><i class="fa-solid fa-magnifying-glass"></i></span>
    <input type="text" class="form-control" placeholder="${searchPlaceholder}" autocomplete="off">
  `;
  searchBox.appendChild(inputGroup);
  const searchInput = inputGroup.querySelector('input');

  const itemsContainer = document.createElement('div');
  itemsContainer.className = 'smart-combo-items';

  function commit() {
    inputEl.value = selected.join(', ');
    inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    renderToggle();
  }

  function renderToggle() {
    toggleBtn.innerHTML = '';
    const tagsWrap = document.createElement('div');
    tagsWrap.className = 'd-flex flex-wrap align-items-center gap-1 flex-grow-1';

    if (!selected.length) {
      const ph = document.createElement('span');
      ph.className = 'text-muted';
      ph.textContent = placeholder;
      tagsWrap.appendChild(ph);
    } else {
      selected.forEach(name => {
        const tag = document.createElement('span');
        tag.className = 'smart-combo-tag';
        tag.textContent = name;
        const rm = document.createElement('i');
        rm.className = 'fa-solid fa-xmark';
        rm.title = 'เอาออก';
        rm.addEventListener('click', (e) => {
          e.stopPropagation();
          selected = selected.filter(s => s !== name);
          commit();
          renderItems(searchInput.value);
        });
        tag.appendChild(rm);
        tagsWrap.appendChild(tag);
      });
    }

    const chevron = document.createElement('i');
    chevron.className = 'fa-solid fa-chevron-down smart-combo-chevron ms-2';
    toggleBtn.appendChild(tagsWrap);
    toggleBtn.appendChild(chevron);
  }

  function renderItems(filterText) {
    itemsContainer.innerHTML = '';
    const q = filterText.trim().toLowerCase();
    const filtered = candidates.filter(c => c.toLowerCase().includes(q));

    /* "เลือกทั้งหมด" ผูกกับรายการทั้งหมด ไม่ใช่แค่ผลกรอง — ซ่อนขณะกำลังพิมพ์ค้นหา
       เพื่อไม่ให้กดพลาดว่ากำลัง "เลือกทั้งหมดของผลกรอง" */
    if (selectAll && !q) {
      const allSelected = candidates.length > 0 && candidates.every(c => selected.includes(c));
      const allItem = document.createElement('div');
      allItem.className = 'smart-combo-item smart-combo-item-selectall';
      allItem.innerHTML = `<i class="fa-${allSelected ? 'solid fa-square-check' : 'regular fa-square'} me-2"></i><strong>${allSelected ? 'ยกเลิกเลือกทั้งหมด' : 'เลือกทั้งหมด'}</strong>`;
      allItem.addEventListener('click', (e) => {
        e.stopPropagation();
        selected = allSelected
          ? selected.filter(s => !candidates.includes(s))
          : [...new Set([...selected, ...candidates])];
        commit();
        renderItems(searchInput.value);
      });
      itemsContainer.appendChild(allItem);
    }

    filtered.forEach(name => {
      const item = document.createElement('div');
      item.className = 'smart-combo-item';
      const isSel = selected.includes(name);
      if (isSel) item.classList.add('active');
      item.innerHTML = `<i class="fa-${isSel ? 'solid fa-square-check' : 'regular fa-square'} me-2"></i>${name}`;
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        selected = isSel ? selected.filter(s => s !== name) : [...selected, name];
        commit();
        renderItems(searchInput.value);
      });
      itemsContainer.appendChild(item);
    });

    const q2 = filterText.trim();
    if (q2 && !candidates.some(c => c.toLowerCase() === q2.toLowerCase()) && !selected.includes(q2)) {
      const addItem = document.createElement('div');
      addItem.className = 'smart-combo-item smart-combo-item-add';
      addItem.innerHTML = `<i class="fa-solid fa-plus me-2"></i>เพิ่ม "${q2}"`;
      addItem.addEventListener('click', (e) => {
        e.stopPropagation();
        selected = [...selected, q2];
        commit();
        searchInput.value = '';
        renderItems('');
      });
      itemsContainer.appendChild(addItem);
    }

    if (!filtered.length && !q2) {
      itemsContainer.innerHTML = `<div class="text-muted text-center py-2" style="font-size:0.8rem">ไม่พบรายการ — พิมพ์เพื่อเพิ่มชื่อใหม่</div>`;
    }
  }

  dropdown.appendChild(searchBox);
  dropdown.appendChild(itemsContainer);
  container.appendChild(toggleBtn);
  container.appendChild(dropdown);

  inputEl.style.display = 'none';
  inputEl.parentNode.insertBefore(container, inputEl.nextSibling);

  renderToggle();

  function openDropdown() {
    document.querySelectorAll('.smart-combo-dropdown').forEach(d => d.style.display = 'none');
    document.querySelectorAll('.smart-combo-toggle').forEach(t => t.classList.remove('is-open'));
    dropdown.style.display = 'flex';
    toggleBtn.classList.add('is-open');
    searchInput.value = '';
    renderItems('');
    setTimeout(() => searchInput.focus(), 100);
  }

  function closeDropdown() {
    dropdown.style.display = 'none';
    toggleBtn.classList.remove('is-open');
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = dropdown.style.display === 'flex';
    if (open) closeDropdown();
    else openDropdown();
  });

  searchInput.addEventListener('input', e => renderItems(e.target.value));
  searchInput.addEventListener('click', e => e.stopPropagation());
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDropdown();
      return;
    }
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const val = searchInput.value.trim();
    if (val && !selected.includes(val)) {
      selected = [...selected, val];
      commit();
      searchInput.value = '';
      renderItems('');
    }
  });

  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      closeDropdown();
    }
  });
}

function initRealTimeValidation(formEl) {
  if (!formEl) return;
  const inputs = formEl.querySelectorAll('input, select, textarea');
  inputs.forEach(el => {
    el.addEventListener('input', () => validateField(el));
    el.addEventListener('change', () => validateField(el));
  });

  function validateField(el) {
    if (el.hasAttribute('required') && !el.value.trim()) {
      el.classList.add('is-invalid-ecmis');
      el.classList.remove('is-valid-ecmis');
      const err = el.parentNode.querySelector('.val-msg');
      if (err) {
        err.classList.add('show');
        err.classList.add('val-err');
        err.textContent = 'กรุณากรอกข้อมูลในช่องนี้';
      }
    } else {
      el.classList.remove('is-invalid-ecmis');
      el.classList.add('is-valid-ecmis');
      const err = el.parentNode.querySelector('.val-msg');
      if (err) {
        err.classList.remove('show');
      }
    }
  }
}

let speechRecognitions = {};

function toggleVoiceRecognition(textareaId) {
  if (typeof window === 'undefined') return;
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    toastWarn('เบราว์เซอร์ของคุณไม่รองรับการพิมพ์ด้วยเสียง (Speech Recognition)');
    return;
  }

  const ta = document.getElementById(textareaId);
  const btn = document.getElementById('voiceBtn-' + textareaId);
  const indicator = document.getElementById('voiceIndicator-' + textareaId);
  if (!ta) return;

  if (ta.disabled || ta.readOnly || ta.hasAttribute('disabled') || ta.hasAttribute('readonly') || ta.hasAttribute('data-no-voice')) {
    toastWarn('ช่องนี้ไม่สามารถกรอกข้อมูลหรือพิมพ์ด้วยเสียงได้');
    return;
  }

  if (speechRecognitions[textareaId]) {
    speechRecognitions[textareaId].stop();
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'th-TH';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    speechRecognitions[textareaId] = recognition;
    if (btn) {
      btn.classList.add('btn-danger', 'pulse');
      btn.innerHTML = '<i class="fa-solid fa-microphone-slash"></i>';
    }
    if (indicator) indicator.style.display = 'inline-flex';
    toastOk('เริ่มต้นพิมพ์ด้วยเสียง... พูดได้เลยครับ/ค่ะ');
  };

  recognition.onerror = (e) => {
    console.error('Speech recognition error:', e.error);
    toastWarn('การพิมพ์ด้วยเสียงขัดข้อง: ' + e.error);
    cleanupVoice(textareaId);
  };

  recognition.onend = () => {
    cleanupVoice(textareaId);
  };

  recognition.onresult = (event) => {
    if (ta.disabled || ta.readOnly || ta.hasAttribute('disabled') || ta.hasAttribute('readonly')) return;
    const text = event.results[0][0].transcript;
    if (text) {
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const currentText = ta.value;
      ta.value = currentText.substring(0, start) + text + currentText.substring(end);
      ta.selectionStart = ta.selectionEnd = start + text.length;
      ta.dispatchEvent(new Event('input'));
      ta.dispatchEvent(new Event('change'));
      toastOk('เพิ่มข้อความจากการพูดแล้ว');
    }
  };

  recognition.start();
}

function cleanupVoice(textareaId) {
  const btn = document.getElementById('voiceBtn-' + textareaId);
  const indicator = document.getElementById('voiceIndicator-' + textareaId);
  if (btn) {
    btn.classList.remove('btn-danger', 'pulse');
    btn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
  }
  if (indicator) indicator.style.display = 'none';
  delete speechRecognitions[textareaId];
}

function initVoiceInput() {
  if (typeof document === 'undefined') return;
  const textareas = document.querySelectorAll('textarea');
  textareas.forEach(ta => {
    if (ta.hasAttribute('data-no-voice')) return;
    if (ta.id && !document.getElementById('voiceBtn-' + ta.id)) {
      const buttonHtml = `
        <button type="button" class="btn btn-sm btn-outline-secondary voice-btn ms-2" id="voiceBtn-${ta.id}" title="พิมพ์ด้วยเสียง" style="border-radius: 50%; width: 28px; height: 28px; padding:0; display: inline-flex; align-items: center; justify-content: center;">
          <i class="fa-solid fa-microphone"></i>
        </button>
        <span class="voice-indicator ms-2" id="voiceIndicator-${ta.id}" style="font-size:0.75rem; color: var(--ecmis-red); display:none;">
          <span class="voice-dot"></span>กำลังฟัง...
        </span>`;

      const counter = document.getElementById(ta.id + 'Counter');
      if (counter) {
        counter.parentNode.insertBefore(document.createRange().createContextualFragment(buttonHtml), counter);
      } else {
        const label = ta.previousElementSibling;
        if (label && label.classList.contains('form-label')) {
          label.appendChild(document.createRange().createContextualFragment(buttonHtml));
        }
      }

      const btn = document.getElementById('voiceBtn-' + ta.id);
      const indicator = document.getElementById('voiceIndicator-' + ta.id);
      if (btn) {
        btn.addEventListener('click', () => { toggleVoiceRecognition(ta.id); });
      }

      function syncVoiceBtnState() {
        const isOff = ta.disabled || ta.readOnly || ta.hasAttribute('disabled') || ta.hasAttribute('readonly') || ta.hasAttribute('data-no-voice');
        if (btn) {
          btn.disabled = isOff;
          btn.style.display = isOff ? 'none' : 'inline-flex';
          if (indicator && isOff) indicator.style.display = 'none';
          if (isOff && speechRecognitions[ta.id]) {
            speechRecognitions[ta.id].stop();
            cleanupVoice(ta.id);
          }
        }
      }

      syncVoiceBtnState();
      ta.addEventListener('change', syncVoiceBtnState);
      ta.addEventListener('input', syncVoiceBtnState);
      setInterval(syncVoiceBtnState, 300);
    }
  });
}

window.ecmis = window.ecmis || {};
window.ecmis.signaturePad = (function () {
    const pads = new Map();

    function point(canvas, event) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: (event.clientX - rect.left) * (canvas.width / rect.width),
            y: (event.clientY - rect.top) * (canvas.height / rect.height)
        };
    }

    function init(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const existing = pads.get(canvasId);
        if (existing && existing.canvas === canvas) return;
        pads.delete(canvasId);

        const context = canvas.getContext("2d");
        const state = { canvas: canvas, drawing: false, hasInk: false };
        pads.set(canvasId, state);

        context.strokeStyle = "#173f91";
        context.lineWidth = 3;
        context.lineCap = "round";
        context.lineJoin = "round";

        canvas.addEventListener("pointerdown", function (event) {
            event.preventDefault();
            state.drawing = true;
            canvas.setPointerCapture(event.pointerId);
            const pos = point(canvas, event);
            context.beginPath();
            context.moveTo(pos.x, pos.y);
        });

        canvas.addEventListener("pointermove", function (event) {
            if (!state.drawing) return;
            event.preventDefault();
            const pos = point(canvas, event);
            context.lineTo(pos.x, pos.y);
            context.stroke();
            state.hasInk = true;
        });

        function stop(event) {
            if (!state.drawing) return;
            state.drawing = false;
            try { canvas.releasePointerCapture(event.pointerId); } catch (_) { }
        }

        canvas.addEventListener("pointerup", stop);
        canvas.addEventListener("pointercancel", stop);
        canvas.addEventListener("pointerleave", stop);
    }

    function clear(canvasId) {
        const canvas = document.getElementById(canvasId);
        const state = pads.get(canvasId);
        if (!canvas || !state) return;
        canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
        state.hasInk = false;
    }

    function getDataUrl(canvasId) {
        const canvas = document.getElementById(canvasId);
        const state = pads.get(canvasId);
        return canvas && state && state.hasInk ? canvas.toDataURL("image/png") : "";
    }

    return { init, clear, getDataUrl };
})();

function initSignaturePad(canvasId, clearBtnId, inputId) {
  const canvas = document.getElementById(canvasId);
  const clearBtn = document.getElementById(clearBtnId);
  const input = document.getElementById(inputId);
  if (!canvas) return;

  if (window.ecmis && window.ecmis.signaturePad) {
    window.ecmis.signaturePad.init(canvasId);
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (window.ecmis && window.ecmis.signaturePad) {
        window.ecmis.signaturePad.clear(canvasId);
      }
      if (input) input.value = '';
    });
  }

  if (canvas && input) {
    const syncInput = () => {
      if (window.ecmis && window.ecmis.signaturePad) {
        input.value = window.ecmis.signaturePad.getDataUrl(canvasId);
      }
    };
    canvas.addEventListener('pointerup', syncInput);
    canvas.addEventListener('pointerleave', syncInput);
    canvas.addEventListener('pointercancel', syncInput);
  }
}

function initAutoSave(formId, draftKey, warningText) {
  const form = document.getElementById(formId);
  if (!form) return;

  // Restore draft if exists
  const draft = sessionStorage.getItem(draftKey);
  if (draft) {
    try {
      const data = JSON.parse(draft);
      Object.keys(data).forEach(key => {
        const el = form.querySelector(`[name="${key}"], #${key}`);
        if (el) {
          if (el.type === 'checkbox') el.checked = data[key];
          else if (el.type === 'radio') {
            const rad = form.querySelector(`[name="${key}"][value="${data[key]}"]`);
            if (rad) rad.checked = true;
          }
          else el.value = data[key];
          el.dispatchEvent(new Event('input'));
        }
      });
      toastOk('ดึงร่างข้อมูลที่บันทึกไว้อัตโนมัติแล้ว');
    } catch(e){}
  }

  // Periodic Auto-save
  let modified = false;
  form.addEventListener('input', () => { modified = true; });
  form.addEventListener('change', () => { modified = true; });

  setInterval(() => {
    if (!modified) return;
    const data = {};
    form.querySelectorAll('input, select, textarea').forEach(el => {
      const name = el.name || el.id;
      if (name) {
        if (el.type === 'checkbox') data[name] = el.checked;
        else if (el.type === 'radio') {
          if (el.checked) data[name] = el.value;
        }
        else data[name] = el.value;
      }
    });
    sessionStorage.setItem(draftKey, JSON.stringify(data));
    modified = false;
    const time = new Date().toLocaleTimeString('th-TH');
    toastOk(`บันทึกร่างข้อมูลอัตโนมัติแล้วเมื่อ ${time}`);
  }, 10000);

  // Unsaved Warning before navigating away
  window.addEventListener('beforeunload', (e) => {
    if (modified) {
      e.preventDefault();
      e.returnValue = warningText || 'คุณยังมีข้อมูลที่ไม่ได้บันทึก';
      return e.returnValue;
    }
  });

  // Attach submit clear
  form.addEventListener('submit', () => {
    modified = false;
    sessionStorage.removeItem(draftKey);
  });
}

function initCharCounterAndCopy() {
  if (typeof document === 'undefined') return;
  const textareas = document.querySelectorAll('textarea');
  textareas.forEach(ta => {
    if (ta.hasAttribute('readonly') || ta.hasAttribute('disabled')) return;
    if (ta.nextElementSibling?.classList.contains('textarea-helper-bar')) return;

    const bar = document.createElement('div');
    bar.className = 'textarea-helper-bar d-flex justify-content-between align-items-center mt-1 px-1';
    bar.style.fontSize = '0.72rem';
    bar.style.color = 'var(--ecmis-muted)';

    const counterSpan = document.createElement('span');
    counterSpan.className = 'char-counter';
    const maxLength = ta.getAttribute('maxlength') || '500';
    counterSpan.textContent = `ตัวอักษร: ${ta.value.length}/${maxLength}`;

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-xs btn-outline-secondary py-0 px-2';
    copyBtn.style.fontSize = '0.7rem';
    copyBtn.innerHTML = '<i class="fa-solid fa-copy me-1"></i>คัดลอก';
    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText(ta.value).then(() => {
        toastOk('คัดลอกข้อความลงคลิปบอร์ดแล้ว');
      });
    });

    bar.appendChild(counterSpan);
    bar.appendChild(copyBtn);

    ta.parentNode.insertBefore(bar, ta.nextSibling);

    ta.addEventListener('input', () => {
      counterSpan.textContent = `ตัวอักษร: ${ta.value.length}/${maxLength}`;
    });
  });
}

/* ---------- ช่องข้อความยืดหยุ่น (rich-text) สำหรับกรอก/วางข้อความยาว เช่น "พฤติการณ์คดี" ----------
   ต่างจาก <textarea> ตรงที่รองรับตัวหนา + ย่อหน้าไม่จำกัดความยาว, และ sanitize เนื้อหาที่วางมา
   จาก Word/เว็บอื่น เหลือเฉพาะ b/strong/i/em/u/p/br/div ตัดสไตล์/ฟอนต์แปลกปลอมทิ้งหมด */
function sanitizeRichPaste(html) {
  const ALLOWED = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'P', 'BR', 'DIV']);
  const srcDoc = new DOMParser().parseFromString(html, 'text/html');
  function walk(srcNode) {
    const frag = document.createDocumentFragment();
    srcNode.childNodes.forEach(child => {
      if (child.nodeType === 3) { frag.appendChild(document.createTextNode(child.textContent)); return; }
      if (child.nodeType !== 1) return;
      const inner = walk(child);
      if (ALLOWED.has(child.tagName)) {
        const el = document.createElement(child.tagName);
        el.appendChild(inner);
        frag.appendChild(el);
      } else {
        frag.appendChild(inner);
      }
    });
    return frag;
  }
  const out = document.createElement('div');
  out.appendChild(walk(srcDoc.body));
  return out.innerHTML;
}
function plainTextToHtml(text) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return text.split(/\n{2,}/).map(para =>
    `<p>${para.split('\n').map(esc).join('<br>')}</p>`).join('') || '<p></p>';
}
function initRichTextBox(boxEl, opts) {
  if (!boxEl) return;
  const toolbarEl = (opts && opts.toolbar) ? document.getElementById(opts.toolbar) : boxEl.previousElementSibling;
  boxEl.setAttribute('contenteditable', 'true');

  boxEl.addEventListener('paste', e => {
    e.preventDefault();
    const html = e.clipboardData.getData('text/html');
    const text = e.clipboardData.getData('text/plain');
    const insertHtml = html ? sanitizeRichPaste(html) : plainTextToHtml(text);
    document.execCommand('insertHTML', false, insertHtml);
    if (opts && opts.onChange) opts.onChange();
  });

  if (toolbarEl) {
    toolbarEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-format]');
      if (!btn) return;
      boxEl.focus();
      document.execCommand(btn.dataset.format);
      if (opts && opts.onChange) opts.onChange();
    });
  }

  boxEl.addEventListener('input', () => { if (opts && opts.onChange) opts.onChange(); });

  if (opts && opts.initialHtml) boxEl.innerHTML = opts.initialHtml;
}

function initAuditTrail(containerId, events) {

  const el = document.getElementById(containerId);
  if (!el) return;
  if (!events || !events.length) {
    el.innerHTML = `<div class="text-muted text-center py-3" style="font-size:.82rem">
      <i class="fa-solid fa-clock-rotate-left me-1"></i>ยังไม่มีประวัติการดำเนินการ</div>`;
    return;
  }
  el.innerHTML = `<ul class="list-unstyled mb-0">` + events.map((e, i) => `
    <li class="d-flex gap-3 py-2 ${i < events.length-1 ? 'border-bottom' : ''}">
      <div style="flex:0 0 32px;height:32px;border-radius:50%;background:var(--ecmis-navy);
           color:#fff;display:flex;align-items:center;justify-content:center;font-size:.72rem;font-weight:700;margin-top:2px">
        ${(e.actor||'?')[0]}
      </div>
      <div style="flex:1;min-width:0">
        <div style="font-size:.85rem"><strong>${e.actor||'ระบบ'}</strong>
          <span class="text-muted" style="font-size:.75rem"> · ${e.role||''}</span>
        </div>
        <div style="font-size:.82rem;margin:.1rem 0">${e.action||''}</div>
        ${e.detail ? `<div style="font-size:.76rem;color:var(--ecmis-muted)">${e.detail}</div>` : ''}
        <div style="font-size:.72rem;color:var(--ecmis-muted);margin-top:.15rem">
          <i class="fa-solid fa-clock me-1"></i>${e.date||''}
        </div>
      </div>
    </li>`).join('') + `</ul>`;
}

/* ---- 5.4 Checklist with Gatekeeper ---- */
function initChecklistGatekeeper(checklistId, nextBtnId) {
  const checklist = document.getElementById(checklistId);
  const nextBtn   = document.getElementById(nextBtnId);
  if (!checklist || !nextBtn) return;

  function updateGate() {
    const boxes  = checklist.querySelectorAll('input[type="checkbox"]');
    const allDone = Array.from(boxes).every(cb => cb.checked);
    nextBtn.disabled = !allDone;
    nextBtn.title = allDone ? '' : 'กรุณาติ๊กรายการตรวจสอบให้ครบก่อน';
    if (allDone) nextBtn.classList.add('btn-save-pulse');
    else nextBtn.classList.remove('btn-save-pulse');
  }

  checklist.addEventListener('change', updateGate);
  updateGate();
}

function initBulkActions(tableId, toolbarId, onAction) {
  const table   = document.getElementById(tableId);
  const toolbar = document.getElementById(toolbarId);
  if (!table || !toolbar) return;

  function getChecked() {
    return Array.from(table.querySelectorAll('tbody input[type="checkbox"]:checked'));
  }
  function refreshToolbar() {
    const checked = getChecked();
    toolbar.classList.toggle('show', checked.length > 0);
    const countEl = toolbar.querySelector('.bulk-count');
    if (countEl) countEl.textContent = `เลือก ${checked.length} รายการ`;
  }

  table.addEventListener('change', e => {
    if (e.target.type === 'checkbox') refreshToolbar();
  });
  const selectAll = table.querySelector('thead input[type="checkbox"]');
  if (selectAll) {
    selectAll.addEventListener('change', () => {
      table.querySelectorAll('tbody input[type="checkbox"]').forEach(cb => {
        cb.checked = selectAll.checked;
      });
      refreshToolbar();
    });
  }
  toolbar.querySelectorAll('[data-bulk-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.bulkAction;
      const rows   = getChecked().map(cb => cb.closest('tr'));
      if (typeof onAction === 'function') onAction(action, rows);
    });
  });
}

function initDragDropUpload(zoneId, fileListId, allowedTypes, maxMB) {
  const zone     = document.getElementById(zoneId);
  const fileList = document.getElementById(fileListId);
  if (!zone || !fileList) return;
  const MB = (maxMB || 10) * 1024 * 1024;

  function renderFile(file) {
    const row = document.createElement('div');
    row.className = 'd-flex align-items-center gap-2 p-2 border rounded mb-2';
    row.style.fontSize = '0.82rem';
    row.innerHTML = `
      <i class="fa-solid fa-file-lines text-muted"></i>
      <span class="flex-grow-1">${file.name} <span class="text-muted">(${(file.size/1024).toFixed(0)} KB)</span></span>
      <div class="upload-progress-bar flex-grow-1" style="max-width:120px">
        <div class="upload-progress-fill" style="width:0%"></div>
      </div>
      <button type="button" class="btn btn-sm btn-outline-danger py-0 px-2 remove-file-btn">
        <i class="fa-solid fa-xmark"></i>
      </button>`;
    fileList.appendChild(row);
    row.querySelector('.remove-file-btn').addEventListener('click', () => row.remove());

    const fill = row.querySelector('.upload-progress-fill');
    let pct = 0;
    const iv = setInterval(() => {
      pct = Math.min(pct + 10 + Math.random() * 15, 100);
      fill.style.width = pct + '%';
      if (pct >= 100) { clearInterval(iv); fill.style.background = 'var(--ecmis-ok)'; }
    }, 120);
  }

  function handleFiles(files) {
    Array.from(files).forEach(f => {
      if (f.size > MB) { toastWarn(`ไฟล์ "${f.name}" มีขนาดเกิน ${maxMB || 10} MB`); return; }
      if (allowedTypes && !allowedTypes.some(t => f.name.toLowerCase().endsWith(t))) {
        toastWarn(`ไฟล์ "${f.name}" ไม่ใช่ประเภทที่รองรับ`); return;
      }
      renderFile(f);
    });
    toastOk(`เพิ่มไฟล์ ${files.length} รายการแล้ว`);
  }

  zone.addEventListener('click', () => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.multiple = true;
    inp.onchange = () => handleFiles(inp.files);
    inp.click();
  });
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');
    handleFiles(e.dataTransfer.files);
  });
}

function initDocPaneToggle() {
  if (typeof document === 'undefined') return;

  const runToggleInit = () => {
    const docPane = document.querySelector('.doc-pane');
    if (!docPane) return;

    const docCol = docPane.closest('[class*="col-xl-"], [class*="col-lg-"], [class*="col-md-"]');
    if (!docCol) return;

    const formCol = docCol.previousElementSibling;
    if (!formCol) return;

    if (formCol.dataset.toggleInited === '1') return;
    formCol.dataset.toggleInited = '1';

    const origClass = formCol.className;
    formCol.dataset.origClass = origClass;

    let isHidden = false;

    function setDocVisibility(hide) {
      isHidden = hide;
      if (isHidden) {
        docCol.classList.add('d-none');
        formCol.className = origClass.replace(/col-(xl|lg|md)-\d+/g, 'col-12 col-xl-12 col-lg-12');
      } else {
        docCol.classList.remove('d-none');
        formCol.className = origClass;
      }
      updateButtons();
    }

    function updateButtons() {
      document.querySelectorAll('.btn-doc-toggle').forEach(btn => {
        if (isHidden) {
          btn.innerHTML = '<i class="fa-solid fa-eye me-1"></i>แสดงเอกสาร';
          btn.classList.remove('btn-outline-secondary', 'btn-light');
          btn.classList.add('btn-navy');
        } else {
          btn.innerHTML = '<i class="fa-solid fa-eye-slash me-1"></i>ซ่อนเอกสาร';
          btn.classList.remove('btn-navy');
          if (btn.classList.contains('btn-doc-toggle-toolbar')) {
            btn.classList.add('btn-light');
          } else {
            btn.classList.add('btn-outline-secondary');
          }
        }
      });
    }

    const pageHeadTarget = document.querySelector('.page-head .ms-auto') || document.querySelector('.page-head');
    if (pageHeadTarget && !document.querySelector('.btn-doc-toggle-header')) {
      const headBtn = document.createElement('button');
      headBtn.type = 'button';
      headBtn.className = 'btn btn-sm btn-outline-secondary btn-doc-toggle btn-doc-toggle-header ms-2 no-print';
      headBtn.title = 'ซ่อน/แสดง เลย์เอาต์เอกสารฝั่งขวา';
      headBtn.innerHTML = '<i class="fa-solid fa-eye-slash me-1"></i>ซ่อนเอกสาร';
      headBtn.addEventListener('click', () => setDocVisibility(!isHidden));
      pageHeadTarget.appendChild(headBtn);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runToggleInit);
  } else {
    runToggleInit();
  }
  setTimeout(runToggleInit, 100);
}

/* ---------- Document Pane Fullscreen / Maximize Controller ---------- */
function initDocFullscreen(opts = {}) {
  if (typeof document === 'undefined') return null;

  const paneEl = opts.paneEl || document.querySelector('.ws-doc-pane') || document.querySelector('.doc-pane');
  if (!paneEl) return null;

  const btnEl = opts.btnEl || paneEl.querySelector('#btnDocFullscreen') || document.getElementById('btnDocFullscreen');
  if (!btnEl) return null;

  if (btnEl.dataset.fsInited === '1') return null;
  btnEl.dataset.fsInited = '1';

  let isFullscreen = false;

  function updateButtonUI(full) {
    const icon = btnEl.querySelector('i');
    if (icon) {
      if (full) {
        icon.className = 'fa-solid fa-compress';
      } else {
        icon.className = 'fa-solid fa-expand';
      }
    }
    btnEl.title = full ? 'ย่อขนาดปกติ (Esc)' : 'ขยายเต็มจอ';
    btnEl.classList.toggle('active', full);
  }

  function setFullscreen(enable) {
    if (isFullscreen === enable) return;
    isFullscreen = enable;

    paneEl.classList.toggle('fullscreen-mode', isFullscreen);
    document.body.classList.toggle('docpane-fullscreen-active', isFullscreen);

    updateButtonUI(isFullscreen);

    if (typeof opts.onToggle === 'function') {
      try {
        opts.onToggle(isFullscreen);
      } catch (err) {
        console.warn('initDocFullscreen onToggle error:', err);
      }
    }
  }

  function toggle() {
    setFullscreen(!isFullscreen);
  }

  btnEl.addEventListener('click', (e) => {
    e.preventDefault();
    toggle();
  });

  const handleKeydown = (e) => {
    if (e.key === 'Escape' && isFullscreen) {
      setFullscreen(false);
    }
  };
  window.addEventListener('keydown', handleKeydown);

  return {
    toggle,
    setFullscreen,
    isFullscreen: () => isFullscreen,
    destroy: () => {
      window.removeEventListener('keydown', handleKeydown);
      delete btnEl.dataset.fsInited;
    }
  };
}

/* ---------- Collapsible left-column cards (.ws-card > .card-header) ---------- */
function initCardCollapse(rootSelector, storageKeyPrefix) {
  if (typeof document === 'undefined') return null;

  const root = typeof rootSelector === 'string' ? document.querySelector(rootSelector) : rootSelector;
  if (!root) return null;

  const prefix = storageKeyPrefix || 'ecmis-card';
  const cards = root.querySelectorAll('.ws-card');
  const instances = [];

  cards.forEach((card) => {
    // ข้ามการ์ดที่ไม่มีหัว (เช่น stepper card ที่มีแค่ .card-body) — ไม่มีจุดให้คลิกย่อ
    const header = card.querySelector(':scope > .card-header');
    if (!header || header.dataset.collapseInited === '1') return;
    header.dataset.collapseInited = '1';
    header.classList.add('card-collapsible');

    // ใช้ข้อความหัวการ์ดเป็น key แทน index เพื่อกันปัญหา key เพี้ยนตอนการ์ดถูกสร้าง/ลบ
    // แบบไดนามิกตามข้อมูลเคส (เช่นกลุ่มเอกสารที่ generate ตาม state) ทำให้ลำดับขยับ
    const label = header.textContent.replace(/\s+/g, ' ').trim();
    const key = `${prefix}::${label}`;

    const setCollapsed = (collapsed) => {
      card.classList.toggle('card-collapsed', collapsed);
      try { localStorage.setItem(key, collapsed ? '1' : '0'); } catch (e) { }
    };

    try { if (localStorage.getItem(key) === '1') setCollapsed(true); } catch (e) { }

    header.addEventListener('click', (e) => {
      // การ์ดบางใบฝังปุ่ม action ไว้ในหัวการ์ดเอง (เช่น "เพิ่มรายชื่อ") ห้ามให้คลิกปุ่มนั้น
      // แล้วไปสั่งย่อ/ขยายการ์ดโดยไม่ตั้งใจ
      if (e.target.closest('button, a, input, select, textarea')) return;
      setCollapsed(!card.classList.contains('card-collapsed'));
    });

    instances.push({ card, header, setCollapsed });
  });

  return instances;
}

const DEFAULT_SUGGESTIONS = {
  suggestions: [
    'เห็นชอบตามความเห็นและข้อเสนอของเจ้าหน้าที่รับเรื่อง',
    'ส่งกลับให้ตรวจสอบข้อเท็จจริงและเอกสารเพิ่มเติม',
    'เห็นควรเสนอ กบค.กลุ่มงานบริหารคดีและบริหารทั่วไป พิจารณาต่อไป',
    'โปรดตรวจสอบข้อเท็จจริงเพิ่มเติม',
    'พบข้อมูลที่ควรตรวจสอบความเชื่อมโยง',
    'เอกสารประกอบยังไม่ครบถ้วน',
    'เสนอให้ตรวจสอบอำนาจหน้าที่ของหน่วยงาน'
  ],
  reasons: [
    'ข้อเท็จจริงไม่เพียงพอต่อการดำเนินการ',
    'ไม่อยู่ในอำนาจหน้าที่ของสำนักงาน ป.ป.ท.',
    'ไม่ปรากฏพฤติการณ์หรือบุคคลที่เกี่ยวข้องชัดเจน',
    'เรื่องอยู่ระหว่างการพิจารณาของหน่วยงานอื่น',
    'ผู้ร้องถอนเรื่องหรือไม่ประสงค์ดำเนินการต่อ'
  ]
};

function getSuggestionsData() {
  try {
    const stored = localStorage.getItem('ecmis_managed_suggestions');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && Array.isArray(parsed.suggestions) && Array.isArray(parsed.reasons)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse managed suggestions:', e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_SUGGESTIONS));
}

function saveSuggestionsData(data) {
  try {
    localStorage.setItem('ecmis_managed_suggestions', JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save managed suggestions:', e);
  }
}

function openSuggestionsModal() {
  const currentData = getSuggestionsData();

  const modalHtml = `
    <div class="text-start" style="font-family:var(--font); color:#1E293B">
      <div class="row g-3">
        <!-- Col 1: คำแนะนำที่ใช้บ่อย -->
        <div class="col-md-6">
          <div class="p-3 rounded-3" style="background:#F8FAFC; border:1px solid #E2E8F0">
            <h6 class="fw-bold mb-3" style="color:#0F2A62"><i class="fa-solid fa-lightbulb text-warning me-1"></i>คำแนะนำที่ใช้บ่อย</h6>
            <div class="input-group input-group-sm mb-3">
              <input type="text" id="swal-new-suggestion" class="form-control form-control-sm" placeholder="เพิ่มข้อความแนะนำ">
              <button type="button" class="btn btn-navy btn-sm" id="swal-add-suggestion-btn">
                <i class="fa-solid fa-plus me-1"></i>เพิ่ม
              </button>
            </div>
            <div id="swal-suggestions-list" class="pe-1" style="max-height:260px; overflow-y:auto; font-size:0.85rem"></div>
          </div>
        </div>

        <!-- Col 2: เหตุผลไม่รับไว้ดำเนินการ -->
        <div class="col-md-6">
          <div class="p-3 rounded-3" style="background:#F8FAFC; border:1px solid #E2E8F0">
            <h6 class="fw-bold mb-3" style="color:#0F2A62"><i class="fa-solid fa-circle-exclamation text-danger me-1"></i>เหตุผลไม่รับไว้ดำเนินการ</h6>
            <div class="input-group input-group-sm mb-3">
              <input type="text" id="swal-new-reason" class="form-control form-control-sm" placeholder="เพิ่มเหตุผล">
              <button type="button" class="btn btn-navy btn-sm" id="swal-add-reason-btn">
                <i class="fa-solid fa-plus me-1"></i>เพิ่ม
              </button>
            </div>
            <div id="swal-reasons-list" class="pe-1" style="max-height:260px; overflow-y:auto; font-size:0.85rem"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  let workingData = JSON.parse(JSON.stringify(currentData));

  Swal.fire({
    title: '<span style="font-family:var(--font); font-weight:700; color:#0F2A62; font-size:1.35rem"><i class="fa-solid fa-sliders text-primary me-2"></i>จัดการคำแนะนำและเหตุผล</span>',
    html: modalHtml,
    width: 820,
    showCancelButton: true,
    confirmButtonText: '<i class="fa-solid fa-floppy-disk me-1"></i>บันทึกรายการ',
    cancelButtonText: 'ยกเลิก',
    customClass: {
      confirmButton: 'btn btn-navy px-4 py-2 me-2',
      cancelButton: 'btn btn-outline-secondary px-4 py-2'
    },
    buttonsStyling: false,
    didOpen: () => {
      function renderLists() {

        const sugContainer = document.getElementById('swal-suggestions-list');
        if (sugContainer) {
          if (!workingData.suggestions.length) {
            sugContainer.innerHTML = `<div class="text-muted text-center py-3">ยังไม่มีข้อความแนะนำ</div>`;
          } else {
            sugContainer.innerHTML = workingData.suggestions.map((item, idx) => `
              <div class="d-flex align-items-center justify-content-between p-2 mb-2 bg-white rounded border shadow-sm">
                <span class="text-truncate me-2" style="font-size:0.82rem; color:#334155">${item}</span>
                <button type="button" class="btn btn-danger btn-xs py-1 px-2 text-nowrap" onclick="window._deleteSugItem(${idx})">
                  <i class="fa-solid fa-trash-can me-1"></i>ลบ
                </button>
              </div>
            `).join('');
          }
        }

        // Render Reasons List
        const reasonContainer = document.getElementById('swal-reasons-list');
        if (reasonContainer) {
          if (!workingData.reasons.length) {
            reasonContainer.innerHTML = `<div class="text-muted text-center py-3">ยังไม่มีรายการเหตุผล</div>`;
          } else {
            reasonContainer.innerHTML = workingData.reasons.map((item, idx) => `
              <div class="d-flex align-items-center justify-content-between p-2 mb-2 bg-white rounded border shadow-sm">
                <span class="text-truncate me-2" style="font-size:0.82rem; color:#334155">${item}</span>
                <button type="button" class="btn btn-danger btn-xs py-1 px-2 text-nowrap" onclick="window._deleteReasonItem(${idx})">
                  <i class="fa-solid fa-trash-can me-1"></i>ลบ
                </button>
              </div>
            `).join('');
          }
        }
      }

      window._deleteSugItem = (idx) => {
        workingData.suggestions.splice(idx, 1);
        renderLists();
      };
      window._deleteReasonItem = (idx) => {
        workingData.reasons.splice(idx, 1);
        renderLists();
      };

      document.getElementById('swal-add-suggestion-btn')?.addEventListener('click', () => {
        const inp = document.getElementById('swal-new-suggestion');
        const val = inp?.value.trim();
        if (val) {
          workingData.suggestions.push(val);
          inp.value = '';
          renderLists();
        }
      });

      document.getElementById('swal-add-reason-btn')?.addEventListener('click', () => {
        const inp = document.getElementById('swal-new-reason');
        const val = inp?.value.trim();
        if (val) {
          workingData.reasons.push(val);
          inp.value = '';
          renderLists();
        }
      });

      renderLists();
    },
    preConfirm: () => {
      return workingData;
    }
  }).then((res) => {
    if (res.isConfirmed && res.value) {
      saveSuggestionsData(res.value);
      toastOk('บันทึกรายการคำแนะนำและเหตุผลเรียบร้อยแล้ว');
      initWritingSuggestions();
    }
  });
}

function initWritingSuggestions() {
  if (typeof document === 'undefined') return;
  const textareas = document.querySelectorAll('textarea');
  const data = getSuggestionsData();

  textareas.forEach((ta, index) => {
    if (ta.hasAttribute('data-no-suggestions') || ta.disabled || ta.readOnly) return;
    if (!ta.id) {
      ta.id = 'ta-sug-' + index + '-' + Math.random().toString(36).substring(2, 6);
    }

    let chipContainer = document.getElementById('sugChips-' + ta.id);
    if (!chipContainer) {
      chipContainer = document.createElement('div');
      chipContainer.id = 'sugChips-' + ta.id;
      chipContainer.className = 'sug-chips-box mt-2 p-2 rounded-3 border bg-light shadow-xs';
      chipContainer.style.fontSize = '0.8rem';

      ta.parentNode.insertBefore(chipContainer, ta.nextSibling);
    }

    const parentText = (ta.parentNode ? ta.parentNode.innerText : '') + ' ' + (ta.placeholder || '') + ' ' + ta.id;
    const isReasonBox = /เหตุผล|ส่งคืน|ปฏิเสธการรับ|ยุติ|ไม่รับ/.test(parentText);

    // จัดลำดับความเกี่ยวข้อง (เหตุผล vs คำแนะนำการเขียน)
    const primaryItems = isReasonBox ? data.reasons.concat(data.suggestions) : data.suggestions.concat(data.reasons);
    /* ช่องที่กำหนดชุดชิปเอง (data-suggestions = [{label,text}]) ใช้ชุดนั้นแทน 3 อันแรกของรายการกลาง (Task 261) */
    let ownItems = null;
    try { ownItems = ta.dataset.suggestions ? JSON.parse(ta.dataset.suggestions) : null; } catch (e) { ownItems = null; }
    const top3 = Array.isArray(ownItems) && ownItems.length
      ? ownItems.map(o => ({ label: String(o.label || o.text || ''), text: String(o.text || o.label || '') }))
      : primaryItems.slice(0, 3).map(t => ({ label: t, text: t }));

    if (!top3.length) return;

    // สร้าง HTML ชิปคำแนะนำล่วงหน้า เพื่อคงรายการคำแนะนำให้พร้อมใช้งานเสมอแม้อยู่หลังการคลิกเลือก
    chipContainer.innerHTML = `
      <div class="d-flex align-items-center justify-content-between mb-2 text-warning fw-semibold">
        <div class="d-flex align-items-center gap-1">
          <i class="fa-solid fa-lightbulb"></i>
          <span>คำแนะนำการเขียน</span>
          <span class="badge rounded-pill bg-warning text-dark ms-1" style="font-size:0.7rem">${top3.length} ข้อเสนอ</span>
        </div>
        <small class="text-muted" style="font-size:0.72rem"><i class="fa-solid fa-hand-pointer me-1"></i>คลิกเพื่อเลือก</small>
      </div>
      <div class="d-flex flex-wrap gap-2">
        ${top3.map(s => `
          <button type="button" class="btn btn-sm btn-outline-secondary bg-white text-dark rounded-pill py-1 px-3 shadow-xs sug-chip-btn"
                  style="font-size:0.78rem; border-color:#CBD5E1; transition:all 0.18s cubic-bezier(0.4, 0, 0.2, 1);"
                  data-text="${s.text.replace(/"/g, '&quot;')}">
            <i class="fa-solid fa-plus text-primary me-1" style="font-size:0.7rem"></i>${escapeHtml(s.label)}
          </button>
        `).join('')}
      </div>
    `;

    // ผูก event เมื่อผู้ใช้กดปุ่มชิปคำแนะนำ
    chipContainer.querySelectorAll('.sug-chip-btn').forEach(btn => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
      });
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const textToInsert = btn.getAttribute('data-text');
        if (textToInsert) {
          const start = ta.selectionStart || ta.value.length;
          const end = ta.selectionEnd || ta.value.length;
          const currentVal = ta.value;
          const prefix = (start > 0 && !currentVal.endsWith('\n') && !currentVal.endsWith(' ')) ? ' ' : '';

          ta.value = currentVal.substring(0, start) + prefix + textToInsert + currentVal.substring(end);
          ta.selectionStart = ta.selectionEnd = start + prefix.length + textToInsert.length;
          ta.focus();
          ta.dispatchEvent(new Event('input'));
          ta.dispatchEvent(new Event('change'));
          toastOk('แทรกข้อความแนะนำแล้ว');
        }
      });
    });

    const showChips = () => chipContainer.classList.add('active');
    const hideChips = () => chipContainer.classList.remove('active');

    ta.addEventListener('focus', showChips);
    ta.addEventListener('click', showChips);

    ta.addEventListener('blur', () => {
      setTimeout(() => {
        if (document.activeElement !== ta && !chipContainer.contains(document.activeElement)) {
          hideChips();
        }
      }, 200);
    });
  });
}

function initHeaderSuggestionsButton() {
  if (typeof document === 'undefined') return;
  const target = document.querySelector('.page-head .ms-auto') || document.querySelector('.page-head');
  if (target && !document.querySelector('.btn-manage-sug')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm btn-outline-primary btn-manage-sug rounded-pill px-3 py-1 me-2 no-print';
    btn.innerHTML = '<i class="fa-solid fa-lightbulb text-warning me-1"></i>จัดการคำแนะนำ';
    btn.title = 'จัดการข้อความคำแนะนำและเหตุผลมาตรฐาน';
    btn.addEventListener('click', openSuggestionsModal);
    target.insertBefore(btn, target.firstChild);
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeprint', () => {
    const docPane = document.querySelector('.doc-pane, .doc-paper');
    if (docPane) {
      document.body.classList.add('printing-doc-only');
      document.querySelectorAll('.row > [class*="col-"]').forEach(col => {
        if (!col.querySelector('.doc-pane, .doc-paper')) {
          col.classList.add('no-print-temp');
        }
      });
    }
  });
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing-doc-only');
    document.querySelectorAll('.no-print-temp').forEach(col => {
      col.classList.remove('no-print-temp');
    });
  });
}

if (typeof document !== 'undefined') {
  const initSug = () => {
    initHeaderSuggestionsButton();
    initWritingSuggestions();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSug);
  } else {
    initSug();
  }
  setTimeout(initSug, 200);
}

/* ---------- Doc edit bar: ขนาดอักษรเฉพาะข้อความที่เลือก/พิมพ์ (Task 321) ----------
   ช่องเลือก 12–24 pt + A▲/A▼ ในแถบแก้ไขเอกสาร — ห่อข้อความด้วย <span style="font-size:Npt">
   จึงติดไปกับ HTML ที่บันทึก พิมพ์ PDF และ DOCX; ไม่เลือกข้อความ = ใช้กับตัวอักษรที่พิมพ์ต่อ */
const DOC_EDIT_FONT_SIZES = [12, 14, 16, 18, 20, 22, 24];
function mountDocEditFontSize(bar, getStage) {
  if (!bar || bar.querySelector('.doc-edit-fontsize')) return;
  if (!document.getElementById('docEditFontSizeStyle')) {
    const st = document.createElement('style');
    st.id = 'docEditFontSizeStyle';
    st.textContent = `.doc-edit-bar .doc-edit-fontsize{display:inline-flex;align-items:center;gap:.2rem}
.doc-edit-bar .doc-edit-fontsize .doc-edit-size{width:4.2rem;max-width:none;padding:0 .2rem}
.doc-edit-bar [data-doc-size-step]{width:auto;min-width:30px;padding:0 .3rem;font-weight:700;white-space:nowrap}
.doc-edit-bar [data-doc-size-step] i{font-size:.62rem;margin-left:1px}
.doc-edit-bar .doc-edit-size:focus-visible,.doc-edit-bar [data-doc-size-step]:focus-visible{outline:2px solid #caa631;outline-offset:1px}`;
    document.head.appendChild(st);
  }
  const group = document.createElement('span');
  group.className = 'doc-edit-fontsize';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', 'ขนาดตัวอักษรของข้อความที่เลือก');
  group.innerHTML = `
    <span class="doc-edit-bar-sep"></span>
    <select class="doc-edit-size" title="ขนาดตัวอักษร (pt)" aria-label="ขนาดตัวอักษร (pt)">
      <option value="">ขนาด</option>${DOC_EDIT_FONT_SIZES.map(s => `<option value="${s}">${s}</option>`).join('')}
    </select>
    <button type="button" data-doc-size-step="1" title="เพิ่มขนาดตัวอักษร" aria-label="เพิ่มขนาดตัวอักษร">A<i class="fa-solid fa-caret-up"></i></button>
    <button type="button" data-doc-size-step="-1" title="ลดขนาดตัวอักษร" aria-label="ลดขนาดตัวอักษร">A<i class="fa-solid fa-caret-down"></i></button>`;
  const underline = bar.querySelector('[data-format="underline"]');
  if (underline) underline.after(group); else bar.insertBefore(group, bar.querySelector('#btnSaveDocEdit'));
  const select = group.querySelector('select');
  const MARK = '7';   // execCommand fontSize ใช้ <font size="7"> เป็นตัวชี้ แล้วแปลงเป็น span pt ทันที
  let savedRange = null;
  let pendingPt = null;

  const stage = () => (typeof getStage === 'function' ? getStage() : null);
  const editableOf = node => {
    const el = node && (node.nodeType === 1 ? node : node.parentElement);
    const ed = el && el.closest('[contenteditable="true"]');
    return ed && stage() && stage().contains(ed) ? ed : null;
  };
  const ptOf = node => {
    const el = node && (node.nodeType === 1 ? node : node.parentElement);
    if (!el) return null;
    return Math.round(parseFloat(getComputedStyle(el).fontSize) * 0.75);
  };
  function syncSelect() {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || !editableOf(sel.anchorNode)) return;
    savedRange = sel.getRangeAt(0).cloneRange();
    const a = ptOf(sel.anchorNode), f = ptOf(sel.focusNode);
    const pt = sel.isCollapsed && pendingPt ? pendingPt : (a === f ? a : null);
    select.value = DOC_EDIT_FONT_SIZES.includes(pt) ? String(pt) : '';
  }
  function convertMarks(pt) {
    const root = stage();
    if (!root) return;
    const sel = window.getSelection();
    const keep = sel && sel.rangeCount ? { node: sel.focusNode, offset: sel.focusOffset, collapsed: sel.isCollapsed } : null;
    const made = [];
    root.querySelectorAll(`font[size="${MARK}"]`).forEach(f => {
      const span = document.createElement('span');
      span.style.fontSize = `${pt}pt`;
      while (f.firstChild) span.appendChild(f.firstChild);
      // ล้างขนาดเดิมที่ซ้อนอยู่ข้างใน เพื่อให้ทั้งช่วงเป็นขนาดเดียว
      span.querySelectorAll('[style*="font-size"]').forEach(n => { n.style.fontSize = ''; });
      f.replaceWith(span);
      made.push(span);
    });
    // ย้ายโหนดแล้วเคอร์เซอร์/ช่วงที่เลือกหลุด — คืนตำแหน่งเดิม (โหนดข้อความยังเป็นตัวเดิม)
    if (keep && keep.node && root.contains(keep.node)) {
      try {
        if (keep.collapsed) sel.collapse(keep.node, keep.offset);
        else if (made.length) {
          const r = document.createRange();
          r.setStartBefore(made[0].firstChild || made[0]);
          r.setEndAfter(made[made.length - 1].lastChild || made[made.length - 1]);
          sel.removeAllRanges(); sel.addRange(r);
        }
      } catch (e) { /* ignore */ }
    }
  }
  function applySize(pt) {
    if (!pt || !savedRange) return;
    const sel = window.getSelection();
    const ed = editableOf(savedRange.startContainer);
    if (!ed) return;
    ed.focus();
    sel.removeAllRanges();
    sel.addRange(savedRange);
    // เลือกตรงกับ span ขนาดที่เคยปรับไว้พอดี — แก้ขนาดที่ span เดิม (execCommand ไม่เปลี่ยนซ้ำให้)
    if (!sel.isCollapsed) {
      const anc = savedRange.commonAncestorContainer;
      const own = (anc.nodeType === 1 ? anc : anc.parentElement).closest('span[style*="font-size"]');
      if (own && ed.contains(own) && own.textContent === savedRange.toString()) {
        own.style.fontSize = `${pt}pt`;
        own.querySelectorAll('[style*="font-size"]').forEach(n => { n.style.fontSize = ''; });
        pendingPt = null;
        syncSelect();
        select.value = String(pt);
        return;
      }
    }
    document.execCommand('styleWithCSS', false, false);
    document.execCommand('fontSize', false, MARK);
    if (sel.isCollapsed) {
      pendingPt = pt;          // ตัวอักษรที่พิมพ์ต่อจะถูกแปลงใน input
    } else {
      pendingPt = null;
      convertMarks(pt);
    }
    syncSelect();
    select.value = String(pt);
  }

  // ปุ่มไม่ดึงโฟกัสออกจากเอกสาร ข้อความที่เลือกจึงยังอยู่
  group.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
  group.addEventListener('click', e => {
    const btn = e.target.closest('[data-doc-size-step]');
    if (!btn) return;
    e.stopPropagation();
    const cur = Number(select.value) || 16;
    const step = Number(btn.dataset.docSizeStep);
    const next = step > 0
      ? (DOC_EDIT_FONT_SIZES.find(s => s > cur) || DOC_EDIT_FONT_SIZES[DOC_EDIT_FONT_SIZES.length - 1])
      : ([...DOC_EDIT_FONT_SIZES].reverse().find(s => s < cur) || DOC_EDIT_FONT_SIZES[0]);
    applySize(next);
  });
  select.addEventListener('click', e => e.stopPropagation());
  select.addEventListener('change', () => applySize(Number(select.value)));

  document.addEventListener('selectionchange', () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount && editableOf(sel.anchorNode)) {
      const r = sel.getRangeAt(0);
      if (pendingPt && savedRange && (!r.collapsed || r.startContainer !== savedRange.startContainer || r.startOffset !== savedRange.startOffset)) pendingPt = null;
      syncSelect();
    }
  });
  document.addEventListener('input', e => {
    if (!editableOf(e.target)) return;
    if (pendingPt) { const pt = pendingPt; pendingPt = null; convertMarks(pt); }
  }, true);
}

/* ---------- Universal Document Editor (Toolbar Button + Rich Text Bar) ---------- */
function initDocEditor(opts) {
  opts = opts || {};
  const stageId = opts.stageId || 'docPaper';
  const mayEdit = opts.mayEdit !== undefined ? opts.mayEdit : true;
  const onSave = opts.onSave;
  
  let docPaperWrap = document.getElementById(stageId);
  if (!docPaperWrap) return null;

  const docPane = docPaperWrap.closest('.ws-doc-pane') || docPaperWrap.parentElement;
  let toolbar = docPane ? docPane.querySelector('.ws-doc-toolbar') : null;
  let docEditBar = document.getElementById('docEditBar');
  let editBtn = document.getElementById('btnDocEdit') || document.getElementById('docEditBtn') || document.getElementById('docEditFab');

  // Clean up any legacy floating FAB from body
  document.querySelectorAll('body > .doc-edit-fab').forEach(el => el.remove());

  // Attach button into toolbar
  if (!editBtn) {
    editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.id = 'btnDocEdit';
    editBtn.className = 'btn btn-sm btn-light btn-doc-edit ms-auto me-1';
    editBtn.title = 'เปิด/ปิดโหมดแก้ไขเอกสาร';
    editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square me-1"></i><span>แก้ไขเอกสาร</span>';

    if (toolbar) {
      const toggle = toolbar.querySelector('.ws-doc-pane-toggle');
      const printBtn = toolbar.querySelector('[onclick*="print"], #btnDocPrint');
      if (printBtn && printBtn.parentElement) {
        printBtn.parentElement.insertBefore(editBtn, printBtn);
      } else if (toggle && toggle.parentElement) {
        toggle.parentElement.insertBefore(editBtn, toggle);
      } else {
        toolbar.appendChild(editBtn);
      }
    } else {
      docPaperWrap.parentElement.insertBefore(editBtn, docPaperWrap);
    }
  } else {
    // If it was an old fab button, modernize it
    if (!editBtn.classList.contains('btn-doc-edit')) {
      editBtn.className = 'btn btn-sm btn-light btn-doc-edit ms-auto me-1';
    }
    if (!editBtn.innerHTML.trim()) {
      editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
    }
    if (toolbar && !toolbar.contains(editBtn)) {
      const printBtn = toolbar.querySelector('[onclick*="print"], #btnDocPrint');
      const toggle = toolbar.querySelector('.ws-doc-pane-toggle');
      if (printBtn && printBtn.parentElement) {
        printBtn.parentElement.insertBefore(editBtn, printBtn);
      } else if (toggle && toggle.parentElement) {
        toggle.parentElement.insertBefore(editBtn, toggle);
      } else {
        toolbar.appendChild(editBtn);
      }
    }
  }

  if (!docEditBar) {
    const bar = document.createElement('div');
    bar.className = 'doc-edit-bar';
    bar.id = 'docEditBar';
    bar.innerHTML = `
      <span class="doc-edit-bar-label"><i class="fa-solid fa-pen-to-square me-1"></i>แก้ไขเอกสาร</span>
      <span class="doc-edit-bar-sep"></span>
      <button type="button" data-format="bold" title="ตัวหนา"><b>B</b></button>
      <button type="button" data-format="italic" title="ตัวเอียง"><i>I</i></button>
      <button type="button" data-format="underline" title="ขีดเส้นใต้"><u>U</u></button>
      <span class="doc-edit-bar-sep"></span>
      <button type="button" data-format="justifyLeft" title="ชิดซ้าย"><i class="fa-solid fa-align-left"></i></button>
      <button type="button" data-format="justifyCenter" title="กึ่งกลาง"><i class="fa-solid fa-align-center"></i></button>
      <button type="button" data-format="justifyRight" title="ชิดขวา"><i class="fa-solid fa-align-right"></i></button>
      <span class="doc-edit-bar-sep"></span>
      <button type="button" data-format="undo" title="เลิกทำ"><i class="fa-solid fa-rotate-left"></i></button>
      <button type="button" data-format="redo" title="ทำซ้ำ"><i class="fa-solid fa-rotate-right"></i></button>
      <span class="doc-edit-bar-sep"></span>
      <button type="button" class="btn btn-sm btn-doc-edit-cancel" id="btnCancelDocEdit">ยกเลิก</button>
      <button type="button" class="btn btn-sm btn-gold" id="btnSaveDocEdit" style="width:auto;padding:0 .6rem">บันทึกการแก้ไข</button>
    `;
    const host = docPaperWrap.parentElement;
    if (host) host.insertBefore(bar, docPaperWrap);
    docEditBar = bar;
  }

  if (mayEdit) {
    editBtn.classList.remove('d-none');
  } else {
    editBtn.classList.add('d-none');
  }

  function setDocEditMode(on) {
    docPaperWrap = document.getElementById(stageId);
    if (!docPaperWrap) return;
    docPaperWrap.querySelectorAll('.doc-paper, .a4-paper, .a4-page').forEach(p => {
      if (on) p.setAttribute('contenteditable', 'true');
      else p.removeAttribute('contenteditable');
    });
    // Task 322: จำเอกสารตอนเริ่มแก้ไว้ให้ปุ่ม "ยกเลิก" คืนค่า
    if (docEditBar) docEditBar._snapshot = on ? docPaperWrap.innerHTML : null;
    editBtn.classList.toggle('active', on);
    editBtn.innerHTML = on
      ? '<i class="fa-solid fa-check me-1"></i><span>กำลังแก้ไข</span>'
      : '<i class="fa-solid fa-pen-to-square me-1"></i><span>แก้ไขเอกสาร</span>';
    if (docEditBar) docEditBar.classList.toggle('show', on);
  }

  editBtn.onclick = () => {
    const on = !editBtn.classList.contains('active');
    setDocEditMode(on);
  };

  if (docEditBar) {
    mountDocEditFontSize(docEditBar, () => document.getElementById(stageId));
    docEditBar.onclick = e => {
      const btn = e.target.closest('[data-format]');
      if (btn) {
        document.execCommand(btn.dataset.format);
        docPaperWrap.querySelector('.doc-paper, .a4-paper, .a4-page')?.focus();
      }
    };
  }

  const saveBtn = document.getElementById('btnSaveDocEdit') || (docEditBar && docEditBar.querySelector('#btnSaveDocEdit'));

  /* Task 322: ปุ่ม "ยกเลิก" — ทิ้งการแก้ไขที่ยังไม่บันทึก คืนเอกสารตอนกดแก้ไข แล้วออกจากโหมดแก้ไข
     (แก้ไปแล้วถามยืนยันก่อน, ยังไม่ได้แก้ออกเลย) — ใส่ให้ทั้งแถบที่สร้างโดย JS และแถบ static ของหน้า */
  if (docEditBar) {
    let cancelBtn = docEditBar.querySelector('#btnCancelDocEdit');
    if (!cancelBtn) {
      cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn btn-sm btn-doc-edit-cancel';
      cancelBtn.id = 'btnCancelDocEdit';
      cancelBtn.textContent = 'ยกเลิก';
      if (saveBtn && docEditBar.contains(saveBtn)) docEditBar.insertBefore(cancelBtn, saveBtn);
      else docEditBar.appendChild(cancelBtn);
    }
    if (!document.getElementById('docEditCancelStyle')) {
      const st = document.createElement('style');
      st.id = 'docEditCancelStyle';
      st.textContent = `.doc-edit-bar{width:max-content;max-width:calc(100% - 1rem);flex-wrap:wrap}
.doc-edit-bar>*{flex:0 0 auto}
.doc-edit-bar .btn-doc-edit-cancel{width:auto;padding:0 .6rem;background:#fff;color:#082b50;border:1px solid #9aabba}
.doc-edit-bar .btn-doc-edit-cancel:hover{background:#edf2f6}
.doc-edit-bar .btn-doc-edit-cancel:focus-visible{outline:2px solid #caa631;outline-offset:1px}
body:has(.ws-doc-pane.fullscreen-mode) .swal2-container{z-index:2100}
@media (max-width:900px){.doc-edit-bar{flex-wrap:wrap;width:auto;max-width:none;left:.25rem;right:.25rem;transform:none}}`;
      document.head.appendChild(st);
    }
    cancelBtn.onclick = async () => {
      const snap = docEditBar._snapshot;
      const changed = snap != null && docPaperWrap && docPaperWrap.innerHTML !== snap;
      if (changed) {
        const res = await confirmAction({
          title: 'ยกเลิกการแก้ไขเอกสาร?',
          html: 'การแก้ไขที่ยังไม่บันทึกจะหายไป และเอกสารจะกลับเป็นแบบก่อนกดแก้ไข',
          icon: 'warning',
          confirmText: 'ยกเลิกการแก้ไข',
          cancelText: 'กลับไปแก้ต่อ',
          danger: true
        });
        if (!res || !res.isConfirmed) return;
        docPaperWrap.innerHTML = snap;
      }
      setDocEditMode(false);
      updateDocPaginationUI(stageId);
    };
  }

  if (saveBtn) {
    saveBtn.onclick = () => {
      setDocEditMode(false);
      if (typeof onSave === 'function') {
        onSave(docPaperWrap.innerHTML);
      }
      toastOk('บันทึกการแก้ไขเอกสารเรียบร้อย');
    };
  }

  return {
    setDocEditMode,
    setMayEdit: (allowed) => {
      editBtn.classList.toggle('d-none', !allowed);
    }
  };
}

/* ---------- Master Declarative Component: ws-doc-toolbar ---------- */
function renderDocToolbar(opts) {
  if (typeof document === 'undefined') return null;
  opts = opts || {};

  let targetEl = typeof opts.target === 'string' ? document.querySelector(opts.target) : opts.target;
  const docWorkspace = opts.workspace ? (typeof opts.workspace === 'string' ? document.querySelector(opts.workspace) : opts.workspace) : document.getElementById('docWorkspace');
  const stageId = opts.stageId || 'docPaper';
  const stageEl = document.getElementById(stageId);
  const paneEl = stageEl ? (stageEl.closest('.ws-doc-pane') || stageEl.parentElement) : document.querySelector('.ws-doc-pane');

  if (!targetEl) {
    if (paneEl) {
      targetEl = paneEl.querySelector('.ws-doc-toolbar');
      if (!targetEl) {
        targetEl = document.createElement('div');
        targetEl.className = 'ws-doc-toolbar';
        if (stageEl) {
          paneEl.insertBefore(targetEl, stageEl);
        } else {
          paneEl.appendChild(targetEl);
        }
      }
    } else {
      targetEl = document.querySelector('.ws-doc-toolbar');
    }
  }
  if (!targetEl) return null;

  // Build Left Content (Title/Badge or Tabs or Jump Select)
  let leftHtml = '';
  if (Array.isArray(opts.tabs) && opts.tabs.length > 0) {
    leftHtml = `<div class="ws-doc-tabs">` + opts.tabs.map(t => {
      const activeCls = t.active ? ' active' : '';
      const iconHtml = t.icon ? `<i class="${t.icon} me-1"></i>` : '';
      const countHtml = t.count !== undefined ? `<span class="badge bg-secondary ms-1">${t.count}</span>` : '';
      return `<button type="button" class="ws-doc-tab${activeCls}" data-tab-id="${t.id}" ${t.disabled ? 'disabled' : ''}>${iconHtml}${t.label}${countHtml}</button>`;
    }).join('') + `</div>`;
  } else if (opts.title) {
    const iconHtml = opts.icon ? `<i class="${opts.icon}"></i> ` : '<i class="fa-solid fa-file-word"></i> ';
    const badgeHtml = opts.badge ? `<span class="badge-tpl">${opts.badge}</span>` : '';
    leftHtml = `<span class="name">${iconHtml}${opts.title} ${badgeHtml}</span>`;
  }

  if (opts.subTabs && Array.isArray(opts.subTabs.items) && opts.subTabs.items.length > 0) {
    const subLabel = opts.subTabs.label ? `<span class="sub-tab-label small text-muted me-1">${opts.subTabs.label}</span>` : '';
    leftHtml += `<div class="ws-doc-subtabs ms-2 d-inline-flex align-items-center gap-1">${subLabel}` + opts.subTabs.items.map(st => {
      const actCls = st.active ? ' active' : '';
      return `<button type="button" class="btn btn-xs btn-outline-secondary subtab-btn${actCls}" data-subtab-id="${st.id}">${st.label}</button>`;
    }).join('') + `</div>`;
  }

  if (opts.jump && Array.isArray(opts.jump.options)) {
    const jumpLabel = opts.jump.label ? `<span>${opts.jump.label}</span>` : '<span>ข้ามไปที่</span>';
    leftHtml += `<div class="ws-doc-jump ms-auto me-2">${jumpLabel}<select class="form-select form-select-sm">` + opts.jump.options.map(opt => {
      const sel = opt.selected ? ' selected' : '';
      return `<option value="${opt.value}"${sel}>${opt.label}</option>`;
    }).join('') + `</select></div>`;
  }

  // Center Content: Pagination & View Mode
  let centerHtml = '';
  if (opts.pagination !== false) {
    centerHtml = `
      <div class="doc-toolbar-center">
        <div class="btn-group btn-group-sm" role="group">
          <button type="button" class="btn btn-xs btn-primary btn-toolbar-nav" id="btnModeSingle" title="โหมดดูทีละหน้า (เร็ว ลื่น)">
            <i class="fa-solid fa-file me-1"></i>ดูทีละหน้า
          </button>
          <button type="button" class="btn btn-xs btn-outline-light btn-toolbar-nav" id="btnModeContinuous" title="โหมดดูทุกหน้าเรียงกัน">
            <i class="fa-solid fa-file-lines me-1"></i>ดูทุกหน้าต่อเนื่อง
          </button>
        </div>
        <div class="toolbar-divider"></div>
        <div class="btn-group btn-group-sm" role="group">
          <button type="button" class="btn btn-xs btn-secondary btn-toolbar-nav" id="btnFirstPage" title="หน้าแรกสุด (หน้า 1)"><i class="fa-solid fa-backward-step"></i></button>
          <button type="button" class="btn btn-xs btn-secondary btn-toolbar-nav" id="btnPrevPage" title="หน้าก่อนหน้า"><i class="fa-solid fa-chevron-left"></i></button>
        </div>
        <div class="d-flex align-items-center gap-1">
          <span class="small opacity-75">หน้า</span>
          <input type="number" class="page-input-num" id="pageNumberInput" min="1" value="1">
          <span class="small opacity-75" id="totalPagesText">/ 1 หน้า</span>
        </div>
        <div class="btn-group btn-group-sm" role="group">
          <button type="button" class="btn btn-xs btn-secondary btn-toolbar-nav" id="btnNextPage" title="หน้าถัดไป"><i class="fa-solid fa-chevron-right"></i></button>
          <button type="button" class="btn btn-xs btn-secondary btn-toolbar-nav" id="btnLastPage" title="หน้าสุดท้าย"><i class="fa-solid fa-forward-step"></i></button>
        </div>
      </div>`;
  }

  // Right Actions: Edit, Zoom, Print, Docx, Fullscreen, Collapse
  const showEdit = opts.editable !== false;
  const showPdf = opts.exportPdf !== false && opts.printable !== false;
  const showDocx = opts.exportDocx !== false;
  const showFullscreen = opts.fullscreen !== false && (!!paneEl || !!docWorkspace);
  const showCollapse = opts.collapsible !== false && (!!docWorkspace || !!paneEl);

  let rightHtml = '<div class="doc-toolbar-right">';
  if (showEdit) {
    rightHtml += `<button type="button" class="btn btn-sm btn-light btn-doc-edit" id="btnDocEdit" title="แก้ไขเนื้อหาเอกสาร (Rich Text)"><i class="fa-solid fa-pen-to-square me-1"></i><span>แก้ไข</span></button>`;
  }
  if (opts.pagination !== false) {
    rightHtml += `
      <div class="zoom-stepper-box">
        <button type="button" class="btn btn-link btn-xs p-1 text-decoration-none" id="btnZoomOut" title="ย่อขนาด"><i class="fa-solid fa-magnifying-glass-minus"></i></button>
        <span class="zoom-level-text" id="zoomLevelText">75%</span>
        <button type="button" class="btn btn-link btn-xs p-1 text-decoration-none" id="btnZoomIn" title="ขยายขนาด"><i class="fa-solid fa-magnifying-glass-plus"></i></button>
      </div>`;
  }
  if (showPdf) {
    rightHtml += `<button type="button" class="btn btn-sm btn-light" id="btnDocPdf" title="ดาวน์โหลดไฟล์ PDF / สั่งพิมพ์"><i class="fa-solid fa-print me-1"></i>พิมพ์/PDF</button>`;
  }
  if (showDocx) {
    rightHtml += `<button type="button" class="btn btn-sm btn-light" id="btnDocx" title="ดาวน์โหลดไฟล์ Microsoft Word (.docx)"><i class="fa-solid fa-download me-1"></i>.docx</button>`;
  }
  if (showFullscreen) {
    rightHtml += `<button type="button" class="btn btn-sm btn-light border" id="btnDocFullscreen" title="ขยายเต็มจอ"><i class="fa-solid fa-expand"></i></button>`;
  }
  if (showCollapse) {
    rightHtml += `<button type="button" class="ws-doc-pane-toggle" id="btnPaneCollapse" title="ย่อแผงเอกสาร"><i class="fa-solid fa-angles-right"></i></button>`;
  }
  rightHtml += '</div>';

  targetEl.innerHTML = `<div class="doc-toolbar-left">${leftHtml}</div>` + centerHtml + rightHtml;

  // Clean up any redundant standalone pagination bars in pane
  if (paneEl) {
    paneEl.querySelectorAll('#docPaginationBar, .pagination-toolbar-symmetric').forEach(b => b.remove());
  }

  // Rail button if workspace collapsed
  if (paneEl && showCollapse) {
    let railBtn = paneEl.querySelector('.ws-doc-pane-rail');
    if (!railBtn) {
      railBtn = document.createElement('button');
      railBtn.type = 'button';
      railBtn.className = 'ws-doc-pane-rail';
      railBtn.id = 'btnPaneExpand';
      railBtn.title = 'ขยายแผงเอกสาร';
      railBtn.innerHTML = '<i class="fa-solid fa-angles-left"></i><span>เอกสาร</span>';
      paneEl.insertBefore(railBtn, targetEl);
    }
  }

  // Bind Tab clicks
  if (Array.isArray(opts.tabs)) {
    targetEl.querySelectorAll('.ws-doc-tab').forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        targetEl.querySelectorAll('.ws-doc-tab').forEach(b => b.classList.remove('active'));
        tabBtn.classList.add('active');
        if (typeof opts.onTabChange === 'function') {
          opts.onTabChange(tabBtn.dataset.tabId);
        }
      });
    });
  }

  // Bind Subtab clicks
  if (opts.subTabs) {
    targetEl.querySelectorAll('.subtab-btn').forEach(subBtn => {
      subBtn.addEventListener('click', () => {
        targetEl.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));
        subBtn.classList.add('active');
        if (typeof opts.subTabs.onSubTabChange === 'function') {
          opts.subTabs.onSubTabChange(subBtn.dataset.subtabId);
        }
      });
    });
  }

  // Bind Jump select
  if (opts.jump) {
    const jumpSelect = targetEl.querySelector('.ws-doc-jump select');
    if (jumpSelect) {
      jumpSelect.addEventListener('change', (e) => {
        if (typeof opts.jump.onChange === 'function') {
          opts.jump.onChange(e.target.value);
        }
      });
    }
  }

  // Bind Unified Print / PDF Preview
  const pdfBtn = targetEl.querySelector('#btnDocPdf');
  if (pdfBtn && showPdf) {
    pdfBtn.addEventListener('click', () => {
      if (typeof opts.onPrint === 'function') {
        opts.onPrint();
      } else {
        window.print();
      }
    });
  }

  // Bind Docx Export
  const docxBtn = targetEl.querySelector('#btnDocx');
  if (docxBtn && opts.exportDocx) {
    docxBtn.addEventListener('click', async () => {
      if (typeof opts.exportDocx === 'object' && typeof opts.exportDocx.onExport === 'function') {
        opts.exportDocx.onExport(stageEl);
      } else if (typeof opts.onExportDocx === 'function') {
        opts.onExportDocx(stageEl);
      } else {
        const fn = typeof opts.exportDocx === 'object' && opts.exportDocx.filename
          ? (typeof opts.exportDocx.filename === 'function' ? opts.exportDocx.filename() : opts.exportDocx.filename)
          : `${(opts.title || 'document').replace(/\s+/g, '_')}.docx`;
        exportDocToDocx(stageEl || document.body, fn);
      }
    });
  }

  // Bind Pane Collapsible with Persistence
  if (showCollapse && docWorkspace) {
    const PANE_KEY = opts.paneKey || 'ecmis-docpane-collapsed';
    const setPaneCollapsed = (collapsed) => {
      docWorkspace.classList.toggle('pane-collapsed', collapsed);
      try { localStorage.setItem(PANE_KEY, collapsed ? '1' : '0'); } catch(e) {}
    };

    try {
      if (localStorage.getItem(PANE_KEY) === '1') setPaneCollapsed(true);
    } catch(e) {}

    const colBtn = targetEl.querySelector('#btnPaneCollapse');
    if (colBtn) colBtn.addEventListener('click', () => setPaneCollapsed(true));

    const expBtn = paneEl ? paneEl.querySelector('#btnPaneExpand') : null;
    if (expBtn) expBtn.addEventListener('click', () => setPaneCollapsed(false));
  }

  // Initialize Doc Pagination & Zoom
  let paginationInstance = null;
  if (opts.pagination !== false) {
    paginationInstance = initDocPagination({ stageId: stageId, defaultZoom: 0.75 });
  }

  // Bind Fullscreen
  let fullscreenInstance = null;
  if (showFullscreen && paneEl) {
    fullscreenInstance = initDocFullscreen({
      paneEl: paneEl,
      btnEl: targetEl.querySelector('#btnDocFullscreen'),
      onToggle: (full) => {
        if (typeof opts.onFullscreenToggle === 'function') opts.onFullscreenToggle(full);
        if (paginationInstance && typeof paginationInstance.applyZoom === 'function') {
          paginationInstance.applyZoom();
        }
      }
    });
  }

  // Initialize Doc Editor
  let editorInstance = null;
  if (showEdit && stageEl) {
    editorInstance = initDocEditor({
      stageId: stageId,
      mayEdit: opts.mayEdit !== undefined ? opts.mayEdit : true,
      onSave: opts.onSaveEdit
    });
  }

  return {
    element: targetEl,
    editor: editorInstance,
    pagination: paginationInstance,
    fullscreen: fullscreenInstance
  };
}

/* ---------- Global Pagination Engine for Doc Previews ---------- */
const globalPaginationMap = new Map();

function updateDocPaginationUI(stageElOrId) {
  let id = 'docPaper';
  if (typeof stageElOrId === 'string') id = stageElOrId;
  else if (stageElOrId && stageElOrId.id) id = stageElOrId.id;

  const instance = globalPaginationMap.get(id) || globalPaginationMap.get('docPaper');
  if (instance) {
    instance.update();
  }
}

function initDocPagination(opts = {}) {
  const stageId = opts.stageId || 'docPaper';
  let docPaperEl = document.getElementById(stageId);
  if (!docPaperEl && typeof document !== 'undefined') return null;

  // Ensure scroll viewport wrapper separation
  if (docPaperEl && docPaperEl.classList.contains('ws-paper-stage') && !document.getElementById('docPaperStage')) {
    const parent = docPaperEl.parentElement;
    const stageWrapper = document.createElement('div');
    stageWrapper.className = 'ws-paper-stage';
    stageWrapper.id = 'docPaperStage';

    parent.insertBefore(stageWrapper, docPaperEl);
    docPaperEl.classList.remove('ws-paper-stage');
    stageWrapper.appendChild(docPaperEl);
  }

  let zoomLevel = opts.defaultZoom !== undefined ? opts.defaultZoom : 0.75;
  let viewMode = opts.defaultMode || 'SINGLE';
  let currentPage = 1;
  let totalPages = 1;

  function applyZoom() {
    const el = document.getElementById(stageId);
    if (!el) return;
    el.style.transform = `scale(${zoomLevel})`;
    el.style.transformOrigin = 'top center';

    const zoomText = document.getElementById('zoomLevelText');
    if (zoomText) zoomText.textContent = `${Math.round(zoomLevel * 100)}%`;

    const pages = el.querySelectorAll('.doc-paper, .a4-paper');
    if (pages.length > 0) {
      let baseHeight = 1123;
      if (viewMode === 'SINGLE') {
        const activeP = el.querySelector('.doc-paper.active-page, .a4-paper.active-page') || pages[0];
        baseHeight = activeP ? activeP.offsetHeight : 1123;
      } else {
        baseHeight = 0;
        pages.forEach(p => { baseHeight += p.offsetHeight + 18; });
      }

      // Exact pixel layout margin compensation
      const scaledHeight = Math.round(baseHeight * zoomLevel);
      const heightDelta = baseHeight - scaledHeight;
      el.style.marginBottom = `-${heightDelta}px`;

      const baseWidth = 794;
      const scaledWidth = Math.round(baseWidth * zoomLevel);
      const widthDelta = baseWidth - scaledWidth;
      el.style.marginLeft = `-${Math.round(widthDelta / 2)}px`;
      el.style.marginRight = `-${Math.round(widthDelta / 2)}px`;
    }
  }

  function updatePaginationUI(resetScroll) {
    const el = document.getElementById(stageId);
    if (!el) return;
    const pages = el.querySelectorAll('.doc-paper, .a4-paper');
    totalPages = Math.max(1, pages.length);
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const totalText = document.getElementById('totalPagesText');
    if (totalText) totalText.textContent = `/ ${totalPages} หน้า`;
    const pageInput = document.getElementById('pageNumberInput');
    if (pageInput) {
      pageInput.max = totalPages;
      pageInput.value = currentPage;
    }

    if (viewMode === 'SINGLE') {
      el.classList.remove('mode-continuous');
      el.classList.add('mode-single');
      pages.forEach((p, idx) => {
        if (idx + 1 === currentPage) p.classList.add('active-page');
        else p.classList.remove('active-page');
      });
    } else {
      el.classList.remove('mode-single');
      el.classList.add('mode-continuous');
      pages.forEach(p => p.classList.add('active-page'));
    }

    if (resetScroll) {
      const stage = document.getElementById('docPaperStage') || el.closest('.ws-paper-stage');
      if (stage) stage.scrollTop = 0;
    }

    applyZoom();
  }

  if (typeof $ !== 'undefined') {
    $(document).off('click.docPagination', '#btnModeSingle').on('click.docPagination', '#btnModeSingle', function () {
      viewMode = 'SINGLE';
      $('#btnModeSingle').addClass('btn-primary').removeClass('btn-outline-light');
      $('#btnModeContinuous').addClass('btn-outline-light').removeClass('btn-primary');
      updatePaginationUI(true);
    });

    $(document).off('click.docPagination', '#btnModeContinuous').on('click.docPagination', '#btnModeContinuous', function () {
      viewMode = 'CONTINUOUS';
      $('#btnModeContinuous').addClass('btn-primary').removeClass('btn-outline-light');
      $('#btnModeSingle').addClass('btn-outline-light').removeClass('btn-primary');
      updatePaginationUI(false);
    });

    $(document).off('click.docPagination', '#btnFirstPage').on('click.docPagination', '#btnFirstPage', function () {
      currentPage = 1;
      updatePaginationUI(true);
    });

    $(document).off('click.docPagination', '#btnPrevPage').on('click.docPagination', '#btnPrevPage', function () {
      if (currentPage > 1) {
        currentPage--;
        updatePaginationUI(true);
      }
    });

    $(document).off('click.docPagination', '#btnNextPage').on('click.docPagination', '#btnNextPage', function () {
      if (currentPage < totalPages) {
        currentPage++;
        updatePaginationUI(true);
      }
    });

    $(document).off('click.docPagination', '#btnLastPage').on('click.docPagination', '#btnLastPage', function () {
      currentPage = totalPages;
      updatePaginationUI(true);
    });

    $(document).off('change.docPagination', '#pageNumberInput').on('change.docPagination', '#pageNumberInput', function () {
      let val = parseInt($(this).val(), 10);
      if (isNaN(val) || val < 1) val = 1;
      if (val > totalPages) val = totalPages;
      currentPage = val;
      updatePaginationUI(true);
    });

    $(document).off('click.docPagination', '#btnZoomIn').on('click.docPagination', '#btnZoomIn', function () {
      zoomLevel = Math.min(1.3, Math.round((zoomLevel + 0.08) * 100) / 100);
      applyZoom();
    });

    $(document).off('click.docPagination', '#btnZoomOut').on('click.docPagination', '#btnZoomOut', function () {
      zoomLevel = Math.max(0.35, Math.round((zoomLevel - 0.08) * 100) / 100);
      applyZoom();
    });
  }

  const inst = {
    update: updatePaginationUI,
    applyZoom: applyZoom,
    setPage: (p) => { currentPage = p; updatePaginationUI(true); },
    setZoom: (z) => { zoomLevel = z; applyZoom(); }
  };
  globalPaginationMap.set(stageId, inst);

  setTimeout(() => {
    updatePaginationUI();
  }, 25);

  return inst;
}

/* ---------- Meeting-wide board roster with per-agenda conflict override ---------- */
function getLockedBoardAttendance(kase, board, opts) {
  if (typeof localStorage === 'undefined' || !kase || !Array.isArray(board)) return null;
  try {
    const meetings = JSON.parse(localStorage.getItem('ecmis.meetingBoardRosters.v1') || '{}') || {};
    const meetingRosters = Object.values(meetings);
    const rosterWithOverride = meetingRosters.find(roster => Object.values(roster.overrides || {}).some(override =>
      override && override.unlocked && Array.isArray(override.caseRefs) && override.caseRefs.includes(kase.id)));
    if (rosterWithOverride) {
      const override = Object.values(rosterWithOverride.overrides || {}).find(item =>
        item && item.unlocked && Array.isArray(item.caseRefs) && item.caseRefs.includes(kase.id));
      const attendance = {};
      board.forEach(member => {
        attendance[member.n] = override.present.includes(member.n)
          ? 'present'
          : (Array.isArray(rosterWithOverride.present) && rosterWithOverride.present.includes(member.n) ? 'recused' : 'duty');
      });
      return attendance;
    }
    const meetingRoster = meetingRosters.find(roster => roster && roster.locked && Array.isArray(roster.caseRefs) && roster.caseRefs.includes(kase.id));
    if (meetingRoster && Array.isArray(meetingRoster.present)) {
      const attendance = {};
      board.forEach(member => { attendance[member.n] = meetingRoster.present.includes(member.n) ? 'present' : 'duty'; });
      return attendance;
    }
    if (opts && opts.includeLegacy === false) return null;
    const legacy = JSON.parse(localStorage.getItem('ecmis.lockedBoardRoster') || 'null');
    if (!legacy || !legacy.locked || !Array.isArray(legacy.present)) return null;
    const attendance = {};
    board.forEach(member => { attendance[member.n] = legacy.present.includes(member.n) ? 'present' : 'duty'; });
    return attendance;
  } catch (e) { return null; }
}

async function getAgendaContextForCase(kase) {
  const registry = typeof window !== 'undefined' ? window.AgendaRegistry : null;
  if (!registry || !kase) return null;
  try { await registry.ready; } catch (e) { return null; }
  const payload = kase.junction?.payload || {};
  const sourceRefs = [kase.id, payload.caseNumber].filter(Boolean).map(String);
  const sourceDocType = String(payload.docType || kase.docType || '');
  const expectedCategory = sourceDocType === '644' ? 'finding' : sourceDocType === '213' ? 'preliminary' : '';
  const isJunctionCase = Boolean(kase.junction);
  const preferredItemId = kase.junction?.agenda?.trciId;
  const items = registry.ITEMS || [];
  const referencesCase = item => String(item.case_ref || '').split(',').map(ref => ref.trim()).some(ref => sourceRefs.includes(ref));
  const preferred = preferredItemId
    ? items.filter(item => String(item.trci_id) === String(preferredItemId) && referencesCase(item) && (!expectedCategory || item.category === expectedCategory))
    : [];
  const matches = (preferred.length ? preferred : items.filter(referencesCase))
    .filter(item => !isJunctionCase || !expectedCategory || item.category === expectedCategory);
  const contexts = matches.map(item => {
    const meeting = registry.meetingOf ? registry.meetingOf(item) : (registry.MEETINGS || []).find(row => row.trc_id === item.trc_id);
    return meeting ? {
      meetingId:meeting.trc_id, meetingNo:meeting.trc_name, meetingDate:meeting.trc_date,
      agendaNo:item.trci_number, agendaItemId:item.trci_id,
      agendaTitle:item.trci_topic || '',
      agendaDetails:item.trci_detail || item.trci_description || (item.remark && item.remark !== '-' ? item.remark : '') || ''
    } : null;
  }).filter(Boolean);
  contexts.sort((a, b) => {
    const aCategory = items.find(item => String(item.trci_id) === String(a.agendaItemId))?.category || '';
    const bCategory = items.find(item => String(item.trci_id) === String(b.agendaItemId))?.category || '';
    const aMatch = expectedCategory && aCategory === expectedCategory ? 1 : 0;
    const bMatch = expectedCategory && bCategory === expectedCategory ? 1 : 0;
    return bMatch - aMatch || String(b.meetingDate || '').localeCompare(String(a.meetingDate || '')) || Number(b.agendaItemId || 0) - Number(a.agendaItemId || 0);
  });
  return contexts[0] || null;
}

/* ---------- Master Component: Back Navigation Button ---------- */
function renderBackButton(opts) {
  if (typeof document === 'undefined') return null;
  opts = opts || {};

  const currentRole = (typeof currentRoleId === 'function' ? getRole(currentRoleId()) : null) || { id: 'board_sec' };
  let defaultHref = homeHref ? homeHref(currentRole.id) : 'inbox.html';
  let defaultLabel = 'กลับหน้ารายการ';

  // Context-aware defaults based on current page
  const path = (typeof location !== 'undefined' ? location.pathname : '').split('/').pop() || '';
  if (path.includes('resolution-72') || path.includes('board-resolution') || (path.includes('resolution') && !path.includes('inbox'))) {
    defaultHref = (currentRole.id === 'board_sec' || currentRole.id === 'affairs')
      ? resolvePage('resolution-inbox.html')
      : (homeHref ? homeHref(currentRole.id) : 'inbox.html');
    defaultLabel = (currentRole.id === 'board_sec' || currentRole.id === 'affairs')
      ? 'กลับรายการจัดทำมติ'
      : 'กลับหน้ารายการ';
  } else if (path.includes('ruling-report')) {
    defaultHref = (currentRole.id === 'board_sec' || currentRole.id === 'affairs')
      ? resolvePage('resolution-inbox.html')
      : (homeHref ? homeHref(currentRole.id) : 'inbox.html');
    defaultLabel = 'กลับรายการจัดทำมติ';
  } else if (path.includes('support-subcommittee') && !path.includes('inbox')) {
    defaultHref = resolvePage('support-subcommittee-inbox.html');
    defaultLabel = 'กลับรายการกลั่นกรอง';
  } else if (path.includes('agenda-meeting-docs') || path.includes('meeting-docs')) {
    const params = typeof URLSearchParams !== 'undefined' ? new URLSearchParams(location.search) : null;
    const meetId = params ? params.get('meet') : null;
    defaultHref = meetId ? resolvePage(`agenda-detail.html?meet=${encodeURIComponent(meetId)}`) : resolvePage('agenda-registry.html');
    defaultLabel = meetId ? 'กลับรายละเอียดวาระ' : 'กลับทะเบียนวาระการประชุม';
  } else if (path.includes('agenda-registry-detail') || path.includes('agenda-detail')) {
    defaultHref = resolvePage('agenda-registry.html');
    defaultLabel = 'กลับทะเบียนวาระการประชุม';
  } else if (path.includes('chairman-agenda') || path.includes('chairman')) {
    defaultHref = resolvePage('inbox.html');
    defaultLabel = 'กลับรายการพิจารณา/สั่งการ';
  } else if (path.includes('approval-review') || path.includes('review') || path.includes('subcommittee-screening') || path.includes('screening') || path.includes('urgent-agenda') || path.includes('order-m24') || path.includes('order')) {
    defaultHref = homeHref ? homeHref(currentRole.id) : 'inbox.html';
    defaultLabel = 'กลับหน้ารายการ';
  }

  const href = opts.href || opts.fallback || defaultHref;
  const label = opts.label || defaultLabel;
  const icon = opts.icon || 'fa-solid fa-arrow-left me-1';
  const cls = opts.className || 'text-decoration-none small d-block mb-1 btn-back-nav';
  const inlineStyle = opts.style !== undefined ? opts.style : 'color:var(--ecmis-muted)';

  // Target element (find in page-head or container)
  let targetContainer = typeof opts.target === 'string' ? document.querySelector(opts.target) : opts.target;
  if (!targetContainer) {
    const pageHead = document.querySelector('.page-head');
    if (pageHead) {
      // Remove any legacy duplicate manual back links
      pageHead.querySelectorAll('#backLink, #btnBackToInbox, a.back-link, a.btn-outline-secondary[href*="agenda-registry"], a[href="inbox.html"].small').forEach(el => {
        if (!el.classList.contains('btn-back-nav')) el.remove();
      });

      targetContainer = pageHead.querySelector('div:first-child');
      /* หน้ารายละเอียดสำนวน (มี #stBadge) แสดงหัวหน้าเป็นการ์ดหัวเรื่องแบบ ws-case-head ของ ก4/ก5 —
         ปุ่มกลับอยู่นอกการ์ด เหนือการ์ด (Task 180) */
      if (pageHead.querySelector('#stBadge')) {
        let row = pageHead.previousElementSibling;
        if (!row || !row.classList.contains('a7-back-row')) {
          row = document.createElement('div');
          row.className = 'a7-back-row';
          pageHead.parentNode.insertBefore(row, pageHead);
        }
        targetContainer = row;
      }
      if (targetContainer) {
        // Ensure parent div is not forcing horizontal flex layout on h1
        targetContainer.classList.remove('d-flex', 'align-items-center');
      }
    }
  }

  if (!targetContainer) return null;

  // Clean up any legacy wrap
  targetContainer.querySelectorAll('.btn-back-nav-wrap').forEach(w => w.remove());

  // Check if back button already exists in targetContainer
  let btn = targetContainer.querySelector('.btn-back-nav');
  if (!btn) {
    btn = document.createElement('a');
    btn.className = cls;
    btn.id = opts.id || 'btnBackNav';
    if (inlineStyle) btn.setAttribute('style', inlineStyle);
    targetContainer.insertBefore(btn, targetContainer.firstChild);
  } else {
    btn.className = cls;
    if (inlineStyle) btn.setAttribute('style', inlineStyle);
  }

  btn.href = href;
  btn.innerHTML = `<i class="${icon}"></i><span>${label}</span>`;
  btn.title = label;

  // Add click handler to prefer history.back() when referrer is internal and different page
  btn.addEventListener('click', (e) => {
    if (opts.useHistory !== false && typeof document !== 'undefined' && document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        const curUrl = new URL(location.href);
        if (refUrl.origin === curUrl.origin && refUrl.pathname !== curUrl.pathname) {
          e.preventDefault();
          history.back();
        }
      } catch (err) {}
    }
  });

  return btn;
}

// Merge cached live cases on startup if available
if (typeof localStorage !== 'undefined') {
    try {
      const cached = JSON.parse(localStorage.getItem('ecmis_live_cases') || '[]');
      if (Array.isArray(cached)) {
        cached.forEach(c => {
          if (c && c.id && !CASES.find(x => x.id === c.id)) {
            CASES.push(c);
          }
        });
      }
    } catch (e) {}
  }

  /* ===================== เอกสารแนบเพิ่มเติม (Word / Excel / PDF) =====================
     การ์ด "เอกสารแนบเพิ่มเติม" ใส่ให้ทุกหน้า preview เอกสารระดับสำนวนอัตโนมัติ (ต่อจากการ์ดสรุปสำนวนในคอลัมน์ซ้าย)
     - ผู้ที่ดำเนินการได้ในขั้นนั้น (ECMIS.canAct) อัปโหลดได้; คนอื่นเห็นเฉพาะรายการ
     - ลบ (soft-delete is_deleted=true) ได้เฉพาะไฟล์ที่บทบาทตัวเองอัปโหลดและยังอยู่ในขั้น (สถานะ) เดียวกัน
     - เก็บไฟล์ใน Storage bucket "case-documents" + metadata ใน tbl_res_attachment (ผูก tcc_id)
       path = <tcc_id>/<รหัสสถานะ>/<ts>_<สุ่ม>.<นามสกุล> (ASCII ล้วน — ชื่อไทยเก็บใน trat_filename; รหัสสถานะใน path = ขั้นที่อัป)
     หน้าระดับ "การประชุม" (meeting-docs ฯลฯ) ยังไม่ผูก — ตาราง/คอลัมน์ผูกสำนวนเท่านั้น */
  const ATTACH_EXTS = ['doc', 'docx', 'xls', 'xlsx', 'pdf'];
  const ATTACH_MAX_BYTES = 10 * 1024 * 1024;
  /* ปุ่มลบไฟล์แนบ (soft-delete): ต้องมี RLS policy UPDATE บน tbl_res_attachment — ถ้ายังไม่มี anon key PATCH ได้ 200/[]
     ไม่เปลี่ยนแถว ปุ่มจะแจ้งว่าฐานข้อมูลยังไม่เปิดสิทธิ์ลบ (SQL ใน docs/memory/plans/2026-10-01-attachments-upload.md) */
  const ATTACH_DELETE_ENABLED = true;
  const ATTACH_DELETE_BLOCKED_MSG = 'ลบไม่สำเร็จ — ฐานข้อมูลยังไม่เปิดสิทธิ์ลบไฟล์แนบ (รอผู้ดูแลระบบเพิ่มสิทธิ์)';
  const ATTACH_SKIP_PAGES = ['meeting-docs.html', 'agenda-meeting-docs.html', 'board-detail.html', 'meeting-report.html'];

  function attachExt(name) { const m = /\.([A-Za-z0-9]+)$/.exec(name || ''); return m ? m[1].toLowerCase() : ''; }
  function attachStageOf(path) {
    const parts = String(path || '').split('/');
    return parts.length >= 3 && /^[0-9]{3}$/.test(parts[1]) ? parts[1] : null;
  }

  /* ---------- หน้าตาการ์ด (ใช้ทุกหน้า ตั้งแต่ 2026-10-01 — ผู้ใช้ยืนยันหลังทดลองที่ affairs-case-detail/chairman-agenda) ----------
     ตามภาพอ้างอิงของผู้ใช้ (2026-10-01): ① กล่องลากวางแนวนอน ② บรรทัดชนิดไฟล์ที่รับ ③ ปุ่ม "อัปโหลด" ทางขวา
     ④ แถบสรุป "อัปโหลดแล้ว x จาก y ไฟล์" พับ/ขยายได้ ⑤ แถวไฟล์ที่กำลังอัป: ชื่อ+ขนาด, % + ✓, แถบความคืบหน้าเต็มความกว้าง
        (น้ำเงิน = กำลังอัป, เขียว = เสร็จ, แดง = ไม่สำเร็จ) และ × ยกเลิก/ซ่อนแถว
     ใต้ลงมาเป็นรายการ "เอกสารแนบของสำนวน" ที่อัปแล้ว — มีแค่ปุ่มลบ (ไฟล์ที่บทบาทตัวเองอัปในขั้นเดียวกัน) ไม่มีดู/ดาวน์โหลดในการ์ด (ผู้ใช้เลือก 2026-10-01)
     อัปโหลดผ่าน XHR ตรงไป Storage REST เพราะ supabase-js ไม่มี progress event และยกเลิก (abort) ได้ */

  function attachBadge(ext) {
    if (ext === 'pdf') return '<span class="att-badge att-pdf">PDF</span>';
    if (ext === 'xls' || ext === 'xlsx') return '<span class="att-badge att-xls">X</span>';
    if (ext === 'doc' || ext === 'docx') return '<span class="att-badge att-doc">W</span>';
    return '<span class="att-badge">?</span>';
  }
  function attachSize(n) {
    if (!n) return '';
    return n >= 1024 * 1024 ? (n / 1024 / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  }
  function attachWhen(iso) {
    if (!iso) return '';
    const d = new Date(/Z|[+-]\d\d:?\d\d$/.test(iso) ? iso : iso + 'Z');
    if (isNaN(d)) return '';
    return d.toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  function uploadWithProgress(path, file, onProgress) {
    if (window.ECMISLocalDB && window.ECMISLocalDB.enabled) {
      const promise = window.ECMISLocalDB.client.storage.from('case-documents').upload(path, file)
        .then(({ error }) => { if (error) throw new Error(error.message); onProgress(100); });
      return { xhr: { abort() {} }, promise };
    }
    const xhr = new XMLHttpRequest();
    const promise = new Promise((resolve, reject) => {
      xhr.open('POST', `${DEFAULT_SUPABASE_URL}/storage/v1/object/case-documents/${path}`);
      xhr.setRequestHeader('Authorization', `Bearer ${DEFAULT_SUPABASE_KEY}`);
      xhr.setRequestHeader('apikey', DEFAULT_SUPABASE_KEY);
      xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
      xhr.setRequestHeader('x-upsert', 'false');
      xhr.upload.onprogress = e => { if (e.lengthComputable) onProgress(Math.round(e.loaded / e.total * 100)); };
      xhr.onload = () => (xhr.status >= 200 && xhr.status < 300) ? resolve() : reject(new Error(`HTTP ${xhr.status}: ${xhr.responseText}`));
      xhr.onerror = () => reject(new Error('network error'));
      xhr.onabort = () => reject(new Error('aborted'));
      xhr.send(file);
    });
    return { xhr, promise };
  }

  async function initAttachmentCard(opts) {
    const o = opts || {};
    const sb = o.sb || getSupabaseClient();
    const role = o.role || currentRole();
    if (!sb || !role || !o.mountAfter || !o.tccId) return null;
    const old = document.getElementById('attachExtraCard');
    if (old) old.remove();

    const card = document.createElement('div');
    card.className = 'ws-card mb-3 att-card';
    card.id = 'attachExtraCard';
    card.innerHTML = `<div class="card-header"><i class="fa-solid fa-paperclip"></i> เอกสารแนบเพิ่มเติม</div>
      <div class="card-body">
        <div class="att-drop d-none" id="attDrop">
          <input type="file" id="attInput" accept=".doc,.docx,.xls,.xlsx,.pdf" multiple hidden>
          <div class="att-drop-text">
            <div class="att-drop-title"><i class="fa-solid fa-file-arrow-up me-2"></i>ลากไฟล์มาวางที่นี่ หรือกดอัปโหลด</div>
            <div class="att-drop-hint">รองรับไฟล์: DOC, DOCX, XLS, XLSX, PDF (ไม่เกิน 10 MB ต่อไฟล์)</div>
          </div>
          <button type="button" class="att-upload-btn" id="attPick">อัปโหลด</button>
        </div>
        <div id="attLocked" class="att-locked d-none"><i class="fa-solid fa-lock me-1"></i>เฉพาะผู้ที่ดำเนินการในขั้นนี้เท่านั้นที่แนบเอกสารเพิ่มได้</div>

        <div class="att-queue d-none" id="attQueue">
          <button type="button" class="att-summary" id="attSummary" aria-expanded="true">
            <i class="fa-solid fa-chevron-down att-chev"></i>
            <span class="att-sum-icon" id="attSumIcon"></span>
            <span id="attSumText"></span>
          </button>
          <div class="att-queue-rows" id="attQueueRows"></div>
        </div>

        <div class="att-section-title">เอกสารแนบของสำนวน <span class="att-count" id="attCount"></span></div>
        <div id="attList" class="att-list"><div class="att-empty">กำลังโหลด...</div></div>
      </div>`;
    o.mountAfter.after(card);

    const drop = card.querySelector('#attDrop');
    const input = card.querySelector('#attInput');
    const queue = card.querySelector('#attQueue');
    const queueRows = card.querySelector('#attQueueRows');
    const summary = card.querySelector('#attSummary');
    const listEl = card.querySelector('#attList');
    let statusCode = o.statusCode || null;
    const session = []; /* { row, state:'up'|'done'|'fail', xhr } */

    async function refreshStatus() {
      try {
        const { data } = await sb.from('tbl_res_request').select('trr_status').eq('tcc_id', o.tccId).eq('is_deleted', false).maybeSingle();
        if (data && data.trr_status) statusCode = data.trr_status;
      } catch (e) { /* ใช้ค่าที่ส่งมา */ }
    }
    const canUpload = () => !!statusCode && canAct({ status: CODE_STATUS[statusCode] || statusCode }, role.id);

    /* นับรวมไฟล์สำเร็จที่ถูกซ่อนไปแล้วในรอบเดียวกันด้วย — ส่วนคิวจะหายทั้งหมดเมื่อไม่เหลือแถวบนจอ (สำเร็จหายเองหลัง ~1.5 วิ,
       ไม่สำเร็จค้างไว้จนกด ×) แล้วล้างรอบ (session) เริ่มนับใหม่ครั้งถัดไป */
    function renderSummary() {
      const live = session.filter(s => s.row.isConnected);
      queue.classList.toggle('d-none', !live.length);
      if (!live.length) { session.length = 0; return; }
      const done = session.filter(s => s.state === 'done').length;
      const busy = session.some(s => s.state === 'up');
      const failed = session.filter(s => s.state === 'fail' && s.row.isConnected).length;
      card.querySelector('#attSumIcon').innerHTML = busy
        ? '<i class="fa-solid fa-circle-notch fa-spin"></i>'
        : (failed ? '<i class="fa-solid fa-circle-exclamation att-ic-fail"></i>' : '<i class="fa-solid fa-circle-check att-ic-ok"></i>');
      card.querySelector('#attSumText').textContent = `อัปโหลดแล้ว ${done} จาก ${session.length} ไฟล์` + (failed ? ` (ไม่สำเร็จ ${failed})` : '');
    }
    function fadeOutRow(row) {
      setTimeout(() => {
        row.classList.add('is-leaving');
        setTimeout(() => { row.remove(); renderSummary(); }, 350);
      }, 1500);
    }
    summary.addEventListener('click', () => {
      const open = summary.getAttribute('aria-expanded') !== 'false';
      summary.setAttribute('aria-expanded', open ? 'false' : 'true');
      queueRows.classList.toggle('d-none', open);
    });

    async function render() {
      const { data, error } = await sb.from('tbl_res_attachment').select('*')
        .eq('tcc_id', o.tccId).eq('is_deleted', false).order('created_datetime', { ascending: false });
      if (error) { listEl.innerHTML = '<div class="att-empty">โหลดรายการเอกสารแนบไม่สำเร็จ</div>'; console.error(error); return; }
      const files = data || [];
      /* เคสด่วนมาแต่ต้นที่ยังไม่มีไฟล์จริง: เลขาธิการฯ เห็นแถวใบด่วนจำลอง "แนบมาจากต้นทาง" (เดโม — ย้ายมาจากการ์ดเดิมของ approval-review) */
      const mock = !!o.pinnedUrgent && !files.length;
      card.querySelector('#attCount').textContent = files.length ? files.length : (mock ? 1 : '');
      document.dispatchEvent(new CustomEvent('ecmis:attachments', { detail: { count: files.length, mock } }));
      const mockRow = mock ? `<div class="att-row att-row-pinned">
          ${attachBadge('pdf')}
          <div class="att-meta">
            <div class="att-name">ใบด่วน_${escapeHtml(String(o.caseId || '').replace('/', '-'))}.pdf <span class="att-size">312 KB</span></div>
            <div class="att-sub"><span class="att-pin">ใบด่วน · แนบมาจากต้นทาง</span></div>
          </div>
        </div>` : '';
      listEl.innerHTML = mock ? mockRow : files.length ? files.map(a => {
        const ext = attachExt(a.trat_filename);
        const stage = attachStageOf(a.trat_storage_path);
        const stageLabel = stage && STATUS[CODE_STATUS[stage]] ? STATUS[CODE_STATUS[stage]].label : '';
        const upRole = (getRole(a.trat_uploaded_by_role) || {}).title || a.trat_uploaded_by_role || '';
        const mine = ATTACH_DELETE_ENABLED && a.trat_uploaded_by_role === role.id && !!stage && stage === statusCode;
        return `<div class="att-row">
          ${attachBadge(ext)}
          <div class="att-meta">
            <div class="att-name" title="${escapeHtml(a.trat_filename)}">${escapeHtml(a.trat_filename)} <span class="att-size">${attachSize(a.trat_size_bytes)}</span></div>
            <div class="att-sub">${upRole ? escapeHtml(upRole) : ''}${a.created_datetime ? ' · ' + attachWhen(a.created_datetime) : ''}${stageLabel ? ' · ขั้น: ' + escapeHtml(stageLabel) : ''}</div>
          </div>
          ${mine ? `<div class="att-actions"><button type="button" class="att-btn att-btn-danger" data-del="${a.trat_id}" title="ลบไฟล์ที่ตัวเองอัปโหลด"><i class="fa-solid fa-trash"></i></button></div>` : ''}
        </div>`;
      }).join('') : '<div class="att-empty"><i class="fa-regular fa-folder-open me-1"></i>ยังไม่มีเอกสารแนบ</div>';
      const ok = canUpload();
      drop.classList.toggle('d-none', !ok);
      card.querySelector('#attLocked').classList.toggle('d-none', ok);
    }

    listEl.addEventListener('click', async ev => {
      const b = ev.target.closest('[data-del]');
      if (!b) return;
      const r = await confirmAction({ title: 'ลบเอกสารแนบ', html: '<p>ต้องการลบไฟล์นี้ใช่หรือไม่?</p>', confirmText: 'ลบไฟล์', danger: true });
      if (!r.isConfirmed) return;
      const { data, error } = await sb.from('tbl_res_attachment').update({ is_deleted: true }).eq('trat_id', b.dataset.del).select();
      if (error || !data || !data.length) { toastWarn(error ? 'ลบไฟล์ไม่สำเร็จ' : ATTACH_DELETE_BLOCKED_MSG); return; }
      toastOk('ลบเอกสารแนบแล้ว'); render();
    });

    /* × ในแถวคิว: กำลังอัป = ยกเลิก (abort) / เสร็จหรือไม่สำเร็จ = ซ่อนแถว */
    queueRows.addEventListener('click', ev => {
      const x = ev.target.closest('.att-q-close');
      if (!x) return;
      const s = session.find(it => it.row === x.closest('.att-q-row'));
      if (!s) return;
      if (s.state === 'up' && s.xhr) { s.xhr.abort(); return; }
      s.row.remove(); renderSummary();
    });

    function queueRow(f) {
      const row = document.createElement('div');
      row.className = 'att-q-row';
      row.innerHTML = `<div class="att-q-head">
          <i class="fa-solid fa-file att-q-file"></i>
          <span class="att-q-name" title="${escapeHtml(f.name)}">${escapeHtml(f.name)}</span>
          <span class="att-q-size">${attachSize(f.size)}</span>
          <span class="att-q-pct">0%</span>
        </div>
        <div class="att-q-bar"><div class="att-q-fill" style="width:0%"></div></div>
        <div class="att-q-msg"></div>
        <button type="button" class="att-q-close" title="ยกเลิก / ซ่อน"><i class="fa-solid fa-xmark"></i></button>`;
      queueRows.prepend(row);
      return row;
    }

    async function handleFiles(fileList) {
      const files = Array.from(fileList || []);
      if (!files.length) return;
      await refreshStatus();
      if (!canUpload()) { toastWarn('สำนวนเปลี่ยนขั้นแล้ว — ไม่สามารถแนบเอกสารในขั้นนี้ได้'); render(); return; }
      summary.setAttribute('aria-expanded', 'true'); queueRows.classList.remove('d-none');
      const jobs = files.map(f => ({ f, s: { row: queueRow(f), state: 'up', xhr: null } }));
      jobs.forEach(j => session.push(j.s));
      renderSummary();
      let okCount = 0;
      await Promise.all(jobs.map(async ({ f, s }) => {
        const ext = attachExt(f.name);
        const pct = s.row.querySelector('.att-q-pct');
        const fill = s.row.querySelector('.att-q-fill');
        const msg = s.row.querySelector('.att-q-msg');
        const fail = text => { s.state = 'fail'; s.row.classList.add('is-fail'); pct.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i>'; fill.style.width = '100%'; msg.textContent = text; renderSummary(); };
        if (!ATTACH_EXTS.includes(ext)) return fail('ไม่รองรับ — ใช้ได้เฉพาะ Word / Excel / PDF');
        if (!f.size) return fail('ไฟล์ว่างเปล่า');
        if (f.size > ATTACH_MAX_BYTES) return fail('ไฟล์ใหญ่เกิน 10 MB');
        try {
          const path = `${o.tccId}/${statusCode}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
          const up = uploadWithProgress(path, f, p => { fill.style.width = p + '%'; pct.textContent = p + '%'; });
          s.xhr = up.xhr;
          await up.promise;
          const { error: insErr } = await sb.from('tbl_res_attachment').insert({
            tcc_id: o.tccId, trr_id: o.trrId || null, trat_filename: f.name, trat_storage_path: path,
            trat_mime_type: f.type || null, trat_size_bytes: f.size, trat_uploaded_by_role: role.id
          });
          if (insErr) throw insErr;
          s.state = 'done'; s.row.classList.add('is-done');
          fill.style.width = '100%';
          pct.innerHTML = '100% <i class="fa-solid fa-circle-check"></i>';
          okCount++;
          renderSummary();
          fadeOutRow(s.row);
        } catch (err) {
          if (String(err && err.message) === 'aborted') return fail('ยกเลิกการอัปโหลดแล้ว');
          console.error('อัปโหลดเอกสารแนบไม่สำเร็จ:', err);
          fail('อัปโหลดไม่สำเร็จ ลองใหม่อีกครั้ง');
        }
      }));
      input.value = '';
      if (okCount) render();
    }

    card.querySelector('#attPick').addEventListener('click', () => input.click());
    input.addEventListener('change', () => handleFiles(input.files));
    ['dragenter', 'dragover'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('is-over'); }));
    ['dragleave', 'dragend', 'drop'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove('is-over'); }));
    drop.addEventListener('drop', e => handleFiles(e.dataTransfer && e.dataTransfer.files));

    attachRefresh = render;
    await refreshStatus();
    await render();
    return card;
  }
  let attachRefresh = null;
  function refreshAttachmentCard() { return attachRefresh ? attachRefresh() : null; }

  /* ใส่การ์ดให้ทุกหน้า preview เอกสารระดับสำนวนอัตโนมัติ: หน้ามี #docWorkspace + ?case=... */
  function autoMountAttachmentCard() {
    const page = (location.pathname.split('/').pop() || '').split('?')[0];
    if (ATTACH_SKIP_PAGES.includes(page)) return;
    const caseId = new URLSearchParams(location.search).get('case');
    if (!caseId) return;
    let tries = 0;
    const timer = setInterval(async () => {
      tries++;
      const ws = document.getElementById('docWorkspace');
      /* วางต่อจากการ์ด "สรุปสำนวน…" ถ้ามี (บางหน้าการ์ดแรกเป็นเส้นทางเสนอความเห็น) ไม่มีก็ต่อจากการ์ดแรก */
      const cards = ws ? Array.from(ws.querySelectorAll('.ws-card')) : [];
      const first = cards.find(c => { const h = c.querySelector('.card-header'); return h && /สรุปสำนวน/.test(h.textContent); }) || cards[0];
      if (!first) { if (tries > 40) clearInterval(timer); return; }
      clearInterval(timer);
      if (document.getElementById('attachExtraCard')) return;
      try {
        const kase = getCase(caseId);
        const sb = getSupabaseClient();
        let tccId = kase && kase.tcc_id, trrId = kase && kase.trr_id;
        if (!tccId && sb) {
          const { data } = await sb.from('tbl_cmp_case').select('tcc_id').eq('tcc_no', caseId).maybeSingle();
          tccId = data && data.tcc_id;
        }
        if (!tccId) return; /* สำนวนจำลองที่ไม่มีใน DB — ไม่มีที่เก็บไฟล์ */
        const pinnedUrgent = !!(kase && kase.urgent) && currentRoleId() === 'secgen' && ['approval-review.html', 'review.html'].includes(page);
        await initAttachmentCard({ sb, tccId, trrId, mountAfter: first, statusCode: kase && STATUS_CODE[kase.status], pinnedUrgent, caseId });
      } catch (e) { console.warn('แสดงการ์ดเอกสารแนบไม่สำเร็จ:', e); }
    }, 250);
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', autoMountAttachmentCard);
  }

  global.ECMIS = {
  caseFlowSteps, SHOW_DEPUTY_STEP, SHOW_SIGN_RULING_STEP, kpiCardHtml, setActiveKpi, resetCaseFlow, openResetCaseDialog, openSwitchLineDialog, isStaleAgendaLink,
  initAttachmentCard, refreshAttachmentCard,
  ROLES, STATUS, STATUS_CODE, CODE_STATUS, STATUS_STEP, FLOW_STEPS, MAIN_PROCESSES, mainProcessBarHtml, stageSummaryHtml, APPROVAL_CHAIN,
  buildChainOpinions, supabaseRowToCase, toBuddhistFakeIso, addDaysToDateStr, addYearsToDateStr,
  upcomingDeadlines, pageForCase,
  registryHref, CASES, RETURN_REASONS, RESOLUTIONS, resolutionOf, resolutionTypeCode, SOURCE_REF_TYPES, caseNoSubstitute, PAGE_PERMISSIONS, isUrgentAgendaCase, urgentAgendaMemoHtml, caseNoListHtml, caseRefText, applyLiveCase, toBuddhistIsoDate, initMeetingDateInput, hasNoCaseNumber, noteCaseRefSource, caseByRef, M38_STATUS, m38Reports, m38Get, m38VisibleFor, m38PendingCount, m38Act, m38FeedbackText, m38Reset, trackSave, goAfterSaves, fetchCasesByNos, isBoardResolvedCase, caseSearchText, isCaseReadOnlyFor, enforceCaseReadOnly,
  DOC_TYPES, SIGN_PHASE, secgenSlaLimit, FORWARD_TARGETS, forwardTarget, RESOLUTION_GROUPS_71, SELECTABLE_FORWARD_71, resolutionGroup71,

  RESOLUTIONS_72, resolution72, FLOW_STEPS_72, STATUS_STEP_72, FLOW_STEPS_73, STATUS_STEP_73,
  RESOLUTIONS_73, resolution73, GENERAL_73_OPINION_SUGGESTIONS, RESOLUTIONS_LEGAL_KKM, resolutionLegalKkm, isCase73, GENERAL_TYPES_73, generalType73,
  trackStatus72, bothTracksDone72, hasCriminalTrack72, hasDisciplineTrack72,
  OPINION_TYPES, chainDivergence, g1Triggers, M28, M28_ORDERS, m28Order, m28Pending,
  TRANSITIONS, canTransition, nextStates, transitionsBetween,
  SUB_OUTCOME_MAP, SUB_SCREENING_STATUS, subOutcomeOptions, mapSubOutcome,
  subScreeningStatus, slaEffectiveDays, slaIsOnHold, isScreeningLocked, pushCaseHistory,
  CASE_ADMIN_INTAKE, CASE_ADMIN_SCREEN_STATUSES, isCaseAdminQueue, caseAdminRouted,
  AFFAIRS_COMPLEXITY_STATUSES, isAffairsComplexityQueue,
  caseAdminIntakeStep, SUBCOMMITTEE_ACTIVE_STATUSES, subcommitteeActiveLoad, nextSubcommitteeTeam, CASE_ADMIN_LAW, caseAdminLaw, LAW_PACC, lawEntries, renderLawBox, renderSecgenReportDoc,
  BOARD_MIN_IN_OFFICE, boardQuorum,
  M24P1_MIN_PANEL, M24P1_STAFF_FREE, panelComposition,
  CONFIG, RETURN_SCOPES, MATERIAL_FIELDS, daysUntil,
  UPSTREAM_CHAIN, UPSTREAM_MOCK_SLA, upstreamMockChain, upstreamMockTitle, caseRouteChainHtml, PINNED_CASES, comparePinnedCases, isUpstreamRole, isUpstreamCase, isCase72, PAGE_FOR_72, pageForCase72, pageForCaseByStatus, homeHref, resolvePage, caseStepActorIds, caseStepInfo, isCaseStepActor,
  PAGE_PERMISSIONS, canAccessPage, inResFolder, assetUrl, getSupabaseClient, logRequestEvent, updateCaseStatus,
  PERM_DEFS, can, canEditMaster, canViewCase,
  thaiDate, thaiDayName, toThaiDigits, slaClass, slaLabel, effectiveSlaLimit, caseNo, getCase, requireCase, cacheLiveCases, getRole, roleIdForLogin, LOGIN_ALLOWED_ROLE_IDS,
  addBusinessDays, businessDaysBetween, resolutionSlaInfo, SUBCOMMITTEE_ROSTER, getLockedBoardAttendance, getAgendaContextForCase,
  currentRoleId, currentRole, setRole, inboxFor, canAct, canRecall,
  SUBCOMMITTEE_TEAMS, currentSubTeam, setSubTeam,
  SUPPORT_GROUPS, SUPPORT_GROUP_LABELS, currentSupportGroup, setSupportGroup,
  isAuthed, currentUsername, logout,
  renderShell, stepperHtml, statusBadge, typeBadge, slaBadge, slaUsedLimit, actionBar,
  markNotifRead, getReadNotifIds, formatNotifReadAt, loadNotifReadReceipts, handleNotifLinkClick,
  mergeField, removePreviewEllipses, escapeHtml, isBlankValue, dash, fakeTodayIso, daysUntilFakeIso, paginateDoc, paginateResolutionDoc, exportDocToDocx, exportDocToPdf, printDoc, confirmAction, toastOk, toastWarn, signDialog, sequentialSignDialog,

  ACT7_SECTIONS, ACT7_STATUSES, getAct7Status, act7Badge,
  ACT7_STATUSES_72, getAct7Status72,
  RESOLUTION_STAGES, resolutionStageLabel, resolutionStageBadge, computeResolutionStage,

  saveCases, toggleColorMode, toggleSidebarCollapse, changeFont, openCommandPalette, toggleVoiceRecognition,
  initSmartCombobox, initMultiSelectCombo, initRealTimeValidation, initVoiceInput, initSignaturePad,
  signaturePad: (window.ecmis && window.ecmis.signaturePad),
  initAutoSave, initCharCounterAndCopy,

  initAuditTrail, initChecklistGatekeeper, initBulkActions, initDragDropUpload,
  initDocPaneToggle, initDocFullscreen, initCardCollapse, initRichTextBox, initDocEditor, renderDocToolbar, renderBackButton,
  initDocPagination, updateDocPaginationUI,
  readDemoSession, applyDemoRoleParam, noteDemoRoleSwitch, inGuideFrame, demoReadOnly, demoHelper,

  getSuggestionsData, saveSuggestionsData, openSuggestionsModal, initWritingSuggestions
};

})(window);
/* ชุดที่ 2: ทำซ้ำหลังโหลดข้อมูลครบทุกแหล่ง */
try{ set2Normalize(); }catch(e){}
