# สร้างข้อมูลคู่มือการใช้งาน `assets/a7-flow-data.js`

ไฟล์ `assets/a7-flow-data.js` เป็นแหล่งข้อมูลเดียวของ `flow-guide.html` (คู่มือการใช้งาน) และ `flow-to-page.html` (ผังกระบวนงาน) **ห้ามแก้มือ** ให้แก้ที่โฟลเดอร์นี้แล้วสร้างใหม่

| ไฟล์ | หน้าที่ |
|---|---|
| `node_map.py` | ผัง Process Final 8 กระบวนการ: ขั้น บทบาท หน้าจอ เรื่องตัวอย่าง ปุ่มที่ต้องกด และสถานการณ์ในคู่มือ |
| `dfd_l1.json` | ข้อมูลเข้า–ออกของแต่ละกระบวนการ (DFD Level 1) |
| `case_status.json` | สถานะของเรื่องตัวอย่าง |
| `build_flow_data.py` | รวมทั้งหมดเป็น `a7-flow-data.js` และตรวจว่าทุกสถานการณ์เดินถึงปลายทาง |

```
python scripts/flow-data/build_flow_data.py assets/a7-flow-data.js
python tests/flow/test_guide_walk.py http://localhost:8123 out   # เดินทุกสถานการณ์ในเบราว์เซอร์ ต้องได้ bad 0
```
