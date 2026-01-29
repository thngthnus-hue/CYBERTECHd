# 🎨 CSS GUIDE - style.css

> **ไฟล์นี้ใช้สำหรับ:** ออกแบบหน้าตา ดีไซน์ สี Animation 

---

## 📋 **โครงสร้างไฟล์**

```
style.css
├── 🎨 1. CSS VARIABLES (ตัวแปรสี)
├── 🖥️ 2. CORE SETUP (พื้นฐาน body, html)
├── 🌌 3. AI BACKGROUND (พื้นหลังอนิเมชั่น)
├── 🎵 4. MUSIC WIDGET (เครื่องเล่นเพลง)
├── 🌪️ 5. GLITCH EFFECT (ตัวหนังสือเสหร)
├── 🎨 6. COMPONENTS (ปุ่ม, navbar, cards)
└── ⚙️ 7. ANIMATIONS (@keyframes)
```

---

# 🎨 **ส่วนที่ 1: CSS Variables - ตัวแปรสี**

## **คืออะไร?**
```css
:root {
    --primary: #00f2ff;       /* สีฟ้า (Primary Color) */
    --primary-dim: rgba(0, 242, 255, 0.1);  /* ฟ้าจาง ใช้พื้นหลัง */
    --secondary: #ff0055;     /* สีชมพู (Secondary Color) */
    --bg-dark: #050505;       /* พื้นหลังดำสุด */
    --glass-bg: rgba(10, 10, 10, 0.75);  /* พื้นหลังแบบกระจก */
}
```

## **ทำอะไร?**
- 💾 เก็บสีไว้ใช้ซ้ำ
- 🎨 เปลี่ยนสีทั้งเว็บเพียงแค่เปลี่ยนที่นี่
- 🚀 ง่ายต่อการบำรุงรักษา

## **เปลี่ยนยังไง?**

### **เปลี่ยนสีฟ้าเป็นเขียว:**
```css
:root {
    --primary: #00ff00;  /* เปลี่ยนจาก #00f2ff → #00ff00 */
}
```

### **เปลี่ยนสีชมพูเป็นเหลือง:**
```css
:root {
    --secondary: #ffff00;  /* เปลี่ยนจาก #ff0055 → #ffff00 */
}
```

### **สีที่ใช้ได้:**
```
🔵 ฟ้า:         #00f2ff, #0088ff, #0066ff
🟢 เขียว:       #00ff00, #00ff88, #88ff00
🟡 เหลือง:      #ffff00, #ffdd00
🔴 แดง:         #ff0055, #ff3366, #ff0000
🟣 ม่วง:        #ff00ff, #aa00ff, #6600ff
⚪ ขาว:        #ffffff, #dddddd
```

---

# 🖥️ **ส่วนที่ 2: Core Setup - พื้นฐาน**

## **Body styling**
```css
body {
    font-family: 'Prompt', sans-serif;  /* ฟอนต์ */
    color: #ffffff;                     /* สีข้อความ */
    overflow-x: hidden;                 /* ซ่อน Scroll แนวนอน */
    background-color: #000;             /* พื้นหลังสีดำ */
    margin: 0;                          /* ไม่มี Margin */
}
```

## **เปลี่ยนยังไง?**

### **เปลี่ยนฟอนต์:**
```css
body {
    font-family: 'Arial', sans-serif;  /* เปลี่ยนจาก Prompt */
}
```

### **เปลี่ยนสีข้อความ:**
```css
body {
    color: #cccccc;  /* สีเทา (ดั้งเดิม #ffffff) */
}
```

---

# 🌌 **ส่วนที่ 3: AI Background**

## **Canvas Element**
```css
#ai-background {
    position: fixed;      /* อยู่กับที่ */
    top: 0; left: 0;     /* มุมบนซ้าย */
    width: 100%; height: 100%;  /* เต็มจอ */
    z-index: -2;         /* อยู่ข้างหลัง */
    background: radial-gradient(circle at center, #1a1a2e 0%, #000000 100%);
}
```

## **Overlay (เส้น Scanline)**
```css
.bg-overlay {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background: repeating-linear-gradient(
        0deg,
        transparent 0px,
        transparent 2px,
        rgba(0, 242, 255, 0.03) 3px  /* เส้นฟ้าจาง */
    );
    z-index: -1;
}
```

## **เปลี่ยนยังไง?**

### **เปลี่ยนสี Scanline:**
```css
.bg-overlay {
    background: repeating-linear-gradient(
        0deg,
        transparent 0px,
        transparent 2px,
        rgba(255, 0, 85, 0.03) 3px  /* เปลี่ยนเป็นชมพู */
    );
}
```

### **เปลี่ยนความหนา Scanline:**
```css
transparent 2px,              /* เปลี่ยน 2px → 3px (หนากว่า) */
rgba(0, 242, 255, 0.03) 3px
```

---

# 🎵 **ส่วนที่ 4: Music Widget**

## **ตำแหน่งและลักษณะ**
```css
.music-widget {
    position: fixed;          /* อยู่กับที่ */
    bottom: 30px;             /* ห่างจากล่าง 30px */
    left: 30px;               /* ห่างจากซ้าย 30px */
    z-index: 9999;            /* อยู่บนสุด */
    background: rgba(0, 0, 0, 0.6);  /* พื้นหลังดำจาง */
    backdrop-filter: blur(10px);     /* บลอร์พื้นหลัง */
    border: 1px solid rgba(0, 242, 255, 0.3);  /* ขอบฟ้าจาง */
    padding: 10px 20px;       /* เว้นขอบด้านใน */
    border-radius: 50px;      /* มน */
    display: flex;            /* จัดเรียงแถบ */
    gap: 15px;                /* ห่างระหว่างรายการ */
    box-shadow: 0 0 20px rgba(0, 242, 255, 0.2);  /* เงาฟ้า */
}
```

## **เปลี่ยนยังไง?**

### **ย้ายไปมุมขวาล่าง:**
```css
.music-widget {
    left: auto;   /* ลบตำแหน่งซ้าย */
    right: 30px;  /* เพิ่มตำแหน่งขวา */
}
```

### **ย้ายไปหน้า (บนสุด):**
```css
.music-widget {
    bottom: auto;  /* ลบตำแหน่งล่าง */
    top: 30px;     /* เพิ่มตำแหน่งบน */
}
```

### **เปลี่ยนจากโปร่งใสเป็นทึบ:**
```css
.music-widget {
    background: rgba(0, 0, 0, 0.95);  /* 0.6 → 0.95 */
}
```

---

# 🌪️ **ส่วนที่ 5: Glitch Effect**

## **ตัวหนังสือเสหร:**
```css
.glitch-text {
    position: relative;
}
.glitch-text::before, .glitch-text::after {
    content: attr(data-text);      /* คัดลอกข้อความ */
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background: #050505;
}
.glitch-text::before {
    left: 2px;                      /* ออฟเซต 2px */
    text-shadow: -1px 0 #ff0055;   /* เงาชมพู */
    animation: glitch-anim 5s infinite linear alternate-reverse;
}
.glitch-text::after {
    left: -2px;                     /* ออฟเซต -2px */
    text-shadow: -1px 0 #00f2ff;   /* เงาฟ้า */
    animation: glitch-anim2 5s infinite linear alternate-reverse;
}
```

## **เปลี่ยนยังไง?**

### **ให้เสหรช้าลง:**
```css
animation: glitch-anim 10s infinite;  /* เปลี่ยน 5s → 10s */
```

### **เปลี่ยนสีเงา:**
```css
.glitch-text::before {
    text-shadow: -1px 0 #ffff00;  /* เปลี่ยนชมพู → เหลือง */
}
```

---

# 🎨 **ส่วนที่ 6: Components**

## **Neon Buttons**
```css
.btn-neon {
    background: transparent;          /* ไม่มีพื้นหลัง */
    border: 2px solid var(--primary); /* ขอบฟ้า */
    color: var(--primary);            /* ข้อความฟ้า */
    font-family: 'Orbitron', sans-serif;  /* ฟอนต์ monospace */
    text-transform: uppercase;        /* ตัวพิมพ์ใหญ่ */
    transition: 0.3s;                 /* เปลี่ยนแบบนุ่ม */
    box-shadow: 0 0 10px rgba(0, 242, 255, 0.2);  /* เงาฟ้า */
}
.btn-neon:hover {
    background: var(--primary);       /* เต็มสี */
    color: #000;                      /* ข้อความดำ */
    box-shadow: 0 0 30px var(--primary);  /* เงาใหญ่ */
}
```

## **เปลี่ยนยังไง?**

### **ทำให้ Hover ช้าลง:**
```css
.btn-neon {
    transition: 0.8s;  /* เปลี่ยน 0.3s → 0.8s */
}
```

### **เปลี่ยนให้เป็นปุ่มสีชมพู:**
```css
.btn-neon-pink {
    border: 2px solid var(--secondary);  /* ชมพู */
    color: var(--secondary);            /* ข้อความชมพู */
}
.btn-neon-pink:hover {
    background: var(--secondary);       /* พื้นชมพู */
}
```

---

# ⚙️ **ส่วนที่ 7: Animations**

## **Bounce Animation**
```css
@keyframes bounceUpDown {
    0%, 100% { transform: translateY(0); }      /* ต้นฉบับ */
    50% { transform: translateY(-10px); }       /* ชั้นกลาง ขึ้น 10px */
}

.animate-bounce {
    animation: bounceUpDown 2s infinite;
}
```

## **Glitch Animation**
```css
@keyframes glitch-anim {
    0% { clip: rect(10px, 9999px, 30px, 0); }
    20% { clip: rect(80px, 9999px, 100px, 0); }
    40% { clip: rect(40px, 9999px, 60px, 0); }
    100% { clip: rect(20px, 9999px, 90px, 0); }
}
```

## **เปลี่ยนยังไง?**

### **ให้ Bounce สูงกว่า:**
```css
50% { transform: translateY(-20px); }  /* -10px → -20px */
```

### **ให้ Bounce เร็วกว่า:**
```css
.animate-bounce {
    animation: bounceUpDown 1s infinite;  /* 2s → 1s */
}
```

---

## 🎯 **สรุปการแก้ไข CSS**

| ต้องการ | แก้ที่ | ตัวอย่าง |
|--------|-------|---------|
| 🎨 เปลี่ยนสี | `:root` | `--primary: #00ff00;` |
| 🔘 เปลี่ยนปุ่ม | `.btn-neon` | `border: 3px;` |
| 🎵 ย้าย Widget | `.music-widget` | `right: 30px;` |
| ✨ เร็วขึ้น | `animation` | `2s → 1s` |
| 🌪️ ตัวหนังสือ | `.glitch-text` | `text-shadow: ...` |

---

**ถ้าสงสัย ถามได้เลยครับ! 😊**
