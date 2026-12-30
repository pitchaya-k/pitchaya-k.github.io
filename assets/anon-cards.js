/* 18/12/2569 — ข้อมูลตัวอย่างและสถานะของกระบวนการ 3 พิจารณาบัตรสนเท่ห์ (Process Final 17/12 หน้า 03)
   เลน: คณะอนุกรรมการบัตรสนเท่ห์ ชุดที่ 1–2
   3.1 รับเรื่องและพิจารณาบัตรสนเท่ห์ → รับ ?
       รับ    → ส่งผลพิจารณากลับ ศรร. (สิ้นสุด — ศรร. รับผลบัตรสนเท่ห์ไปดำเนินการ)
       ไม่รับ → 3.2 จัดทำความเห็นเสนอประธานกรรมการ ป.ป.ท. เพื่อบรรจุวาระ → ไป 4 (4.1 ประธานฯ ลงนามบรรจุวาระ)
   ต้นแบบเก็บสถานะใน sessionStorage (ไม่มีตารางบัตรสนเท่ห์ใน Supabase ของต้นแบบ) */
(function (global) {
'use strict';

const KEY = 'ecmis_anon_cards_v1';
const TEAMS = ['ชุดที่ 1', 'ชุดที่ 2'];

const STATUS = {
  RECEIVED:     { label: 'รับจาก ศรร. — รอคณะอนุกรรมการบัตรสนเท่ห์รับเรื่องและพิจารณา', step: '3.1', cls: 'meet-pending' },
  PENDING_32:   { label: 'ไม่รับ — รอจัดทำความเห็นเสนอประธานกรรมการ ป.ป.ท.', step: '3.2', cls: 'meet-pending' },
  PENDING_41:   { label: 'รอประธานกรรมการ ป.ป.ท. ลงนามบรรจุวาระ', step: '4.1', cls: 'meet-review' },
  IN_AGENDA:    { label: 'อยู่ในวาระการประชุมคณะกรรมการ ป.ป.ท.', step: '4.2–5.1', cls: 'meet-review' },
  RETURNED_SRR: { label: 'รับ — ส่งผลพิจารณากลับ ศรร. แล้ว (สิ้นสุด)', step: 'สิ้นสุด', cls: 'meet-done' }
};

const SEED = [
  { id: 'ศรร.บส. 0187/2569', srrNo: 'ศรร. 2569/0187', receivedDate: '2569-11-18', channel: 'ไปรษณีย์ (ไม่ระบุชื่อผู้ร้อง)',
    subject: 'กล่าวหาเจ้าหน้าที่องค์การบริหารส่วนตำบลเรียกรับเงินในการออกใบอนุญาตก่อสร้างอาคาร',
    agency: 'องค์การบริหารส่วนตำบลหนองบัว จังหวัดขอนแก่น', team: '', meetingNo: '', meetingDate: '',
    status: 'RECEIVED', decision: '', note: '', opinion: '', history: [] },
  { id: 'ศรร.บส. 0192/2569', srrNo: 'ศรร. 2569/0192', receivedDate: '2569-11-20', channel: 'เว็บไซต์ (ไม่ระบุชื่อผู้ร้อง)',
    subject: 'กล่าวหาการจัดซื้อครุภัณฑ์การแพทย์ราคาสูงกว่าท้องตลาดของโรงพยาบาลชุมชน',
    agency: 'โรงพยาบาลชุมชนแห่งหนึ่ง จังหวัดนครราชสีมา', team: 'ชุดที่ 1', meetingNo: '12/2569', meetingDate: '2569-11-27',
    status: 'PENDING_32', decision: 'REJECT', note: 'ข้อกล่าวหามีพฤติการณ์ชัดเจน แต่ไม่รับไว้ดำเนินการในชั้นคณะอนุกรรมการ เห็นควรเสนอคณะกรรมการ ป.ป.ท. พิจารณา', opinion: '',
    history: [{ at: '2569-11-27', by: 'คณะอนุกรรมการบัตรสนเท่ห์ ชุดที่ 1', text: '3.1 พิจารณาแล้ว — ไม่รับ (ไป 3.2)' }] },
  { id: 'ศรร.บส. 0175/2569', srrNo: 'ศรร. 2569/0175', receivedDate: '2569-11-05', channel: 'โทรศัพท์สายด่วน 1206 (ไม่ระบุชื่อผู้ร้อง)',
    subject: 'กล่าวหาเจ้าหน้าที่เทศบาลตำบลเบิกจ่ายค่าล่วงเวลาเป็นเท็จ',
    agency: 'เทศบาลตำบลบ้านใหม่ จังหวัดพระนครศรีอยุธยา', team: 'ชุดที่ 2', meetingNo: '11/2569', meetingDate: '2569-11-13',
    status: 'PENDING_41', decision: 'REJECT', note: 'ไม่รับ — เสนอคณะกรรมการ ป.ป.ท. พิจารณา', opinion: 'เห็นควรเสนอคณะกรรมการ ป.ป.ท. พิจารณามอบหมายสำนักงาน ป.ป.ท. เขต ตรวจสอบข้อเท็จจริง',
    history: [{ at: '2569-11-13', by: 'คณะอนุกรรมการบัตรสนเท่ห์ ชุดที่ 2', text: '3.1 พิจารณาแล้ว — ไม่รับ (ไป 3.2)' },
              { at: '2569-11-14', by: 'คณะอนุกรรมการบัตรสนเท่ห์ ชุดที่ 2', text: '3.2 ลงนามความเห็นและเสนอประธานกรรมการ ป.ป.ท. บรรจุวาระ' }] },
  { id: 'ศรร.บส. 0168/2569', srrNo: 'ศรร. 2569/0168', receivedDate: '2569-10-28', channel: 'จดหมาย (ไม่ระบุชื่อผู้ร้อง)',
    subject: 'กล่าวหาครูโรงเรียนเรียกเก็บเงินค่าบำรุงการศึกษาโดยไม่ออกใบเสร็จ',
    agency: 'โรงเรียนมัธยมแห่งหนึ่ง จังหวัดลำปาง', team: 'ชุดที่ 1', meetingNo: '11/2569', meetingDate: '2569-11-06',
    status: 'RETURNED_SRR', decision: 'ACCEPT', note: 'รับ — ส่งผลพิจารณากลับ ศรร. เพื่อดำเนินการตามระบบเรื่องร้องเรียน', opinion: '',
    history: [{ at: '2569-11-06', by: 'คณะอนุกรรมการบัตรสนเท่ห์ ชุดที่ 1', text: '3.1 พิจารณาแล้ว — รับ · ส่งผลพิจารณากลับ ศรร. (สิ้นสุด)' }] }
];

function load() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ใช้ข้อมูลตั้งต้น */ }
  return JSON.parse(JSON.stringify(SEED));
}
function save(list) { try { sessionStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* ไม่บันทึก */ } }
function all() { return load(); }
function get(id) { return load().find(c => c.id === id) || null; }
function update(id, patch, historyText) {
  const list = load();
  const c = list.find(x => x.id === id);
  if (!c) return null;
  Object.assign(c, patch);
  if (historyText) c.history = (c.history || []).concat([{ at: new Date().toISOString().slice(0, 10), by: 'คณะอนุกรรมการบัตรสนเท่ห์ ' + (c.team || ''), text: historyText }]);
  save(list);
  return c;
}
function reset() { sessionStorage.removeItem(KEY); }

/* แถบขั้นตอนตามเส้นทางจริงของบัตร: รับ → สิ้นสุดที่ ศรร. / ไม่รับ → 3.2 → 4.1 → 5.1 → 5.5 → สิ้นสุด */
function steps(card) {
  if (card && card.decision === 'ACCEPT') {
    return [{ key: '31', label: '3.1 รับเรื่องและพิจารณา' }, { key: 'end', label: 'สิ้นสุด: ส่งผลพิจารณากลับ ศรร.' }];
  }
  return [
    { key: '31', label: '3.1 รับเรื่องและพิจารณา' },
    { key: '32', label: '3.2 จัดทำความเห็นเสนอประธานฯ' },
    { key: '41', label: '4.1 ประธานฯ ลงนามบรรจุวาระ' },
    { key: '51', label: '5.1 คณะกรรมการ ป.ป.ท. มีมติ' },
    { key: '55', label: '5.5 ส่งบันทึกแจ้งมติ ศรร.' },
    { key: 'end', label: 'สิ้นสุด: ส่งกลับ ศรร.' }
  ];
}
const STEP_OF = { RECEIVED: '31', PENDING_32: '32', PENDING_41: '41', IN_AGENDA: '51', RETURNED_SRR: 'end' };

global.ECMISAnon = { TEAMS, STATUS, STEP_OF, all, get, update, reset, steps };
})(window);
