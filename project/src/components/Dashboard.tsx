import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle
} from 'lucide-react';
import { Transaction, Alert } from '../types';
import { clsx } from 'clsx';

interface DashboardProps {
  transactions: Transaction[];
  alerts: Alert[];
}

export default function Dashboard({ transactions, alerts }: DashboardProps) {
  const calculateSummary = () => {
    const totalIncome = transactions
      .filter(t => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalBorrowings = transactions
      .filter(t => t.type === 'borrowing')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalLends = transactions
      .filter(t => t.type === 'lend')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const availableBalance = totalIncome - totalExpenses + totalBorrowings - totalLends;
    const savings = totalIncome - totalExpenses;
    
    return {
      totalIncome,
      totalExpenses,
      totalBorrowings,
      totalLends,
      availableBalance,
      savings
    };
  };

  const summary = calculateSummary();
  const recentTransactions = transactions.slice(-5).reverse();
  const unreadAlerts = alerts.filter(a => !a.isRead);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const StatCard = ({ 
    title, 
    amount, 
    icon: Icon, 
    trend, 
    color = 'blue' 
  }: {
    title: string;
    amount: number;
    icon: React.ElementType;
    trend?: number;
    color?: string;
  }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className={clsx(
            'text-2xl font-bold',
            color === 'green' && 'text-emerald-600',
            color === 'red' && 'text-red-600',
            color === 'blue' && 'text-blue-600',
            color === 'orange' && 'text-orange-600'
          )}>
            {formatCurrency(amount)}
          </p>
          {trend && (
            <div className="flex items-center mt-2">
              {trend > 0 ? (
                <ArrowUpRight className="w-4 h-4 text-emerald-500 mr-1" />
              ) : (
                <ArrowDownRight className="w-4 h-4 text-red-500 mr-1" />
              )}
              <span className={clsx(
                'text-sm font-medium',
                trend > 0 ? 'text-emerald-600' : 'text-red-600'
              )}>
                {Math.abs(trend)}% from last month
              </span>
            </div>
          )}
        </div>
        <div className={clsx(
          'p-3 rounded-lg',
          color === 'green' && 'bg-emerald-100 text-emerald-600',
          color === 'red' && 'bg-red-100 text-red-600',
          color === 'blue' && 'bg-blue-100 text-blue-600',
          color === 'orange' && 'bg-orange-100 text-orange-600'
        )}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your financial overview.</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm text-gray-600">Available Balance</p>
            <p className={clsx(
              'text-2xl font-bold',
              summary.availableBalance >= 0 ? 'text-emerald-600' : 'text-red-600'
            )}>
              {formatCurrency(summary.availableBalance)}
            </p>
          </div>
          <div className="p-3 bg-emerald-100 rounded-lg">
            <PiggyBank className="w-8 h-8 text-emerald-600" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Income"
          amount={summary.totalIncome}
          icon={TrendingUp}
          trend={12}
          color="green"
        />
        <StatCard
          title="Total Expenses"
          amount={summary.totalExpenses}
          icon={TrendingDown}
          trend={-8}
          color="red"
        />
        <StatCard
          title="Outstanding Borrowings"
          amount={summary.totalBorrowings}
          icon={CreditCard}
          color="orange"
        />
        <StatCard
          title="Pending Lends"
          amount={summary.totalLends}
          icon={DollarSign}
          color="blue"
        />
      </div>

      {/* Recent Activity & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h2>
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={clsx(
                    'p-2 rounded-lg',
                    transaction.type === 'credit' && 'bg-emerald-100 text-emerald-600',
                    transaction.type === 'debit' && 'bg-red-100 text-red-600',
                    transaction.type === 'borrowing' && 'bg-orange-100 text-orange-600',
                    transaction.type === 'lend' && 'bg-blue-100 text-blue-600'
                  )}>
                    {transaction.type === 'credit' && <ArrowUpRight className="w-4 h-4" />}
                    {transaction.type === 'debit' && <ArrowDownRight className="w-4 h-4" />}
                    {transaction.type === 'borrowing' && <CreditCard className="w-4 h-4" />}
                    {transaction.type === 'lend' && <DollarSign className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{transaction.description}</p>
                    <p className="text-sm text-gray-500">{transaction.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={clsx(
                    'font-semibold',
                    transaction.type === 'credit' ? 'text-emerald-600' : 'text-gray-900'
                  )}>
                    {transaction.type === 'credit' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Alerts & Notifications</h2>
            {unreadAlerts.length > 0 && (
              <span className="px-2 py-1 bg-red-100 text-red-600 rounded-full text-xs font-medium">
                {unreadAlerts.length} new
              </span>
            )}
          </div>
          <div className="space-y-3">
            {unreadAlerts.slice(0, 5).map((alert) => (
              <div key={alert.id} className={clsx(
                'p-3 rounded-lg border-l-4',
                alert.priority === 'high' && 'bg-red-50 border-red-500',
                alert.priority === 'medium' && 'bg-yellow-50 border-yellow-500',
                alert.priority === 'low' && 'bg-blue-50 border-blue-500'
              )}>
                <div className="flex items-start space-x-3">
                  <AlertCircle className={clsx(
                    'w-5 h-5 mt-0.5',
                    alert.priority === 'high' && 'text-red-500',
                    alert.priority === 'medium' && 'text-yellow-500',
                    alert.priority === 'low' && 'text-blue-500'
                  )} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(alert.date).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}