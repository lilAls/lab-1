import React from 'react';
import ProfileInfo from '../../components/Profile/ProfileInfo/ProfileInfo';
import ProfileMenu from '../../components/Profile/ProfileMenu/ProfileMenu';
import { useTelegram } from '../../hooks/useTelegram';
import './ProfilePage.css';

const ProfilePage = ({ onLogout }) => {
  const { user, showAlert, showConfirm } = useTelegram();

  const handleMenuItemClick = (item) => {
    switch (item.id) {
      case 'settings':
        showAlert('Настройки будут доступны в следующем обновлении');
        break;
        
      case 'security':
        showAlert('Раздел безопасности будет доступен в следующем обновлении');
        break;
        
      case 'support':
        // Открываем чат с поддержкой в Telegram
        if (window.Telegram?.WebApp) {
          window.Telegram.WebApp.openTelegramLink('https://t.me/tcrypto_support');
        } else {
          showAlert('Свяжитесь с поддержкой: @tcrypto_support');
        }
        break;
        
      case 'logout':
        showConfirm('Вы уверены, что хотите выйти?', (confirmed) => {
          if (confirmed) {
            if (onLogout) {
              onLogout();
            } else {
              // Демо выход
              localStorage.removeItem('auth_token');
              window.location.reload();
            }
          }
        });
        break;
        
      default:
        console.log('Неизвестное действие:', item.id);
    }
  };

  return (
    <div className="profile-page">
      <ProfileInfo user={user} />
      <ProfileMenu onMenuItemClick={handleMenuItemClick} />
    </div>
  );
};

export default ProfilePage;