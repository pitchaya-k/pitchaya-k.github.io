/* ผลมติของ "มติอื่น ๆ" และไฟล์มติที่ลงนาม — RES-016 เล่ม 4 V2.4 (30/12/2569)
   ใช้ร่วมกันใน resolution.html และ board-resolution.html
   - ผลมติ (tbl_res_result): รับทราบ 13 · อนุมัติตามคำขอ 7 · ไม่อนุมัติ 8 · อื่น ๆ 14 — บังคับเลือก
   - ไฟล์มติ/รายงานการประชุมที่ลงนาม: PDF ไม่เกิน 10 MB — บังคับแนบก่อนบันทึก เฉพาะมติอื่น ๆ
   - เรื่องของ กกม. ใช้ตัวเลือกของแบบเอกสารเดิม จึงบันทึกผลมติเป็น 14 ให้อัตโนมัติ */
(function (g) {
  const RESULTS = [
    { code: '13', label: 'รับทราบ' },
    { code: '7', label: 'อนุมัติตามคำขอ' },
    { code: '8', label: 'ไม่อนุมัติ' },
    { code: '14', label: 'อื่น ๆ (ตามความเห็นที่ประชุมและไฟล์มติ)' }
  ];
  const MAX = 10 * 1024 * 1024;
  const byCode = c => RESULTS.find(r => r.code === String(c || '')) || null;

  /* o: { kase, resKind, getCode(), onChange() } — ต้องมี #otherResultBox, #otherResBox, #signedFileBox ในหน้า */
  function create(o) {
    const rd = o.kase.resolutionData || {};
    const saved = rd.resultCode || o.kase.resultCode || (rd.code === 'OTHER' ? '14' : '');
    const savedFile = rd.signedResolutionFile || o.kase.signedResolutionFile || '';
    const box = document.getElementById('otherResultBox');
    const detail = document.getElementById('otherResBox');
    const fileBox = document.getElementById('signedFileBox');
    let file = null;

    box.innerHTML = `<label class="form-label field-req" id="otherResultLabel">ผลมติ</label>
      <div class="list-group" role="radiogroup" aria-labelledby="otherResultLabel">${RESULTS.map(r => `
        <label class="list-group-item d-flex gap-2 align-items-start"><input class="form-check-input mt-1" type="radio" name="otherResult" value="${r.code}" ${r.code === saved ? 'checked' : ''}><span>${r.label}</span></label>`).join('')}</div>
      <div class="val-msg val-err" data-for="otherResult">กรุณาเลือกผลมติ</div>`;
    fileBox.innerHTML = `<label class="form-label field-req" for="signedFile">ไฟล์มติ/รายงานการประชุมที่ลงนาม</label>
      <div class="d-flex align-items-center gap-2 border rounded p-2" id="signedFileDrop" style="border-style:dashed!important">
        <span class="flex-grow-1 small text-truncate" id="signedFileName"></span>
        <input type="file" class="d-none" id="signedFile" accept="application/pdf,.pdf">
        <button type="button" class="btn btn-outline-secondary btn-sm text-nowrap" id="signedFilePick"><i class="fa-solid fa-upload me-1"></i>อัปโหลดไฟล์</button></div>
      <div class="form-text">มติอื่น ๆ ต้องแนบไฟล์ก่อนคลิก "บันทึกมติที่ประชุม" · PDF ขนาดไม่เกิน 10 MB</div>
      <div class="val-msg val-err" data-for="signedFile">กรุณาแนบไฟล์มติ/รายงานการประชุมที่ลงนาม</div>`;

    const $ = id => document.getElementById(id);
    const err = (k, on) => { const el = document.querySelector(`.val-msg[data-for="${k}"]`); if (el) el.classList.toggle('show', on); };
    const isOther = () => o.resKind === 'legal73' || o.resKind === 'general73' || o.getCode() === 'OTHER';
    const picked = () => (document.querySelector('input[name="otherResult"]:checked') || {}).value || '';
    const result = () => o.resKind === 'legal73' ? '14' : picked();
    const detailText = () => ($('otherResText') ? $('otherResText').value : '').trim();
    const paintFile = () => { $('signedFileName').textContent = file ? file.name : (savedFile || 'ลากไฟล์มาวางหรือกดอัปโหลด'); };

    function take(f) {
      if (!f) return;
      if (!/\.pdf$/i.test(f.name) || (f.type && f.type !== 'application/pdf')) { ECMIS.toastWarn('แนบได้เฉพาะไฟล์ PDF'); return; }
      if (!f.size) { ECMIS.toastWarn('ไฟล์ว่างเปล่า'); return; }
      if (f.size > MAX) { ECMIS.toastWarn('ไฟล์ใหญ่เกิน 10 MB'); return; }
      file = f; err('signedFile', false); paintFile();
    }
    function apply() {
      const on = isOther();
      box.classList.toggle('d-none', !on || o.resKind === 'legal73');
      fileBox.classList.toggle('d-none', !on);
      detail.classList.toggle('d-none', !(o.getCode() === 'OTHER' && picked() === '14'));
    }
    /* ข้อความมติที่ใช้ต่อท้ายคำว่า "มีมติ" ของตัวเลือกมติอื่น ๆ */
    function text() {
      const c = picked();
      return c && c !== '14' ? byCode(c).label : (detailText() || '……………………………………');
    }
    function label() { return `มติอื่น ๆ: ${text()}`; }
    function validate() {
      if (!isOther()) return true;
      const noRes = !result(), noFile = !file && !savedFile;
      err('otherResult', noRes); err('signedFile', noFile);
      if (noRes) { ECMIS.toastWarn('กรุณาเลือกผลมติ'); return false; }
      if (o.getCode() === 'OTHER' && picked() === '14') {
        const miss = !detailText();
        $('otherResText').classList.toggle('is-invalid-ecmis', miss);
        if (miss) { ECMIS.toastWarn('กรุณาระบุรายละเอียดผลมติอื่น ๆ'); $('otherResText').focus(); return false; }
      }
      if (noFile) { ECMIS.toastWarn('กรุณาแนบไฟล์มติ/รายงานการประชุมที่ลงนาม'); return false; }
      return true;
    }
    /* อัปโหลดไฟล์ก่อนบันทึกมติ — โยน error ให้หน้าหยุดบันทึกเมื่ออัปโหลดไม่สำเร็จ */
    async function upload(sb, roleId) {
      if (!isOther() || !file || !sb || !o.kase.tcc_id) return;
      const path = `${o.kase.tcc_id}/${ECMIS.STATUS_CODE[o.kase.status] || '000'}/${Date.now()}_signed.pdf`;
      const up = await sb.storage.from('case-documents').upload(path, file);
      if (up.error) throw up.error;
      const ins = await sb.from('tbl_res_attachment').insert({ tcc_id: o.kase.tcc_id, trr_id: o.kase.trr_id || null, trat_filename: file.name,
        trat_storage_path: path, trat_mime_type: 'application/pdf', trat_size_bytes: file.size, trat_uploaded_by_role: roleId });
      if (ins.error) throw ins.error;
    }
    function data() {
      if (!isOther()) return { resultCode: '', resultLabel: '', signedResolutionFile: '' };
      const r = byCode(result());
      return { resultCode: r ? r.code : '', resultLabel: r ? r.label : '', signedResolutionFile: file ? file.name : savedFile };
    }

    box.addEventListener('change', () => { err('otherResult', false); apply(); o.onChange(); });
    $('signedFilePick').addEventListener('click', () => $('signedFile').click());
    $('signedFile').addEventListener('change', e => take(e.target.files[0]));
    $('signedFileDrop').addEventListener('dragover', e => e.preventDefault());
    $('signedFileDrop').addEventListener('drop', e => { e.preventDefault(); if (!$('signedFile').disabled) take(e.dataTransfer.files[0]); });
    paintFile(); apply();
    return { apply, text, label, validate, upload, data };
  }
  g.A7OtherResult = { RESULTS, create };
})(window);
