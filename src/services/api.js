import axios from 'axios';

// Базовая конфигурация API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.your-crypto-exchange.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Интерцептор для добавления токена авторизации
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Интерцептор для обработки ответов
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Токен истек - перенаправляем на авторизацию
      localStorage.removeItem('auth_token');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

// API методы для авторизации
export const authAPI = {
  login: (phone, password) =>
    api.post('/auth/login', { phone, password }),
  
  register: (phone, password, confirmPassword) =>
    api.post('/auth/register', { phone, password, confirmPassword }),
  
  logout: () =>
    api.post('/auth/logout'),
  
  verifyTelegram: (initData) =>
    api.post('/auth/telegram', { initData }),
};

// API методы для обмена
export const exchangeAPI = {
  getRates: () =>
    api.get('/exchange/rates'),
  
  calculateExchange: (fromCurrency, toCurrency, amount) =>
    api.post('/exchange/calculate', {
      fromCurrency,
      toCurrency,
      amount,
    }),
  
  createOrder: (orderData) =>
    api.post('/exchange/order', orderData),
  
  getOrder: (orderId) =>
    api.get(`/exchange/order/${orderId}`),
  
  cancelOrder: (orderId) =>
    api.delete(`/exchange/order/${orderId}`),
};

// API методы для пользователя
export const userAPI = {
  getProfile: () =>
    api.get('/user/profile'),
  
  updateProfile: (profileData) =>
    api.put('/user/profile', profileData),
  
  getTransactions: (page = 1, limit = 20) =>
    api.get('/user/transactions', {
      params: { page, limit },
    }),
  
  getBalance: () =>
    api.get('/user/balance'),
};

// API методы для платежей
export const paymentAPI = {
  getPaymentMethods: () =>
    api.get('/payment/methods'),
  
  addPaymentMethod: (methodData) =>
    api.post('/payment/methods', methodData),
  
  removePaymentMethod: (methodId) =>
    api.delete(`/payment/methods/${methodId}`),
  
  initiatePayment: (paymentData) =>
    api.post('/payment/initiate', paymentData),
  
  confirmPayment: (paymentId, confirmationData) =>
    api.post(`/payment/${paymentId}/confirm`, confirmationData),
};

// Утилитарные функции
export const handleApiError = (error) => {
  if (error.response) {
    // Сервер ответил с ошибкой
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        return data.message || 'Неверные данные запроса';
      case 401:
        return 'Необходима авторизация';
      case 403:
        return 'Недостаточно прав доступа';
      case 404:
        return 'Ресурс не найден';
      case 429:
        return 'Превышен лимит запросов';
      case 500:
        return 'Внутренняя ошибка сервера';
      default:
        return data.message || 'Произошла ошибка';
    }
  } else if (error.request) {
    // Запрос был отправлен, но ответ не получен
    return 'Ошибка сети. Проверьте подключение к интернету';
  } else {
    // Ошибка при настройке запроса
    return 'Ошибка при выполнении запроса';
  }
};

export default api;