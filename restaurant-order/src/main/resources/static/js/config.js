// API 基础配置
const API_BASE_URL = 'http://localhost:8080';

// API 端点配置
const API = {
    // 🆕 用户管理 API
    USER: {
        LOGIN: `${API_BASE_URL}/user/login`
    },

    // 餐桌管理 API
    TABLE: {
        LIST: `${API_BASE_URL}/table/list`,
        AVAILABLE: `${API_BASE_URL}/table/available`,
        GET_BY_ID: (id) => `${API_BASE_URL}/table/${id}`,
        GET_BY_NUMBER: (number) => `${API_BASE_URL}/table/number/${number}`,
        ADD: `${API_BASE_URL}/table/add`,
        UPDATE: `${API_BASE_URL}/table/update`,
        UPDATE_STATUS: `${API_BASE_URL}/table/status`,
        DELETE: (id) => `${API_BASE_URL}/table/${id}`
    },

    // 菜品管理 API
    MENU: {
        LIST: `${API_BASE_URL}/menu/list`,
        AVAILABLE: `${API_BASE_URL}/menu/available`,
        CATEGORIES: `${API_BASE_URL}/menu/categories`,
        BY_CATEGORY: (category) => `${API_BASE_URL}/menu/category/${category}`,
        GET_BY_ID: (id) => `${API_BASE_URL}/menu/${id}`,
        ADD: `${API_BASE_URL}/menu/add`,
        UPDATE: `${API_BASE_URL}/menu/update`,
        UPDATE_STATUS: `${API_BASE_URL}/menu/status`,
        DELETE: (id) => `${API_BASE_URL}/menu/${id}`
    },

    // 订单管理 API
    ORDER: {
        LIST: `${API_BASE_URL}/order/list`,
        ONGOING: `${API_BASE_URL}/order/ongoing`,
        CREATE: `${API_BASE_URL}/order`,
        GET_DETAIL: (id) => `${API_BASE_URL}/order/${id}`,
        BY_TABLE: (tableId) => `${API_BASE_URL}/order/table/${tableId}`,
        UPDATE_STATUS: `${API_BASE_URL}/order/status`,
        DELETE: (id) => `${API_BASE_URL}/order/${id}`
    },

    // 支付管理 API
    PAYMENT: {
        LIST: `${API_BASE_URL}/payment/list`,
        GET_BY_ID: (id) => `${API_BASE_URL}/payment/${id}`,
        GET_BY_ORDER: (orderId) => `${API_BASE_URL}/payment/order/${orderId}`,
        CREATE: `${API_BASE_URL}/payment/create`,
        UPDATE_STATUS: `${API_BASE_URL}/payment/status`
    }
};

// 日志输出
console.log('✅ API 配置已加载');
console.log('API Base URL:', API_BASE_URL);
