import React from 'react';
import { getCategoryColor } from '../utils/categoryColors';

const RecentTransactions = ({ transactions }) => {
  if (!transactions || transactions.length === 0) return null;

  // Get top 5 most recent transactions
  const topTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h3>
      <div className="space-y-4">
        {topTransactions.map(t => (
          <div key={t.id} className="flex justify-between items-center border-b border-gray-50 pb-3 last:border-0 last:pb-0">
            <div>
              <p className="font-medium text-gray-800">{t.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${getCategoryColor(t.category)}`}>
                  {t.category}
                </span>
                <span className="text-xs text-gray-500">{t.date}</span>
              </div>
            </div>
            <p className={`font-semibold ${t.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
              {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTransactions;
