import React from 'react';
import './ProfileMenu.css';

const ProfileMenu = ({ onMenuItemClick }) => {
  const menuItems = [
    { 
      id: 'settings',
      icon: '⚙️', 
      title: 'Настройки',
      description: 'Изменить настройки профиля'
    },
    { 
      id: 'security',
      icon: '🔒', 
      title: 'Безопасность',
      description: 'Пароль и двухфакторная аутентификация'
    },
    { 
      id: 'support',
      icon: '❓', 
      title: 'Поддержка',
      description: 'Связаться с технической поддержкой'
    },
    { 
      id: 'logout',
      icon: '↩️', 
      title: 'Выйти',
      description: 'Выйти из аккаунта',
      danger: true
    }
  ];

  const handleMenuClick = (item) => {
    if (onMenuItemClick) {
      onMenuItemClick(item);
    } else {
      // Демо действия
      switch (item.id) {
        case 'settings':
          console.log('Открыть настройки');
          break;
        case 'security':
          console.log('Открыть безопасность');
          break;
        case 'support':
          console.log('Открыть поддержку');
          break;
        case 'logout':
          console.log('Выход из системы');
          break;
        default:
          console.log('Неизвестное действие:', item.id);
      }
    }
  };

  return (
    <div className="profile-menu">
      {menuItems.map((item, index) => (
        <button 
          key={item.id} 
          className={`menu-item ${item.danger ? 'danger' : ''}`}
          onClick={() => handleMenuClick(item)}
        >
          <span className="menu-icon">{item.icon}</span>
          <div className="menu-content">
            <span className="menu-title">{item.title}</span>
            {item.description && (
              <span className="menu-description">{item.description}</span>
            )}
          </div>
          <span className="menu-arrow">→</span>
        </button>
      ))}
    </div>
  );
};

export default ProfileMenu;