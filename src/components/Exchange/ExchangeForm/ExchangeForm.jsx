import React, { useState } from 'react';
import CardDropdown from '../../Common/CardDropdown/CardDropdown';
import './ExchangeForm.css';

const ExchangeForm = () => {
  const [buyAmount, setBuyAmount] = useState('100');
  const [sellAmount, setSellAmount] = useState('1,285,000');
  const [buyCurrency, setBuyCurrency] = useState('USDT');
  const [sellCurrency, setSellCurrency] = useState('UZS');
  const [selectedCard, setSelectedCard] = useState(null);

  const handleExchange = () => {
    // Логика обмена
    console.log('Exchange:', { 
      buyAmount, 
      sellAmount, 
      buyCurrency, 
      sellCurrency, 
      selectedCard 
    });
  };

  const handleCardSelect = (card) => {
    setSelectedCard(card);
    console.log('Selected card:', card);
  };

  return (
    <div className="exchange-form">
      <div className="exchange-field">
        <label>Я покупаю</label>
        <div className="input-group">
          <input 
            type="text" 
            value={buyAmount} 
            onChange={(e) => setBuyAmount(e.target.value)}
          />
          <button className="currency-btn">
            <span className="currency-icon usdt">●</span>
            {buyCurrency}
          </button>
        </div>
      </div>

      <div className="exchange-field">
        <label>Я продаю</label>
        <div className="input-group">
          <input 
            type="text" 
            value={sellAmount} 
            onChange={(e) => setSellAmount(e.target.value)}
          />
          <button className="currency-btn">
            <span className="currency-icon uzs">●</span>
            {sellCurrency}
          </button>
        </div>
      </div>

      <div className="payment-method">
        <label>Способ получения</label>
        <CardDropdown 
          selectedCard={selectedCard}
          onCardSelect={handleCardSelect}
        />
      </div>

      <button className="exchange-btn" onClick={handleExchange}>
        Обменять ⚡
      </button>
    </div>
  );
};


export default ExchangeForm;