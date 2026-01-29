/**
 * CYBERTECH SYSTEM - CART & PRODUCT FIXED
 * แก้ไข: ปุ่ม Add to Cart หาย, เพิ่มปุ่ม + - หน้าการ์ด
 */

// --- 1. ข้อมูลสินค้า (PREMIUM PRODUCTS) ---
const PREMIUM_PRODUCTS = [
    { id: 'gpu1', category: 'gpu', name: 'NVIDIA RTX 4090', price: 65900, stock: 5, img: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500', detail: 'The King of GPU 24GB GDDR6X' },
    { id: 'gpu2', category: 'gpu', name: 'ASUS ROG RTX 4080', price: 48900, stock: 8, img: 'https://images.unsplash.com/photo-1624705024411-db345ba07829?w=500', detail: 'Liquid Metal Cooling' },
    { id: 'cpu1', category: 'cpu', name: 'Intel Core i9-14900KS', price: 26900, stock: 10, img: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500', detail: 'World Fastest 6.2GHz' },
    { id: 'cpu2', category: 'cpu', name: 'AMD Ryzen 9 7950X3D', price: 24500, stock: 6, img: 'https://images.unsplash.com/photo-1555616635-640960031520?w=500', detail: 'Gaming King 3D V-Cache' },
    { id: 'ai1', category: 'ai', name: 'Jarvis Home Server', price: 150000, stock: 1, img: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=500', detail: 'AI ควบคุมบ้านอัจฉริยะ' },
    { id: 'ai2', category: 'ai', name: 'CyberDog 2', price: 89000, stock: 3, img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500', detail: 'หุ่นยนต์หมาเฝ้าบ้าน' },
    { id: 'gad1', category: 'gadget', name: 'Apple Vision Pro', price: 135000, stock: 4, img: 'https://images.unsplash.com/photo-1622979135225-d2ba269fb1ac?w=500', detail: 'Spatial Computer' },
    { id: 'gad2', category: 'gadget', name: 'Hologram Projector', price: 12900, stock: 20, img: 'https://images.unsplash.com/photo-1617802690992-8278d57d5dc0?w=500', detail: 'เครื่องฉายภาพ 3D' }
];

const DB = {
    getData: (key) => JSON.parse(localStorage.getItem(key)) || [],
    setData: (key, val) => localStorage.setItem(key, JSON.stringify(val)),
    init: () => {
        if (!localStorage.getItem('cyber_products')) localStorage.setItem('cyber_products', JSON.stringify(PREMIUM_PRODUCTS));
        if (!localStorage.getItem('cyber_cart')) localStorage.setItem('cyber_cart', '[]');
    },
    getCurrentUser: () => JSON.parse(localStorage.getItem('cyber_current_user'))
};
DB.init();

// --- 2. SHOP UI (หน้าแสดงสินค้า) ---
const ShopUI = {
    render: (category = 'all') => {
        const grid = document.getElementById('product-grid');
        if (!grid) return;
        
        const products = DB.getData('cyber_products');
        grid.innerHTML = '';
        
        products.forEach(p => {
            if (category === 'all' || p.category === category) {
                // สร้าง HTML ของการ์ดสินค้า
                const card = document.createElement('div');
                card.className = 'col-md-6 col-lg-3 mb-4';
                
                // [จุดสำคัญ] แก้ไข HTML ให้ปุ่ม Add to Cart โชว์ชัดเจน ไม่ซ่อน
                card.innerHTML = `
                    <div class="card h-100 bg-glass-dark border-secondary text-white shadow-lg">
                        <div class="position-relative">
                            <img src="${p.img}" class="card-img-top" style="height: 200px; object-fit: cover;">
                            <span class="position-absolute top-0 end-0 badge bg-black border border-cyan m-2 text-cyan">Stock: ${p.stock}</span>
                        </div>
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title font-cyber text-cyan text-truncate">${p.name}</h5>
                            <p class="card-text small text-gray-300 text-truncate">${p.detail}</p>
                            
                            <div class="mt-auto">
                                <h4 class="text-pink fw-bold mb-3">฿${parseInt(p.price).toLocaleString()}</h4>
                                
                                <!-- โซนปุ่มควบคุม (Control Zone) -->
                                <div class="d-flex align-items-center gap-2">
                                    <!-- ปุ่มปรับจำนวน -->
                                    <div class="input-group input-group-sm border border-secondary rounded" style="width: 100px;">
                                        <button class="btn btn-outline-secondary text-white border-0" onclick="ShopUI.adjustQty(this, -1)">-</button>
                                        <input type="text" class="form-control bg-transparent text-white text-center border-0 p-0 card-qty" value="1" readonly>
                                        <button class="btn btn-outline-secondary text-white border-0" onclick="ShopUI.adjustQty(this, 1)">+</button>
                                    </div>
                                    
                                    <!-- ปุ่มใส่ตะกร้า (ADD TO CART) -->
                                    <button onclick="ShopUI.addToCart('${p.id}', this)" class="btn btn-neon-pink btn-sm flex-grow-1 fw-bold">
                                        <i class="fas fa-cart-plus me-1"></i> ADD
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            }
        });
    },

    // ปรับตัวเลข +/- หน้าการ์ด
    adjustQty: (btn, change) => {
        const input = btn.parentElement.querySelector('.card-qty');
        let val = parseInt(input.value) + change;
        if (val < 1) val = 1;
        input.value = val;
    },

    // กดปุ่มใส่ตะกร้า
    addToCart: (id, btn) => {
        const user = DB.getCurrentUser();
        // ถ้ายังไม่ล็อกอิน ให้เตือน
        if (!user) {
            return Swal.fire({ 
                icon: 'warning', 
                title: 'LOGIN REQUIRED', 
                text: 'กรุณาเข้าสู่ระบบก่อนสั่งซื้อ', 
                background: '#000', color: '#fff', confirmButtonColor: '#00f2ff' 
            }).then(() => window.location.href = 'login.html');
        }

        // ดึงจำนวนจากช่อง input
        const qtyInput = btn.closest('.card-body').querySelector('.card-qty');
        const qtyToAdd = parseInt(qtyInput.value);
        CartManager.add(id, qtyToAdd);
    },

    updateNavbar: () => {
        const cart = DB.getData('cyber_cart') || [];
        const badge = document.getElementById('cart-badge');
        if (badge) {
            // นับจำนวนชิ้นรวมกันทั้งหมด
            const count = cart.reduce((total, item) => total + item.qty, 0);
            badge.innerText = count;
            badge.style.display = count > 0 ? 'inline-block' : 'none';
        }
    }
};

// --- 3. CART MANAGER (ระบบตะกร้าจริง) ---
const CartManager = {
    add: (id, qty) => {
        let cart = DB.getData('cyber_cart') || [];
        const products = DB.getData('cyber_products');
        const product = products.find(p => p.id === id);

        if (product && product.stock > 0) {
            const existing = cart.find(c => c.id === id);
            const currentInCart = existing ? existing.qty : 0;

            // เช็คว่าของพอไหม
            if (currentInCart + qty > product.stock) {
                return Swal.fire({ icon: 'error', title: 'STOCK LIMIT', text: 'สินค้ามีไม่พอในสต็อก', background: '#000', color: '#fff' });
            }

            if (existing) {
                existing.qty += qty;
            } else {
                cart.push({ ...product, qty: qty });
            }
            
            DB.setData('cyber_cart', cart);
            ShopUI.updateNavbar();
            
            // แจ้งเตือนเล็กๆ มุมขวาบน
            const Toast = Swal.mixin({ toast: true, position: 'top-end', showConfirmButton: false, timer: 1500, background: '#000', color: '#00f2ff' });
            Toast.fire({ icon: 'success', title: `เพิ่ม ${product.name} แล้ว` });
        } else {
            Swal.fire({ icon: 'error', title: 'OUT OF STOCK', text: 'สินค้าหมด', background: '#000', color: '#fff' });
        }
    },

    // เปิด Modal ตะกร้า
    openModal: () => {
        const cart = DB.getData('cyber_cart') || [];
        const container = document.getElementById('cart-items-container');
        const summary = document.getElementById('cart-summary');
        
        if (!container) return;

        if (cart.length === 0) {
            container.innerHTML = '<div class="text-center py-5 text-secondary"><i class="fas fa-shopping-basket fa-3x mb-3"></i><p>ตะกร้าว่างเปล่า</p></div>';
            summary.innerHTML = '';
            document.getElementById('checkout-form').classList.add('d-none');
            return;
        }

        document.getElementById('checkout-form').classList.remove('d-none');
        
        let html = '<ul class="list-group list-group-flush bg-transparent">';
        let total = 0;

        cart.forEach(item => {
            total += item.price * item.qty;
            html += `
                <li class="list-group-item bg-transparent border-secondary text-white d-flex align-items-center justify-content-between p-2">
                    <div class="d-flex align-items-center gap-3">
                        <img src="${item.img}" class="rounded border border-secondary" style="width: 50px; height: 50px; object-fit: cover;">
                        <div>
                            <div class="fw-bold text-cyan">${item.name}</div>
                            <small class="text-secondary">${item.qty} x ฿${item.price.toLocaleString()}</small>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                        <span class="fw-bold text-pink">฿${(item.price * item.qty).toLocaleString()}</span>
                        <button onclick="CartManager.remove('${item.id}')" class="btn btn-sm btn-outline-danger border-0"><i class="fas fa-trash"></i></button>
                    </div>
                </li>
            `;
        });
        html += '</ul>';
        container.innerHTML = html;
        summary.innerHTML = `<div class="d-flex justify-content-between align-items-center pt-3 border-top border-secondary mt-3">
            <span class="h5 mb-0 text-white">ยอดรวมทั้งสิ้น</span>
            <span class="h3 mb-0 text-cyan fw-bold">฿${total.toLocaleString()}</span>
        </div>`;
    },

    remove: (id) => {
        let cart = DB.getData('cyber_cart');
        cart = cart.filter(c => c.id !== id);
        DB.setData('cyber_cart', cart);
        CartManager.openModal(); // รีเฟรช Modal
        ShopUI.updateNavbar();   // รีเฟรชปุ่มตะกร้า
    },

    processCheckout: (e) => {
        e.preventDefault();
        const cart = DB.getData('cyber_cart');
        if(cart.length === 0) return;

        const name = document.getElementById('c-name').value;
        const address = document.getElementById('c-addr').value;
        const user = DB.getCurrentUser();

        // สร้างออเดอร์
        const order = {
            id: 'ORD-' + Date.now().toString().slice(-6),
            customer: name,
            address: address,
            userId: user ? user.username : 'Guest',
            items: cart,
            total: cart.reduce((sum, item) => sum + (item.price * item.qty), 0),
            date: new Date().toLocaleDateString('th-TH'),
            status: 'Pending'
        };

        // บันทึกออเดอร์
        const orders = JSON.parse(localStorage.getItem('cyber_orders') || '[]');
        orders.push(order);
        localStorage.setItem('cyber_orders', JSON.stringify(orders));

        // ตัดสต็อกสินค้า
        const products = DB.getData('cyber_products');
        cart.forEach(item => {
            const p = products.find(prod => prod.id === item.id);
            if(p) p.stock -= item.qty;
        });
        DB.setData('cyber_products', products);

        // ล้างตะกร้า
        DB.setData('cyber_cart', []);

        // ปิด Modal และแจ้งเตือน
        bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
        Swal.fire({
            icon: 'success', title: 'สั่งซื้อสำเร็จ!',
            text: `รหัสคำสั่งซื้อ: ${order.id}`,
            background: '#000', color: '#fff'
        }).then(() => {
            ShopUI.render('all');
            ShopUI.updateNavbar();
        });
    }
};

// --- 4. AUTH & INIT (เริ่มระบบ) ---
const Auth = {
    check: () => {
        const user = DB.getCurrentUser();
        const navAuth = document.getElementById('nav-auth');
        
        // Auto-fill form ถ้าล็อกอินแล้ว
        if(user && document.getElementById('c-name')) {
            document.getElementById('c-name').value = user.name || '';
            document.getElementById('c-addr').value = user.address || '';
        }
        
        // ตรงนี้คุณต้องไปเพิ่ม <li id="nav-auth"> ใน HTML เพื่อให้ JS มาเติมปุ่มได้
        if(navAuth) {
            if(user) {
                navAuth.innerHTML = `<button onclick="Auth.logout()" class="btn btn-outline-danger btn-sm">LOGOUT (${user.name})</button>`;
            } else {
                navAuth.innerHTML = `<a href="login.html" class="btn btn-outline-light btn-sm">LOGIN</a>`;
            }
        }
    },
    logout: () => {
        localStorage.removeItem('cyber_current_user');
        window.location.reload();
    }
};

// --- 5. MUSIC & BG (ระบบเดิม) ---
const MusicSystem = {
    init: () => {
        if (!document.getElementById('bgMusic')) {
            document.body.insertAdjacentHTML('beforeend', `
                <div class="music-widget fade-in">
                    <div class="music-info"><span class="song-title text-cyan">no-sleep-hiphop.mp3</span></div>
                    <button id="musicToggle" class="btn-music"><i class="fas fa-play"></i></button>
                    <audio id="bgMusic" loop><source src="c:\\Users\\MSI-IHCK\\Downloads\\no-sleep-hiphop-music-473847 (1).mp3" type="audio/mpeg"></audio>
                </div>`);
        }
        const audio = document.getElementById('bgMusic'), btn = document.getElementById('musicToggle'), icon = btn.querySelector('i');
        const savedTime = parseFloat(localStorage.getItem('cyber_music_time') || 0);
        audio.currentTime = savedTime; audio.volume = 0.5;
        
        if(localStorage.getItem('cyber_music_playing')==='true') audio.play().catch(()=>{});
        
        btn.onclick = () => { if(audio.paused){audio.play();localStorage.setItem('cyber_music_playing','true');icon.className='fas fa-pause'}else{audio.pause();localStorage.setItem('cyber_music_playing','false');icon.className='fas fa-play'} };
        audio.ontimeupdate = () => localStorage.setItem('cyber_music_time', audio.currentTime);
        document.addEventListener('click', ()=>{ if(audio.paused && localStorage.getItem('cyber_music_playing')==='true') audio.play(); }, {once:true});
    }
};

const AiBackground = {
    init: () => {
        const canvas = document.getElementById('ai-background');
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        let w, h, p=[];
        const rs = () => { w=canvas.width=window.innerWidth; h=canvas.height=window.innerHeight; };
        window.onresize=rs; rs();
        for(let i=0;i<50;i++) p.push({x:Math.random()*w, y:Math.random()*h, vx:(Math.random()-.5), vy:(Math.random()-.5)});
        function anim(){
            ctx.clearRect(0,0,w,h);
            ctx.fillStyle='#00f2ff';
            p.forEach((a,i)=>{
                a.x+=a.vx; a.y+=a.vy;
                if(a.x<0||a.x>w)a.vx*=-1; if(a.y<0||a.y>h)a.vy*=-1;
                ctx.beginPath(); ctx.arc(a.x,a.y,1.5,0,Math.PI*2); ctx.fill();
                for(let j=i;j<p.length;j++){
                    let dx=a.x-p[j].x, dy=a.y-p[j].y, d=Math.sqrt(dx*dx+dy*dy);
                    if(d<150){ctx.strokeStyle=`rgba(0,242,255,${(1-d/150)*0.2})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(p[j].x,p[j].y);ctx.stroke();}
                }
            });
            requestAnimationFrame(anim);
        }
        anim();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    MusicSystem.init();
    AiBackground.init();
    ShopUI.render('all');
    ShopUI.updateNavbar();
    Auth.check();
});