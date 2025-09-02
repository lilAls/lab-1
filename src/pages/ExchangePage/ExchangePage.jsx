import React, { useState } from 'react';
import ExchangeForm from '../../components/Exchange/ExchangeForm/ExchangeForm';
import './ExchangePage.css';

const ExchangePage = () => {
  const [activeTab, setActiveTab] = useState('buy');

  return (
    <div className="exchange-page">
      <div className="exchange-tabs">
        <button 
          className={`tab-btn ${activeTab === 'buy' ? 'active' : ''}`}
          onClick={() => setActiveTab('buy')}
        >
          Купить
        </button>
        <button 
          className={`tab-btn ${activeTab === 'sell' ? 'active' : ''}`}
          onClick={() => setActiveTab('sell')}
        >
          Продать
        </button>
      </div>

      <ExchangeForm activeTab={activeTab} />

      <div className="rates-info">
        <div className="rate-item">
          <span className="currency-icon usdt">●</span>
          <span>USDT</span>
          <span>—</span>
          <span>1</span>
        </div>
        <div className="rate-item">
          <span className="currency-icon uzs">●</span>
          <span>UZS</span>
          <span>12 540</span>
        </div>
      </div>
    </div>
  );
};

export default ExchangePage;