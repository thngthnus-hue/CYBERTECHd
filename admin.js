/**
 * ADMIN SYSTEM CORE - FINAL FIXED
 * ระบบจัดการสินค้าสมบูรณ์: เพิ่ม, ลบ, แก้ไข, แสดงรายละเอียด
 */

// เริ่มทำงานเมื่อโหลดหน้าเสร็จ
window.onload = () => {
    // 1. เช็คสิทธิ์และโหลดข้อมูล
    const user = JSON.parse(localStorage.getItem('cyber_current_user'));
    if (!user || user.role !== 'admin') {
        Swal.fire({
            icon: 'error', title: 'ACCESS DENIED', 
            text: 'เฉพาะผู้ดูแลระบบเท่านั้น',
            background: '#000', color: '#fff', confirmButtonColor: '#ff0055'
        }).then(() => window.location.href = 'login.html');
        return;
    }

    // 2. เช็คว่ามีข้อมูลสินค้าหรือยัง ถ้าไม่มีให้สร้างเลย (กันบั๊กหน้าว่าง)
    if (!localStorage.getItem('cyber_products')) {
        const initialProducts = [
            { id: 'gpu1', category: 'gpu', name: 'NVIDIA RTX 4090', price: 65900, stock: 5, img: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500', detail: 'The King of GPU 24GB' },
            { id: 'cpu1', category: 'cpu', name: 'Intel Core i9', price: 24900, stock: 10, img: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500', detail: 'Processor Gen 14' }
        ];
        localStorage.setItem('cyber_products', JSON.stringify(initialProducts));
    }

    AdminApp.init();
};

let productModal = null; // ตัวแปรเก็บ Modal

const AdminApp = {
    init: () => {
        AdminApp.renderDashboard();
        AdminApp.renderOrders();
        AdminApp.renderProducts();
        AdminApp.renderUsers();
        
        // เตรียม Modal (หน้าต่างเด้ง)
        const el = document.getElementById('productModal');
        if(el) productModal = new bootstrap.Modal(el);
    },

    // --- TAB NAVIGATION ---
    showTab: (tabName) => {
        document.querySelectorAll('.admin-tab').forEach(el => el.classList.add('d-none'));
        document.getElementById(`tab-${tabName}`).classList.remove('d-none');
        if(tabName === 'dashboard') AdminApp.renderDashboard();
    },

    // --- 1. DASHBOARD ---
    renderDashboard: () => {
        const orders = JSON.parse(localStorage.getItem('cyber_orders') || '[]');
        const products = JSON.parse(localStorage.getItem('cyber_products') || '[]');
        const users = JSON.parse(localStorage.getItem('cyber_users') || '[]');
        const totalSales = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

        document.getElementById('dash-sales').innerText = `฿${totalSales.toLocaleString()}`;
        document.getElementById('dash-orders').innerText = orders.length;
        document.getElementById('dash-products').innerText = products.length;
        document.getElementById('dash-users').innerText = users.length;
        
        AdminApp.renderChart(orders);
    },

    renderChart: (orders) => {
        const ctx = document.getElementById('salesChart');
        if(!ctx) return;
        const data = {};
        orders.forEach(o => data[o.date] = (data[o.date]||0) + o.total);
        
        if(window.myChart) window.myChart.destroy();
        window.myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: Object.keys(data),
                datasets: [{ label: 'ยอดขาย (บาท)', data: Object.values(data), borderColor: '#00f2ff', tension: 0.4 }]
            },
            options: { plugins: { legend: { labels: { color: '#fff' } } }, scales: { y: { ticks: { color: '#ccc' } }, x: { ticks: { color: '#ccc' } } } }
        });
    },

    // --- 2. PRODUCT MANAGEMENT (แก้ให้กดได้จริง) ---
    renderProducts: () => {
        const products = JSON.parse(localStorage.getItem('cyber_products') || '[]');
        const tbody = document.getElementById('product-table-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        products.forEach(p => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><img src="${p.img}" class="rounded border border-secondary" width="50" height="50" style="object-fit:cover;"></td>
                <td>
                    <div class="text-white fw-bold">${p.name}</div>
                    <div class="small text-secondary text-truncate" style="max-width: 200px;">${p.detail}</div>
                </td>
                <td class="text-cyan">฿${Number(p.price).toLocaleString()}</td>
                <td><span class="badge ${p.stock < 5 ? 'bg-danger' : 'bg-success'}">${p.stock}</span></td>
                <td>
                    <button onclick="AdminApp.openProductModal('${p.id}')" class="btn btn-sm btn-outline-warning me-1"><i class="fas fa-edit"></i></button>
                    <button onclick="AdminApp.deleteProduct('${p.id}')" class="btn btn-sm btn-outline-danger"><i class="fas fa-trash"></i></button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    },

    openProductModal: (id = null) => {
        document.getElementById('productForm').reset();
        document.getElementById('p-id').value = '';
        document.getElementById('modalTitle').innerText = "เพิ่มสินค้าใหม่";

        if (id) {
            const products = JSON.parse(localStorage.getItem('cyber_products') || '[]');
            const p = products.find(x => x.id === id);
            if (p) {
                document.getElementById('p-id').value = p.id;
                document.getElementById('p-name').value = p.name;
                document.getElementById('p-cat').value = p.category;
                document.getElementById('p-price').value = p.price;
                document.getElementById('p-stock').value = p.stock;
                document.getElementById('p-img').value = p.img;
                document.getElementById('p-detail').value = p.detail;
                document.getElementById('modalTitle').innerText = "แก้ไขสินค้า";
            }
        }
        productModal.show();
    },

    saveProduct: () => {
        const id = document.getElementById('p-id').value;
        const newP = {
            id: id || 'prod-' + Date.now(),
            name: document.getElementById('p-name').value,
            category: document.getElementById('p-cat').value,
            price: Number(document.getElementById('p-price').value),
            stock: Number(document.getElementById('p-stock').value),
            img: document.getElementById('p-img').value || 'https://via.placeholder.com/300',
            detail: document.getElementById('p-detail').value
        };

        if(!newP.name || !newP.price) return Swal.fire({ icon: 'warning', title: 'ข้อมูลไม่ครบ', background: '#000', color:'#fff' });

        let products = JSON.parse(localStorage.getItem('cyber_products') || '[]');
        
        if(id) {
            const idx = products.findIndex(x => x.id === id);
            if(idx > -1) products[idx] = newP;
        } else {
            products.push(newP);
        }

        localStorage.setItem('cyber_products', JSON.stringify(products));
        productModal.hide();
        AdminApp.renderProducts();
        AdminApp.renderDashboard();
        Swal.fire({ icon: 'success', title: 'บันทึกสำเร็จ', timer: 1000, showConfirmButton: false, background: '#000', color:'#fff' });
    },

    deleteProduct: (id) => {
        Swal.fire({
            title: 'ยืนยันการลบ?', icon: 'warning', showCancelButton: true,
            confirmButtonColor: '#ff0055', background: '#000', color:'#fff'
        }).then((res) => {
            if (res.isConfirmed) {
                let products = JSON.parse(localStorage.getItem('cyber_products') || '[]');
                products = products.filter(p => p.id !== id);
                localStorage.setItem('cyber_products', JSON.stringify(products));
                AdminApp.renderProducts();
                AdminApp.renderDashboard();
            }
        });
    },

    // --- 3. ORDER & USERS (คงเดิม) ---
    renderOrders: () => {
        const orders = JSON.parse(localStorage.getItem('cyber_orders') || '[]').reverse();
        const tbody = document.getElementById('order-table-body');
        if (!tbody) return;
        
        tbody.innerHTML = orders.length ? '' : '<tr><td colspan="6" class="text-center text-muted p-4">ไม่มีคำสั่งซื้อ</td></tr>';
        
        orders.forEach(o => {
            tbody.innerHTML += `
                <tr>
                    <td class="text-cyan font-monospace">${o.id}</td>
                    <td class="text-white">${o.customer}<br><small class="text-secondary">${o.phone}</small></td>
                    <td class="small text-muted">${o.items.map(i=>`${i.name} (${i.qty})`).join(', ')}</td>
                    <td class="text-pink fw-bold">฿${o.total.toLocaleString()}</td>
                    <td><span class="badge bg-${o.status==='Pending'?'warning':'success'} text-dark">${o.status}</span></td>
                    <td><button onclick="AdminApp.deleteOrder('${o.id}')" class="btn btn-sm btn-outline-danger"><i class="fas fa-trash"></i></button></td>
                </tr>`;
        });
    },

    deleteOrder: (id) => {
        if(!confirm('ลบออเดอร์นี้?')) return;
        let orders = JSON.parse(localStorage.getItem('cyber_orders') || '[]');
        orders = orders.filter(o => o.id !== id);
        localStorage.setItem('cyber_orders', JSON.stringify(orders));
        AdminApp.renderOrders();
    },

    renderUsers: () => {
        const users = JSON.parse(localStorage.getItem('cyber_users') || '[]');
        const tbody = document.getElementById('user-table-body');
        if(tbody) {
            tbody.innerHTML = users.map(u => `
                <tr><td class="text-cyan">${u.username}</td><td class="text-white">${u.name}</td><td>${u.role}</td></tr>
            `).join('');
        }
    },

    logout: () => {
        localStorage.removeItem('cyber_current_user');
        window.location.href = 'index.html';
    }
};