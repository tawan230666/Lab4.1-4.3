# Comparison: Node.js HTTP Server vs Express

## ภาพรวม
- **HTTP (native)**: เบา ควบคุมละเอียด ต้องเขียน routing/headers เอง เหมาะกับเดโมเล็ก ๆ หรือ service เล็ก
- **Express**: มี Router/Middleware ครบ โครงสร้างชัด ขยายง่าย เหมาะกับงานจริง/โปรดักชัน

## เทียบหัวข้อสำคัญ
### 1) โครงสร้างโค้ด
- HTTP: ใช้ `http.createServer()` ทุก route อยู่ใน callback เดียว โค้ดยาวเมื่อ endpoint เยอะ
- Express: แยก routes/middlewares ได้ อ่านง่ายและดูแลง่ายกว่า

### 2) Routing
- HTTP: ต้อง parse URL/regex เอง
- Express: `/:id`, query, error handler ทำได้สะดวก

### 3) JSON & Headers
- HTTP: ต้องตั้ง header และ `JSON.stringify` เอง
- Express: `res.json()` ง่ายและปลอดภัยกว่า

### 4) Middleware & Ecosystem
- HTTP: ต้องทำเองทุกอย่าง
- Express: มีแพ็กเกจเสริมจำนวนมาก (cors, morgan, helmet ฯลฯ)

### 5) DX (Developer Experience)
- Express: โหมด dev + โครงสร้างไฟล์ชัดเจน Debug ง่ายกว่า

## บทสรุป
- ต้องการเบา/ควบคุมละเอียด/เรียนรู้พื้นฐาน -> HTTP
- ต้องการสร้าง REST API ที่ขยายง่าย/ดูแลยาว -> Express
