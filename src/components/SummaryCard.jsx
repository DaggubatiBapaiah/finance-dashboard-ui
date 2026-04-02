import React from 'react';

const SummaryCard = ({ title, amount, type, trend }) => {
  const isIncome = type === 'income';
  const isExpense = type === 'expense';
  
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-1">{title}</h3>
          <p className={`text-3xl font-bold ${isIncome ? 'text-green-600' : isExpense ? 'text-red-500' : 'text-gray-800'}`}>
            ${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        
        {trend !== undefined && trend !== null && (
          <div className="flex flex-col items-end">
            <div className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${
              (trend >= 0 && !isExpense) || (trend <= 0 && isExpense)
                ? 'bg-green-50 text-green-600'
                : 'bg-red-50 text-red-600'
            }`}>
              <span>{trend >= 0 ? '↑' : '↓'}</span>
              <span>{Math.abs(trend)}%</span>
            </div>
            <span className="text-xs text-gray-400 mt-1">vs last month</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryCard;
