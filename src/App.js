import React, { useState, useEffect } from 'react';
import Header from './components/Common/Header/Header';
import Navigation from './components/Common/Navigation/Navigation';
import ExchangePage from './pages/ExchangePage/ExchangePage';
import HistoryPage from './pages/HistoryPage/HistoryPage';
import ProfilePage from './pages/ProfilePage/ProfilePage';
import AuthPage from './pages/AuthPage/AuthPage';
import { useTelegram } from './hooks/useTelegram';
import { initStickyHeader} from './utils/stickyHeader'
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('exchange');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const { tg, user, isInTelegram } = useTelegram();

  useEffect(() => {
    // Инициализация приложения
    const initApp = async () => {
      try {
        // Проверяем сохраненный токен
        const token = localStorage.getItem('auth_token');
        
        if (token) {
          setIsAuthenticated(true);
        }

        // Если запущено в Telegram, проверяем данные пользователя
        if (isInTelegram && user) {
          // Можно автоматически авторизовать через Telegram
          setIsAuthenticated(true);
        }
        
      } catch (error) {
        console.error('App initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    initApp();
  }, [user, isInTelegram]);

  useEffect(() => {
    // Инициализируем функционал закрепленного заголовка только для авторизованных пользователей
    if (isAuthenticated && !loading) {
      const cleanup = initStickyHeader();
      return cleanup;
    }
  }, [isAuthenticated, loading]);

  const handleAuth = (authData) => {
    if (authData.success) {
      setIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    setIsAuthenticated(false);
    setActiveTab('exchange');
  };

  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    
    // Скроллим в начало при смене вкладки
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'exchange': 
        return { title: 'T-Crypto', subtitle: 'Обмен криптовалют' };
      case 'history': 
        return { title: 'T-Crypto', subtitle: 'История транзакций' };
      case 'profile': 
        return { title: 'T-Crypto', subtitle: 'Профиль' };
      default: 
        return { title: 'T-Crypto', subtitle: 'Обмен криптовалют' };
    }
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'exchange': 
        return <ExchangePage />;
      case 'history': 
        return <HistoryPage />;
      case 'profile': 
        return <ProfilePage onLogout={handleLogout} />;
      default: 
        return <ExchangePage />;
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading-screen">
          <div className="loading-logo">T-Crypto</div>
          <div className="loading-spinner"></div>
          <p>Загрузка...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="app">
        <AuthPage onAuth={handleAuth} />
      </div>
    );
  }

  return (
    <div className="app">
      <main className="main-content">
        {renderPage()}
      </main>
      <Navigation activeTab={activeTab} setActiveTab={handleTabChange} />
    </div>
  );
};

export default App;

