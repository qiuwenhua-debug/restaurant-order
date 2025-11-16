// 检查是否已登录
window.addEventListener('DOMContentLoaded', function() {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        window.location.href = 'index.html';
    }
});

// 处理登录
async function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
        showError('请输入用户名和密码');
        return;
    }

    try {
        const response = await fetch(API.USER.LOGIN, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const result = await response.json();

        if (result.success) {
            localStorage.setItem('userInfo', JSON.stringify({
                userId: result.userId,
                username: result.username
            }));



            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);

        } else {
            showError(result.message || '登录失败');
        }

    } catch (error) {
        showError('登录失败: ' + error.message);
    }
}

function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    successDiv.style.display = 'none';
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => errorDiv.style.display = 'none', 3000);
}

function showSuccess(message) {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    errorDiv.style.display = 'none';
    successDiv.textContent = message;
    successDiv.style.display = 'block';
}
