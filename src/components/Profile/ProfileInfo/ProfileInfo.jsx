import React from 'react';
import './ProfileInfo.css';

const ProfileInfo = ({ user }) => {
  // Демо данные если пользователь не передан
  const defaultUser = {
    id: '123456789',
    firstName: 'Пользователь',
    lastName: '',
    username: 'user123',
    avatar: null
  };

  const userData = user || defaultUser;

  const getUserInitials = () => {
    const firstName = userData.firstName || '';
    const lastName = userData.lastName || '';
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || '👤';
  };

  const getDisplayName = () => {
    const firstName = userData.firstName || '';
    const lastName = userData.lastName || '';
    return `${firstName} ${lastName}`.trim() || 'Мой Профиль';
  };

  return (
    <div className="profile-header">
      <div className="profile-avatar">
        <div className="avatar-circle">
          {userData.avatar ? (
            <img src={userData.avatar} alt="Avatar" className="avatar-image" />
          ) : (
            <span className="avatar-initials">{getUserInitials()}</span>
          )}
        </div>
      </div>
      <h3>{getDisplayName()}</h3>
      <p>ID: {userData.id}</p>
      {userData.username && (
        <p className="username">@{userData.username}</p>
      )}
    </div>
  );
};

export default ProfileInfo;