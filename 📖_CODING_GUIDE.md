# 📖 CYBERTECH - คู่มือโค้ดสำหรับมือใหม่

> **โปรเจกต์นี้ทำไม?**  
> ร้านค้าออนไลน์สไตล์ Cyberpunk ขายเทคโนโลยีล้ำสมัย ✨

---

## 📁 **โครงสร้างไฟล์ทั้งหมด**

```
c:\Users\MSI-IHCK\Desktop\กก\
├── 📄 index.html              ← หน้าแรก (Home)
├── 📄 login.html              ← หน้าเข้าสู่ระบบ
├── 📄 admin-login.html        ← หน้าล็อกอินแอดมิน
├── 📄 admin.html              ← แดชบอร์ดแอดมิน
├── 📄 Shop Gallery.html       ← หน้าร้านค้า
├── 📄 contact.html            ← หน้าติดต่อ
├── 📄 Profile.html            ← หน้าแนะนำทีม
├── 🎨 style.css               ← ไฟล์สไตล์ (ดีไซน์)
├── 🔧 script.js               ← ไฟล์ JavaScript หลัก
└── 🔧 admin.js                ← ไฟล์ JavaScript สำหรับแอดมิน
```

---

# 🔧 **script.js - ไฟล์เจอที่สำคัญ**

## **1️⃣ ส่วน: ข้อมูลสินค้า (PREMIUM_PRODUCTS)**

### **ทำอะไร?**
เก็บข้อมูลสินค้า 20 ชิ้น (GPU, CPU, AI, Gadget)

### **ตัวอย่างโครงสร้าง:**
```javascript
{ 
    id: 'gpu1',              // ← รหัสสินค้า (ไม่ซ้ำกัน)
    category: 'gpu',         // ← หมวดหมู่ (gpu/cpu/ai/gadget)
    name: 'NVIDIA RTX 4090',  // ← ชื่อสินค้า
    price: 65900,            // ← ราคา (บาท)
    stock: 5,                // ← จำนวนคงคลัง
    img: 'https://...',      // ← ลิงก์รูปภาพ
    detail: 'The King...'    // ← คำอธิบายสินค้า
}
```

### **เปลี่ยนยังไง?**

#### **เพิ่มสินค้าใหม่:**
```javascript
{ 
    id: 'gpu6',  // สร้างรหัสใหม่
    category: 'gpu',
    name: 'RTX 4080 Ti',  // ชื่อใหม่
    price: 95000,  // ราคาใหม่
    stock: 3,
    img: 'https://link-รูป-ใหม่',
    detail: 'รายละเอียดใหม่'
}
```

#### **แก้สินค้าเก่า:**
ค้นหา `gpu1` → เปลี่ยนค่าที่ต้องการ (price, stock, etc.)

#### **ลบสินค้า:**
ค้นหา `gpu1` → ลบทั้งบรรทัด `{ id: 'gpu1', ... }`

---

## **2️⃣ ส่วน: ระบบฐานข้อมูล (DB Object)**

### **ทำอะไร?**
เก็บข้อมูลลงในคอมพิวเตอร์ของผู้ใช้ (Local Storage)

### **ประกอบด้วย:**
```javascript
const DB = {
    getData(key)    // ← ดึงข้อมูลออกมา
    setData(key, val)  // ← เก็บข้อมูลลงไป
    init()          // ← เตรียมข้อมูลตั้งแต่เริ่ม
    getCurrentUser() // ← ดูว่าใครล็อกอินอยู่
}
```

### **ข้อมูลที่เก็บ:**
```javascript
localStorage.setItem('cyber_products', [...])  // สินค้า 20 ชิ้น
localStorage.setItem('cyber_cart', [...])      // ตะกร้าสินค้า
localStorage.setItem('cyber_orders', [...])    // รายการสั่งซื้อ
localStorage.setItem('cyber_users', [...])     // สมาชิกทั้งหมด
```

### **เปลี่ยนยังไง?**
✅ ไม่ต้องแก้ส่วนนี้ - ทำงานอัตโนมัติ

---

## **3️⃣ ส่วน: ระบบเพลง (Music System)**

### **ทำอะไร?**
เล่นเพลงในพื้นหลัง + จำเวลาเพลงเมื่อเปลี่ยนหน้า

### **ฟังก์ชันหลัก:**

#### **injectMusicPlayer()**
```javascript
// ✅ ทำอะไร: สร้างปุ่มเล่นเพลง + audio element
// ✅ เรียกใช้: อัตโนมัติในทุกหน้า
// ✅ เปลี่ยนยังไง: ต้องเปลี่ยนในทีละอย่างนี้:

<source src="https://pixabay.com/music/download/music-XXXXX.mp3" type="audio/mpeg">
//                                                        ↑↑↑↑↑
//                              ← แทนที่เป็นเลขเพลงใหม่
```

#### **initMusicSystem()**
```javascript
// ✅ ทำอะไร: 
//   - บันทึกเวลาเพลง (sessionStorage.audioTime)
//   - บันทึกสถานะ Play/Pause
//   - จำเพลงได้เมื่อเปลี่ยนหน้า

// ✅ ตัวแปรที่เก็บเวลา:
sessionStorage.setItem('audioTime', audio.currentTime)  // เวลาปัจจุบัน
sessionStorage.setItem('audioPlaying', 'true')          // กำลังเล่น?
```

### **เปลี่ยนยังไง?**

#### **เปลี่ยนปริมาณเสียง:**
```javascript
audio.volume = 0.4;  // ← 0.4 = 40% เสียง
// เปลี่ยนเป็น 0.2 ถ้าต้องเงียบลง หรือ 0.8 ถ้าต้องดัง
```

#### **เปลี่ยนเพลง:**
```javascript
// ที่บรรทัด:
<source src="https://pixabay.com/music/download/music-464020.mp3">

// เปลี่ยน 464020 เป็นเลขเพลงใหม่ (ได้จาก Pixabay)
```

---

## **4️⃣ ส่วน: ระบบร้านค้า (ShopUI Object)**

### **ทำอะไร?**
- 🛍️ แสดงสินค้าในหน้า Shop
- 🛒 เพิ่มสินค้าลงตะกร้า
- 🏷️ กรองตามหมวดหมู่ (GPU/CPU/AI)

### **ฟังก์ชันหลัก:**

#### **ShopUI.render(category)**
```javascript
// ✅ ทำอะไร: วาดสินค้าลงหน้าจอ
// ✅ ใช้ยังไง: 
ShopUI.render('all')       // แสดงทั้งหมด
ShopUI.render('gpu')       // แสดงแค่ GPU
ShopUI.render('cpu')       // แสดงแค่ CPU
```

#### **ShopUI.addToCart(id)**
```javascript
// ✅ ทำอะไร: เพิ่มสินค้าลงตะกร้า
// ✅ ใช้ยังไง:
ShopUI.addToCart('gpu1')   // เพิ่ม GPU 1 ลงตะกร้า
// → โปรแกรมจะตรวจสอบ:
//   1. ล็อกอินแล้วหรือ?
//   2. สินค้าเหลือหรือ?
//   3. ถ้าเก่าแล้ว ให้เพิ่ม qty แทน
```

#### **ShopUI.updateNavbar()**
```javascript
// ✅ ทำอะไร: อัปเดตจำนวนสินค้าในตะกร้า (ตัวเลขแดง)
// ✅ ใช้ยังไง: อัตโนมัติ
```

### **เปลี่ยนยังไง?**
ปกติไม่ต้องแก้ให้ทำงานอัตโนมัติ

---

## **5️⃣ ส่วน: AI Background Animation**

### **ทำอะไร?**
วาดจุดสี + เส้นเชื่อมบนพื้นหลัง (ใช้ Canvas)

### **โดยละเอียด:**

```javascript
class Particle {
    constructor() {
        this.x = Math.random() * width;  // ตำแหน่งซ้าย-ขวา
        this.y = Math.random() * height; // ตำแหน่งบน-ล่าง
        this.vx = (Math.random() - 0.5) * 1.5;  // ความเร็วแกน X
        this.vy = (Math.random() - 0.5) * 1.5;  // ความเร็วแกน Y
        this.size = Math.random() * 2 + 1;      // ขนาดจุด
        this.color = Math.random() > 0.5 ? '#00f2ff' : '#ff0055';  // สี
    }
}
```

### **เปลี่ยนยังไง?**

#### **เปลี่ยนจำนวนจุด:**
```javascript
// เดิม: 80 จุด (Desktop) / 40 จุด (Mobile)
for(let i=0; i<(window.innerWidth<768?40:80); i++) 

// เปลี่ยนเป็น:
for(let i=0; i<(window.innerWidth<768?60:120); i++)  // เพิ่มจุด
```

#### **เปลี่ยนสี:**
```javascript
// เดิม: สีฟ้า + ชมพู
this.color = Math.random() > 0.5 ? '#00f2ff' : '#ff0055';

// เปลี่ยนเป็น: สีฟ้า + เขียว
this.color = Math.random() > 0.5 ? '#00f2ff' : '#00ff00';

// หรือ: ม่วง + ชมพู
this.color = Math.random() > 0.5 ? '#aa00ff' : '#ff0055';
```

#### **เปลี่ยนความเร็ว:**
```javascript
// เดิม: ความเร็ว 1.5
this.vx = (Math.random() - 0.5) * 1.5;

// เร็วกว่า:
this.vx = (Math.random() - 0.5) * 3;

// ช้ากว่า:
this.vx = (Math.random() - 0.5) * 0.5;
```

#### **เปลี่ยนระยะห่างเส้น:**
```javascript
// เดิม: เส้นถ้าใกล้กว่า 150px
if(dist < 150){

// เพิ่มเส้น (ใกล้ขึ้น):
if(dist < 200){

// ลดเส้น (ไกลขึ้น):
if(dist < 100){
```

---

# 🎨 **style.css - ไฟล์ดีไซน์**

## **หมวดหลัก:**

### **1. ตัวแปรสี (Variables)**
```css
:root {
    --primary: #00f2ff;      /* สีฟ้า */
    --secondary: #ff0055;    /* สีชมพู */
    --bg-dark: #050505;      /* พื้นหลังดำ */
}
```

### **2. Neon Buttons**
```css
.btn-neon {
    border: 2px solid var(--primary);  /* ขอบสีฟ้า */
    color: var(--primary);              /* ข้อความสีฟ้า */
}
.btn-neon:hover {
    background: var(--primary);        /* เมื่อ Hover เต็มสี */
}
```

### **3. Music Widget**
```css
.music-widget {
    position: fixed;           /* อยู่กับที่ตามหน้าจอ */
    bottom: 30px;             /* ห่างจากล่าง 30px */
    left: 30px;               /* ห่างจากซ้าย 30px */
}
```

### **4. Equalizer Animation**
```css
.equalizer {
    display: flex;
    gap: 3px;
}
.equalizer span {
    animation: bounce 1s infinite;  /* เต้นแบบวนซ้ำ */
}
```

## **เปลี่ยนยังไง?**

### **เปลี่ยนสีหลัก:**
```css
:root {
    --primary: #00ff00;    /* เปลี่ยนฟ้าเป็นเขียว */
    --secondary: #ffff00;  /* เปลี่ยนชมพูเป็นเหลือง */
}
```

### **เปลี่ยนตำแหน่ง Music Widget:**
```css
.music-widget {
    bottom: 50px;   /* ห่างจากล่าง 50px (ดั้งเดิม 30) */
    left: 50px;     /* ห่างจากซ้าย 50px (ดั้งเดิม 30) */
}
```

### **เปลี่ยนความเร็ว Equalizer:**
```css
.equalizer span {
    animation: bounce 0.5s infinite;  /* เร็วกว่า (ดั้งเดิม 1s) */
}
```

---

# 🔧 **admin.js - ระบบแอดมิน**

## **ทำอะไร?**
จัดการสินค้า, ดูยอดขาย, ดูสมาชิก

## **ฟังก์ชันหลัก:**

### **AdminApp.showTab(tabName)**
```javascript
// ✅ ทำอะไร: เปลี่ยนแท็บ (Dashboard/Orders/Products/Users)
// ✅ ใช้ยังไง:
AdminApp.showTab('dashboard')   // แสดง Dashboard
AdminApp.showTab('products')    // แสดง Products
AdminApp.showTab('orders')      // แสดง Orders
AdminApp.showTab('users')       // แสดง Users
```

### **AdminApp.renderProducts()**
```javascript
// ✅ ทำอะไร: แสดงตารางสินค้า
// ✅ มีปุ่ม:
//   - ✏️ Edit = แก้ไขสินค้า
//   - 🗑️ Delete = ลบสินค้า
```

### **AdminApp.saveProduct()**
```javascript
// ✅ ทำอะไร: บันทึกสินค้าใหม่ หรือแก้ไขเก่า
// ✅ ฟิลด์ที่ต้องกรอก:
//   - p-name: ชื่อสินค้า
//   - p-cat: หมวดหมู่ (gpu/cpu/ai/gadget)
//   - p-price: ราคา
//   - p-stock: จำนวนคงคลัง
//   - p-img: ลิงก์รูปภาพ
//   - p-desc: คำอธิบาย
```

---

# 📄 **HTML Files - หน้าเว็บ**

## **index.html (หน้าแรก)**

### **มี 3 ส่วน:**

#### **1. Music Widget**
```html
<div class="music-widget">
    <!-- เครื่องเล่นเพลง ที่มุมซ้ายล่าง -->
    <audio id="bgMusic" loop>
        <source src="https://pixabay.com/music/download/music-464020.mp3">
    </audio>
</div>
```

#### **2. Navbar**
```html
<nav class="navbar">
    <!-- เมนูด้านบน (HOME, SHOP, TEAM, CONTACT, ADMIN) -->
</nav>
```

#### **3. Hero Section**
```html
<header>
    <!-- ส่วนประเด็นหลัก (ปุ่ม ENTER SHOP, MEMBER LOGIN) -->
</header>
```

## **login.html (หน้าเข้าสู่ระบบ)**

### **มี 2 mode:**

#### **Mode 1: Login**
```html
<input id="l-user" placeholder="Username">   <!-- ชื่อผู้ใช้ -->
<input id="l-pass" placeholder="Passcode">   <!-- รหัสผ่าน -->
```

#### **Mode 2: Register**
```html
<input id="r-name" placeholder="Full Name">  <!-- ชื่อจริง -->
<input id="r-user" placeholder="Desired Username">  <!-- ชื่อผู้ใช้ที่ต้องการ -->
<input id="r-pass" placeholder="Password">   <!-- รหัสผ่าน -->
<input id="r-addr" placeholder="Delivery Address">  <!-- ที่อยู่ส่งของ -->
```

---

## 🎯 **สรุปการแก้ไขทั่วไป**

### **อยากเปลี่ยนเพลง?**
```
ค้นหา: music-464020
เปลี่ยนเป็น: music-XXXXX (เลขเพลง Pixabay)
อยู่ที่: script.js, index.html, login.html, Shop Gallery.html, admin.html, Profile.html, contact.html
```

### **อยากเพิ่มสินค้า?**
```
ไปที่: script.js → ตรวจสอบ PREMIUM_PRODUCTS
เพิ่มบรรทัดใหม่ในหมวด GPU/CPU/AI/Gadget
```

### **อยากเปลี่ยนสี?**
```
ไปที่: style.css → ตรวจสอบ :root
เปลี่ยน --primary, --secondary
หรือเปลี่ยนในแต่ละ class
```

### **อยากเปลี่ยน Background Animation?**
```
ไปที่: script.js → ตรวจสอบ initAiBackground()
เปลี่ยน:
- จำนวนจุด (Particles)
- สี (color)
- ความเร็ว (vx, vy)
- ระยะห่างเส้น (dist < 150)
```

---

## 💡 **เคล็ดลับ**

✅ ก่อนแก้ไข: **ให้ Backup ไฟล์ก่อน** (Copy ชื่อใหม่)  
✅ หลังแก้ไข: **บันทึกไฟล์** (Ctrl + S)  
✅ ทดสอบ: **F5 (Refresh) Browser**  
✅ ไม่ได้: **Ctrl + Shift + Delete (ล้าง Cache)**  

---

**ถ้าสงสัยตรงไหน ถามได้เลยครับ! 😊**
