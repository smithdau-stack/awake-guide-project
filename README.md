# สารบัญ Awake

เว็บ static ไม่มี build ไม่มี server

## รันในเครื่อง
เปิดโฟลเดอร์ใน VS Code → ติดตั้ง extension **Live Server** → คลิกขวา `index.html` → Open with Live Server

## โครงสร้าง
- `index.html` โครงหน้าเว็บ
- `css/style.css` สีและหน้าตา
- `js/app.js` การทำงาน 3 ฟีเจอร์ (จุดรูนอยู่ที่ `ROUTE`)
- `js/bosses.js` ข้อมูลบอส (แก้ตรงนี้)
- `assets/` รูปและฟอนต์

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
