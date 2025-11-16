let currentPage = 1;
let pageSize = 10;
let allPayments = [];
let unpaidOrders = [];

window.addEventListener('DOMContentLoaded', function() {
    console.log('✅ 支付管理页面加载完成');
    loadPayments();
});

// 加载所有支付记录
async function loadPayments() {
    console.log('📡 加载支付数据...');
    const tbody = document.getElementById('paymentBody');
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">加载中...</td></tr>';

    try {
        const response = await fetch(API.PAYMENT.LIST);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        allPayments = await response.json();
        console.log('✅ 获取到', allPayments.length, '条支付记录');
        currentPage = 1;
        renderTable();
    } catch (error) {
        console.error('❌ 加载失败:', error);
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:red;">加载失败: ${error.message}</td></tr>`;
    }
}

// 渲染表格
function renderTable() {
    const tbody = document.getElementById('paymentBody');
    tbody.innerHTML = '';

    if (!allPayments || allPayments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">暂无支付记录</td></tr>';
        document.getElementById('totalPages').textContent = '0';
        document.getElementById('currentPage').textContent = '0';
        return;
    }

    const totalPages = Math.ceil(allPayments.length / pageSize);
    document.getElementById('totalPages').textContent = totalPages;
    document.getElementById('currentPage').textContent = currentPage;

    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    const pageData = allPayments.slice(start, end);

    pageData.forEach(payment => {
        const tr = document.createElement('tr');
        const paymentTime = new Date(payment.paymentTime).toLocaleString('zh-CN');

        tr.innerHTML = `
            <td>${payment.paymentId}</td>
            <td>${payment.orderId}</td>
            <td>¥${payment.amount.toFixed(2)}</td>
            <td>${getPaymentMethodIcon(payment.paymentMethod)} ${payment.paymentMethod}</td>
            <td>${paymentTime}</td>
            <td><span style="color: ${getStatusColor(payment.status)}">${payment.status}</span></td>
            <td>
                <button onclick="updatePaymentStatus(${payment.paymentId})">🔄 更新状态</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// 获取支付方式图标
function getPaymentMethodIcon(method) {
    switch(method) {
        case '现金': return '💵';
        case '支付宝': return '💙';
        case '微信': return '💚';
        case '银行卡': return '💳';
        default: return '🔘';
    }
}

// 获取支付状态颜色
function getStatusColor(status) {
    switch(status) {
        case '已支付': return '#27ae60';
        case '待支付': return '#f39c12';
        case '已退款': return '#e74c3c';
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
    const totalPages = Math.ceil(allPayments.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        renderTable();
    }
}

// 显示创建支付弹窗
async function showAddModal() {
    document.getElementById('paymentModal').style.display = 'block';
    document.getElementById('paymentForm').reset();
    document.getElementById('orderInfo').style.display = 'none';
    await loadUnpaidOrders();
}

// 加载未支付的订单
async function loadUnpaidOrders() {
    try {
        console.log('📡 加载未支付订单...');

        const orderResponse = await fetch(API.ORDER.LIST);
        if (!orderResponse.ok) {
            throw new Error(`获取订单失败: HTTP ${orderResponse.status}`);
        }
        const allOrders = await orderResponse.json();
        console.log('✅ 所有订单:', allOrders.length, '个');

        const paymentResponse = await fetch(API.PAYMENT.LIST);
        const allPayments = paymentResponse.ok ? await paymentResponse.json() : [];
        console.log('✅ 已有支付:', allPayments.length, '个');

        const paidOrderIds = new Set(allPayments.map(p => p.orderId));
        console.log('✅ 已支付订单ID:', Array.from(paidOrderIds));

        unpaidOrders = allOrders.filter(order =>
            !paidOrderIds.has(order.orderId) && order.status !== '已取消'
        );
        console.log('✅ 未支付订单:', unpaidOrders.length, '个');

        const select = document.getElementById('orderId');
        select.innerHTML = '<option value="">请选择订单</option>';

        if (unpaidOrders.length === 0) {
            select.innerHTML = '<option value="">暂无待支付订单</option>';
            console.log('⚠️ 没有可支付的订单');
            return;
        }

        unpaidOrders.forEach(order => {
            const option = document.createElement('option');
            option.value = order.orderId;
            option.textContent = `订单 #${order.orderId} - 餐桌 ${order.tableId} - ¥${order.totalAmount.toFixed(2)}`;
            select.appendChild(option);
        });

        console.log('✅ 订单选项加载完成');
    } catch (error) {
        console.error('❌ 加载订单失败:', error);
        alert('加载订单失败: ' + error.message);
    }
}

// 加载订单信息
function loadOrderInfo() {
    const orderId = document.getElementById('orderId').value;
    const orderInfo = document.getElementById('orderInfo');
    const orderDetails = document.getElementById('orderDetails');
    const amountInput = document.getElementById('amount');

    if (!orderId) {
        orderInfo.style.display = 'none';
        amountInput.value = '';
        return;
    }

    const order = unpaidOrders.find(o => o.orderId == orderId);
    if (order) {
        const orderTime = new Date(order.orderTime).toLocaleString('zh-CN');
        orderDetails.innerHTML = `
            <strong>订单号:</strong> ${order.orderId}<br>
            <strong>餐桌:</strong> 餐桌 ${order.tableId}<br>
            <strong>下单时间:</strong> ${orderTime}<br>
            <strong>订单状态:</strong> ${order.status}<br>
            <strong>订单金额:</strong> <span style="color:#e74c3c;font-weight:bold;">¥${order.totalAmount.toFixed(2)}</span>
        `;
        orderInfo.style.display = 'block';
        amountInput.value = order.totalAmount.toFixed(2);
        console.log('✅ 订单信息加载成功');
    }
}

// 保存支付
async function savePayment(event) {
    event.preventDefault();
    console.log('\n💾 提交支付...');

    const orderId = parseInt(document.getElementById('orderId').value);
    const amount = parseFloat(document.getElementById('amount').value);
    const paymentMethod = document.getElementById('paymentMethod').value;

    if (!orderId) {
        alert('请选择订单');
        return;
    }

    if (!paymentMethod) {
        alert('请选择支付方式');
        return;
    }

    if (amount <= 0) {
        alert('支付金额必须大于0');
        return;
    }

    // 🔑 格式化时间为 yyyy-MM-ddTHH:mm:ss 格式（去掉毫秒和时区）
    const now = new Date();
    const paymentTime = now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0') + 'T' +
        String(now.getHours()).padStart(2, '0') + ':' +
        String(now.getMinutes()).padStart(2, '0') + ':' +
        String(now.getSeconds()).padStart(2, '0');

    // 🔑 构造完整的 Payment 对象
    const data = {
        orderId: orderId,
        amount: amount.toFixed(2),  // 🔑 转为字符串，保留2位小数
        paymentMethod: paymentMethod,
        status: '已支付',
        paymentTime: paymentTime  // 🔑 格式: 2025-10-30T03:27:52
    };

    console.log('📤 提交支付数据:', data);
    console.log('🌐 请求URL:', API.PAYMENT.CREATE);

    try {
        const response = await fetch(API.PAYMENT.CREATE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        console.log('📥 响应状态:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ 服务器返回错误:', errorText);
            throw new Error(errorText || '创建失败');
        }

        // 后端返回支付ID
        const paymentId = await response.json();
        console.log('✅ 支付创建成功，支付ID:', paymentId);

        alert(`✅ 支付创建成功！
支付ID: ${paymentId}
金额: ¥${amount.toFixed(2)}`);

        closeModal();
        loadPayments();

    } catch (error) {
        console.error('❌ 创建失败:', error);
        alert('创建失败: ' + error.message);
    }
}

// 更新支付状态
async function updatePaymentStatus(paymentId) {
    const status = prompt('请输入新状态（已支付/待支付/已退款）:');
    if (!status) return;

    if (!['已支付', '待支付', '已退款'].includes(status)) {
        alert('状态只能是：已支付、待支付、已退款');
        return;
    }

    try {
        const url = `${API.PAYMENT.UPDATE_STATUS}?paymentId=${paymentId}&status=${encodeURIComponent(status)}`;
        console.log('🔄 更新状态 URL:', url);

        const response = await fetch(url, { method: 'PUT' });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        console.log('✅ 状态更新成功');
        alert('✅ 状态更新成功！');
        loadPayments();
    } catch (error) {
        console.error('❌ 更新失败:', error);
        alert('更新失败: ' + error.message);
    }
}

function closeModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('paymentModal');
    if (event.target == modal) {
        closeModal();
    }
}
