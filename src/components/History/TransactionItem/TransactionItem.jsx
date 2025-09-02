import React from 'react';
import './TransactionItem.css';

const TransactionItem = ({ transaction }) => {
  const { type, amount, date, status } = transaction;

  const getAmountClass = () => {
    if (amount.startsWith('+')) return 'amount positive';
    if (amount.startsWith('-')) return 'amount negative';
    return 'amount';
  };

  const getStatusClass = () => {
    switch (status?.toLowerCase()) {
      case 'получено':
      case 'завершена':
        return 'tx-status success';
      case 'отправлена':
      case 'в обработке':
        return 'tx-status processing';
      case 'отменена':
      case 'ошибка':
        return 'tx-status error';
      default:
        return 'tx-status';
    }
  };

  return (
    <div className="transaction-item">
      <div className="tx-info">
        <div className="tx-type">{type}</div>
        <div className="tx-date">{date}</div>
      </div>
      <div className="tx-amount">
        <div className={getAmountClass()}>
          {amount}
        </div>
        {status && (
          <div className={getStatusClass()}>
            {status}
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionItem;