import React, { useState } from 'react';
import Login from '../../components/Auth/Login/Login';
import Register from '../../components/Auth/Registration/Registration';
import { useTelegram } from '../../hooks/useTelegram';
import './AuthPage.css';

const AuthPage = ({ onAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const { user, showAlert, hapticFeedback } = useTelegram();

  const handleLogin = async (formData) => {
    setLoading(true);
    hapticFeedback('impact');
    
    try {
      // Здесь будет реальная логика авторизации
      // Пока что демо
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Сохраняем токен (демо)
      localStorage.setItem('auth_token', 'demo_token_' + Date.now());
      
      if (onAuth) {
        onAuth({ success: true, user: formData });
      }
      
      showAlert('Успешный вход в систему!');
    } catch (error) {
      console.error('Login error:', error);
      showAlert('Ошибка входа. Проверьте данные.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (formData) => {
    setLoading(true);
    hapticFeedback('impact');
    
    try {
      // Здесь будет реальная логика регистрации
      // Пока что демо
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Сохраняем токен (демо)
      localStorage.setItem('auth_token', 'demo_token_' + Date.now());
      
      if (onAuth) {
        onAuth({ success: true, user: formData });
      }
      
      showAlert('Регистрация успешна!');
    } catch (error) {
      console.error('Registration error:', error);
      showAlert('Ошибка регистрации. Попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  const switchToRegister = () => {
    setIsLogin(false);
    hapticFeedback('selection');
  };

  const switchToLogin = () => {
    setIsLogin(true);
    hapticFeedback('selection');
  };

  return (
    <div className="auth-page">
      {isLogin ? (
        <Login 
          onLogin={handleLogin}
          onSwitchToRegister={switchToRegister}
          loading={loading}
        />
      ) : (
        <Register 
          onRegister={handleRegister}
          onSwitchToLogin={switchToLogin}
          loading={loading}
        />
      )}
    </div>
  );
};

export default AuthPage;