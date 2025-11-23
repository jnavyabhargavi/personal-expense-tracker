import { Transaction, Goal, Alert } from '../types';

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'credit',
    amount: 50000,
    category: 'Salary',
    description: 'Monthly salary',
    date: '2025-01-01',
    isRecurring: true
  },
  {
    id: '2',
    type: 'debit',
    amount: 15000,
    category: 'Rent',
    description: 'Monthly rent payment',
    date: '2025-01-02',
    isRecurring: true
  },
  {
    id: '3',
    type: 'debit',
    amount: 3500,
    category: 'Food',
    description: 'Grocery shopping',
    date: '2025-01-03'
  },
  {
    id: '4',
    type: 'debit',
    amount: 2000,
    category: 'Transportation',
    description: 'Fuel and maintenance',
    date: '2025-01-04'
  },
  {
    id: '5',
    type: 'lend',
    amount: 10000,
    category: 'Personal',
    description: 'Loan to friend',
    date: '2025-01-05',
    dueDate: '2025-03-05'
  },
  {
    id: '6',
    type: 'credit',
    amount: 5000,
    category: 'Investment',
    description: 'Dividend received',
    date: '2025-01-06'
  }
];

export const mockGoals: Goal[] = [
  {
    id: '1',
    title: 'Emergency Fund',
    targetAmount: 100000,
    currentAmount: 45000,
    deadline: '2025-06-30',
    category: 'Savings',
    isCompleted: false
  },
  {
    id: '2',
    title: 'Vacation to Europe',
    targetAmount: 150000,
    currentAmount: 30000,
    deadline: '2025-12-31',
    category: 'Travel',
    isCompleted: false
  },
  {
    id: '3',
    title: 'New Laptop',
    targetAmount: 80000,
    currentAmount: 80000,
    deadline: '2025-03-31',
    category: 'Electronics',
    isCompleted: true
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'due',
    message: 'Loan repayment of ₹10,000 is due in 3 days',
    date: '2025-01-15',
    isRead: false,
    priority: 'high'
  },
  {
    id: '2',
    type: 'goal',
    message: 'You\'re 45% towards your Emergency Fund goal!',
    date: '2025-01-14',
    isRead: false,
    priority: 'medium'
  },
  {
    id: '3',
    type: 'budget',
    message: 'You\'ve spent 20% more on food this month',
    date: '2025-01-13',
    isRead: true,
    priority: 'low'
  }
];

export const categories = {
  credit: ['Salary', 'Business', 'Investment', 'Freelance', 'Gift', 'Other'],
  debit: ['Food', 'Rent', 'Transportation', 'Entertainment', 'Healthcare', 'Shopping', 'Utilities', 'Education', 'Other'],
  borrowing: ['Personal', 'Business', 'Emergency', 'Investment', 'Other'],
  lend: ['Personal', 'Business', 'Emergency', 'Other']
};