import React, { useState, useEffect } from 'react';
import { mockTransactions } from './data/mockData';
import Sidebar from './components/Sidebar';
import SummaryCard from './components/SummaryCard';
import TransactionTable from './components/TransactionTable';
import Charts from './components/Charts';
import RoleSwitcher from './components/RoleSwitcher';
import Insights from './components/Insights';
import AddTransaction from './components/AddTransaction';
import RecentTransactions from './components/RecentTransactions';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  });
  const [role, setRole] = useState('viewer');
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Calculate summaries
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const totalBalance = totalIncome - totalExpense;

  // Trend logic
  // Assume "current period" is the latest month present in the data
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

  const getTrend = (type) => {
    const current = currentPeriodTx.filter(t => type === 'balance' ? true : t.type === type).reduce((acc, t) => acc + (type === 'balance' ? (t.type === 'income' ? t.amount : -t.amount) : t.amount), 0);
    const prev = previousPeriodTx.filter(t => type === 'balance' ? true : t.type === type).reduce((acc, t) => acc + (type === 'balance' ? (t.type === 'income' ? t.amount : -t.amount) : t.amount), 0);
    
    if (prev === 0) return current > 0 ? 100 : 0;
    return Math.round(((current - prev) / Math.abs(prev)) * 100);
  };

  const handleAdd = (newTx) => {
    const nextId = transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1;
    setTransactions([{ ...newTx, id: nextId }, ...transactions]);
  };

  const handleDelete = (id) => {
    if (role === 'admin') {
      setTransactions(transactions.filter(t => t.id !== id));
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        if (transactions.length === 0) {
          return (
            <div className="flex flex-col gap-6">
              {role === 'admin' && <AddTransaction onAdd={handleAdd} role={role} />}
              <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No transactions yet.</h3>
                <p className="text-gray-500">Add your first transaction.</p>
              </div>
            </div>
          );
        }
        return (
          <div className="flex flex-col gap-6">
            {role === 'admin' && (
              <AddTransaction onAdd={handleAdd} role={role} />
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <SummaryCard title="Total Balance" amount={totalBalance} type="balance" trend={getTrend('balance')} role={role} />
              <SummaryCard title="Total Income" amount={totalIncome} type="income" trend={getTrend('income')} role={role} />
              <SummaryCard title="Total Expenses" amount={totalExpense} type="expense" trend={getTrend('expense')} role={role} />
            </div>
            <Charts transactions={transactions} role={role} />
            <RecentTransactions transactions={transactions} role={role} />
          </div>
        );
      case 'transactions':
        return (
          <>
            {role === 'admin' && (
              <AddTransaction onAdd={handleAdd} role={role} />
            )}
            <TransactionTable 
              transactions={transactions} 
              role={role} 
              onDelete={handleDelete} 
            />
          </>
        );
      case 'insights':
        return <Insights transactions={transactions} role={role} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-[#f3f4f6] font-sans">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 flex items-center justify-between shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 capitalize">{activeTab}</h2>
          <RoleSwitcher role={role} setRole={setRole} />
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
