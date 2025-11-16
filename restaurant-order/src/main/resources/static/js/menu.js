let currentPage = 1;
let pageSize = 10;
let allMenus = [];

window.addEventListener('DOMContentLoaded', function() {
    console.log('菜品管理页面加载完成');
    loadMenus();
});

async function loadMenus() {
    console.log('开始加载菜品数据...');
    const tbody = document.getElementById('menuBody');
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">加载中...</td></tr>';

    try {
        const response = await fetch(API.MENU.LIST);
        console.log('API响应状态:', response.status);

        if (!response.ok) {
            throw new Error('HTTP错误 ' + response.status);
        }

        allMenus = await response.json();
        console.log('成功获取菜品数据:', allMenus);
        renderTable();
    } catch (error) {
        console.error('加载失败:', error);
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:red;">加载失败: ' + error.message + '</td></tr>';
    }
}

async function loadAvailableMenus() {
    try {
        const response = await fetch(API.MENU.AVAILABLE);
        if (!response.ok) throw new Error('HTTP错误 ' + response.status);
        allMenus = await response.json();
        currentPage = 1;
        renderTable();
    } catch (error) {
        console.error('加载失败:', error);
        alert('加载失败: ' + error.message);
    }
}

async function loadCategories() {
    try {
        const response = await fetch(API.MENU.CATEGORIES);
        if (!response.ok) throw new Error('HTTP错误 ' + response.status);
        const categories = await response.json();
        alert('菜品分类: ' + categories.join(', '));
    } catch (error) {
        console.error('加载失败:', error);
        alert('加载失败: ' + error.message);
    }
}

function renderTable() {
    const tbody = document.getElementById('menuBody');
    tbody.innerHTML = '';

    if (!allMenus || allMenus.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">暂无数据</td></tr>';
        document.getElementById('totalPages').textContent = '0';
        document.getElementById('currentPage').textContent = '0';
        return;
    }

    const totalPages = Math.ceil(allMenus.length / pageSize);
    document.getElementById('totalPages').textContent = totalPages;
    document.getElementById('currentPage').textContent = currentPage;

    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    const pageData = allMenus.slice(start, end);

    pageData.forEach(menu => {
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + menu.menuId + '</td>' +
            '<td><strong>' + menu.menuName + '</strong></td>' +  // ← 改为 menuName
            '<td>' + menu.category + '</td>' +
            '<td><span style="color: #e74c3c; font-weight: bold;">¥' + menu.price.toFixed(2) + '</span></td>' +
            '<td>' + (menu.description || '-') + '</td>' +
            '<td><span style="color: ' + getStatusColor(menu.status) + '">' + menu.status + '</span></td>' +
            '<td>' +
                '<button onclick="editMenu(' + menu.menuId + ')">编辑</button> ' +
                '<button onclick="updateStatus(' + menu.menuId + ')">更新状态</button> ' +
                '<button class="btn-danger" onclick="deleteMenu(' + menu.menuId + ')">删除</button>' +
            '</td>';
        tbody.appendChild(tr);
    });
}

function getStatusColor(status) {
    if (status === '上架') return '#27ae60';  // ← 改为"上架"
    if (status === '下架') return '#e74c3c';  // ← 改为"下架"
    return '#333';
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderTable();
    }
}

function nextPage() {
    const totalPages = Math.ceil(allMenus.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        renderTable();
    }
}

function showAddModal() {
    document.getElementById('modalTitle').textContent = '添加菜品';
    document.getElementById('menuForm').reset();
    document.getElementById('menuId').value = '';
    document.getElementById('menuModal').style.display = 'block';
}

async function editMenu(id) {
    try {
        const response = await fetch(API.MENU.GET_BY_ID(id));
        if (!response.ok) throw new Error('HTTP错误 ' + response.status);
        const menu = await response.json();

        document.getElementById('modalTitle').textContent = '编辑菜品';
        document.getElementById('menuId').value = menu.menuId;
        document.getElementById('dishName').value = menu.menuName;  // ← 改为 menuName
        document.getElementById('category').value = menu.category;
        document.getElementById('price').value = menu.price;
        document.getElementById('description').value = menu.description || '';
        document.getElementById('status').value = menu.status;
        document.getElementById('menuModal').style.display = 'block';
    } catch (error) {
        console.error('加载失败:', error);
        alert('加载失败: ' + error.message);
    }
}

async function saveMenu(event) {
    event.preventDefault();

    const menuId = document.getElementById('menuId').value;
    const data = {
        menuName: document.getElementById('dishName').value,  // ← 改为 menuName
        category: document.getElementById('category').value,
        price: parseFloat(document.getElementById('price').value),
        description: document.getElementById('description').value,
        status: document.getElementById('status').value
    };

    if (menuId) {
        data.menuId = parseInt(menuId);
    }

    try {
        let url, method;
        if (menuId) {
            url = API.MENU.UPDATE;
            method = 'PUT';
        } else {
            url = API.MENU.ADD;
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

        alert('保存成功！');
        closeModal();
        loadMenus();
    } catch (error) {
        console.error('保存失败:', error);
        alert('保存失败: ' + error.message);
    }
}

async function updateStatus(id) {
    const status = prompt('请输入新状态（上架/下架）:');  // ← 改为"上架/下架"
    if (!status) return;

    if (status !== '上架' && status !== '下架') {  // ← 改为"上架/下架"
        alert('状态只能是：上架、下架');
        return;
    }

    try {
        const url = API.MENU.UPDATE_STATUS + '?menuId=' + id + '&status=' + encodeURIComponent(status);
        const response = await fetch(url, { method: 'PUT' });

        if (!response.ok) throw new Error('HTTP错误 ' + response.status);

        alert('更新成功！');
        loadMenus();
    } catch (error) {
        console.error('更新失败:', error);
        alert('更新失败: ' + error.message);
    }
}

async function deleteMenu(id) {
    if (!confirm('确定要删除这个菜品吗？')) return;

    try {
        const response = await fetch(API.MENU.DELETE(id), { method: 'DELETE' });
        if (!response.ok) throw new Error('HTTP错误 ' + response.status);
        alert('删除成功！');
        loadMenus();
    } catch (error) {
        console.error('删除失败:', error);
        alert('删除失败: ' + error.message);
    }
}

function closeModal() {
    document.getElementById('menuModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('menuModal');
    if (event.target == modal) {
        closeModal();
    }
}
