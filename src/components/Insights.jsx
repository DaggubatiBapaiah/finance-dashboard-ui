import React from 'react';

const Insights = ({ transactions }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500">
        No insights available. Add transactions to see numerical analysis.
      </div>
    );
  }

  const sortedByDate = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  const latestDate = sortedByDate.length > 0 ? new Date(sortedByDate[0].date) : new Date();
  const currentMonth = latestDate.getMonth();
  const currentYear = latestDate.getFullYear();
  
  const currentPeriodTx = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });
  
  const previousPeriodTx = transactions.filter(t => {
    const d = new Date(t.date);
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    return d.getMonth() === prevMonth && d.getFullYear() === prevYear;
  });

  const currentSpend = currentPeriodTx.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const previousSpend = previousPeriodTx.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  
  const percentChange = previousSpend > 0 
    ? Math.round(((currentSpend - previousSpend) / previousSpend) * 100)
    : (currentSpend > 0 ? 100 : 0);

  const expenses = transactions.filter(t => t.type === 'expense');
  const expensesByCategory = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});
  
  let highestCategory = 'None';
  let highestAmount = 0;
  
  Object.keys(expensesByCategory).forEach(cat => {
    if (expensesByCategory[cat] > highestAmount) {
      highestAmount = expensesByCategory[cat];
      highestCategory = cat;
    }
  });

  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
  const highestPercentage = totalExpense > 0 ? Math.round((highestAmount / totalExpense) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 flex flex-col justify-center">
        <h3 className="text-lg font-semibold text-indigo-900 mb-2">Category Dominance</h3>
        <p className="text-indigo-700 text-lg">
          <span className="font-bold text-indigo-900">{highestCategory}</span> accounts for <span className="font-bold text-indigo-900">{highestPercentage}%</span> of your total recorded expenses (${highestAmount.toFixed(2)} out of ${totalExpense.toFixed(2)}).
        </p>
      </div>
      
      <div className="bg-green-50 p-6 rounded-xl border border-green-100 flex flex-col justify-center">
        <h3 className="text-lg font-semibold text-green-900 mb-2">Spending Trend</h3>
        <p className="text-green-700 text-lg">
          Spending has <span className="font-bold text-green-900">{percentChange > 0 ? 'increased' : percentChange < 0 ? 'decreased' : 'changed'} by {Math.abs(percentChange)}%</span> compared to the previous period.
          ({currentSpend > previousSpend ? 'Up from' : currentSpend < previousSpend ? 'Down from' : 'Consistent at'} ${previousSpend.toFixed(2)} to ${currentSpend.toFixed(2)}).
        </p>
      </div>
    </div>
  );
};

export default Insights;
