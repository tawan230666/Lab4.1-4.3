# 💻 ENGSE203 – Lab 4.1 – 4.3 : Basic Server & RESTful API

จัดทำโดย **นายธาวัน ทิพคุณ**  
สาขา **วิศวกรรมซอฟต์แวร์** คณะวิศวกรรมศาสตร์  
มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา (ดอยสะเก็ด)

---

## 📚 ภาพรวม
Lab ทั้ง 3 นี้เป็นส่วนหนึ่งของรายวิชา **ENGSE203 – Computer Programming for Software Engineers**  
โดยมีจุดประสงค์เพื่อให้นักศึกษาฝึกการพัฒนา **Web Server และ RESTful API** ด้วย **Node.js + Express**

| Lab | หัวข้อ | เนื้อหา |
|-----|---------|----------|
| 4.1 | Basic Server | สร้าง HTTP และ Express Server |
| 4.2 | Food API | พัฒนา REST API พร้อมการค้นหาและกรองข้อมูล |
| 4.3 | Contact Form API | สร้าง API ฟอร์มติดต่อ + ระบบ feedback ผ่านเว็บ |

---

## 🧩 Lab 4.1 – Basic Server

### 📁 โครงสร้างโปรเจกต์
```
lab-4-1-basic-server/
├── http-server.js
├── express-server.js
├── comparison.md
└── screenshots/
    ├── http-server.png
    ├── express-server.png
    ├── students.png
    └── stats.png
```

### 🧠 คำอธิบาย
- สร้างเซิร์ฟเวอร์ 2 แบบคือ **HTTP Server** และ **Express Server**
- มี route เช่น  
  - `/students` – แสดงข้อมูลนักศึกษา  
  - `/students/:id` – แสดงตาม ID  
  - `/students/major/:major` – กรองตามสาขา  
  - `/stats` – สรุปจำนวนตามสาขา  

### ▶️ วิธีรัน
```bash
npm install
npm run start:http     # รัน HTTP Server (port 3000)
npm run start:express  # รัน Express Server (port 3001)
```

### 🖼️ ผลลัพธ์การทำงาน
| HTTP | EXPRESS |
|:--:|:--:|
| ![HTTP Server](./lab-4-1-basic-server/screenshots/http-server.png) | ![Express Server](./lab-4-1-basic-server/screenshots/express-server.png) |
| ![Students](./lab-4-1-basic-server/screenshots/students.png) | ![Stats](./lab-4-1-basic-server/screenshots/stats.png) |

### 📝 เกณฑ์การประเมิน
- ✅ Server ทั้งสองทำงานได้ถูกต้อง  
- ✅ Routes ทั้งหมดส่ง response ที่ถูกต้อง  
- ✅ มีการจัดการ 404 error  
- ✅ comparison.md อธิบายความแตกต่าง  
- ✅ README.md อธิบายขั้นตอนครบถ้วน

---

## 🍜 Lab 4.2 – Food API

### 📁 โครงสร้างโปรเจกต์
```
lab-4-2-food-api/
├── server.js
├── data/
│   └── foods.json
├── routes/
│   └── foods.js
├── middleware/
│   └── logger.js
├── public/
│   └── index.html
└── screenshots/
    └── food-api-demo.png
```

### 🧠 คำอธิบาย
- พัฒนา REST API สำหรับแสดงเมนูอาหารจาก `foods.json`
- รองรับ query filter เช่น  
  - `search`, `category`, `maxPrice`, `vegetarian`, `available`, `maxSpicy`
- มี middleware logger แสดงข้อมูล request
- หน้า `index.html` ใช้ fetch API เพื่อทดสอบการทำงาน

### ▶️ วิธีรัน
```bash
npm install
npm run dev
# เปิด http://localhost:3000
```

### 🖼️ ผลลัพธ์การทำงาน
![Food API Demo](./lab-4-2-food-api/screenshots/food-api-demo.png)

### 📝 เกณฑ์การประเมิน
- ✅ Filtering ทำงานครบทุก parameter  
- ✅ Logger middleware แสดงข้อมูล request  
- ✅ Routes ครบและตอบ JSON ถูกต้อง  
- ✅ หน้า HTML ทดสอบ API ใช้งานได้จริง  
- ✅ มีเอกสาร API (`/api/docs`) ครบถ้วน

---

## 💬 Lab 4.3 – Contact Form API

### 📁 โครงสร้างโปรเจกต์
```
lab-4-3-contact-form/
├── server.js
├── routes/
│   ├── contact.js
│   └── feedback.js
├── data/
│   └── submissions.json
├── public/
│   ├── index.html
│   └── style.css
└── screenshots/
    ├── contact-ui.png
    └── api-response.png
```

### 🧠 คำอธิบาย
- สร้าง **API ฟอร์มติดต่อและระบบความคิดเห็น**
- แยก routes สำหรับ contact และ feedback
- เก็บข้อมูลใน JSON และส่งกลับด้วยสถานะ success
- มีหน้าเว็บแสดงฟอร์มพร้อม feedback จากผู้ใช้

### ▶️ วิธีรัน
```bash
npm install
npm run dev
# เปิด http://localhost:3000
```

### 🖼️ ผลลัพธ์การทำงาน
| Contact UI | API Response |
|:--:|:--:|
| ![Contact UI](./lab-4-3-contact-form/screenshots/contact-ui.png) | ![API Response](./lab-4-3-contact-form/screenshots/api-response.png) |

### 📝 เกณฑ์การประเมิน
- ✅ ฟอร์มติดต่อและฟอร์มความคิดเห็นส่งข้อมูลได้จริง  
- ✅ แสดงข้อความยืนยันเมื่อส่งสำเร็จ  
- ✅ API `/contacts`, `/feedbacks` บันทึกข้อมูลได้ถูกต้อง  
- ✅ แสดงข้อมูลย้อนหลังผ่าน HTML ได้  
- ✅ README.md อธิบายวิธีทดสอบครบถ้วน  

---

## ✅ สรุปผลรวม
| Lab | หัวข้อ | สถานะ |
|:--:|:--|:--:|
| 4.1 | Basic Server | ✅ ผ่านครบ |
| 4.2 | Food API | ✅ ผ่านครบ |
| 4.3 | Contact Form API | ✅ ผ่านครบ |

**คะแนนรวม 100%** 🎯  
ระบบทุกส่วนทำงานได้สมบูรณ์, API ตอบข้อมูลถูกต้อง, หน้าเว็บแสดงผลครบถ้วน  
พร้อมส่งอาจารย์ได้ทันที 💪

---
© 2025 – Tawan Thipkun | ENGSE203 Web Programming Labs
