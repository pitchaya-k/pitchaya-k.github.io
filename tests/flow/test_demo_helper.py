"""ตัวช่วยสาธิตบนหน้าจอจริง: ไปได้ทุกขั้น ชี้ปุ่มเจอ สลับบทบาทถูก แผงไม่บังปุ่ม และไม่มีข้อมูลถูกบันทึก
ใช้: python test_demo_helper.py BASE OUT steps k/m | roles k/m | sandbox | walk k/m | pages"""
import sys,os,json
from playwright.sync_api import sync_playwright
BASE,OUT,WHAT=sys.argv[1:4]; K,M=(map(int,sys.argv[4].split('/')) if len(sys.argv)>4 else (1,1)); os.makedirs(OUT,exist_ok=True); bad=0
HOME={'secgen':'inbox.html','chairman':'inbox.html','affairs':'inbox.html','case_admin':'case-admin-inbox.html','subcommittee':'subcommittee-inbox.html','anon_sub':'anonymous-inbox.html','board_sec':'agenda-registry.html','board':'board-inbox.html','dir_case':'director-list.html','sysadmin':'master-data.html'}
def ck(n,v,x=''):
    global bad; print('OK ' if v else 'BAD',n,x,flush=True); bad+=not v
DATA="()=>JSON.stringify(Object.keys(localStorage).filter(k=>!/a7_helper|ecmis_a7_demo|ecmis_live_cases|color|sidebar|font|auth/i.test(k)&&!/^[01]$/.test(localStorage[k])).sort().map(k=>[k,localStorage[k]]))"
STATE="""()=>{const h=document.querySelector('.a7h-hot'),b=document.getElementById('a7Helper');if(!b)return null;const r=b.getBoundingClientRect(),t=h&&h.getBoundingClientRect(),c=A7HelperUI.cur();
return {role:sessionStorage.ecmis_role,file:location.pathname.split('/').pop(),cur:c&&c.pid+':'+c.nid,hot:h&&h.innerText.replace(/\\s+/g,' ').trim().slice(0,50),tip:!!document.querySelector('.a7h-tip'),
cover:!!(t&&!(r.right<=t.left||r.left>=t.right||r.bottom<=t.top||r.top>=t.bottom)),inview:!!(t&&t.top<innerHeight&&t.bottom>0),out:r.left<0||r.right>innerWidth+1||r.top<0||r.bottom>innerHeight+1,text:b.innerText}}"""
with sync_playwright() as p:
    br=p.chromium.launch(channel='msedge')
    def ctx(w=1500,h=900):
        c=br.new_context(viewport={'width':w,'height':h},locale='th-TH'); c.set_default_timeout(9000)
        c.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
        g=c.new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e)[:160])); return g
    ERR=[]
    def wait_hot(g,ms=6000):
        for _ in range(ms//250):
            s=None
            try: s=g.evaluate(STATE)
            except Exception as e: ERR.append(str(e)[:160])
            if s and s['tip']: g.wait_for_timeout(1300); return g.evaluate(STATE)  # รอเลื่อนหน้าจนนิ่ง
            g.wait_for_timeout(250)
        return s
    def boot(g,role='secgen'): g.goto(f'{BASE}/{HOME[role]}?demo_role={role}&helper=1'); g.wait_for_selector('#a7Helper')
    if WHAT=='steps':
        g=ctx(); boot(g); al=g.evaluate("()=>A7HelperUI.all.map(x=>({k:x.pid+':'+x.nid,f:x.file,r:x.n.role,keep:!!x.n.keep,l:x.n.label,t:x.n.target}))")
        for x in al[K-1::M]:
            if x['keep']: continue
            try:
                g.select_option('#a7hAll',x['k']); g.wait_for_load_state('domcontentloaded'); g.wait_for_timeout(900); s=wait_hot(g)
                ok=s and s['cur']==x['k'] and s['hot'] and not s['cover'] and s['inview'] and not s['out'] and (x['r']=='any' or s['role']==x['r'])
                ck(x['l'],ok,f"{x['r']} | {s and s['file']} | ปุ่ม {s and s['hot']}" + ('' if ok else ' '+json.dumps({k:v for k,v in (s or {}).items() if k!='text'},ensure_ascii=False)))
                if not ok: g.screenshot(path=f"{OUT}/bad_{x['k'].replace(':','_')}.png")
            except Exception as e: ck(x['l'],False,str(e)[:150]); boot(g)
            if bad and ERR: print('   ',ERR[-1]); ERR.clear()
        ck('ไม่มีข้อผิดพลาดของหน้า',not g.er,g.er[:3])
    if WHAT=='roles':
        for role in list(HOME)[K-1::M]:
            for w,h in ((1500,900),(390,844)):
                g=ctx(w,h); boot(g,role); g.wait_for_timeout(1200); s=g.evaluate(STATE); ck(f'{role} {w}px แผงอยู่ในจอ',not s['out'] and s['role']==role,s['file']); g.screenshot(path=f'{OUT}/{role}_{w}.png')
                n=g.locator('#a7Helper [data-h=pick]').count()
                for i in range(n if w>1000 else min(n,1)):
                    b=g.locator('#a7Helper [data-h=pick]').nth(i); l=b.inner_text(); b.click(); g.wait_for_timeout(500); s=g.evaluate(STATE); 
                    ck(f'{role} {w}px ทางไป {l}',(bool(s['hot']) and not s['cover']) or 'ไปหน้านี้เลย' in s['text'],s['hot'] or 'ปุ่มไปหน้านี้เลย')
                    if g.locator('#a7Helper.min').count(): g.click('#a7Helper [data-h=min]')
                if n:
                    g.locator('#a7Helper [data-h=open], #a7Helper [data-h=spot]').last.click(); g.wait_for_timeout(1500); s=g.evaluate(STATE); ck(f'{role} {w}px เปิดหน้าของขั้น',bool(s) and not s['out'],s and s['file']); g.screenshot(path=f'{OUT}/{role}_{w}_step.png')
                ck(f'{role} {w}px ไม่มีข้อผิดพลาด',not g.er,g.er[:2]); g.context.close()
    if WHAT=='sandbox':
        g=ctx(); g.goto(f'{BASE}/director-list.html?demo_role=dir_case'); g.wait_for_timeout(1200); g.screenshot(path=OUT+'/chip.png')
        ck('เริ่มต้นเป็นปุ่มเล็ก',g.locator('#a7HelperChip').count()==1 and g.locator('#a7Helper').count()==0)
        base=g.evaluate(DATA); g.click('#a7HelperChip'); g.wait_for_selector('.a7h-hot')
        g.locator('.a7h-hot').click(); g.wait_for_timeout(1500); s=g.evaluate(STATE); ck('กดปุ่มที่ชี้แล้วตามไปหน้าต่อไป',s['file']=='director-sign.html',s['cur'])
        g.select_option('#a7hAll','G1:G1_b'); wait_hot(g); g.locator('.a7h-hot').click(); g.wait_for_timeout(700)
        if g.locator('.swal2-confirm:visible').count(): g.click('.swal2-confirm')
        g.wait_for_timeout(1500); ck('ลงนามในพื้นที่ลองกดทำงานในหน้า',g.evaluate("()=>/ลงนามแล้ว|เสนอผู้มีอำนาจลงนาม/.test(document.body.innerText)")); g.screenshot(path=OUT+'/signed.png')
        raw="()=>{const f=document.createElement('iframe');f.src='about:blank';document.body.append(f);const r=f.contentWindow.localStorage.getItem('a7_director_docs_v1');f.remove();return r}"
        ck('ข้อมูลจริงไม่เปลี่ยน',g.evaluate(raw)==dict(json.loads(base)).get('a7_director_docs_v1'))
        g.goto(BASE+'/director-list.html'); g.wait_for_timeout(1000); ck('เปลี่ยนหน้าแล้วกลับเหมือนเดิม',g.evaluate(DATA)==base)
        for u,role,sel in (('board-resolution.html?case=9816/2569','board_sec',None),('master-data.html','sysadmin','master')):
            g.goto(f'{BASE}/{u}{"&" if "?" in u else "?"}demo_role={role}'); g.wait_for_timeout(1500); b0=g.evaluate("()=>JSON.stringify(Object.keys(localStorage).filter(k=>/ecmis.db.v1|master/.test(k)).map(k=>[k,localStorage[k]]))")
            if sel: g.click('.md-set[data-key="resolution_type"]'); g.click('#btnAdd'); g.fill('#fName','ทดสอบตัวช่วย'); g.click('#frm button[type=submit]'); g.wait_for_timeout(600); ck('เพิ่มข้อมูลหลักเห็นผลในหน้า','ทดสอบตัวช่วย' in g.inner_text('body'))
            else:
                g.fill('#boardOpinion','เห็นชอบตามที่เสนอ'); g.check('input[name=resGroup][value=OTHER]'); g.check('input[name=otherResult][value="7"]'); g.set_input_files('#signedFile',files=[dict(name='a.pdf',mimeType='application/pdf',buffer=b'%PDF-1.4 test')]); g.wait_for_timeout(500)
                g.locator('.action-bar button',has_text='บันทึกมติที่ประชุม').click(); g.wait_for_timeout(800); g.screenshot(path=OUT+'/save.png')
                if g.locator('.swal2-confirm:visible').count(): g.click('.swal2-confirm')
                g.wait_for_timeout(2500); print('   หลังบันทึก',g.url.split('/')[-1]); g.screenshot(path=OUT+'/saved.png')
            b1=g.evaluate("()=>JSON.stringify(Object.keys(localStorage).filter(k=>/ecmis.db.v1|master/.test(k)).map(k=>[k,localStorage[k]]))"); ck('ไม่บันทึกจริง '+u,b0==b1)
        g.click('#a7hLive'); g.wait_for_selector('.swal2-confirm'); g.click('.swal2-cancel'); g.wait_for_timeout(500); ck('ยกเลิกแล้วยังไม่บันทึกจริง',g.evaluate('()=>ECMIS.demoHelper.sandbox()'))
        g.click('#a7hLive'); g.click('.swal2-confirm'); g.wait_for_timeout(1500); ck('เปลี่ยนเป็นบันทึกจริงได้',not g.evaluate('()=>ECMIS.demoHelper.sandbox()') and 'กำลังบันทึกจริง' in g.inner_text('#a7Helper'))
        g.click('#a7Helper [data-h=off]'); g.wait_for_timeout(500); ck('ปิดแล้วเหลือปุ่มเล็ก',g.locator('#a7HelperChip').count()==1 and not g.locator('#a7Helper').is_visible())
        g.goto(BASE+'/master-data.html?helper=0'); g.wait_for_timeout(700); ck('ซ่อนได้',g.locator('#a7HelperChip').count()==0); g.goto(BASE+'/master-data.html'); g.wait_for_timeout(700); ck('ซ่อนต่อเนื่อง',g.locator('#a7HelperChip').count()==0)
        g.goto(BASE+'/flow-guide.html'); g.wait_for_timeout(700); g.click('#btnHelper'); g.wait_for_selector('#a7Helper'); ck('เรียกกลับจากคู่มือได้',True,g.url.split('/')[-1])
        g.goto(BASE+'/flow-guide.html'); g.click('button[data-sc="G1-director"]'); g.wait_for_timeout(1500); ck('ไม่ซ้อนในคู่มือ',g.frame(name='a7guide-frame').locator('#a7Helper,#a7HelperChip').count()==0); ck('ไม่มีข้อผิดพลาดของหน้า',not g.er,g.er[:3])
    if WHAT=='walk':
        # กด "ขั้นถัดไป" ต่อเนื่องจากต้นทางจนจบ เลือกทางแรกหรือทางสุดท้ายเมื่อมีให้เลือก
        starts=[(a,b) for a in ('1-1:P1_p11','4-1:P4_p41','5-1:P5_p51','7-1:P7_p71','G1:G1_a','G2:G2_a','G3:G3_a','G4:G4_a') for b in (0,-1)]
        for st,pick in starts[K-1::M]:
            g=ctx(); boot(g)
            if not g.locator(f'#a7hAll option[value="{st}"]').count(): ck('มีขั้นเริ่ม '+st,False); g.context.close(); continue
            g.select_option('#a7hAll',st); g.wait_for_load_state('domcontentloaded'); g.wait_for_selector('#a7Helper .next'); seen=[]; end=False; why=''
            for _ in range(24):
                g.wait_for_timeout(350); s=g.evaluate(STATE)
                if not s: g.wait_for_selector('#a7Helper .next'); s=g.evaluate(STATE)
                need=g.evaluate('()=>A7HelperUI.cur().n.role')
                if s['cur'] in seen: why='วนซ้ำที่ '+s['cur']; break
                seen.append(s['cur'])
                if need!='any' and s['role']!=need: ck('บทบาทตรงขั้น '+s['cur'],False,s['role']+' ต้องเป็น '+need)
                hop=0
                while g.locator('#a7Helper .next [data-h=choose]').count() and hop<5:
                    q=g.locator('#a7Helper .next [data-h=choose]'); q.nth(0 if pick==0 else q.count()-1).click(); hop+=1
                    try: g.wait_for_timeout(900); g.wait_for_selector('#a7Helper .next')
                    except Exception: pass
                    if g.evaluate('()=>{const c=A7HelperUI.cur();return c.pid+":"+c.nid}')!=s['cur']: break
                if 'จบเส้นทาง' in g.inner_text('#a7Helper'): end=True; break
                if g.evaluate('()=>{const c=A7HelperUI.cur();return c.pid+":"+c.nid}')==s['cur'] and g.locator('#a7Helper .next [data-h=go]').count():
                    g.click('#a7Helper .next [data-h=go]'); g.wait_for_timeout(700); g.wait_for_load_state('domcontentloaded'); g.wait_for_selector('#a7Helper .next')
            ck(f'เดิน {st} ทาง{"แรก" if pick==0 else "สุดท้าย"}',end and len(seen)>0 and not g.er,f'{len(seen)} ขั้น จบที่ {seen[-1]} {why} {g.er[:1]}'); g.context.close()
    if WHAT=='pages':
        g=ctx(); g.goto(BASE+'/inbox.html?demo_role=secgen&helper=1'); g.wait_for_selector('#a7Helper'); hp=g.evaluate("()=>Object.entries(A7Flow.D.pageHelp).filter(([k,v])=>v.title).map(([k])=>k)")
        R={'case-admin-inbox.html':'case_admin','subcommittee-inbox.html':'subcommittee','anonymous-inbox.html':'anon_sub','meeting-report.html':'board_sec','number-registry.html':'board_sec','followup-dashboard.html':'board_sec','board-detail.html':'board','agenda-detail.html':'board_sec','dir-case-support-assign.html':'dir_case'}
        for f in hp:
            g.goto(f"{BASE}/{f}?demo_role={R.get(f,'secgen')}"); g.wait_for_selector('#a7Helper .a7h-b'); g.wait_for_timeout(600); t=g.inner_text('#a7Helper'); here=g.url.split('/')[-1].split('?')[0]
            ck('คำแนะนำ '+f,here==f and 'หน้านี้:' in t,here); g.screenshot(path=f'{OUT}/{f[:-5]}.png')
        # โหมดบันทึกจริงยังบันทึกได้ และค่ากลับไม่ค้างข้ามโหมด
        g=ctx(); g.goto(BASE+'/master-data.html?demo_role=sysadmin&helper=1'); g.wait_for_selector('#a7hLive'); g.click('#a7hLive'); g.wait_for_selector('.swal2-confirm'); g.click('.swal2-confirm'); g.wait_for_timeout(1500)
        g.click('.md-set[data-key="resolution_type"]'); g.click('#btnAdd'); g.fill('#fName','ทดสอบบันทึกจริง'); g.click('#frm button[type=submit]'); g.wait_for_timeout(600); g.reload(); g.wait_for_timeout(1200)
        ck('โหมดบันทึกจริงบันทึกได้',g.evaluate("()=>Object.keys(localStorage).some(k=>(localStorage[k]||'').includes('ทดสอบบันทึกจริง'))"))
        ck('ไม่มีข้อผิดพลาดของหน้า',not g.er,g.er[:3])
print('bad',bad); sys.exit(1 if bad else 0)
