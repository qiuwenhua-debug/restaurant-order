let currentPage = 1;
let pageSize = 10;
let allOrders = [];
let availableTables = [];
let availableMenus = [];
let selectedItems = []; // 已选菜品列表

window.addEventListener('DOMContentLoaded', function() {
    console.log('✅ 订单管理页面加载完成');
    loadOrders();
});

// 加载所有订单
async function loadOrders() {
    console.log('📡 加载订单数据...');
    const tbody = document.getElementById('orderBody');
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">加载中...</td></tr>';

    try {
        const response = await fetch(API.ORDER.LIST);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        allOrders = await response.json();
        console.log('✅ 获取到', allOrders.length, '条订单');
        currentPage = 1;
        renderTable();
    } catch (error) {
        console.error('❌ 加载失败:', error);
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:red;">加载失败: ${error.message}</td></tr>`;
    }
}

// 加载进行中的订单
async function loadOngoingOrders() {
    console.log('📡 加载进行中的订单...');
    const tbody = document.getElementById('orderBody');
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">加载中...</td></tr>';

    try {
        const response = await fetch(API.ORDER.ONGOING);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        allOrders = await response.json();
        console.log('✅ 获取到', allOrders.length, '条进行中的订单');
        currentPage = 1;
        renderTable();
    } catch (error) {
        console.error('❌ 加载失败:', error);
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:red;">加载失败: ${error.message}</td></tr>`;
    }
}

// 渲染表格
function renderTable() {
    const tbody = document.getElementById('orderBody');
    tbody.innerHTML = '';

    if (!allOrders || allOrders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">暂无订单</td></tr>';
        document.getElementById('totalPages').textContent = '0';
        document.getElementById('currentPage').textContent = '0';
        return;
    }

    const totalPages = Math.ceil(allOrders.length / pageSize);
    document.getElementById('totalPages').textContent = totalPages;
    document.getElementById('currentPage').textContent = currentPage;

    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    const pageData = allOrders.slice(start, end);

    pageData.forEach(order => {
        const tr = document.createElement('tr');
        const orderTime = new Date(order.orderTime).toLocaleString('zh-CN');

        tr.innerHTML = `
            <td>${order.orderId}</td>
            <td>餐桌 ${order.tableId}</td>
            <td>${orderTime}</td>
            <td>¥${order.totalAmount.toFixed(2)}</td>
            <td><span style="color: ${getStatusColor(order.status)}">${order.status}</span></td>
            <td>
                <button onclick="viewOrderDetail(${order.orderId})">👁️ 详情</button>
                <button onclick="updateOrderStatus(${order.orderId})">🔄 更新状态</button>
                <button onclick="deleteOrder(${order.orderId})" style="background:#e74c3c;">🗑️ 删除</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// 获取订单状态颜色
function getStatusColor(status) {
    switch(status) {
        case '进行中': return '#3498db';
        case '已完成': return '#27ae60';
        case '已取消': return '#e74c3c';
        default: return '#333';
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderTable();
    }
}

function nextPage() {
    const totalPages = Math.ceil(allOrders.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        renderTable();
    }
}

// 显示创建订单弹窗
async function showAddModal() {
    console.log('📋 打开创建订单弹窗');
    document.getElementById('orderModal').style.display = 'block';
    document.getElementById('orderForm').reset();
    document.getElementById('tableInfo').style.display = 'none';
    selectedItems = [];
    updateSelectedItemsDisplay();

    await loadAvailableTables();
    await loadAvailableMenus();
}

// 加载可用餐桌
async function loadAvailableTables() {
    try {
        console.log('📡 加载可用餐桌...');
        const response = await fetch(API.TABLE.AVAILABLE);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        availableTables = await response.json();
        console.log('✅ 可用餐桌:', availableTables.length, '个');

        const select = document.getElementById('tableId');
        select.innerHTML = '<option value="">请选择餐桌</option>';

        if (availableTables.length === 0) {
            select.innerHTML = '<option value="">暂无可用餐桌</option>';
            return;
        }

        availableTables.forEach(table => {
            const option = document.createElement('option');
            option.value = table.tableId;
            option.textContent = `${table.tableNumber} (${table.seatCount}座)`;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('❌ 加载餐桌失败:', error);
        alert('加载餐桌失败: ' + error.message);
    }
}

// 加载可用菜品
async function loadAvailableMenus() {
    try {
        console.log('📡 加载可用菜品...');
        const response = await fetch(API.MENU.AVAILABLE);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        availableMenus = await response.json();
        console.log('✅ 可用菜品:', availableMenus.length, '个');

        const container = document.getElementById('menuSelection');

        if (availableMenus.length === 0) {
            container.innerHTML = '<p style="text-align:center;color:#999;">暂无可用菜品</p>';
            return;
        }

        // 按分类分组
        const categories = {};
        availableMenus.forEach(menu => {
            if (!categories[menu.category]) {
                categories[menu.category] = [];
            }
            categories[menu.category].push(menu);
        });

        container.innerHTML = '';

        for (const [category, items] of Object.entries(categories)) {
            const categoryDiv = document.createElement('div');
            categoryDiv.style.marginBottom = '15px';

            const categoryTitle = document.createElement('h4');
            categoryTitle.textContent = `${category} (${items.length})`;
            categoryTitle.style.color = '#667eea';
            categoryTitle.style.borderBottom = '2px solid #667eea';
            categoryTitle.style.paddingBottom = '5px';
            categoryDiv.appendChild(categoryTitle);

            items.forEach(menu => {
                const menuItem = document.createElement('div');
                menuItem.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 8px; border-bottom: 1px solid #eee;';

                menuItem.innerHTML = `
                    <div style="flex: 1;">
                        <strong>${menu.menuName}</strong> - ¥${menu.price.toFixed(2)}
                        ${menu.description ? `<br><small style="color:#999;">${menu.description}</small>` : ''}
                    </div>
                    <button type="button" onclick="addMenuItem(${menu.menuId})" style="padding: 5px 15px;">➕ 添加</button>
                `;

                categoryDiv.appendChild(menuItem);
            });

            container.appendChild(categoryDiv);
        }
    } catch (error) {
        console.error('❌ 加载菜品失败:', error);
        alert('加载菜品失败: ' + error.message);
    }
}

// 加载餐桌信息
function loadTableInfo() {
    const tableId = document.getElementById('tableId').value;
    const tableInfo = document.getElementById('tableInfo');
    const tableDetails = document.getElementById('tableDetails');

    if (!tableId) {
        tableInfo.style.display = 'none';
        return;
    }

    const table = availableTables.find(t => t.tableId == tableId);
    if (table) {
        tableDetails.innerHTML = `
            <strong>餐桌号:</strong> ${table.tableNumber}<br>
            <strong>座位数:</strong> ${table.seatCount} 座<br>
            <strong>状态:</strong> <span style="color:#27ae60;">${table.status}</span>
        `;
        tableInfo.style.display = 'block';
    }
}

// 添加菜品到订单
function addMenuItem(menuId) {
    const menu = availableMenus.find(m => m.menuId === menuId);
    if (!menu) return;

    // 检查是否已存在
    const existingItem = selectedItems.find(item => item.menuId === menuId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        selectedItems.push({
            menuId: menu.menuId,
            menuName: menu.menuName,
            price: menu.price,
            quantity: 1
        });
    }

    updateSelectedItemsDisplay();
    console.log('✅ 添加菜品:', menu.menuName);
}

// 移除菜品
function removeMenuItem(menuId) {
    const index = selectedItems.findIndex(item => item.menuId === menuId);
    if (index > -1) {
        selectedItems.splice(index, 1);
        updateSelectedItemsDisplay();
        console.log('✅ 移除菜品');
    }
}

// 修改菜品数量
function updateQuantity(menuId, delta) {
    const item = selectedItems.find(i => i.menuId === menuId);
    if (!item) return;

    item.quantity += delta;

    if (item.quantity <= 0) {
        removeMenuItem(menuId);
    } else {
        updateSelectedItemsDisplay();
    }
}

// 更新已选菜品显示
function updateSelectedItemsDisplay() {
    const container = document.getElementById('selectedItems');

    if (selectedItems.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#999;">还没有选择菜品</p>';
        document.getElementById('totalAmount').textContent = '0.00';
        return;
    }

    let html = '';
    let total = 0;

    selectedItems.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        html += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px; border-bottom: 1px solid #ddd;">
                <div style="flex: 1;">
                    <strong>${item.menuName}</strong><br>
                    <small>¥${item.price.toFixed(2)} × ${item.quantity} = ¥${subtotal.toFixed(2)}</small>
                </div>
                <div>
                    <button type="button" onclick="updateQuantity(${item.menuId}, -1)" style="padding: 2px 8px;">➖</button>
                    <span style="margin: 0 10px; font-weight: bold;">${item.quantity}</span>
                    <button type="button" onclick="updateQuantity(${item.menuId}, 1)" style="padding: 2px 8px;">➕</button>
                    <button type="button" onclick="removeMenuItem(${item.menuId})" style="padding: 2px 8px; margin-left: 10px; background: #e74c3c;">🗑️</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    document.getElementById('totalAmount').textContent = total.toFixed(2);
}

// 保存订单
async function saveOrder(event) {
    event.preventDefault();
    console.log('\n💾 提交订单...');

    const tableId = parseInt(document.getElementById('tableId').value);

    if (!tableId) {
        alert('请选择餐桌');
        return;
    }

    if (selectedItems.length === 0) {
        alert('请至少选择一个菜品');
        return;
    }

    // 🔑 构造后端期望的数据格式
    const data = {
        tableId: tableId,
        remarks: '',  // 可以添加备注输入框
        items: selectedItems.map(item => ({
            menuId: item.menuId,
            quantity: item.quantity
            // 不需要传 price，后端会从数据库获取最新价格
        }))
    };

    console.log('📤 提交数据:', data);
    console.log('🌐 请求URL:', API.ORDER.CREATE);

    try {
        const response = await fetch(API.ORDER.CREATE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        console.log('📥 响应状态:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ 错误响应:', errorText);
            throw new Error(errorText || '创建失败');
        }

        // 🔑 后端返回的是订单ID（Integer类型）
        const orderId = await response.json();
        console.log('✅ 订单创建成功，订单ID:', orderId);

        // 计算总金额（前端显示用）
        const totalAmount = selectedItems.reduce((sum, item) =>
            sum + (item.price * item.quantity), 0
        );

        alert(`✅ 订单创建成功！
订单ID: ${orderId}
总金额: ¥${totalAmount.toFixed(2)}`);

        closeModal();
        loadOrders();

    } catch (error) {
        console.error('❌ 创建失败:', error);
        alert('创建失败: ' + error.message);
    }
}

// 查看订单详情
async function viewOrderDetail(orderId) {
    console.log('👁️ 查看订单详情:', orderId);

    try {
        const response = await fetch(API.ORDER.GET_DETAIL(orderId));

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const order = await response.json();
        console.log('✅ 订单详情:', order);

        const orderTime = new Date(order.orderTime).toLocaleString('zh-CN');

        let detailsHtml = `
            <div style="line-height: 1.8;">
                <h3 style="color: #667eea; border-bottom: 2px solid #667eea; padding-bottom: 10px;">
                    订单 #${order.orderId}
                </h3>
                <p><strong>餐桌:</strong> 餐桌 ${order.tableId}</p>
                <p><strong>下单时间:</strong> ${orderTime}</p>
                <p><strong>订单状态:</strong> <span style="color: ${getStatusColor(order.status)}; font-weight: bold;">${order.status}</span></p>
                ${order.remarks ? `<p><strong>备注:</strong> ${order.remarks}</p>` : ''}

                <h4 style="margin-top: 20px; color: #667eea;">订单明细:</h4>
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: #f5f5f5;">
                            <th style="padding: 8px; border: 1px solid #ddd;">菜品</th>
                            <th style="padding: 8px; border: 1px solid #ddd;">单价</th>
                            <th style="padding: 8px; border: 1px solid #ddd;">数量</th>
                            <th style="padding: 8px; border: 1px solid #ddd;">小计</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        if (order.orderDetails && order.orderDetails.length > 0) {
            order.orderDetails.forEach(detail => {
                detailsHtml += `
                    <tr>
                        <td style="padding: 8px; border: 1px solid #ddd;">${detail.menuName || '菜品ID: ' + detail.menuId}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">¥${detail.price.toFixed(2)}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${detail.quantity}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">¥${detail.subtotal.toFixed(2)}</td>
                    </tr>
                `;
            });
        }

        detailsHtml += `
                    </tbody>
                </table>

                <div style="margin-top: 20px; padding: 15px; background: #667eea; color: white; border-radius: 5px; text-align: right;">
                    <h3 style="margin: 0;">总金额: ¥${order.totalAmount.toFixed(2)}</h3>
                </div>
            </div>
        `;

        document.getElementById('orderDetailContent').innerHTML = detailsHtml;
        document.getElementById('orderDetailModal').style.display = 'block';

    } catch (error) {
        console.error('❌ 获取详情失败:', error);
        alert('获取订单详情失败: ' + error.message);
    }
}

// 更新订单状态
async function updateOrderStatus(orderId) {
    const status = prompt('请输入新状态（进行中/已完成/已取消）:');
    if (!status) return;

    if (!['进行中', '已完成', '已取消'].includes(status)) {
        alert('状态只能是：进行中、已完成、已取消');
        return;
    }

    try {
        const url = `${API.ORDER.UPDATE_STATUS}?orderId=${orderId}&status=${encodeURIComponent(status)}`;
        console.log('🔄 更新状态:', url);

        const response = await fetch(url, { method: 'PUT' });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        console.log('✅ 状态更新成功');
        alert('✅ 状态更新成功！');
        loadOrders();
    } catch (error) {
        console.error('❌ 更新失败:', error);
        alert('更新失败: ' + error.message);
    }
}

// 删除订单
async function deleteOrder(orderId) {
    if (!confirm(`确定要删除订单 #${orderId} 吗？\n此操作不可恢复！`)) {
        return;
    }

    try {
        console.log('🗑️ 删除订单:', orderId);
        const response = await fetch(API.ORDER.DELETE(orderId), {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        console.log('✅ 订单删除成功');
        alert('✅ 订单删除成功！');
        loadOrders();
    } catch (error) {
        console.error('❌ 删除失败:', error);
        alert('删除失败: ' + error.message);
    }
}

function closeModal() {
    document.getElementById('orderModal').style.display = 'none';
}

function closeDetailModal() {
    document.getElementById('orderDetailModal').style.display = 'none';
}

window.onclick = function(event) {
    const orderModal = document.getElementById('orderModal');
    const detailModal = document.getElementById('orderDetailModal');

    if (event.target == orderModal) {
        closeModal();
    }
    if (event.target == detailModal) {
        closeDetailModal();
    }
}
