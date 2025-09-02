import React, { useState, useRef, useEffect } from 'react';
import './CardDropdown.css';

const CardDropdown = ({ selectedCard, onCardSelect, cards = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Демо данные карт
  const defaultCards = [
    {
      id: 1,
      type: 'visa',
      number: '**** 1234',
      bank: 'Uzcard',
      isDefault: true
    },
    {
      id: 2,
      type: 'mastercard',
      number: '**** 5678',
      bank: 'Humo',
      isDefault: false
    },
    {
      id: 3,
      type: 'visa',
      number: '**** 9012',
      bank: 'Visa',
      isDefault: false
    }
  ];

  const cardData = cards.length > 0 ? cards : defaultCards;
  const selected = selectedCard || cardData.find(card => card.isDefault) || cardData[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const getCardIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'visa':
        return '💳';
      case 'mastercard':
        return '💳';
      case 'uzcard':
        return '💳';
      case 'humo':
        return '💳';
      default:
        return '💳';
    }
  };

  const getCardColor = (type) => {
    switch (type.toLowerCase()) {
      case 'visa':
        return '#1A1F71';
      case 'mastercard':
        return '#EB001B';
      case 'uzcard':
        return '#00A651';
      case 'humo':
        return '#F79100';
      default:
        return '#4A90E2';
    }
  };

  const handleCardSelect = (card) => {
    if (onCardSelect) {
      onCardSelect(card);
    }
    setIsOpen(false);
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="card-dropdown" ref={dropdownRef}>
      <button 
        className={`card-dropdown-trigger ${isOpen ? 'open' : ''}`}
        onClick={handleToggle}
        type="button"
      >
        <div className="card-info">
          <div className="card-visual">
            <div 
              className="card-icon"
              style={{ backgroundColor: getCardColor(selected.type) }}
            >
              {getCardIcon(selected.type)}
            </div>
            <div className="card-details">
              <span className="card-number">{selected.number}</span>
              <span className="card-bank">{selected.bank}</span>
            </div>
          </div>
        </div>
        <span className={`dropdown-arrow ${isOpen ? 'up' : 'down'}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div className="card-dropdown-menu">
          {cardData.map((card) => (
            <button
              key={card.id}
              className={`card-option ${selected.id === card.id ? 'selected' : ''}`}
              onClick={() => handleCardSelect(card)}
            >
              <div className="card-info">
                <div className="card-visual">
                  <div 
                    className="card-icon"
                    style={{ backgroundColor: getCardColor(card.type) }}
                  >
                    {getCardIcon(card.type)}
                  </div>
                  <div className="card-details">
                    <span className="card-number">{card.number}</span>
                    <span className="card-bank">{card.bank}</span>
                  </div>
                </div>
                {card.isDefault && (
                  <span className="default-badge">По умолчанию</span>
                )}
              </div>
              {selected.id === card.id && (
                <span className="check-icon">✓</span>
              )}
            </button>
          ))}
          
          <button className="add-card-option">
            <div className="add-card-content">
              <span className="add-icon">+</span>
              <span>Добавить карту</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default CardDropdown;