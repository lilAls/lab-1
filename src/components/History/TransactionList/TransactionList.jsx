import React from 'react';
import TransactionItem from '../TransactionItem/TransactionItem';
import './TransactionList.css';

const TransactionList = ({ transactions = [] }) => {
  // Демо данные если транзакции не переданы
  const defaultTransactions = [
    {
      id: 1,
      type: 'Продажа P2P',
      amount: '0.0003631 BTC',
      date: '26 дек 2024 г. в 21:02',
      status: 'Отправлена'
    },
    {
      id: 2,
      type: 'Обмен: DOGS на BTC',
      amount: '+0.0003631 BTC',
      date: '26 дек 2024 г. в 18:06',
      status: 'Получено'
    },
    {
      id: 3,
      type: 'Пополнение: Бонусы',
      amount: '+20.288 DOGS',
      date: '26 дек 2024 г. в 06:36',
      status: 'Получено'
    },
    {
      id: 4,
      type: 'Перевод: Бонусы',
      amount: '20.288 DOGS',
      date: '26 дек 2024 г. в 06:35',
      status: ''
    }
  ];

  const transactionData = transactions.length > 0 ? transactions : defaultTransactions;

  if (transactionData.length === 0) {
    return (
      <div className="transaction-list empty">
        <div className="empty-state">
          <span className="empty-icon">📝</span>
          <h3>История пуста</h3>
          <p>Ваши транзакции появятся здесь</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      {transactionData.map((transaction, index) => (
        <TransactionItem 
          key={transaction.id || index} 
          transaction={transaction} 
        />
      ))}
    </div>
  );
};

export default TransactionList;