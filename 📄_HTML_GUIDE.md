# 📄 HTML GUIDE - หน้า HTML

> **ไฟล์ HTML ทั้งหมด**

---

## 📋 **ไฟล์ทั้งหมด**

```
📄 index.html         → หน้าแรก (Home)
📄 login.html         → หน้าเข้าสู่ระบบ + สมัครสมาชิก
📄 admin-login.html   → หน้าล็อกอิน Admin
📄 admin.html         → Dashboard Admin
📄 Shop Gallery.html  → หน้าร้านค้า
📄 contact.html       → หน้าติดต่อ
📄 Profile.html       → หน้าแนะนำทีม
```

---

# 🏠 **index.html - หน้าแรก**

## **โครงสร้าง:**
```html
<head>
    <!-- Meta Tags -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- CSS Links -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <!-- 1. AI Background -->
    <canvas id="ai-background"></canvas>
    <div class="bg-overlay"></div>
    
    <!-- 2. Music Player -->
    <div class="music-widget">
        <button id="musicToggle" class="btn-music">
            <i class="fas fa-play"></i>
        </button>
        <audio id="bgMusic" loop>
            <source src="https://pixabay.com/music/download/music-464020.mp3">
        </audio>
    </div>
    
    <!-- 3. Navbar (เมนูด้านบน) -->
    <nav class="navbar navbar-cyber fixed-top">
        ...
    </nav>
    
    <!-- 4. Hero Section (ส่วนหลัก) -->
    <header>
        <h1>CYBER TECH</h1>
        <p>ร้านเทคโนโลยี AI ล้ำสมัย</p>
        <button>ENTER SHOP</button>
        <button>MEMBER LOGIN</button>
    </header>
</body>
```

## **เปลี่ยนยังไง?**

### **เปลี่ยนชื่อร้าน:**
```html
<h1>CYBER TECH</h1>  ← ค้นหาและแก้ไข
<!-- เปลี่ยนเป็น: -->
<h1>MY TECH STORE</h1>
```

### **เปลี่ยนคำอธิบาย:**
```html
<p>ร้านเทคโนโลยี AI ล้ำสมัย</p>  ← เปลี่ยนข้อความ
```

### **เปลี่ยนเพลง:**
```html
<source src="https://pixabay.com/music/download/music-464020.mp3">
<!--                                               ↑↑↑↑↑ เปลี่ยนเลข -->
```

---

# 🔐 **login.html - หน้าล็อกอิน**

## **โครงสร้าง:**
```html
<!-- Mode 1: Login -->
<div id="form-login-box">
    <input id="l-user" placeholder="Username">   <!-- ชื่อผู้ใช้ -->
    <input id="l-pass" placeholder="Passcode">   <!-- รหัสผ่าน -->
    <button>LOGIN SYSTEM</button>
    <a href="admin-login.html">Admin Access</a>
</div>

<!-- Mode 2: Register (ซ่อนไว้) -->
<div id="form-register-box" class="d-none">
    <input id="r-name" placeholder="Full Name">          <!-- ชื่อจริง -->
    <input id="r-user" placeholder="Desired Username">  <!-- ชื่อที่ต้องการ -->
    <input id="r-pass" placeholder="Password">          <!-- รหัสผ่าน -->
    <input id="r-addr" placeholder="Delivery Address">  <!-- ที่อยู่ -->
    <button>REGISTER IDENTITY</button>
</div>

<script>
    // JavaScript ที่จัดการ Login/Register
    function handleLogin(e) {
        // ✅ ทำอะไร: ตรวจสอบ Username + Password
        // ✅ ถ้าถูก: ล็อกอิน + ไป Shop
        // ✅ ถ้าผิด: แสดง Error
    }
    
    function handleRegister(e) {
        // ✅ ทำอะไร: สร้างสมาชิกใหม่
        // ✅ บันทึกลงฐานข้อมูล
        // ✅ กลับไป Login
    }
</script>
```

## **เปลี่ยนยังไง?**

### **เปลี่ยน Placeholder:**
```html
<input id="l-user" placeholder="Username">
<!-- เปลี่ยนเป็น: -->
<input id="l-user" placeholder="ชื่อผู้ใช้">
```

### **เปลี่ยนข้อความปุ่ม:**
```html
<button>LOGIN SYSTEM</button>
<!-- เปลี่ยนเป็น: -->
<button>เข้าสู่ระบบ</button>
```

### **เปลี่ยนสีปุ่ม:**
```html
<button class="btn btn-neon">LOGIN</button>
<!-- เปลี่ยน class เป็น: -->
<button class="btn btn-neon-pink">LOGIN</button>
```

---

# 🛡️ **admin-login.html - ล็อกอิน Admin**

## **ข้อมูลเข้าสู่ระบบ:**
```
Username: admin
Password: admin
```

## **โครงสร้าง:**
```html
<form onsubmit="adminLogin(event)">
    <input id="a-user" placeholder="Admin ID">
    <input id="a-pass" placeholder="Passcode">
    <button>UNLOCK SYSTEM</button>
</form>

<script>
    function adminLogin(e) {
        // ✅ ทำอะไร: ตรวจสอบ admin/admin
        // ✅ ถ้าถูก: ไป admin.html
        // ✅ ถ้าผิด: แสดง DENIED
    }
</script>
```

## **เปลี่ยนรหัสผ่าน Admin:**

⚠️ **ต้องแก้ 2 ที่:**

### **1️⃣ แก้ที่ admin-login.html:**
```javascript
if (u === 'admin' && p === 'admin') {
    // ↑ เปลี่ยน 'admin' เป็น username ใหม่
    // ↑ เปลี่ยน 'admin' เป็น password ใหม่
}
```

### **2️⃣ แก้ที่ script.js (function handleLogin):**
```javascript
if (u === 'admin' && p === 'admin') {
    // ↑ ต้องเปลี่ยนให้ตรงกับ admin-login.html
}
```

---

# 🛍️ **Shop Gallery.html - หน้าร้านค้า**

## **โครงสร้าง:**
```html
<!-- Navbar + Shopping Cart Button -->
<nav class="navbar navbar-cyber">
    <a href="index.html">CYBERTECH</a>
    <button data-bs-target="#cartModal">
        CART <span id="cart-badge">0</span>  <!-- ← จำนวนสินค้า -->
    </button>
</nav>

<!-- Filter Buttons -->
<button onclick="ShopUI.render('all')">ALL</button>
<button onclick="ShopUI.render('gpu')">GPU</button>
<button onclick="ShopUI.render('cpu')">CPU</button>
<button onclick="ShopUI.render('ai')">AI ROBOT</button>
<button onclick="ShopUI.render('gadget')">GADGET</button>

<!-- Product Grid (JavaScript วาด) -->
<div id="product-grid" class="row">
    <!-- สินค้า JavaScript ใส่ลงมาตรงนี้ -->
</div>

<!-- Cart Modal (Popup ตะกร้า) -->
<div class="modal" id="cartModal">
    <div class="modal-body">
        <!-- รายการตะกร้า JavaScript ใส่ลงมา -->
    </div>
    <div class="modal-footer">
        <button onclick="window.checkout()">CHECKOUT</button>
    </div>
</div>
```

## **เปลี่ยนยังไง?**

### **เปลี่ยนหมวดหมู่กรอง:**
```html
<button onclick="ShopUI.render('gpu')">GPU</button>
<!-- เปลี่ยนเป็น: -->
<button onclick="ShopUI.render('cpu')">CPU</button>

<!-- หรือเพิ่มหมวดใหม่ (ต้องเพิ่มข้อมูลใน script.js ด้วย) -->
<button onclick="ShopUI.render('monitor')">MONITOR</button>
```

### **เปลี่ยนข้อความปุ่ม:**
```html
<button onclick="window.checkout()">CHECKOUT</button>
<!-- เปลี่ยนเป็น: -->
<button onclick="window.checkout()">ชำระเงิน</button>
```

---

# 📧 **contact.html - หน้าติดต่อ**

## **โครงสร้าง:**
```html
<!-- Chatbot Widget (ด้านล่างขวา) -->
<div class="chat-widget-btn">
    <!-- ปุ่มแชต -->
</div>

<div class="chat-window">
    <div class="chat-header">CyberBot 🤖</div>
    <div class="chat-body">
        <!-- ข้อความแชท -->
    </div>
    <div class="chat-footer">
        <input type="text" placeholder="Type...">
        <button>Send</button>
    </div>
</div>

<!-- Contact Info -->
<h1>CONTACT CENTER</h1>
<div class="row">
    <!-- Contact Information -->
    <div>
        <h3>📞 Phone</h3>
        <p>+66-XX-XXX-XXXX</p>
    </div>
    <div>
        <h3>📧 Email</h3>
        <p>support@cybertech.com</p>
    </div>
</div>
```

## **เปลี่ยนยังไง?**

### **เปลี่ยนเบอร์โทรศัพท์:**
```html
<p>+66-XX-XXX-XXXX</p>
<!-- เปลี่ยนเป็น: -->
<p>+66-81-234-5678</p>
```

### **เปลี่ยน Email:**
```html
<p>support@cybertech.com</p>
<!-- เปลี่ยนเป็น: -->
<p>help@mystore.com</p>
```

### **เปลี่ยนชื่อ Chatbot:**
```html
<div class="chat-header">CyberBot 🤖</div>
<!-- เปลี่ยนเป็น: -->
<div class="chat-header">AI Support 🔧</div>
```

---

# 👥 **Profile.html - หน้าแนะนำทีม**

## **โครงสร้าง:**
```html
<h1>DEVELOPER TEAM</h1>

<div class="row">
    <!-- Member 1 -->
    <div class="col-md-4">
        <img src="โต้.jpg" alt="โต้">  <!-- รูปภาพ -->
        <h3>นายโต้</h3>               <!-- ชื่อ -->
        <p>Frontend & UI Architect</p> <!-- ตำแหน่ง -->
        <p>"อธิบายตัวเอง"</p>          <!-- Quote -->
        <a href="#">GitHub</a>        <!-- Link -->
    </div>
    
    <!-- Member 2 -->
    <div class="col-md-4">
        <img src="พี.jpg" alt="พี">
        <h3>นายพี</h3>
        <p>Backend & Database Engineer</p>
        ...
    </div>
</div>
```

## **เปลี่ยนยังไง?**

### **เปลี่ยนรูปภาพสมาชิก:**
```html
<img src="โต้.jpg" alt="โต้">
<!-- เปลี่ยนเป็น: -->
<img src="https://link-รูป-ใหม่.jpg" alt="โต้">
<!-- หรือใช้รูปจาก Desktop: -->
<img src="path/to/photo.jpg" alt="โต้">
```

### **เปลี่ยนชื่อ + ตำแหน่ง:**
```html
<h3>นายโต้</h3>
<p>Frontend & UI Architect</p>
<!-- เปลี่ยนเป็น: -->
<h3>สมชาย ใจดี</h3>
<p>Full Stack Developer</p>
```

### **เพิ่มสมาชิกใหม่:**
```html
<!-- Copy block <div class="col-md-4">...</div> ทั้งก้อน แล้วแก้ข้อมูล -->
<div class="col-md-4">
    <img src="new-member.jpg" alt="สมชาติ">
    <h3>สมชาติ</h3>
    <p>DevOps Engineer</p>
    ...
</div>
```

---

# 🎯 **สรุปการแก้ไข HTML**

| ต้องการ | แก้ที่ | วิธี |
|--------|-------|-----|
| 🎵 เปลี่ยนเพลง | `<source src="">` | แทนที่ music-XXXXX |
| 🎨 เปลี่ยนชื่อ | `<h1>` | ค้นหา + เปลี่ยน |
| 📱 เปลี่ยน Link | `<a href="">` | แทนที่ URL |
| 📧 เปลี่ยน Email | `<p>` | ค้นหา email เก่า |
| 👤 เพิ่มทีม | `<div>` | Copy + แก้ |

---

**ถ้าสงสัย ถามได้เลยครับ! 😊**
