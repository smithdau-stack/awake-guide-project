# LazyOnion

เว็บรวมข้อมูลและเครื่องมือ โดย Awake เป็นหัวข้อหนึ่งในนั้น

เว็บ static ไม่มี build ไม่มี server

## รันในเครื่อง
เปิดโฟลเดอร์ใน VS Code → ติดตั้ง extension **Live Server** → คลิกขวา `index.html` → Open with Live Server

## โครงสร้าง
- `index.html` + `css/home.css` + `js/home.js` หน้าแรก
- `js/site.js` รายชื่อหัวข้อ เครื่องมือ และลิงก์ติดต่อ (แก้ตรงนี้)
- `css/site.css` สี ฟอนต์ และแถบบนที่ใช้ร่วมกันทุกหน้า
- `awake/` หัวข้อ Awake (หน้าแรกดึงรายชื่อบอสจาก `awake/bosses.js` ด้วย): `app.js` การทำงาน (จุดรูนอยู่ที่ `ROUTE`), `bosses.js` ข้อมูลบอส
- `assets/` รูปและฟอนต์

## เพิ่มหัวข้อใหม่
1. สร้างโฟลเดอร์ เช่น `myguide/index.html` ใส่ `<html lang="th" data-root="../" data-page="ชื่อหัวข้อ">` แล้วเรียก `../css/site.css` กับ `../js/site.js` (วาง script ไว้ท้าย body)
2. เพิ่มหัวข้อ (`name`, `title`, `server`, `img`, `desc`, `url`, `tools`) ใน `topics` ที่ `js/site.js` หน้าแรกกับช่องค้นหาจะอัปเดตเอง

## ขึ้นเว็บ
1. สร้าง repo บน GitHub แล้ว push โฟลเดอร์นี้
2. เข้า Cloudflare Pages / Vercel / Netlify → Import repo
3. Framework = None, ไม่ต้องใส่ build command, output = โฟลเดอร์หลัก
4. ซื้อ domain แล้วผูกในหน้า Domains ของผู้ให้บริการ

## ต้องเช็กก่อนเปิดสาธารณะ
- [ ] ลองจำ Text กับแคปจากเกมจริง
- [x] ใส่เครดิตและลิงก์ RateMyServer (รูป minimap ยังโหลดตรงจากเว็บเขา ถ้าเขาขอให้เอาออกต้องเปลี่ยน)
- [ ] เทียบแมพบอสกับเซิร์ฟ Classic
- [ ] ลองบนมือถือ
- [ ] ชื่อ domain ไม่ใช้คำว่า Ragnarok (เครื่องหมายการค้า)

ข้อมูลผู้ใช้ (Text, บันทึก) เก็บใน localStorage ของเบราว์เซอร์แต่ละคน
