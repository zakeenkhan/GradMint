import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, DollarSign, TrendingUp, Clock, ArrowRight, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: 'credit' | 'debit';
  status: 'completed' | 'pending';
}

interface WalletSummaryProps {
  totalEarned: number;
  availableBalance: number;
  pendingPayouts: number;
  recentTransactions: Transaction[];
  hideTransactions?: boolean;
}

const WalletSummary: React.FC<WalletSummaryProps> = ({
  totalEarned,
  availableBalance,
  pendingPayouts,
  recentTransactions,
  hideTransactions
}) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Wallet & Earnings</h2>
        <button
          onClick={() => navigate('/wallet')}
          className="flex items-center gap-2 text-mint-600 hover:text-mint-700 font-medium"
        >
          <span>View Full Wallet</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-mint-500 to-mint-600 rounded-xl p-5 text-white"
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm opacity-90">Total Earned</span>
          </div>
          <motion.p
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-3xl font-bold"
          >
            PKR {totalEarned.toLocaleString()}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border-2 border-green-200 rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Available Balance</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">
            PKR {availableBalance.toLocaleString()}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border-2 border-yellow-200 rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-yellow-600" />
            <span className="text-sm text-gray-600">Pending Payouts</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">
            PKR {pendingPayouts.toLocaleString()}
          </p>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      {!hideTransactions && (
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {recentTransactions.slice(0, 5).map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <DollarSign className={`w-4 h-4 ${
                    transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                  }`} />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{transaction.description}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(transaction.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${
                  transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'credit' ? '+' : '-'} PKR {transaction.amount.toLocaleString()}
                </p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  transaction.status === 'completed'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {transaction.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {recentTransactions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Wallet className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p>No transactions yet</p>
          </div>
        )}

        {recentTransactions.length > 0 && (
          <button
            onClick={() => navigate('/wallet')}
            className="w-full mt-4 py-2 text-mint-600 hover:text-mint-700 font-medium flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            <span>View All Transactions</span>
          </button>
        )}
      </div>
      )}
    </div>
  );
};

export default WalletSummary;
