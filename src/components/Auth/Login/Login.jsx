import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin, onSwitchToRegister, loading = false }) => {
  const [formData, setFormData] = useState({
    phone: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.phone.trim()) {
      newErrors.phone = 'Введите номер телефона';
    } else if (!/^\+?[1-9]\d{1,14}$/.test(formData.phone)) {
      newErrors.phone = 'Неверный формат номера';
    }

    if (!formData.password) {
      newErrors.password = 'Введите пароль';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (onLogin) {
      onLogin(formData);
    } else {
      // Демо логика
      console.log('Login attempt:', formData);
    }
  };

  return (
    <div className="login-form">
      <div className="login-header">
        <h2>Вход</h2>
        <p>Добро пожаловать в T-Crypto</p>
      </div>

      <div className="form-content">
        <div className="input-field">
          <input
            type="tel"
            placeholder="Номер телефона"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className={errors.phone ? 'error' : ''}
            disabled={loading}
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>

        <div className="input-field">
          <input
            type="password"
            placeholder="Пароль"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className={errors.password ? 'error' : ''}
            disabled={loading}
          />
          {errors.password && <span className="error-message">{errors.password}</span>}
        </div>

        <button 
          type="submit" 
          className={`auth-btn ${loading ? 'loading' : ''}`}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Вход...' : 'Войти'}
        </button>
      </div>

      <div className="auth-switch">
        <span>Нет аккаунта?</span>
        <button 
          className="switch-btn"
          onClick={onSwitchToRegister}
          disabled={loading}
        >
          Зарегистрироваться
        </button>
      </div>
    </div>
  );
};

export default Login;