import React, { useState, useEffect } from 'react';
import TransactionList from '../../components/History/TransactionList/TransactionList';
import './HistoryPage.css';

const HistoryPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Симуляция загрузки транзакций
    setTimeout(() => {
      setTransactions([
        {
          id: 1,
          type: 'Продажа P2P',
          amount: '0.0003631 BTC',
          date: '26 дек 2024 г. в 21:02',
          status: 'Отправлена',
          category: 'sell'
        },
        {
          id: 2,
          type: 'Обмен: DOGS на BTC',
          amount: '+0.0003631 BTC',
          date: '26 дек 2024 г. в 18:06',
          status: 'Получено',
          category: 'exchange'
        },
        {
          id: 3,
          type: 'Пополнение: Бонусы',
          amount: '+20.288 DOGS',
          date: '26 дек 2024 г. в 06:36',
          status: 'Получено',
          category: 'deposit'
        },
        {
          id: 4,
          type: 'Перевод: Бонусы',
          amount: '20.288 DOGS',
          date: '26 дек 2024 г. в 06:35',
          status: '',
          category: 'transfer'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filterOptions = [
    { value: 'all', label: 'Все' },
    { value: 'buy', label: 'Покупки' },
    { value: 'sell', label: 'Продажи' },
    { value: 'exchange', label: 'Обмены' },
    { value: 'deposit', label: 'Пополнения' }
  ];

  const filteredTransactions = filter === 'all' 
    ? transactions 
    : transactions.filter(tx => tx.category === filter);

  if (loading) {
    return (
      <div className="history-page">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Загружаем историю...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <div className="history-header">
        <h3>История:</h3>
        <div className="history-filters">
          {filterOptions.map(option => (
            <button
              key={option.value}
              className={`filter-btn ${filter === option.value ? 'active' : ''}`}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      
      <TransactionList transactions={filteredTransactions} />
    </div>
  );
};

export default HistoryPage;