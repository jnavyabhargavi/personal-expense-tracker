// App.tsx
import React, { useState, useEffect } from 'react';
import { Transaction, Goal, Alert } from './types';
import { mockTransactions, mockGoals, mockAlerts } from './data/mockData';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TransactionManager from './components/TransactionManager';
import Analytics from './components/Analytics';
import Goals from './components/Goals';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  // Initialize with mock data
  useEffect(() => {
    setTransactions(mockTransactions);
  }, []);

  // Transaction handlers - working with local state only
  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const handleUpdateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions(prev => prev.map(t => 
      t.id === id ? { ...t, ...updates } : t
    ));
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // Goal handlers
  const handleAddGoal = (goal: Omit<Goal, 'id' | 'isCompleted'>) => {
    const newGoal: Goal = {
      ...goal,
      id: Date.now().toString(),
      isCompleted: false,
      currentAmount: goal.currentAmount || 0
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const handleUpdateGoal = (id: string, updates: Partial<Goal>) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  // Alert handlers
  const markAlertAsRead = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, isRead: true } : alert
    ));
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard transactions={transactions} alerts={alerts} />;
      case 'transactions':
        return (
          <TransactionManager
            transactions={transactions}
            onAddTransaction={handleAddTransaction}
            onUpdateTransaction={handleUpdateTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        );
      case 'analytics':
        return <Analytics transactions={transactions} />;
      case 'goals':
        return (
          <Goals
            goals={goals}
            onAddGoal={handleAddGoal}
            onUpdateGoal={handleUpdateGoal}
            onDeleteGoal={handleDeleteGoal}
          />
        );
      case 'alerts':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Alerts & Notifications</h1>
            <div className="space-y-4">
              {alerts.map(alert => (
                <div 
                  key={alert.id} 
                  className={`p-4 rounded-lg border-l-4 ${
                    alert.priority === 'high' 
                      ? 'bg-red-50 border-red-500' 
                      : alert.priority === 'medium'
                      ? 'bg-yellow-50 border-yellow-500'
                      : 'bg-blue-50 border-blue-500'
                  } ${!alert.isRead ? 'ring-2 ring-opacity-50 ring-current' : ''}`}
                  onClick={() => markAlertAsRead(alert.id)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{alert.message}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(alert.date).toLocaleDateString()} • 
                        <span className={`ml-2 ${
                          alert.priority === 'high' 
                            ? 'text-red-600' 
                            : alert.priority === 'medium'
                            ? 'text-yellow-600'
                            : 'text-blue-600'
                        }`}>
                          {alert.priority} priority
                        </span>
                      </p>
                    </div>
                    {!alert.isRead && (
                      <span className="px-2 py-1 bg-red-100 text-red-600 rounded-full text-xs font-medium">
                        New
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Export Data</h2>
                <div className="space-y-3">
                  <button 
                    onClick={() => {
                      const dataStr = JSON.stringify(transactions, null, 2);
                      const dataBlob = new Blob([dataStr], { type: 'application/json' });
                      const url = URL.createObjectURL(dataBlob);
                      const link = document.createElement('a');
                      link.href = url;
                      link.download = 'transactions.json';
                      link.click();
                    }}
                    className="w-full text-left px-4 py-3 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 transition-colors duration-200 flex items-center justify-between"
                  >
                    <span>Export Transactions to JSON</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </button>
                  
                  <button 
                    onClick={() => {
                      const csv = transactions.map(t => 
                        `${t.date},${t.type},${t.category},${t.description},${t.amount}`
                      ).join('\n');
                      const headers = 'Date,Type,Category,Description,Amount\n';
                      const dataBlob = new Blob([headers + csv], { type: 'text/csv' });
                      const url = URL.createObjectURL(dataBlob);
                      const link = document.createElement('a');
                      link.href = url;
                      link.download = 'transactions.csv';
                      link.click();
                    }}
                    className="w-full text-left px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200 flex items-center justify-between"
                  >
                    <span>Export Transactions to CSV</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h2>
                <div className="space-y-3">
                  <button 
                    onClick={() => {
                      if (confirm('This will reset all transactions to sample data. Continue?')) {
                        setTransactions(mockTransactions);
                      }
                    }}
                    className="w-full text-left px-4 py-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    Reset to Sample Data
                  </button>
                  <button 
                    onClick={() => {
                      if (confirm('This will clear all transactions. This action cannot be undone. Continue?')) {
                        setTransactions([]);
                      }
                    }}
                    className="w-full text-left px-4 py-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors duration-200"
                  >
                    Clear All Data
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Application Info</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Version</p>
                  <p className="font-medium">1.0.0</p>
                </div>
                <div>
                  <p className="text-gray-600">Transactions</p>
                  <p className="font-medium">{transactions.length} records</p>
                </div>
                <div>
                  <p className="text-gray-600">Goals</p>
                  <p className="font-medium">{goals.length} active</p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard transactions={transactions} alerts={alerts} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 overflow-auto">
        <div className="p-6 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}