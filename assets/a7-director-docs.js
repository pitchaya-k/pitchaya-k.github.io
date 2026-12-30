/* เอกสารที่กลุ่มงานเสนอ ผอ.กบค. พิจารณา/ลงนาม — ใช้ร่วมกันใน director-list.html (RES-039) และ director-sign.html (RES-040)
   ที่มา: เล่ม 4 V2.4 (29/12/2569) หัวข้อผู้อำนวยการกองบริหารคดี และหัวข้อ 2.1.4.4 / 2.1.5.3 / 2.1.5.5 / 2.1.6.1 / 2.1.7
   ข้อมูลจำลองเก็บใน localStorage (ไม่แตะสถานะสำนวนและฐานข้อมูล)
   เลขหนังสือออกเมื่อ ผอ.กบค. ลงนาม: ก่อนลงนามแสดงเฉพาะแฟ้ม เช่น "ปป 0004.3" */
(function (g) {
  const KEY = 'a7_director_docs_v1';
  const AFFAIRS = 'กลุ่มงานกิจการคณะกรรมการ';
  const RULING = 'กลุ่มงานคำวินิจฉัยและมติคณะกรรมการ';
  const CHAIR = 'ประธานกรรมการ ป.ป.ท.';

  /* final: true = ผอ.กบค. เป็นผู้ลงนามเอกสารนี้ · false = เห็นชอบแล้วเสนอผู้มีอำนาจลงนามต่อ
     master = รหัสในข้อมูลหลักประเภทเอกสาร (tbl_res_doc_category) */
  const TYPES = {
    '4.4.1': { label: 'หนังสือเชิญประชุม', master: 'INVITATION', proc: 4, title: 'บันทึกเสนอหนังสือเชิญประชุม', stepName: 'บันทึกเสนอ ผอ.กบค. (หนังสือเชิญประชุม)', by: RULING, file: 'ปป 0004.5', final: true,
      next: '4.4.2 หนังสือเชิญประชุม', nextRole: RULING, nextWork: 'จัดทำหนังสือเชิญประชุม (ขั้นตอนที่ 4.4.2)', btn: 'ลงนามเห็นชอบ (ไปขั้นตอนที่ 4.4.2)',
      att: [['ร่างหนังสือเชิญประชุมคณะกรรมการ ป.ป.ท.', 'docx', '4.4.1'], ['ระเบียบวาระการประชุม', 'pdf', '4.3']] },
    '5.3': { label: 'บันทึกนำส่งมติ', master: 'MEMO', proc: 5, title: 'บันทึกนำส่งมติคณะกรรมการ ป.ป.ท.', stepName: 'บันทึกนำส่งมติ', by: RULING, file: 'ปป 0004.5', final: true,
      next: '5.3.1 หนังสือส่งมติถึงผู้รับผิดชอบสำนวน', nextRole: RULING, nextWork: 'จัดทำหนังสือส่งมติ (ขั้นตอนที่ 5.3.1)', btn: 'ลงนาม (ไปขั้นตอนที่ 5.3.1)',
      att: [['มติคณะกรรมการ ป.ป.ท.', 'pdf', '5.2']] },
    '5.5': { label: 'บันทึกแจ้งมติ', master: 'MEMO', proc: 5, title: 'บันทึกข้อความแจ้งมติให้หน่วยงาน', stepName: 'ส่งบันทึกข้อความแจ้งมติให้หน่วยงานผู้รับผิดชอบสำนวน', by: RULING, file: 'ปป 0004', final: true,
      next: 'ส่งบันทึกข้อความแจ้งมติตามประเภทมติ', nextRole: RULING, nextWork: 'ส่งบันทึกข้อความแจ้งมติให้หน่วยงาน (ขั้นตอนที่ 5.5)', btn: 'ลงนามและส่งบันทึกแจ้งมติ (5.5)',
      att: [['มติคณะกรรมการ ป.ป.ท.', 'pdf', '5.2']] },
    '6.1.1': { label: 'คำสั่ง', master: 'ORDER', proc: 6, title: 'บันทึกเสนอคำสั่งแต่งตั้งคณะอนุกรรมการไต่สวน', stepName: 'เอกสารเสนอคำสั่ง (เรียน ผอ.กบค.)', by: AFFAIRS, file: 'ปป 0004.3', final: false,
      next: '6.1.5 เสนอคำสั่งให้ประธานกรรมการ ป.ป.ท. ลงนาม', nextRole: CHAIR, nextWork: 'ลงนามคำสั่ง (ขั้นตอนที่ 6.1.5)', btn: 'ลงนามและเสนอประธานฯ (6.1.5)',
      att: [['มติคณะกรรมการ ป.ป.ท.', 'pdf', '5.3.1'], ['ร่างคำสั่งแต่งตั้งคณะอนุกรรมการไต่สวน', 'docx', '6.1.3']] },
    '7.1.1': { label: 'รายงานชี้มูล', master: 'RULING_REPORT', proc: 7, title: 'บันทึกเสนอรายงานการไต่สวนเพื่อวินิจฉัยชี้มูล', stepName: 'เอกสารเสนอรายงานการไต่สวนฯ (เรียน ผอ.)', by: AFFAIRS, file: 'ปป 0004.3', final: false,
      next: '7.1 คณะกรรมการ ป.ป.ท. ลงนามวินิจฉัยชี้มูล', nextRole: 'คณะกรรมการ ป.ป.ท.', nextWork: 'ลงนามรายงานการไต่สวนเพื่อวินิจฉัยชี้มูล (ขั้นตอนที่ 7.1)', btn: 'ลงนามและเสนอคณะกรรมการฯ (7.1)',
      att: [['มติคณะกรรมการ ป.ป.ท.', 'pdf', '5.3.1'], ['ร่างรายงานการไต่สวนเพื่อวินิจฉัยชี้มูล', 'docx', '7.1']] },
    '7.2.1': { label: 'หนังสือลงโทษทางวินัย', master: 'DISCIPLINE_LETTER', proc: 7, title: 'บันทึกเสนอหนังสือลงโทษทางวินัย', stepName: 'เอกสารเสนอหนังสือลงโทษทางวินัย (เรียน ผอ. เพื่อประธานลงนาม)', by: AFFAIRS, file: 'ปป 0004.3', final: false,
      next: '7.2.2 ประธานกรรมการ ป.ป.ท. ลงนามหนังสือลงโทษทางวินัย', nextRole: CHAIR, nextWork: 'ลงนามหนังสือลงโทษทางวินัย (ขั้นตอนที่ 7.2.2)', btn: 'ลงนามและเสนอประธานฯ (7.2.2)',
      att: [['มติคณะกรรมการ ป.ป.ท.', 'pdf', '5.3.1'], ['ร่างหนังสือลงโทษทางวินัย', 'docx', '7.2']] }
  };
  const STATUS = {
    WAIT: { label: 'รอ ผอ.กบค. ลงนาม', cls: 'wait' },
    RETURNED: { label: 'ส่งคืนแก้ไข', cls: 'ret' },
    PROPOSED: { label: 'เสนอผู้มีอำนาจลงนามแล้ว', cls: 'prop' },
    SIGNED: { label: 'ลงนามแล้ว', cls: 'ok' }
  };
  const d = (id, type, no, matter, meet, at, st, more) => Object.assign({ id, type, no, matter, meet, at, st }, more || {});
  const SEED = [
    d('D18', '4.4.1', '', '', '56/2569', '2026-12-08', 'WAIT'),
    d('D17', '5.3', '9807/2569', 'ศรร. 2569/0187', '55/2569', '2026-12-08', 'WAIT'),
    d('D16', '6.1.1', '9615/2569', 'ศรร. 2569/0163', '55/2569', '2026-12-07', 'WAIT'),
    d('D15', '5.5', '9426/2569', '', '55/2569', '2026-12-07', 'WAIT'),
    d('D14', '7.1.1', '9219/2569', 'ศรร. 2569/0142', '54/2569', '2026-12-04', 'WAIT'),
    d('D13', '7.2.1', '9217/2569', '', '54/2569', '2026-12-03', 'RETURNED', { note: 'ให้แก้ชื่อตำแหน่งผู้ถูกกล่าวหาในหนังสือให้ตรงกับมติ', doneAt: '2026-12-04' }),
    d('D12', '6.1.1', '9611/2569', '', '54/2569', '2026-12-02', 'PROPOSED', { seq: 212, doneAt: '2026-12-02' }),
    d('D11', '7.2.1', '9205/2569', '', '53/2569', '2026-12-01', 'PROPOSED', { seq: 209, doneAt: '2026-12-02' }),
    d('D10', '6.1.1', '9598/2569', '', '53/2569', '2026-11-30', 'PROPOSED', { seq: 205, doneAt: '2026-11-30' }),
    d('D09', '7.1.1', '9198/2569', '', '53/2569', '2026-11-27', 'PROPOSED', { seq: 201, doneAt: '2026-11-30' }),
    d('D08', '4.4.1', '', '', '55/2569', '2026-11-26', 'SIGNED', { seq: 318, doneAt: '2026-11-26' }),
    d('D07', '5.3', '9590/2569', '', '53/2569', '2026-11-25', 'SIGNED', { seq: 316, doneAt: '2026-11-25' }),
    d('D06', '5.5', '9412/2569', '', '53/2569', '2026-11-25', 'SIGNED', { seq: 1184, doneAt: '2026-11-26' }),
    d('D05', '5.3', '9584/2569', '', '52/2569', '2026-11-20', 'SIGNED', { seq: 309, doneAt: '2026-11-20' }),
    d('D04', '4.4.1', '', '', '54/2569', '2026-11-19', 'SIGNED', { seq: 307, doneAt: '2026-11-19' }),
    d('D03', '5.5', '9405/2569', '', '52/2569', '2026-11-18', 'SIGNED', { seq: 1162, doneAt: '2026-11-18' }),
    d('D02', '5.3', '9571/2569', '', '51/2569', '2026-11-13', 'SIGNED', { seq: 298, doneAt: '2026-11-13' }),
    d('D01', '4.4.1', '', '', '53/2569', '2026-11-12', 'SIGNED', { seq: 296, doneAt: '2026-11-12' })
  ];
  function patches() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function all() { const p = patches(); return SEED.map(r => Object.assign({}, r, p[r.id] || {})); }
  function get(id) { return all().find(r => r.id === id) || null; }
  function update(id, patch) {
    const p = patches(); p[id] = Object.assign({}, p[id] || {}, patch);
    localStorage.setItem(KEY, JSON.stringify(p));
    return get(id);
  }
  function reset() { localStorage.removeItem(KEY); }
  function nextSeq(type) {
    const file = TYPES[type].file;
    return Math.max(0, ...all().filter(r => TYPES[r.type].file === file && r.seq).map(r => r.seq)) + 1;
  }
  function docNo(r) {
    const f = TYPES[r.type].file;
    if (r.seq) return `${f}/${r.seq}`;
    return r.type === '4.4.1' ? '—' : f;
  }
  function today() { const t = new Date(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; }
  /* จำนวนในเมนู: เอกสารที่ยังไม่จบ (รอลงนาม + ส่งคืนแก้ไข) */
  function openCount() { return all().filter(r => r.st === 'WAIT' || r.st === 'RETURNED').length; }

  g.A7DirectorDocs = { TYPES, STATUS, all, get, update, reset, nextSeq, docNo, today, openCount };
})(window);
