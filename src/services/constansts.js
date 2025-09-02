// Константы для T-Crypto приложения

// Поддерживаемые криптовалюты
export const CRYPTOCURRENCIES = {
    USDT: {
      name: 'Tether',
      symbol: 'USDT',
      icon: '●',
      color: '#26A17B',
      decimals: 6,
    },
    BTC: {
      name: 'Bitcoin',
      symbol: 'BTC',
      icon: '₿',
      color: '#F7931A',
      decimals: 8,
    },
    ETH: {
      name: 'Ethereum',
      symbol: 'ETH',
      icon: '◊',
      color: '#627EEA',
      decimals: 18,
    },
    DOGS: {
      name: 'Dogs',
      symbol: 'DOGS',
      icon: '🐕',
      color: '#FF6B35',
      decimals: 0,
    },
    TON: {
      name: 'Toncoin',
      symbol: 'TON',
      icon: '💎',
      color: '#0088CC',
      decimals: 9,
    },
  };
  
  // Фиатные валюты
  export const FIAT_CURRENCIES = {
    UZS: {
      name: 'Узбекский сум',
      symbol: 'UZS',
      icon: '●',
      color: '#00B4D8',
      decimals: 0,
    },
    USD: {
      name: 'Доллар США',
      symbol: 'USD',
      icon: '$',
      color: '#2E8B57',
      decimals: 2,
    },
    RUB: {
      name: 'Российский рубль',
      symbol: 'RUB',
      icon: '₽',
      color: '#4169E1',
      decimals: 2,
    },
    EUR: {
      name: 'Евро',
      symbol: 'EUR',
      icon: '€',
      color: '#FFD700',
      decimals: 2,
    },
  };
  
  // Способы оплаты
  export const PAYMENT_METHODS = {
    BANK_CARD: {
      id: 'bank_card',
      name: 'Банковская карта',
      icon: '💳',
      minAmount: 1000,
      maxAmount: 1000000,
      processingTime: '1-3 минуты',
    },
    CASH: {
      id: 'cash',
      name: 'Наличные',
      icon: '💵',
      minAmount: 10000,
      maxAmount: 5000000,
      processingTime: '5-30 минут',
    },
    BANK_TRANSFER: {
      id: 'bank_transfer',
      name: 'Банковский перевод',
      icon: '🏦',
      minAmount: 50000,
      maxAmount: 10000000,
      processingTime: '10-60 минут',
    },
    WALLET: {
      id: 'wallet',
      name: 'Электронный кошелек',
      icon: '📱',
      minAmount: 1000,
      maxAmount: 2000000,
      processingTime: '1-5 минут',
    },
  };
  
  // Статусы транзакций
  export const TRANSACTION_STATUS = {
    PENDING: {
      id: 'pending',
      name: 'В ожидании',
      color: '#FFA500',
      icon: '⏳',
    },
    PROCESSING: {
      id: 'processing',
      name: 'В обработке',
      color: '#4A90E2',
      icon: '⚡',
    },
    COMPLETED: {
      id: 'completed',
      name: 'Завершена',
      color: '#28a745',
      icon: '✅',
    },
    CANCELLED: {
      id: 'cancelled',
      name: 'Отменена',
      color: '#dc3545',
      icon: '❌',
    },
    FAILED: {
      id: 'failed',
      name: 'Не удалась',
      color: '#dc3545',
      icon: '⚠️',
    },
  };
  
  // Типы транзакций
  export const TRANSACTION_TYPES = {
    BUY: {
      id: 'buy',
      name: 'Покупка',
      color: '#28a745',
    },
    SELL: {
      id: 'sell',
      name: 'Продажа',
      color: '#dc3545',
    },
    EXCHANGE: {
      id: 'exchange',
      name: 'Обмен',
      color: '#4A90E2',
    },
    DEPOSIT: {
      id: 'deposit',
      name: 'Пополнение',
      color: '#28a745',
    },
    WITHDRAWAL: {
      id: 'withdrawal',
      name: 'Вывод',
      color: '#dc3545',
    },
    BONUS: {
      id: 'bonus',
      name: 'Бонус',
      color: '#17a2b8',
    },
  };
  
  // Лимиты обмена
  export const EXCHANGE_LIMITS = {
    MIN_AMOUNT: {
      USDT: 10,
      BTC: 0.001,
      ETH: 0.01,
      DOGS: 1000,
      TON: 1,
      UZS: 50000,
      USD: 10,
      RUB: 500,
      EUR: 10,
    },
    MAX_AMOUNT: {
      USDT: 10000,
      BTC: 1,
      ETH: 10,
      DOGS: 1000000,
      TON: 1000,
      UZS: 100000000,
      USD: 10000,
      RUB: 500000,
      EUR: 10000,
    },
  };
  
  // Комиссии
  export const FEES = {
    EXCHANGE: 0.005, // 0.5%
    WITHDRAWAL: {
      USDT: 1,
      BTC: 0.0001,
      ETH: 0.001,
      DOGS: 100,
      TON: 0.1,
    },
    DEPOSIT: {
      BANK_CARD: 0.015, // 1.5%
      BANK_TRANSFER: 0.01, // 1%
      CASH: 0,
      WALLET: 0.02, // 2%
    },
  };
  
  // Время обновления данных (в миллисекундах)
  export const UPDATE_INTERVALS = {
    RATES: 30000, // 30 секунд
    BALANCE: 60000, // 1 минута
    TRANSACTIONS: 120000, // 2 минуты
    ORDER_STATUS: 5000, // 5 секунд
  };
  
  // Цвета для UI
  export const COLORS = {
    PRIMARY: '#4A90E2',
    PRIMARY_DARK: '#357ABD',
    SECONDARY: '#6c757d',
    SUCCESS: '#28a745',
    DANGER: '#dc3545',
    WARNING: '#ffc107',
    INFO: '#17a2b8',
    LIGHT: '#f8f9fa',
    DARK: '#343a40',
    BACKGROUND: '#f5f5f5',
    WHITE: '#ffffff',
    BORDER: '#e0e0e0',
    TEXT: '#333333',
    TEXT_MUTED: '#999999',
  };
  
  // Размеры экранов для адаптивности
  export const BREAKPOINTS = {
    XS: 0,
    SM: 576,
    MD: 768,
    LG: 992,
    XL: 1200,
  };
  
  // Настройки приложения
  export const APP_CONFIG = {
    NAME: 'T-Crypto',
    VERSION: '1.0.0',
    SUPPORT_EMAIL: 'support@t-crypto.com',
    TELEGRAM_SUPPORT: '@tcrypto_support',
    TERMS_URL: 'https://t-crypto.com/terms',
    PRIVACY_URL: 'https://t-crypto.com/privacy',
  };
  
  // Регулярные выражения для валидации
  export const REGEX = {
    PHONE: /^\+?[1-9]\d{1,14}$/,
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/,
    CARD_NUMBER: /^\d{13,19}$/,
    WALLET_ADDRESS: {
      BTC: /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$|^bc1[a-z0-9]{39,59}$/,
      ETH: /^0x[a-fA-F0-9]{40}$/,
      USDT: /^T[A-Za-z1-9]{33}$/,
      TON: /^[0-9a-zA-Z_-]{48}$/,
    },
  };
  
  export default {
    CRYPTOCURRENCIES,
    FIAT_CURRENCIES,
    PAYMENT_METHODS,
    TRANSACTION_STATUS,
    TRANSACTION_TYPES,
    EXCHANGE_LIMITS,
    FEES,
    UPDATE_INTERVALS,
    COLORS,
    BREAKPOINTS,
    APP_CONFIG,
    REGEX,
  };