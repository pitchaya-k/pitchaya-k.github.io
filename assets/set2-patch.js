/* ชุดที่ 2 (14/12/2569): ซ่อนส่วนใบด่วน/วาระด่วน (ปิดแล้ว 18/12 ดู HIDE_URGENT) และคณะอนุกรรมการสนับสนุนเลขาธิการฯ ในหน้าจอกิจกรรมที่ 7 */
(function(){
  /* 18/12/2569 (Process Final 17/12): คืนใบด่วน — เลิกซ่อน #urgentBox72,#urgentPreBadge,#urgentReasonBox72,#urgentCard,#chairUrgentNote,#swUrgentToggle,.st-urgent,.meet-urgent
     ถ้าต้องการซ่อนใบด่วนอีกครั้ง ให้ตั้ง HIDE_URGENT=true */
  var HIDE_URGENT=false;
  if(HIDE_URGENT){
    var css='#urgentBox72,#urgentPreBadge,#urgentReasonBox72,#urgentCard,#chairUrgentNote,#swUrgentToggle,.st-urgent,.meet-urgent{display:none!important}';
    var st=document.createElement('style'); st.textContent=css; (document.head||document.documentElement).appendChild(st);
  }
  /* 18/12/2569 (รอบ 2): ซ่อนข้อความกำกับต้นแบบ ("ข้อมูลจำลอง", "ตัวอย่างประกอบ", "ต้นแบบจำลอง …", ตาราง Mock) ไม่ให้ติดภาพหน้าจอในเล่ม
     โค้ดที่สร้างข้อความยังอยู่ครบ — แสดงกลับ: ตั้ง HIDE_PROTO_NOTES=false */
  var HIDE_PROTO_NOTES=true;
  /* 18/12/2569 (รอบ 2): Process Final 17/12 หน้า 01 และ 04 ไม่มีทางแยกส่งคืน/ปฏิเสธการรับ (1.1 → พิจารณาความเร่งด่วน ?, 4.1 → 4.2)
     ซ่อนปุ่มในแถบดำเนินการ (ฟังก์ชันเดิมยังอยู่) — แสดงกลับ: ตั้ง HIDE_NONFLOW_RETURN=false */
  var HIDE_NONFLOW_RETURN=true;
  var css2='';
  if(HIDE_PROTO_NOTES) css2+='#mockSummaryLinks,.nr-banner,#chainMockChip{display:none!important}';
  if(HIDE_NONFLOW_RETURN) css2+='#caseActionBar [data-act="return"],#caseActionBar [data-act="return_screening"],#caseActionBar [data-act="deputyReturn"]{display:none!important}';
  if(css2){ var st2=document.createElement('style'); st2.textContent=css2; (document.head||document.documentElement).appendChild(st2); }
  var PROTO_CHIP=/^(ข้อมูลจำลอง|ตัวอย่างประกอบ|ชั้นกอง\/เขต = ตัวอย่างประกอบ|ชั้นต้นทางเป็นตัวอย่างประกอบ|ข้อมูลจำลอง \(Prototype\))$/;
  var PROTO_NOTE=/^(ข้อมูลจำลอง \(Prototype\):|ต้นแบบจำลอง:)/;
  var REP=[
    ['ซับซ้อน — ส่ง ผอ.กบค. ออกเลขทะเบียนคุม / มอบหมายคณะอนุสนับสนุนฯ','ซับซ้อน — ส่งกลุ่มงานบริหารคดีจ่ายงานคณะอนุกรรมการกลั่นกรองชุดที่ 1–8'],
    ['ไม่ซับซ้อน — ส่งกองบริหารคดีเพื่อส่งเข้าคณะอนุกลั่นกรองฯ','ไม่ซับซ้อน — เสนอประธานกรรมการ ป.ป.ท. พิจารณาบรรจุวาระ'],
    ['อนุกรรมการกลั่นกรอง / อนุสนับสนุน','อนุกรรมการกลั่นกรอง'],
    ['คณะอนุสนับสนุน / อนุกลั่นกรองฯ','คณะอนุกลั่นกรองฯ'],
    ['คณะอนุกรรมการกลั่นกรอง / อนุสนับสนุน','คณะอนุกรรมการกลั่นกรอง'],
    ['คณะอนุกรรมการสนับสนุนเลขาธิการฯ','คณะอนุกรรมการกลั่นกรองฯ'],
    ['คณะอนุกรรมการสนับสนุนเลขาธิการ','คณะอนุกรรมการกลั่นกรอง'],
    ['คณะอนุสนับสนุนเลขาธิการฯ','คณะอนุกรรมการกลั่นกรองฯ'],
    ['อนุกรรมการสนับสนุนเลขาธิการ','อนุกรรมการกลั่นกรอง'],
    ['มอบหมายคณะอนุสนับสนุนฯ','มอบหมายคณะอนุกรรมการกลั่นกรองฯ'],
    ['มอบหมายคณะอนุสนับสนุน','มอบหมายคณะอนุกรรมการกลั่นกรอง'],
    ['คณะอนุสนับสนุนฯ','คณะอนุกลั่นกรองฯ'],
    ['คณะอนุสนับสนุน','คณะอนุกรรมการกลั่นกรอง'],
    ['อนุสนับสนุน','อนุกลั่นกรอง'],
    [' / อนุกลั่นกรอง',''],
    ['รอยืนยันวาระด่วน (กบค. รับรองแล้ว)','รอเลขาธิการฯ ลงนาม']
  ];
  var TEAM_WORD_CHUD=true;
  var KILL_TEXT=/^(ด่วน|วาระด่วน|เร่งด่วน)$/;
  function walk(root){
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
    while((n=w.nextNode()))list.push(n);
    list.forEach(function(t){var v=t.nodeValue; if(!v) return; var o=v;
      REP.forEach(function(r){ if(v.indexOf(r[0])>=0) v=v.split(r[0]).join(r[1]); });
      /* 18/12/2569: ชื่อคณะอนุกรรมการกลั่นกรองฯ ใช้ "ชุดที่ 1–8" ตามเลนใน Process Final 17/12 หน้า 02 — แปลงเฉพาะคำที่แสดง
         (ค่าข้อมูล subCommittee เช่น 'คณะที่ 1' ในฐานข้อมูล/ตัวเลือก value ไม่เปลี่ยน) · ปิดได้ด้วย TEAM_WORD_CHUD=false */
      if(TEAM_WORD_CHUD && /คณะที่\s*[0-9๐-๙]/.test(v)) v=v.replace(/คณะที่(\s*[0-9๐-๙])/g,'ชุดที่$1');
      if(v!==o) t.nodeValue=v;
      var tt=v.trim(), el=t.parentElement;
      if(HIDE_URGENT && el && KILL_TEXT.test(tt) && /badge|st |pill|chip|tag/.test((el.className||'')+' ') ) el.style.display='none';
      if(HIDE_PROTO_NOTES && el){
        if(PROTO_CHIP.test(tt) && /chip|badge|meet-badge/.test((el.className||'')+' ')) el.style.display='none';
        else if(PROTO_NOTE.test(tt)){ var blk=el.closest('.sd-meta,.text-muted,div')||el; blk.style.display='none'; }
      }
    });
    root.querySelectorAll && root.querySelectorAll('option').forEach(function(o){ if((HIDE_URGENT && /วาระด่วน|เร่งด่วน|ใบด่วน/.test(o.textContent)) || /อนุสนับสนุน/.test(o.textContent)) o.remove(); });
    HIDE_URGENT && root.querySelectorAll && root.querySelectorAll('.form-label').forEach(function(l){ if(/เป็นกรณีเร่งด่วนหรือไม่/.test(l.textContent)){ var b=l.parentElement; if(b) b.style.display='none'; } });
  }
  function run(){ try{walk(document.body);}catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
  var mo=new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(nd){ if(nd.nodeType===1) try{walk(nd);}catch(e){} }); }); });
  document.addEventListener('DOMContentLoaded',function(){ mo.observe(document.body,{childList:true,subtree:true}); });
})();
