let currentPage = 1;
let pageSize = 10;
let allTables = [];

// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    console.log('✅ 页面加载完成');
    loadTables();
});

// 加载所有餐桌
async function loadTables() {
    console.log('📡 加载餐桌数据...');
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">加载中...</td></tr>';

    try {
        const response = await fetch(API.TABLE.LIST);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        allTables = await response.json();
        console.log('✅ 获取到', allTables.length, '条数据');
        renderTable();
    } catch (error) {
        console.error('❌ 加载失败:', error);
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:red;">加载失败: ${error.message}<br>请检查后端服务是否启动</td></tr>`;
    }
}

// 加载空闲餐桌
async function loadAvailableTables() {
    console.log('📡 加载空闲餐桌...');
    try {
        const response = await fetch(API.TABLE.AVAILABLE);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        allTables = await response.json();
        console.log('✅ 空闲餐桌:', allTables.length, '个');
        currentPage = 1;
        renderTable();
    } catch (error) {
        console.error('❌ 加载失败:', error);
        alert('加载失败: ' + error.message);
    }
}

// 渲染表格
function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    if (!allTables || allTables.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">暂无数据，点击"添加餐桌"开始使用</td></tr>';
        document.getElementById('totalPages').textContent = '0';
        document.getElementById('currentPage').textContent = '0';
        return;
    }

    const totalPages = Math.ceil(allTables.length / pageSize);
    document.getElementById('totalPages').textContent = totalPages;
    document.getElementById('currentPage').textContent = currentPage;

    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    const pageData = allTables.slice(start, end);

    pageData.forEach(table => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${table.tableId}</td>
            <td>${table.tableNumber}</td>
            <td>${table.seatCount}</td>
            <td><span style="color: ${getStatusColor(table.status)}">${table.status}</span></td>
            <td>
                <button onclick="editTable(${table.tableId})">✏️ 编辑</button>
                <button onclick="updateStatus(${table.tableId})">🔄 更新状态</button>
                <button class="btn-danger" onclick="deleteTable(${table.tableId})">🗑️ 删除</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// 获取状态颜色
function getStatusColor(status) {
    switch(status) {
        case '空闲': return '#27ae60';
        case '占用': return '#e74c3c';
        case '预订': return '#f39c12';
        default: return '#333';
    }
}

// 上一页
function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderTable();
    }
}

// 下一页
function nextPage() {
    const totalPages = Math.ceil(allTables.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        renderTable();
    }
}

// 显示添加弹窗
function showAddModal() {
    document.getElementById('modalTitle').textContent = '添加餐桌';
    document.getElementById('tableForm').reset();
    document.getElementById('tableId').value = '';
    document.getElementById('tableModal').style.display = 'block';
}

// 编辑餐桌
async function editTable(id) {
    try {
        const response = await fetch(API.TABLE.GET_BY_ID(id));

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const table = await response.json();

        document.getElementById('modalTitle').textContent = '编辑餐桌';
        document.getElementById('tableId').value = table.tableId;
        document.getElementById('tableNumber').value = table.tableNumber;
        document.getElementById('seatCount').value = table.seatCount;
        document.getElementById('status').value = table.status;
        document.getElementById('tableModal').style.display = 'block';
    } catch (error) {
        console.error('❌ 加载失败:', error);
        alert('加载失败: ' + error.message);
    }
}

// 保存餐桌
async function saveTable(event) {
    event.preventDefault();

    const tableId = document.getElementById('tableId').value;
    const data = {
        tableNumber: document.getElementById('tableNumber').value,
        seatCount: parseInt(document.getElementById('seatCount').value),
        status: document.getElementById('status').value
    };

    if (tableId) {
        data.tableId = parseInt(tableId);
    }

    try {
        let url, method;
        if (tableId) {
            url = API.TABLE.UPDATE;
            method = 'PUT';
        } else {
            url = API.TABLE.ADD;
            method = 'POST';
        }

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || '保存失败');
        }

        alert('✅ 保存成功！');
        closeModal();
        loadTables();
    } catch (error) {
        console.error('❌ 保存失败:', error);
        alert('保存失败: ' + error.message);
    }
}

// 更新状态
async function updateStatus(id) {
    const status = prompt('请输入新状态（空闲/占用/预订）:');
    if (!status) return;

    if (!['空闲', '占用', '预订'].includes(status)) {
        alert('状态只能是：空闲、占用、预订');
        return;
    }

    try {
        const url = `${API.TABLE.UPDATE_STATUS}?tableId=${id}&status=${encodeURIComponent(status)}`;
        const response = await fetch(url, { method: 'PUT' });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        alert('✅ 更新成功！');
        loadTables();
    } catch (error) {
        console.error('❌ 更新失败:', error);
        alert('更新失败: ' + error.message);
    }
}

// 删除餐桌
async function deleteTable(id) {
    if (!confirm('⚠️ 确定要删除这个餐桌吗？')) return;

    try {
        const response = await fetch(API.TABLE.DELETE(id), { method: 'DELETE' });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        alert('✅ 删除成功！');
        loadTables();
    } catch (error) {
        console.error('❌ 删除失败:', error);
        alert('删除失败: ' + error.message);
    }
}

// 关闭弹窗
function closeModal() {
    document.getElementById('tableModal').style.display = 'none';
}

// 点击弹窗外部关闭
window.onclick = function(event) {
    const modal = document.getElementById('tableModal');
    if (event.target == modal) {
        closeModal();
    }
}
