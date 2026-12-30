# -*- coding: utf-8 -*-
"""สร้าง assets/a7-flow-data.js จาก node_map.py (ผัง Process Final 8 กระบวนการ) + dfd_l1.json (ข้อมูลเข้า-ออก) + case_status.json (สถานะเรื่องตัวอย่าง)
วิธีใช้: python scripts/flow-data/build_flow_data.py assets/a7-flow-data.js"""
import json, re, sys
from pathlib import Path
HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
from node_map import PAGES, SCEN, OV, LESSONS, PAGE_HELP
rd = lambda f: json.loads((HERE / f).read_text(encoding='utf-8')) if (HERE / f).exists() else {}
DFD, ST = rd('dfd_l1.json'), rd('case_status.json')
ABBR = dict(zip('12345678', ['RCV', 'SCR', 'ANL', 'AGD', 'RES', 'ORD', 'RUL', 'SRH']))
pages, procs = [], []
for num, name, lanes, nodes, edges in PAGES:
    ns = []
    for n in nodes:
        n = dict(n, laneRole='')
        if n['type'] in ('task', 'decision'):
            n.update(proc='P' + num, code='', stepName=n['label'] if n['step'] else '', owner=n['lane'], rules=[], pending=[], caseStatus=ST.get(n['case'], ''))
            if not n['case']: n['case'] = '—'
            if n['step']: n['label'] = f"{n['step']} {n['label']}"
        ns.append(n)
    ids = {n['id'] for n in ns}
    assert all(e[0] in ids and e[1] in ids for e in edges), num
    pages.append(dict(id=f'{num}-1', proc='P' + num, title=f'{num} {name}', sub=' · '.join(n['label'] for n in ns if n.get('step') and n['type'] == 'task'), lanes=lanes, nodes=ns,
                      edges=[{'from': e[0], 'to': e[1], 'label': e[2] if len(e) > 2 else ''} for e in edges]))
    d = DFD.get(num, {})
    procs.append(dict(id='P' + num, num=num, name=name, abbr=ABBR[num], inputs=d.get('in', []), outputs=d.get('out', [])))
# บทเรียนเฉพาะหน้าจอ: แยกจากผัง จึงไม่แสดงในหน้าผังกระบวนงาน
lessons = []
for pid, title, lprocs, lanes, nodes, edges in LESSONS:
    ns = [dict(n, laneRole='', owner=n['lane'], rules=[], pending=[], caseStatus=ST.get(n['case'], ''), case=n['case'] or '—') if n['type'] in ('task', 'decision') else dict(n, laneRole='') for n in nodes]
    ids = {n['id'] for n in ns}
    assert all(e[0] in ids and e[1] in ids for e in edges), pid
    lessons.append(dict(id=pid, procs=lprocs, title=title, lanes=lanes, nodes=ns, edges=[{'from': e[0], 'to': e[1], 'label': e[2] if len(e) > 2 else ''} for e in edges]))
PG = {p['id']: p for p in pages + lessons}

def walk(start, choices):
    pid, nid = start; path, roles = [], []
    for _ in range(200):
        p = PG[pid]; n = next(x for x in p['nodes'] if x['id'] == nid)
        if n['type'] in ('task', 'decision'):
            path.append(f'{pid}:{nid}')
            if n['type'] == 'task' and n['role'] not in roles: roles.append(n['role'])
        if n['type'] == 'end': return path, roles
        if n['type'] == 'connector' and n['label'].startswith('ไป'):
            src, pid = pid, re.search(r'\d-\d', n['label'])[0]
            nid = n['entry'] or next(x['id'] for x in PG[pid]['nodes'] if x['type'] == 'connector' and x['label'].startswith('จาก') and src in x['label'])
            continue
        outs = [e for e in p['edges'] if e['from'] == nid]
        assert outs, (pid, nid, 'ไม่มีทางออก')
        e = outs[0]
        if n['type'] in ('decision', 'gateway'):
            c = choices[nid]  # ทุกจุดตัดสินใจบนเส้นทางต้องมีคำตอบตั้งต้น
            e = outs[c] if isinstance(c, int) else next(o for o in outs if o['label'] == c)
        nid = e['to']
    raise SystemExit('เส้นทางวน ' + str(start))

scen = []
for s in SCEN:
    path, roles = walk(s['start'], s['choices'])
    ov = s.get('overrides') or {}
    ov = {k: dict(v, caseStatus=ST.get(v['case'], '')) for k, v in (OV[ov] if isinstance(ov, str) else ov).items()}
    scen.append(dict(id=s['id'], name=s['name'], line=s['line'], option='B', objective=s['objective'], outcome=s['outcome'], roles=roles,
                     byOption={'B': dict(start=list(s['start']), choices=s['choices'], path=path, notes=[], overrides=ov)}))
    print(s['id'], len(path), roles)
data = dict(version='2026-12-30', source=dict(userFlow='กิจกรรมที่ 7 Process Final (8 กระบวนการ) ฉบับ 30/12/2569', book='เล่ม 4.1 กิจกรรมที่ 7', verified='เปิดหน้าจอและเดินครบทุกเส้นทาง 30/12/2569 (ข้อมูลตัวอย่างในเครื่อง)'),
            processes=procs, pages={'B': pages}, lessons=lessons, pageHelp=PAGE_HELP, aliases={}, screens={}, rules={}, pendingConfirm={}, scenarios=scen, mappingReport=[],
            externals=[dict(id='X-CMP', name='ระบบกระบวนการดำเนินงานเรื่องร้องเรียนกล่าวหา', rel='ส่งรายงานการไต่สวนและเรื่องเสนอพิจารณา'), dict(id='X-EOF', name='ระบบงานสารบรรณ สำนักงาน ป.ป.ท. (e-Office)', rel='ออกเลขหนังสือทุกขั้นที่มีการขอเลข (ต้นแบบจำลอง)')])
Path(sys.argv[1]).write_text('/* สร้างอัตโนมัติด้วย scripts/flow-data/build_flow_data.py — ห้ามแก้มือ (แก้ที่ node_map.py แล้วสร้างใหม่) */\nwindow.A7FLOW = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
