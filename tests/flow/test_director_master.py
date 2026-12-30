# -*- coding: utf-8 -*-
"""ทดสอบหน้าจอตามเล่ม 4 V2.4 (29/12/2569): RES-039 director-list, RES-040 director-sign, RES-044 master-data
และตัวเลือกผลมติ 7 ทาง (RES-016) · คำสั่งเขียนฐานข้อมูลทุกคำขอถูกดักไว้ ไม่ส่งออกจริง
ใช้: python tests/flow/test_director_master.py http://127.0.0.1:8766 [โฟลเดอร์ภาพ] [director|master|resolution]
ไม่ระบุส่วน = ทดสอบครบ 3 ส่วน (แยกส่วนเพื่อรันพร้อมกันได้)"""
import sys, os
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip('/'); OUT = sys.argv[2] if len(sys.argv) > 2 else None
PART = sys.argv[3] if len(sys.argv) > 3 else 'all'
errors, fails, n = [], [], 0


def ck(name, ok, got=''):
    global n; n += 1
    print(('ผ่าน ' if ok else 'ไม่ผ่าน ') + name + ('' if ok else f' -> {got}'))
    if not ok: fails.append(name)


def guard(r):
    q = r.request
    if q.method in ('POST', 'PATCH', 'PUT', 'DELETE') and '127.0.0.1' not in q.url:
        return r.fulfill(status=200, content_type='application/json', body='[]')
    return r.continue_()


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1500, 'height': 1000}); ctx.route('**/*', guard); ctx.set_default_timeout(8000)
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errors.append(f'{pg.url}: {e}'[:250]))
    shot = lambda f: OUT and pg.screenshot(path=os.path.join(OUT, f), full_page=True)

    def login(role):
        pg.goto(f'{BASE}/login.html'); pg.wait_for_timeout(600)
        pg.evaluate(f"quickLogin('{role}')"); pg.wait_for_timeout(2500)
        return pg.url.split('/')[-1].split('?')[0]
    side = lambda: pg.evaluate("[...document.querySelectorAll('#appSidebar .nav-link')].map(a=>a.innerText.replace(/\\s+/g,' ').trim())")

    rows = lambda: pg.locator('#tbody tr').count()
    if PART in ('all', 'director'):
        home = login('dir_case'); ck('ผอ.กบค. เข้าหน้ารายการ', home == 'director-list.html', home)
        ck('เมนู 4 รายการตามเล่ม', [x.split(' 6')[0] for x in side()] == ['รายการพิจารณา/ลงนาม', 'ทะเบียนสำนวน', 'ทะเบียนคุมเลขสารบรรณ', 'Dashboard สถิติมติ'], side())
        kpi = lambda: pg.evaluate("[...document.querySelectorAll('#kpi .n')].map(e=>+e.innerText)")
        ck('การ์ด 18/5/1/4/8', kpi() == [18, 5, 1, 4, 8], kpi())
        ck('หน้าแรก 10 รายการ', rows() == 10, rows()); shot('list.png')
        pg.click('#kpi [data-st="WAIT"]'); ck('คลิกการ์ดกรองได้', rows() == 5, rows())
        pg.click('#btnClear'); pg.fill('#q', '9807'); ck('ค้นหาเลขสำนวน', rows() == 1, rows())
        pg.click('#btnClear'); pg.select_option('#fType', '6.1.1'); ck('กรองประเภท', rows() == 3, rows())
        pg.click('#btnClear'); pg.click('#pager [data-p="2"]'); ck('หน้า 2 มี 8 รายการ', rows() == 8, rows())
        expect = {'D18': ('4.4.1', 'SIGNED'), 'D17': ('5.3', 'SIGNED'), 'D15': ('5.5', 'SIGNED'), 'D14': ('7.1.1', 'PROPOSED'), 'D16': ('6.1.1', 'PROPOSED')}
        for i, (doc, (ty, st)) in enumerate(expect.items()):
            pg.goto(f'{BASE}/director-sign.html?doc={doc}'); pg.wait_for_timeout(900)
            if doc == 'D16':
                shot('sign.png')
                pg.click('[data-act="dirReturn"]'); pg.wait_for_timeout(300)
                ck('ส่งคืนโดยไม่มีเหตุผลถูกกัน', pg.locator('.swal2-popup:visible .swal2-confirm:visible').count() == 0 and pg.evaluate("A7DirectorDocs.get('D16').st") == 'WAIT')
                pg.check('input[name="dec"][value="approve"]')
            pg.click('[data-act="dirSign"]'); pg.wait_for_timeout(400); pg.click('.swal2-confirm'); pg.wait_for_timeout(700)
            r = pg.evaluate(f"A7DirectorDocs.get('{doc}')")
            ck(f'{ty} ลงนามแล้วสถานะ {st} และได้เลข', r['st'] == st and r.get('seq', 0) > 0 and pg.locator('[data-act]').count() == 0, r)
        shot('signed.png')
        pg.evaluate("A7DirectorDocs.reset()"); pg.goto(f'{BASE}/director-sign.html?doc=D14'); pg.wait_for_timeout(800)
        pg.fill('#note', 'แก้ฐานความผิด'); pg.click('[data-act="dirReturn"]'); pg.wait_for_timeout(400); pg.click('.swal2-confirm'); pg.wait_for_timeout(600)
        ck('ส่งคืนแก้ไขพร้อมเหตุผล', pg.evaluate("A7DirectorDocs.get('D14').st") == 'RETURNED'); pg.evaluate("A7DirectorDocs.reset()")
        for page in ('number-registry.html', 'case-register.html', 'dashboard.html'):
            pg.goto(f'{BASE}/{page}'); pg.wait_for_timeout(1500); ck(f'ผอ.กบค. เปิด {page}', page in pg.url, pg.url)

    if PART in ('all', 'master'):
        home = login('sysadmin'); ck('ผู้ดูแลระบบเข้าหน้าข้อมูลหลัก', home == 'master-data.html', home)
        ck('เมนูผู้ดูแลระบบมี 1 รายการ', side() == ['จัดการข้อมูลหลัก'], side())
        ck('20 ชุดข้อมูล', pg.locator('.md-set').count() == 20, pg.locator('.md-set').count()); ck('ประเภทเรื่อง 11 ค่า', rows() == 11, rows()); shot('master.png')
        pg.click('[data-edit="11"]'); ck('รหัสที่ใช้แล้วล็อก', pg.is_disabled('#fCode')); shot('master_edit.png'); pg.click('#btnCancel')
        pg.click('#btnAdd'); pg.click('#frm [type=submit]'); ck('ช่องบังคับถูกตรวจ', pg.locator('#frm .is-invalid-ecmis').count() == 3, pg.locator('#frm .is-invalid-ecmis').count())
        pg.fill('#fCode', '11'); pg.fill('#fName', 'ทดสอบ'); pg.select_option('#fGroup', index=3); pg.click('#frm [type=submit]'); ck('กันรหัสซ้ำ', pg.locator('#frm').count() == 1)
        pg.fill('#fCode', '12'); pg.click('#frm [type=submit]'); ck('เพิ่มค่าใหม่', rows() == 12, rows())
        pg.click('[data-key="doc_category"]'); pg.click('[data-edit="ORDER"]'); pg.check('input[name="act"][value="0"]'); pg.click('#frm [type=submit]')
        ck('ปิดใช้งาน', pg.locator('.md-st.off').count() == 1)
        pg.goto(f'{BASE}/director-list.html'); pg.wait_for_timeout(1500); ck('ผู้ดูแลระบบเปิดหน้า ผอ.กบค. ไม่ได้', 'director-list' not in pg.url, pg.url)
        login('dir_case'); ck('ค่าที่ปิดไม่แสดงในตัวกรอง', 'คำสั่ง' not in pg.evaluate("[...document.querySelectorAll('#fType option')].map(o=>o.text)"))
        pg.evaluate("localStorage.removeItem('a7_master_data_v1')")
        login('affairs'); pg.goto(f'{BASE}/master-data.html'); pg.wait_for_timeout(1500); ck('บทบาทอื่นเปิดข้อมูลหลักไม่ได้', 'master-data' not in pg.url, pg.url)

    if PART in ('all', 'resolution'):
        login('board_sec')
        pg.goto(f'{BASE}/board-resolution.html'); pg.wait_for_timeout(1000)
        cid = pg.evaluate("(ECMIS.CASES.find(c=>!ECMIS.isCase72(c)&&!ECMIS.isCase73(c)&&c.status==='IN_MEETING')||{}).id")
        print('สำนวนทดสอบมติ', cid)
        for page in ('resolution.html', 'board-resolution.html'):
            pg.goto(f'{BASE}/{page}?case={cid}'); pg.wait_for_timeout(3500)
            labs = pg.evaluate("[...document.querySelectorAll('#resList input[name=resGroup]')].map(i=>i.parentElement.innerText.trim())")
            ck(f'{page} มี 7 ตัวเลือก', labs == ['รับไว้ไต่สวน', 'ไม่รับไว้ไต่สวน', 'ให้ไต่สวนเพิ่มเติม', 'เก็บสำนวน', 'ส่งหน่วยงานต้นสังกัด', 'ส่ง ป.ป.ช.', 'มติอื่น ๆ'], labs)
            if not labs: continue
            for key, word in (('MORE', 'เพิ่มเติม'), ('FILE', 'ให้เก็บสำนวน'), ('AGENCY', 'หน่วยงานต้นสังกัด'), ('NACC', 'ป.ป.ช.')):
                pg.evaluate(f"(()=>{{const i=document.querySelector('input[name=resGroup][value={key}]');i.disabled=false;i.checked=true;i.dispatchEvent(new Event('change',{{bubbles:true}}))}})()"); pg.wait_for_timeout(400)
                t = pg.evaluate("computeResolutionText()"); ck(f'{page} {key} ข้อความมติ', word in t, t)
            shot(page.replace('.html', '.png'))
        login('affairs'); pg.goto(f'{BASE}/flow-to-page.html'); pg.wait_for_timeout(3500); shot('flow_overview.png')
    b.close()
print('pageerror', errors); print(f'{n - len(fails)}/{n} ผ่าน'); sys.exit(1 if fails or errors else 0)
