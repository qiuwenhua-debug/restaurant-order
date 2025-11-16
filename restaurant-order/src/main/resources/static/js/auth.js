// 检查登录状态
function checkLogin() {
    const userInfo = localStorage.getItem('userInfo');

    if (!userInfo && !window.location.pathname.includes('login.html')) {
        window.location.href = 'login.html';
        return null;
    }

    return userInfo ? JSON.parse(userInfo) : null;
}

// 退出登录
function logout() {
    if (confirm('确定要退出登录吗？')) {
        localStorage.removeItem('userInfo');
        window.location.href = 'login.html';
    }
}

// 页面加载时检查
window.addEventListener('DOMContentLoaded', function() {
    const user = checkLogin();
    if (user) {
        const userNameElement = document.getElementById('currentUserName');
        if (userNameElement) {
            userNameElement.textContent = user.username;
        }
    }
});
