/* ข้อมูลหลักที่ใช้เป็นตัวเลือกในหน้าจอ — ใช้ใน master-data.html (RES-044)
   ที่มา: เล่ม 4 V2.4 (30/12/2569) RES-044 และค่าเริ่มต้นของข้อมูลหลักในภาคผนวก ค / SQL V1.0.16
   ข้อมูลจำลองเก็บใน localStorage · ไม่มีการลบ มีแต่ปิดใช้งาน */
(function (g) {
  const KEY = 'a7_master_data_v1';
  const rows = (s) => s.map((r, i) => ({ code: r[0], name: r[1], group: r[2] || '', sort: i + 1, active: true, used: true }));
  const PRE = 'ไต่สวนเบื้องต้น', FND = 'ไต่สวนชี้มูล', OTH = 'เรื่องอื่น ๆ';
  const PL = 'มติไต่สวนเบื้องต้น', FD = 'มติไต่สวนชี้มูล', OT = 'มติอื่น ๆ';
  /* ประเภทมติ (tbl_res_resolution_type): ของระบบดูได้อย่างเดียว · ผู้ใช้เพิ่มได้เฉพาะกลุ่มมติอื่น ๆ ไม่มีรหัส */
  const RTYPES = [['PRELIM_ACCEPT', 'รับไว้ไต่สวน', PL], ['PRELIM_REJECT', 'ไม่รับไว้ไต่สวน', PL], ['PRELIM_MORE', 'ให้ไต่สวนเบื้องต้นเพิ่มเติม', PL], ['PRELIM_TO_NACC', 'ส่ง ป.ป.ช.', PL], ['PRELIM_FILE_CLOSED', 'เก็บสำนวน', PL], ['PRELIM_TO_AGENCY', 'ส่งหน่วยงานต้นสังกัด', PL],
    ['FINDING_GUILTY', 'วินิจฉัยชี้มูลความผิด (อาญา และ/หรือ วินัย)', FD], ['FINDING_NO_GROUND', 'ข้อกล่าวหาไม่มีมูล ข้อกล่าวหาเป็นอันตกไป', FD], ['FINDING_MORE', 'ให้ไต่สวนเพิ่มเติม', FD], ['FINDING_TO_NACC', 'ส่งเรื่องให้คณะกรรมการ ป.ป.ช.', FD], ['FINDING_TO_AGENCY', 'ส่งหน่วยงานต้นสังกัด', FD],
    ['OTHER_ANONYMOUS', 'มติบัตรสนเท่ห์', OT], ['OTHER_WITNESS_PROTECT', 'มติคุ้มครองพยาน', OT], ['OTHER_PROSECUTOR', 'มติความเห็นอัยการ', OT], ['OTHER_DISCLOSURE', 'คำขอเปิดเผยข้อมูล', OT], ['OTHER_ADMIN_CASE', 'คดีปกครอง', OT], ['OTHER_DISCIPLINE_REPORT', 'รายงานผลการดำเนินการทางวินัย', OT], ['OTHER_WITNESS_IMMUNITY', 'มติกันบุคคลเป็นพยาน', OT], ['OTHER_EXTENSION', 'มติขยายระยะเวลา', OT], ['OTHER_SPLIT_MERGE', 'มติแยกหรือรวมสำนวน', OT], ['OTHER_GENERAL', 'มติอื่น ๆ', OT]]
    .map((r, i) => ({ code: r[0], name: r[1], group: r[2], sort: (i + 1) * 10, active: true, used: true, system: true }));
  const SETS = [
    { group: 'เรื่องและสำนวน', key: 'source_module', name: 'โมดูลต้นทาง', rows: rows([['04', 'ระบบบริหารจัดการข้อมูลการรับเรื่องร้องเรียน'], ['05', 'ระบบกระบวนการดำเนินงานเรื่องร้องเรียนกล่าวหา'], ['06', 'ระบบฐานข้อมูลการดำเนินการคุ้มครองพยาน'], ['07', 'บันทึกในระบบมติคณะกรรมการ ป.ป.ท. (เรื่องอื่น ๆ)'], ['08', 'ระบบการตรวจสอบประวัติและกระบวนงานหลังคณะกรรมการ ป.ป.ท. มีมติ'], ['10', 'ระบบบริหารจัดการกระบวนการด้านกฎหมายในทางคดี'], ['11', 'นำเข้าข้อมูลย้อนหลัง']]) },
    { group: 'เรื่องและสำนวน', key: 'source_ref_type', name: 'ประเภทเลขอ้างอิง', rows: rows([['WITNESS_REQUEST', 'เลขคำขอคุ้มครองพยาน'], ['PROSECUTOR_CASE', 'เลขคดีของพนักงานอัยการ'], ['ADMIN_CASE', 'เลขคดีปกครอง'], ['DISCLOSURE_REQUEST', 'เลขคำขอเปิดเผยข้อมูล'], ['DOCUMENT_NO', 'เลขที่หนังสือ'], ['OTHER', 'เลขอ้างอิงอื่น']]) },
    { group: 'เรื่องและสำนวน', key: 'matter_type', name: 'ประเภทเรื่องที่เสนอ', groups: [PRE, FND, OTH], rows: rows([['1', 'ผลไต่สวนเบื้องต้น', PRE], ['2', 'ผลไต่สวนชี้มูล', FND], ['3', 'ขอขยายเวลาเกินจำนวนครั้งที่กำหนด', OTH], ['4', 'ขอเพิ่มผู้ถูกกล่าวหา', OTH], ['5', 'ขอเปลี่ยนขนาดคดี/งบประมาณ', OTH], ['6', 'รายงานเหตุล่าช้า', OTH], ['7', 'รายงานสืบสวน (ส่ง ป.ป.ช.)', OTH], ['8', 'ขอเปลี่ยนฐานอำนาจสำนวน', OTH], ['9', 'ขอส่งสำนวนให้สำนักงาน ป.ป.ช.', OTH], ['10', 'ขอโอนสำนวน/เปลี่ยนผู้รับผิดชอบ/เปลี่ยนคณะไต่สวน', OTH], ['11', 'เรื่องอื่น ๆ', OTH]]) },
    { group: 'เรื่องและสำนวน', key: 'function', name: 'กระบวนงาน', rows: rows([['71', 'พิจารณาเรื่องเพื่อมีมติ'], ['72', 'รายงานการไต่สวนเพื่อวินิจฉัยชี้มูล'], ['73', 'เรื่องอื่น ๆ/ความเห็นอัยการ']]) },
    { group: 'เรื่องและสำนวน', key: 'route_type', name: 'ผลคัดกรองสำนวน', rows: rows([['1', 'สำนวนไม่ซับซ้อนยุ่งยาก'], ['2', 'สำนวนซับซ้อนยุ่งยาก']]) },
    { group: 'เรื่องและสำนวน', key: 'case_source', name: 'ที่มาของสำนวน', rows: rows([['MISCONDUCT', 'กรณีประพฤติมิชอบ'], ['NACC_S62', 'กรณีรับจาก ป.ป.ช. ตามมาตรา 62']]) },
    { group: 'การประชุมและวาระ', key: 'meeting_status', name: 'สถานะการประชุม', rows: rows([['0', 'กำหนดการแล้ว (รอประชุม)'], ['1', 'ประชุมแล้ว'], ['2', 'ยกเลิก/เลื่อนประชุม']]) },
    { group: 'การประชุมและวาระ', key: 'secrecy', name: 'ชั้นความลับ', rows: rows([['0', 'ปกติ'], ['1', 'ลับ'], ['2', 'ลับมาก'], ['3', 'ลับที่สุด']]) },
    { group: 'การประชุมและวาระ', key: 'agenda_category', name: 'หมวดวาระ', rows: rows([['finding', 'รายงานการไต่สวนเพื่อวินิจฉัยชี้มูล'], ['preliminary', 'รายงานการไต่สวนเบื้องต้น'], ['policy', 'เรื่องเชิงนโยบาย/บริหาร'], ['overdue', 'รายงานเกินกรอบเวลา'], ['prosecutor', 'ความเห็นอัยการ/กันเป็นพยาน']]) },
    { group: 'การประชุมและวาระ', key: 'attendance_status', name: 'สถานะการเข้าประชุม', rows: rows([['1', 'เข้าประชุม'], ['2', 'ลาประชุม'], ['3', 'ขอถอนตัว'], ['4', 'ติดราชการ']]) },
    { group: 'การประชุมและวาระ', key: 'vote', name: 'การออกเสียง', rows: rows([['F', 'เห็นด้วย'], ['A', 'ไม่เห็นด้วย'], ['B', 'งดออกเสียง']]) },
    { group: 'มติและคำสั่ง', key: 'resolution_group', name: 'กลุ่มมติ', readOnly: true, rows: rows([['PRELIM', PL], ['FINDING', FD], ['OTHER', OT]]) },
    { group: 'มติและคำสั่ง', key: 'resolution_type', name: 'ประเภทมติ', kinds: true, addGroup: OT, rows: RTYPES },
    { group: 'มติและคำสั่ง', key: 'result', name: 'ผลมติ', readOnly: true, rows: rows([['1', 'ไม่รับไว้ไต่สวน'], ['2', 'ให้ไต่สวนเบื้องต้นเพิ่มเติม'], ['3', 'รับไว้ไต่สวน (ตั้งคณะไต่สวน)'], ['4', 'ชี้มูลอาญาและวินัย'], ['5', 'ชี้มูลวินัย'], ['6', 'ไม่มีมูล'], ['7', 'อนุมัติตามคำขอ'], ['8', 'ไม่อนุมัติ'], ['9', 'ให้ไต่สวนชี้มูลเพิ่มเติม'], ['10', 'ชี้มูลอาญา'], ['11', 'ชี้มูลแยกรายผู้ถูกกล่าวหา'], ['12', 'มติอื่น ๆ ของบัตรสนเท่ห์ (ส่งกลับ ศรร.)'], ['13', 'รับทราบ'], ['14', 'อื่น ๆ (ตามความเห็นที่ประชุมและไฟล์มติ)']]) },
    { group: 'มติและคำสั่ง', key: 'finding_type', name: 'ผลรายผู้ถูกกล่าวหา', rows: rows([['1', 'ชี้มูลอาญาและวินัย'], ['2', 'ชี้มูลอาญา'], ['3', 'ชี้มูลวินัย'], ['4', 'ไม่ชี้มูล'], ['5', 'รับไว้ไต่สวน'], ['6', 'ไม่รับไว้ไต่สวน']]) },
    { group: 'มติและคำสั่ง', key: 'order_type', name: 'ประเภทคำสั่ง', rows: rows([['APPOINT_SUBCMT', 'แต่งตั้งคณะอนุกรรมการไต่สวน'], ['OTHER', 'อื่น ๆ'], ['APPOINT_OFFICER', 'แต่งตั้งคณะพนักงานไต่สวน']]) },
    { group: 'มติและคำสั่ง', key: 'order_status', name: 'สถานะคำสั่ง', rows: rows([['000', 'ร่าง'], ['010', 'รอลงนาม'], ['020', 'ลงนามแล้ว'], ['030', 'ส่งแล้ว'], ['040', 'ดึงกลับ'], ['099', 'ยกเลิก']]) },
    { group: 'มติและคำสั่ง', key: 'order_role', name: 'บทบาทในคำสั่ง', rows: rows([['CHAIR', 'ประธาน'], ['MEMBER', 'กรรมการ/อนุกรรมการ'], ['SECRETARY', 'เลขานุการ'], ['ASST_SECRETARY', 'ผู้ช่วยเลขานุการ'], ['OFFICER', 'พนักงานไต่สวน']]) },
    { group: 'เอกสารและการส่ง', key: 'doc_category', name: 'ประเภทเอกสาร', rows: rows([['REPORT', 'รายงาน'], ['URGENT_SHEET', 'ใบด่วน'], ['SUPPRESSION_MEMO', 'ใบบันทึกที่กองปราบเสนอ'], ['MEMO', 'บันทึกข้อความ'], ['INVITATION', 'หนังสือเชิญประชุม'], ['CIRCULAR', 'หนังสือเวียน (ว)'], ['AGENDA', 'ระเบียบวาระการประชุม'], ['MINUTES', 'รายงานการประชุม'], ['RESOLUTION', 'มติ'], ['ORDER', 'คำสั่ง'], ['LETTER', 'หนังสือ'], ['OTHER', 'อื่น ๆ'], ['RULING_REPORT', 'รายงานการไต่สวนเพื่อวินิจฉัยชี้มูล'], ['DISCIPLINE_LETTER', 'หนังสือลงโทษทางวินัย']]) },
    { group: 'เอกสารและการส่ง', key: 'doc_template', name: 'แบบเอกสาร', rows: rows([['INVITATION', 'หนังสือเชิญประชุม'], ['CIRCULAR', 'หนังสือเวียน (ว)'], ['RESOLUTION_MEMO', 'บันทึกนำส่งมติ'], ['RESOLUTION_LETTER', 'หนังสือส่งมติถึงผู้รับผิดชอบสำนวน'], ['RESOLUTION_NOTICE', 'บันทึกข้อความแจ้งมติ'], ['ORDER_SUBCMT', 'คำสั่งคณะกรรมการ ป.ป.ท. แต่งตั้งคณะอนุกรรมการไต่สวน'], ['ORDER_OTHER', 'คำสั่งอื่น ๆ'], ['ORDER_OFFICER', 'คำสั่งสำนักงาน ป.ป.ท. แต่งตั้งคณะพนักงานไต่สวน'], ['FINDING_LETTER', 'หนังสือส่งรายงานการไต่สวนฯ'], ['DISCIPLINE_LETTER', 'หนังสือลงโทษทางวินัย']]) },
    { group: 'เอกสารและการส่ง', key: 'channel', name: 'ช่องทางการส่งและแจ้ง', rows: rows([['LETTER', 'หนังสือ'], ['INTERNAL', 'ภายใน E-CMIS'], ['EOFFICE', 'ระบบงานสารบรรณ (e-Office)'], ['API', 'เชื่อมโยงระบบ'], ['SYSTEM', 'แจ้งเตือนในระบบ'], ['EMAIL', 'อีเมล']]) },
    { group: 'เอกสารและการส่ง', key: 'forward_status', name: 'สถานะการส่ง', rows: rows([['000', 'ร่าง'], ['005', 'รอเลขหนังสือ'], ['007', 'รอลงนาม'], ['010', 'ส่งแล้ว'], ['020', 'ปลายทางลงรับ'], ['030', 'ดึงกลับ'], ['040', 'ส่งคืน'], ['050', 'ได้รับผล'], ['099', 'ยกเลิก']]) },
    { group: 'เอกสารและการส่ง', key: 'issue_status', name: 'สถานะการขอเลข', rows: rows([['1', 'รอรับเลข'], ['2', 'ขอเลขไม่สำเร็จ'], ['3', 'นอกระบบรอตรวจ'], ['4', 'ได้เลข รอส่ง'], ['5', 'ส่งแล้ว รอปิด'], ['6', 'ปิดเรื่องแล้ว']]) }
  ];
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  /* ค่าที่แก้ไขทับค่าเริ่มต้นตามรหัสเดิม (key) · ค่าที่เพิ่มใหม่ต่อท้าย */
  function list(setKey) {
    const set = SETS.find(s => s.key === setKey); if (!set) return [];
    const p = load()[setKey] || {};
    const base = set.rows.map(r => Object.assign({ id: r.code }, r, p[r.code] || {}));
    Object.keys(p).forEach(id => { if (!set.rows.some(r => r.code === id)) base.push(Object.assign({ id }, p[id])); });
    return base.sort((a, b) => a.sort - b.sort || String(a.code).localeCompare(String(b.code)));
  }
  function save(setKey, id, row) {
    const all = load(); all[setKey] = all[setKey] || {};
    all[setKey][id || row.code] = Object.assign({}, all[setKey][id || row.code] || {}, row);
    localStorage.setItem(KEY, JSON.stringify(all));
  }
  function nameOf(setKey, code) { const r = list(setKey).find(x => x.code === code); return r ? r.name : ''; }
  /* ประเภทมติอื่น ๆ ที่ใช้งาน (ของระบบและที่ผู้ใช้เพิ่ม) — ตัวกรองของ RES-033 */
  function otherResolutionTypes() { return list('resolution_type').filter(r => r.group === OT && r.active).map(r => r.name); }
  function isActive(setKey, code) { const r = list(setKey).find(x => x.code === code); return !r || r.active; }
  function reset() { localStorage.removeItem(KEY); }
  g.A7MasterData = { SETS, list, save, isActive, nameOf, otherResolutionTypes, reset };
})(window);
