export interface Transaction {
  id: string;
  type: 'credit' | 'debit' | 'borrowing' | 'lend';
  amount: number;
  category: string;
  description: string;
  date: string;
  isRecurring?: boolean;
  dueDate?: string;
}

export interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
  isCompleted: boolean;
}

export interface Alert {
  id: string;
  type: 'due' | 'goal' | 'budget' | 'reminder';
  message: string;
  date: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  totalBorrowings: number;
  totalLends: number;
  availableBalance: number;
  savings: number;
}