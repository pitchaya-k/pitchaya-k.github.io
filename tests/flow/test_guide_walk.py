"""เดินทุกสถานการณ์ในคู่มือจนจบ: เป้าหมายพบ/กดได้, สลับบทบาท, ไม่มีคำขอเขียนหลุด"""
import sys,json
from playwright.sync_api import sync_playwright
BASE=sys.argv[1]; OUT=sys.argv[2]; bad=0
import os; os.makedirs(OUT,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge',args=['--lang=th-TH']); c=b.new_context(viewport={'width':1600,'height':900},locale='th-TH')
    leaked=[]
    def rt(r):
        u=r.request.url
        if 'localhost' in u or u.startswith(('data:','blob:')): return r.continue_()
        if 'supabase' in u and r.request.method!='GET': leaked.append(u)
        return r.abort()
    c.route('**/*',rt); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:150]))
    g.goto(BASE+'/flow-guide.html'); g.wait_for_timeout(1500); g.screenshot(path=OUT+'/start.png')
    ids=g.eval_on_selector_all('button[data-sc]','e=>e.map(x=>x.dataset.sc)'); seen={}
    # argv[3] = ส่วนที่/จำนวนส่วน เช่น 1/3 ใช้แบ่งสถานการณ์รันพร้อมกัน
    if len(sys.argv)>3: k,m=map(int,sys.argv[3].split('/')); ids=ids[k-1::m]
    for sid in ids:
        g.goto(BASE+'/flow-guide.html'); g.wait_for_timeout(600); g.click(f'button[data-sc="{sid}"]'); g.wait_for_timeout(1500); n=0
        while n<60:
            n+=1
            s=g.evaluate("()=>{const s=JSON.parse(localStorage.getItem('ecmis_a7_demo'));return {cur:s.current_step_id,found:s.targetFound,hand:!!s.handover}}")
            if s['hand']: g.click('#bHand'); g.wait_for_timeout(1500); continue
            nid=s['cur'].split(':')[1]
            info=g.evaluate("([p,n])=>{const x=A7Flow.nodeOf('B',p,n);return {t:x.type,l:x.label,u:x.url}}",s['cur'].split(':'))
            if info['t']=='end': break
            if g.locator('#guidePanel [data-ch]').count():
                g.locator('#guidePanel [data-ch].is-def').first.click(); g.wait_for_timeout(1300); continue
            fr=g.frame(name='a7guide-frame')
            for _ in range(12):
                if fr.locator('.a7g-target').count(): break
                g.wait_for_timeout(400)
            k=(sid if nid in('P1_p11','P4_p41','P5_p52','P5_p53','P5_p531') else '')+nid
            if k not in seen:
                T=fr.locator('.a7g-target'); ok=T.count()>0
                txt=T.first.inner_text()[:50].replace('\n',' ') if ok else '-'
                np=fr.locator('.no-permission').count(); h=fr.evaluate("()=>(document.querySelector('.page-head h1')||document.querySelector('h1')||{innerText:''}).innerText.slice(0,45)")
                seen[k]=1; print(('OK ' if ok and not np else 'BAD'),sid,info['l'][:45],'| h1:',h,'| target:',txt,'| noperm' if np else ''); bad+= (not ok) or np>0
                g.screenshot(path=f'{OUT}/{k}.png')
                if ok:
                    try: T.first.click(timeout=3000)
                    except Exception: T.first.click(force=True)
                    g.wait_for_timeout(600)
            if g.is_disabled('#bNext'):
                if not g.is_disabled('#bSkip'): g.click('#bSkip'); g.wait_for_timeout(200)
            g.click('#bNext'); g.wait_for_timeout(1300)
        print('==',sid,'จบที่',info['l'],'ใน',n,'รอบ')
    print('leaked',leaked,'errors',er[:5],'bad',bad)
