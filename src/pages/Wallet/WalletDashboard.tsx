import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wallet,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Filter,
  Download,
  Smartphone,
  Building2,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  EyeOff,
  RefreshCw,
  Receipt,
  PieChart,
  BarChart3,
  Settings,
  Shield,
  Info
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import BackButton from '../../components/BackButton';

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  category: 'task_payment' | 'withdrawal' | 'refund' | 'bonus' | 'commission';
  amount: number;
  description: string;
  source: string;
  date: string;
  status: 'completed' | 'pending' | 'failed' | 'processing';
  reference?: string;
  commission?: number;
}

interface WithdrawalMethod {
  id: string;
  type: 'bank' | 'jazzcash' | 'easypaisa';
  name: string;
  icon: React.ElementType;
  processingTime: string;
  fee: string;
  minAmount: number;
  maxAmount: number;
  available: boolean;
}

const WalletDashboard: React.FC = () => {
  useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showBalance, setShowBalance] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [selectedBank, setSelectedBank] = useState('HBL - ****1234');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [withdrawalReference, setWithdrawalReference] = useState('');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [settings, setSettings] = useState<{ 
    defaultMethod: 'bank' | 'jazzcash' | 'easypaisa';
    bankAccounts: string[];
    walletNumbers: { jazzcash: string[]; easypaisa: string[] };
  }>({
    defaultMethod: 'jazzcash',
    bankAccounts: ['HBL - ****1234'],
    walletNumbers: { jazzcash: [], easypaisa: [] }
  });

  // Load wallet data from localStorage
  const [walletBalance, setWalletBalance] = useState(0);
  const [completedTasksCount, setCompletedTasksCount] = useState(0);
  const amountRef = useRef<HTMLInputElement | null>(null);
  const mobileRef = useRef<HTMLInputElement | null>(null);
  
  useEffect(() => {
    const savedBalance = localStorage.getItem('walletBalance');
    const savedTasks = localStorage.getItem('completedTasks');
    const savedSettings = localStorage.getItem('wallet_settings');
    if (savedBalance) setWalletBalance(Number(savedBalance));
    if (savedTasks) {
      const tasks = JSON.parse(savedTasks);
      setCompletedTasksCount(tasks.length);
    }
    if (savedSettings) {
      try { setSettings(JSON.parse(savedSettings)); } catch {}
    }
  }, []);

  // Initialize method from settings
  useEffect(() => {
    if (!selectedMethod && settings.defaultMethod) {
      setSelectedMethod(settings.defaultMethod);
    }
  }, [settings.defaultMethod, selectedMethod]);

  // Prefill mobile number from settings when method changes
  useEffect(() => {
    if (selectedMethod === 'jazzcash') {
      setMobileNumber(settings.walletNumbers.jazzcash[0] || '');
    } else if (selectedMethod === 'easypaisa') {
      setMobileNumber(settings.walletNumbers.easypaisa[0] || '');
    }
  }, [selectedMethod, settings.walletNumbers]);

  // Ensure selectedBank exists in settings list
  useEffect(() => {
    if (selectedMethod === 'bank') {
      if (!settings.bankAccounts.includes(selectedBank)) {
        setSelectedBank(settings.bankAccounts[0] || '');
      }
    }
  }, [settings.bankAccounts, selectedMethod, selectedBank]);

  const walletData = {
    available: walletBalance,
    pending: 0,
    total: walletBalance,
    thisMonth: walletBalance,
    lastWithdrawal: '2024-03-15',
    currency: 'PKR'
  };

  const transactions: Transaction[] = [
    {
      id: 'TXN001',
      type: 'credit',
      category: 'task_payment',
      amount: 8000,
      description: 'E-commerce Dashboard UI Task',
      source: 'Tech Solutions Ltd',
      date: '2024-03-20T10:30:00Z',
      status: 'completed',
      reference: 'TASK-2024-001',
      commission: 1600
    },
    {
      id: 'TXN002',
      type: 'debit',
      category: 'withdrawal',
      amount: 5000,
      description: 'Withdrawal to JazzCash',
      source: 'JazzCash (03XX-XXXXXXX)',
      date: '2024-03-18T14:15:00Z',
      status: 'completed',
      reference: 'WD-2024-001'
    },
    {
      id: 'TXN003',
      type: 'credit',
      category: 'task_payment',
      amount: 12000,
      description: 'Blog Website Development',
      source: 'Digital Agency',
      date: '2024-03-16T09:45:00Z',
      status: 'pending',
      reference: 'TASK-2024-002',
      commission: 2400
    },
    {
      id: 'TXN004',
      type: 'credit',
      category: 'bonus',
      amount: 500,
      description: 'First Task Completion Bonus',
      source: 'GradMint Platform',
      date: '2024-03-15T16:20:00Z',
      status: 'completed',
      reference: 'BONUS-2024-001'
    },
    {
      id: 'TXN005',
      type: 'debit',
      category: 'withdrawal',
      amount: 3000,
      description: 'Withdrawal to Bank Account',
      source: 'HBL (****-****-1234)',
      date: '2024-03-12T11:00:00Z',
      status: 'failed',
      reference: 'WD-2024-002'
    }
  ];

  const withdrawalMethods: WithdrawalMethod[] = [
    {
      id: 'bank',
      type: 'bank',
      name: 'Bank Transfer',
      icon: Building2,
      processingTime: '3-5 business days',
      fee: 'PKR 50',
      minAmount: 1000,
      maxAmount: 100000,
      available: true
    },
    {
      id: 'jazzcash',
      type: 'jazzcash',
      name: 'JazzCash',
      icon: Smartphone,
      processingTime: 'Instant',
      fee: '1.5%',
      minAmount: 100,
      maxAmount: 25000,
      available: true
    },
    {
      id: 'easypaisa',
      type: 'easypaisa',
      name: 'EasyPaisa',
      icon: Smartphone,
      processingTime: 'Instant',
      fee: '1.5%',
      minAmount: 100,
      maxAmount: 25000,
      available: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'processing': return 'text-blue-600 bg-blue-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'pending': return Clock;
      case 'processing': return RefreshCw;
      case 'failed': return AlertCircle;
      default: return Info;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'task_payment': return DollarSign;
      case 'withdrawal': return ArrowUpRight;
      case 'refund': return RefreshCw;
      case 'bonus': return TrendingUp;
      case 'commission': return PieChart;
      default: return Receipt;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const computeFee = (amount: number, methodId: string) => {
    const method = withdrawalMethods.find(m => m.id === methodId);
    if (!method) return 0;
    if (method.fee.includes('%')) {
      const pct = parseFloat(method.fee.replace('%', '')) || 0;
      return Math.round((amount * pct) / 100);
    }
    const fixed = parseInt(method.fee.replace(/[^0-9]/g, '')) || 0;
    return fixed;
  };

  const handleWithdraw = () => {
    const amount = Number(withdrawalAmount);
    if (!amount || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    if (amount > walletData.available) {
      alert('Insufficient balance');
      return;
    }
    
    const method = withdrawalMethods.find(m => m.id === selectedMethod);
    if (!method) return;
    
    if (amount < method.minAmount) {
      alert(`Minimum withdrawal amount is PKR ${method.minAmount}`);
      return;
    }
    if (amount > method.maxAmount) {
      alert(`Maximum withdrawal amount is PKR ${method.maxAmount}`);
      return;
    }
    
    if ((selectedMethod === 'jazzcash' || selectedMethod === 'easypaisa') && !mobileNumber) {
      alert('Please enter mobile number');
      return;
    }
    
    // Generate reference
    const ref = `WD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    setWithdrawalReference(ref);
    
    // Deduct from balance
    const newBalance = walletData.available - amount;
    localStorage.setItem('walletBalance', newBalance.toString());
    setWalletBalance(newBalance);
    
    // Add to transactions
    const newTransaction: Transaction = {
      id: `TXN-${Date.now()}`,
      type: 'debit',
      category: 'withdrawal',
      amount: amount,
      description: `Withdrawal to ${method.name}`,
      source: selectedMethod === 'bank' ? selectedBank : `${method.name} (${mobileNumber})`,
      date: new Date().toISOString(),
      status: 'processing',
      reference: ref
    };
    
    const savedTransactions = localStorage.getItem('transactions');
    const allTransactions = savedTransactions ? JSON.parse(savedTransactions) : [];
    allTransactions.unshift(newTransaction);
    localStorage.setItem('transactions', JSON.stringify(allTransactions));
    
    // Reset form
    setWithdrawalAmount('');
    setMobileNumber('');
    setShowWithdrawModal(false);
    setShowSuccessModal(true);
    
    // Auto close success modal
    setTimeout(() => setShowSuccessModal(false), 5000);
  };
  
  const downloadStatement = () => {
    const statement = {
      generatedDate: new Date().toISOString(),
      accountHolder: 'User Name',
      period: selectedPeriod,
      availableBalance: walletData.available,
      totalEarned: walletData.total,
      completedTasks: completedTasksCount,
      transactions: transactions
    };
    
    const blob = new Blob([JSON.stringify(statement, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wallet-statement-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-mint-600 to-mint-700 rounded-xl p-4 sm:p-6 text-white overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <Wallet className="w-6 h-6 sm:w-8 sm:h-8" />
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-1 hover:bg-white/20 rounded"
            >
              {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </div>
          <p className="text-mint-100 text-xs sm:text-sm mb-1.5 sm:mb-2">Available Balance</p>
          <p className="text-2xl sm:text-3xl font-bold break-words">
            {showBalance ? `${walletData.currency} ${walletData.available.toLocaleString()}` : '••••••'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-4 sm:p-6 shadow-lg overflow-hidden"
        >
          <div className="flex items-center mb-3 sm:mb-4">
            <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600" />
          </div>
          <p className="text-gray-600 text-xs sm:text-sm mb-1.5 sm:mb-2">Pending Payments</p>
          <p className="text-xl sm:text-2xl font-bold text-gray-900 break-words">
            {walletData.currency} {walletData.pending.toLocaleString()}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-4 sm:p-6 shadow-lg overflow-hidden"
        >
          <div className="flex items-center mb-3 sm:mb-4">
            <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
          </div>
          <p className="text-gray-600 text-xs sm:text-sm mb-1.5 sm:mb-2">Total Earned</p>
          <p className="text-xl sm:text-2xl font-bold text-gray-900 break-words">
            {walletData.currency} {walletData.total.toLocaleString()}
          </p>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 overflow-hidden">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          <button
            onClick={() => setShowWithdrawModal(true)}
            className="flex items-center p-3 sm:p-4 border-2 border-mint-200 rounded-lg hover:border-mint-400 hover:bg-mint-50 transition-colors"
          >
            <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-mint-600 mr-2 sm:mr-3 flex-shrink-0" />
            <div className="text-left min-w-0">
              <p className="font-medium text-sm sm:text-base">Withdraw Funds</p>
              <p className="text-xs sm:text-sm text-gray-600 truncate">Transfer to bank or mobile wallet</p>
            </div>
          </button>

          <button 
            onClick={downloadStatement}
            className="flex items-center p-3 sm:p-4 border-2 border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <Download className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 mr-2 sm:mr-3 flex-shrink-0" />
            <div className="text-left min-w-0">
              <p className="font-medium text-sm sm:text-base">Download Statement</p>
              <p className="text-xs sm:text-sm text-gray-600 truncate">Get transaction history</p>
            </div>
          </button>

          <button 
            onClick={() => setShowSettingsModal(true)}
            className="flex items-center p-3 sm:p-4 border-2 border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 mr-2 sm:mr-3 flex-shrink-0" />
            <div className="text-left min-w-0">
              <p className="font-medium text-sm sm:text-base">Payment Settings</p>
              <p className="text-xs sm:text-sm text-gray-600 truncate">Manage withdrawal methods</p>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recent Transactions</h3>
          <button
            onClick={() => setActiveTab('transactions')}
            className="text-mint-600 hover:text-mint-700 text-sm font-medium"
          >
            View All
          </button>
        </div>
        <div className="space-y-3">
          {transactions.slice(0, 5).map((transaction) => {
            const StatusIcon = getStatusIcon(transaction.status);
            const CategoryIcon = getCategoryIcon(transaction.category);
            
            return (
              <div key={transaction.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg mr-3 ${
                    transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    <CategoryIcon className={`w-4 h-4 ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{transaction.description}</p>
                    <p className="text-xs text-gray-500">{transaction.source}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'credit' ? '+' : '-'} {walletData.currency} {transaction.amount.toLocaleString()}
                  </p>
                  <div className="flex items-center justify-end">
                    <span className={`inline-flex items-center px-2 py-1 text-xs rounded-full ${getStatusColor(transaction.status)}`}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {transaction.status}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Earnings Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Earnings Overview</h3>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="w-full sm:w-auto text-sm border border-gray-300 rounded-lg px-3 py-1"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 3 months</option>
          </select>
        </div>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">Earnings chart would be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  );

  const TransactionsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h3 className="text-lg font-semibold">Transaction History</h3>
          <div className="flex gap-3">
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium text-gray-600">Transaction</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Reference</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => {
                const StatusIcon = getStatusIcon(transaction.status);
                const CategoryIcon = getCategoryIcon(transaction.category);
                
                return (
                  <tr key={transaction.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg mr-3 ${
                          transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          <CategoryIcon className={`w-4 h-4 ${
                            transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-gray-500">{transaction.source}</p>
                          {transaction.commission && (
                            <p className="text-xs text-gray-400">
                              Commission: {walletData.currency} {transaction.commission.toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`font-semibold ${
                        transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'credit' ? '+' : '-'} {walletData.currency} {transaction.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2 py-1 text-xs rounded-full ${getStatusColor(transaction.status)}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {transaction.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {formatDate(transaction.date)}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-500 font-mono">
                      {transaction.reference}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const WithdrawTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-6">Withdraw Funds</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {withdrawalMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              disabled={!method.available}
              className={`p-4 border-2 rounded-lg transition-colors ${
                selectedMethod === method.id
                  ? 'border-mint-500 bg-mint-50'
                  : method.available
                  ? 'border-gray-200 hover:border-gray-300'
                  : 'border-gray-100 bg-gray-50 cursor-not-allowed'
              }`}
            >
              <method.icon className={`w-8 h-8 mx-auto mb-3 ${
                method.available ? 'text-gray-700' : 'text-gray-400'
              }`} />
              <p className="font-medium mb-1">{method.name}</p>
              <p className="text-xs text-gray-600 mb-2">{method.processingTime}</p>
              <p className="text-xs text-gray-500">Fee: {method.fee}</p>
              <p className="text-xs text-gray-500">
                Min: {walletData.currency} {method.minAmount.toLocaleString()}
              </p>
            </button>
          ))}
        </div>

        {selectedMethod && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border rounded-lg p-5"
          >
            <h4 className="font-semibold text-base mb-3">Withdrawal Details</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Amount ({walletData.currency})
                </label>
                <div className="flex items-center gap-2">
                  <input
                    ref={amountRef}
                    type="text"
                    inputMode="decimal"
                    value={withdrawalAmount}
                    onChange={(e) => {
                      const val = e.target.value;
                      // Allow digits and a single decimal point
                      const cleaned = val.replace(/[^0-9.]/g, '');
                      const parts = cleaned.split('.');
                      const normalized = parts.length > 2 ? parts[0] + '.' + parts.slice(1).join('') : cleaned;
                      setWithdrawalAmount(normalized);
                    }}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); } }}
                    placeholder="Enter amount"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                  {withdrawalAmount && (
                    <button
                      type="button"
                      onClick={() => { setWithdrawalAmount(''); setTimeout(() => amountRef.current?.focus(), 0); }}
                      className="text-xs text-gray-600 hover:text-gray-800 px-2 py-1 border rounded-lg"
                    >Clear</button>
                  )}
                </div>
                <p className="text-[11px] text-gray-500 mt-1">
                  Available: {walletData.currency} {walletData.available.toLocaleString()}
                </p>
              </div>

              {selectedMethod === 'bank' && (
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Bank Account
                  </label>
                  <select 
                    value={selectedBank}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '__add__') {
                        setShowSettingsModal(true);
                      } else {
                        setSelectedBank(val);
                      }
                    }}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  >
                    {settings.bankAccounts.length === 0 && <option value="">No accounts saved</option>}
                    {settings.bankAccounts.map((acc) => (
                      <option key={acc} value={acc}>{acc}</option>
                    ))}
                    <option value="__add__">+ Add New Account...</option>
                  </select>
                </div>
              )}

              {(selectedMethod === 'jazzcash' || selectedMethod === 'easypaisa') && (
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Mobile Number
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      ref={mobileRef}
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={11}
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value.replace(/[^0-9]/g, ''))}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); } }}
                      placeholder="03XXXXXXXXX"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                    />
                    {mobileNumber && (
                      <button
                        type="button"
                        onClick={() => { setMobileNumber(''); setTimeout(() => mobileRef.current?.focus(), 0); }}
                        className="text-xs text-gray-600 hover:text-gray-800 px-2 py-1 border rounded-lg"
                      >Clear</button>
                    )}
                  </div>
                </div>
              )}

              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex justify-between text-xs mb-1.5">
                  <span>Withdrawal Amount:</span>
                  <span>{walletData.currency} {withdrawalAmount || '0'}</span>
                </div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span>Processing Fee:</span>
                  <span>
                    {walletData.currency} {computeFee(Number(withdrawalAmount || '0'), selectedMethod).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between font-medium text-sm">
                  <span>You'll Receive:</span>
                  <span>
                    {walletData.currency} {
                      Math.max(0, Number(withdrawalAmount || '0') - computeFee(Number(withdrawalAmount || '0'), selectedMethod)).toLocaleString()
                    }
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleWithdraw}
                disabled={
                  !withdrawalAmount || Number(withdrawalAmount) <= 0 || !selectedMethod ||
                  (selectedMethod === 'bank' && !selectedBank) ||
                  ((selectedMethod === 'jazzcash' || selectedMethod === 'easypaisa') && mobileNumber.length < 11)
                }
                className="w-full bg-mint-600 text-white py-2 text-sm rounded-lg hover:bg-mint-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Withdrawal
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b overflow-hidden">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-start sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <BackButton fallbackPath="/earning" />
              <div className="flex-1 min-w-0">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 truncate">Wallet & Payments</h1>
                <p className="text-sm sm:text-base text-gray-600 mt-0.5 sm:mt-1">Manage your earnings and withdrawals</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <button className="flex items-center px-3 sm:px-4 py-2 text-sm bg-mint-100 text-mint-700 rounded-lg hover:bg-mint-200">
                <Shield className="w-4 h-4 mr-1.5 sm:mr-2" />
                Secure
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <div className="flex gap-4 sm:gap-6 overflow-x-auto whitespace-nowrap border-b mb-4 sm:mb-6 -mx-3 sm:mx-0 px-3 sm:px-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-2 sm:pb-3 px-2 sm:px-3 border-b-2 transition-colors shrink-0 text-sm sm:text-base ${
              activeTab === 'overview'
                ? 'border-mint-600 text-mint-600 font-medium'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('transactions')}
            className={`pb-2 sm:pb-3 px-2 sm:px-3 border-b-2 transition-colors shrink-0 text-sm sm:text-base ${
              activeTab === 'transactions'
                ? 'border-mint-600 text-mint-600 font-medium'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Transactions
          </button>
          <button
            onClick={() => setActiveTab('withdraw')}
            className={`pb-2 sm:pb-3 px-2 sm:px-3 border-b-2 transition-colors shrink-0 text-sm sm:text-base ${
              activeTab === 'withdraw'
                ? 'border-mint-600 text-mint-600 font-medium'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Withdraw
          </button>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'transactions' && <TransactionsTab />}
            {activeTab === 'withdraw' && <WithdrawTab />}
          </motion.div>
        </AnimatePresence>

      {/* Payment Settings Modal */}
      <AnimatePresence>
        {showSettingsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowSettingsModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-xl p-6 max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-semibold mb-4">Payment Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-700">Default Withdrawal Method</p>
                  <div className="space-y-2">
                    {(['bank','jazzcash','easypaisa'] as const).map(m => (
                      <label key={m} className="flex items-center gap-2 text-sm">
                        <input
                          type="radio"
                          checked={settings.defaultMethod === m}
                          onChange={() => setSettings(s => ({ ...s, defaultMethod: m }))}
                        />
                        {m === 'bank' ? 'Bank Transfer' : m === 'jazzcash' ? 'JazzCash' : 'EasyPaisa'}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-700">Saved Bank Accounts</p>
                  <div className="space-y-2">
                    {settings.bankAccounts.map((acc, idx) => (
                      <div key={idx} className="flex items-center justify-between border rounded-lg px-3 py-2">
                        <span className="text-sm text-gray-700">{acc}</span>
                        <button
                          onClick={() => setSettings(s => ({ ...s, bankAccounts: s.bankAccounts.filter((_, i) => i !== idx) }))}
                          className="text-xs text-red-600 hover:underline"
                        >Remove</button>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add bank (e.g., HBL - ****1234)"
                        className="flex-1 p-2 border rounded-lg"
                        onKeyDown={(e) => {
                          const target = e.target as HTMLInputElement;
                          if (e.key === 'Enter' && target.value.trim()) {
                            setSettings(s => ({ ...s, bankAccounts: [...s.bankAccounts, target.value.trim()] }));
                            (e.target as HTMLInputElement).value = '';
                          }
                        }}
                      />
                      <button
                        onClick={(e) => {
                          const input = (e.currentTarget.previousSibling as HTMLInputElement);
                          if (input && input.value.trim()) {
                            setSettings(s => ({ ...s, bankAccounts: [...s.bankAccounts, input.value.trim()] }));
                            input.value = '';
                          }
                        }}
                        className="px-3 py-2 bg-gray-100 rounded-lg text-sm"
                      >Add</button>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-700">JazzCash Numbers</p>
                  <div className="space-y-2">
                    {settings.walletNumbers.jazzcash.map((num, idx) => (
                      <div key={idx} className="flex items-center justify-between border rounded-lg px-3 py-2">
                        <span className="text-sm text-gray-700">{num}</span>
                        <button
                          onClick={() => setSettings(s => ({ ...s, walletNumbers: { ...s.walletNumbers, jazzcash: s.walletNumbers.jazzcash.filter((_, i) => i !== idx) } }))}
                          className="text-xs text-red-600 hover:underline"
                        >Remove</button>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="03XXXXXXXXX"
                        className="flex-1 p-2 border rounded-lg"
                        onKeyDown={(e) => {
                          const target = e.target as HTMLInputElement;
                          if (e.key === 'Enter' && target.value.trim()) {
                            setSettings(s => ({ ...s, walletNumbers: { ...s.walletNumbers, jazzcash: [...s.walletNumbers.jazzcash, target.value.trim()] } }));
                            target.value = '';
                          }
                        }}
                      />
                      <button
                        onClick={(e) => {
                          const input = (e.currentTarget.previousSibling as HTMLInputElement);
                          if (input && input.value.trim()) {
                            setSettings(s => ({ ...s, walletNumbers: { ...s.walletNumbers, jazzcash: [...s.walletNumbers.jazzcash, input.value.trim()] } }));
                            input.value = '';
                          }
                        }}
                        className="px-3 py-2 bg-gray-100 rounded-lg text-sm"
                      >Add</button>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-700">EasyPaisa Numbers</p>
                  <div className="space-y-2">
                    {settings.walletNumbers.easypaisa.map((num, idx) => (
                      <div key={idx} className="flex items-center justify-between border rounded-lg px-3 py-2">
                        <span className="text-sm text-gray-700">{num}</span>
                        <button
                          onClick={() => setSettings(s => ({ ...s, walletNumbers: { ...s.walletNumbers, easypaisa: s.walletNumbers.easypaisa.filter((_, i) => i !== idx) } }))}
                          className="text-xs text-red-600 hover:underline"
                        >Remove</button>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="03XXXXXXXXX"
                        className="flex-1 p-2 border rounded-lg"
                        onKeyDown={(e) => {
                          const target = e.target as HTMLInputElement;
                          if (e.key === 'Enter' && target.value.trim()) {
                            setSettings(s => ({ ...s, walletNumbers: { ...s.walletNumbers, easypaisa: [...s.walletNumbers.easypaisa, target.value.trim()] } }));
                            target.value = '';
                          }
                        }}
                      />
                      <button
                        onClick={(e) => {
                          const input = (e.currentTarget.previousSibling as HTMLInputElement);
                          if (input && input.value.trim()) {
                            setSettings(s => ({ ...s, walletNumbers: { ...s.walletNumbers, easypaisa: [...s.walletNumbers.easypaisa, input.value.trim()] } }));
                            input.value = '';
                          }
                        }}
                        className="px-3 py-2 bg-gray-100 rounded-lg text-sm"
                      >Add</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowSettingsModal(false)}
                  className="px-4 py-2 rounded-lg border"
                >Cancel</button>
                <button
                  onClick={() => {
                    localStorage.setItem('wallet_settings', JSON.stringify(settings));
                    setShowSettingsModal(false);
                  }}
                  className="px-4 py-2 rounded-lg bg-mint-600 text-white hover:bg-mint-700"
                >Save Settings</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowSuccessModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-xl p-8 max-w-md w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Withdrawal Initiated!</h3>
              <p className="text-gray-600 mb-4">
                Your withdrawal request has been submitted successfully.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-1">Reference Number</p>
                <p className="font-mono font-semibold text-gray-900">{withdrawalReference}</p>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                You'll receive the funds within the processing time. Check your transactions for updates.
              </p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-mint-600 text-white py-3 rounded-lg hover:bg-mint-700"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Withdrawal Modal */}
      <AnimatePresence>
        {showWithdrawModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowWithdrawModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-semibold mb-4">Quick Withdraw</h3>
              <p className="text-gray-600 mb-4">
                Choose a withdrawal method to get started
              </p>
              <div className="space-y-3 mb-6">
                {withdrawalMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => {
                      setSelectedMethod(method.id);
                      setShowWithdrawModal(false);
                      setActiveTab('withdraw');
                    }}
                    className="w-full flex items-center p-3 border rounded-lg hover:bg-gray-50"
                  >
                    <method.icon className="w-6 h-6 text-gray-600 mr-3" />
                    <div className="text-left">
                      <p className="font-medium">{method.name}</p>
                      <p className="text-sm text-gray-500">{method.processingTime}</p>
                    </div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="w-full py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WalletDashboard;
