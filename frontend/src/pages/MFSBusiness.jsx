import React, { useState, useEffect } from 'react';
import { Wallet, ArrowUpDown, History, RefreshCw, Settings } from 'lucide-react';
import { mfsAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const MFSBusiness = () => {
  const { user } = useAuth();
  const [handCash, setHandCash] = useState(0);
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTransactionHistory, setShowTransactionHistory] = useState(false);
  const [showHandCashModal, setShowHandCashModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [accountsRes, transactionsRes, handCashRes] = await Promise.all([
        mfsAPI.getAccounts(),
        mfsAPI.getTransactions({ limit: 100 }),
        mfsAPI.getHandCash(),
      ]);
      setAccounts(accountsRes.data);
      setTransactions(transactionsRes.data);
      setHandCash(handCashRes.data.amount);
    } catch (error) {
      console.error('Error fetching MFS data:', error);
      toast.error('Failed to load MFS data');
    } finally {
      setLoading(false);
    }
  };

  const getTotalBalance = (accountType) => {
    return accounts
      .filter(acc => acc.accountType === accountType && acc.isActive)
      .reduce((sum, acc) => sum + acc.balance, 0);
  };

  const handleTransaction = async (transactionData) => {
    try {
      const amount = parseFloat(transactionData.amount);
      let newHandCash = handCash;

      // Update hand cash based on transaction type
      if (transactionData.transactionType === 'cash_out') {
        // Agent account increases, hand cash decreases
        newHandCash = handCash - amount;
      } else if (transactionData.transactionType === 'cash_in') {
        // Agent account decreases, hand cash increases
        newHandCash = handCash + amount;
      } else if (transactionData.transactionType === 'b2b') {
        // Agent account decreases, hand cash increases
        newHandCash = handCash + amount;
      } else if (transactionData.transactionType === 'send_money') {
        // Personal account decreases, hand cash increases
        newHandCash = handCash + amount;
      } else if (transactionData.transactionType === 'receive_money') {
        // Personal account increases, hand cash decreases
        newHandCash = handCash - amount;
      } else if (transactionData.transactionType === 'payment') {
        // Personal account decreases, hand cash increases
        newHandCash = handCash + amount;
      }

      if (newHandCash < 0) {
        toast.error('Insufficient hand cash');
        return;
      }

      const res = await mfsAPI.createTransaction(transactionData);
      setTransactions(prev => [res.data, ...prev]);
      
      // Update hand cash in database
      await mfsAPI.updateHandCash(newHandCash);
      setHandCash(newHandCash);
      
      const accountsRes = await mfsAPI.getAccounts();
      setAccounts(accountsRes.data);
      
      toast.success('Transaction completed successfully');
    } catch (error) {
      console.error('Error creating transaction:', error);
      toast.error(error.response?.data?.message || 'Failed to create transaction');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">MFS Business</h1>
        <div className="flex gap-2">
          <button
            onClick={fetchData}
            className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
          {user?.role === 'admin' && (
            <Link
              to="/mfs-accounts"
              className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700"
            >
              <Settings size={16} />
              Manage Accounts
            </Link>
          )}
          <button
            onClick={() => setShowTransactionHistory(!showTransactionHistory)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
          >
            <History size={16} />
            {showTransactionHistory ? 'Hide History' : 'View History'}
          </button>
        </div>
      </div>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Total Hand Cash</p>
              <p className="text-2xl font-bold">৳{handCash.toLocaleString()}</p>
              <button
                onClick={() => setShowHandCashModal(true)}
                className="text-xs text-purple-200 hover:text-white mt-1 underline"
              >
                Update Cash
              </button>
            </div>
            <Wallet size={32} className="text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Personal Account Balance</p>
              <p className="text-2xl font-bold">৳{getTotalBalance('personal').toLocaleString()}</p>
            </div>
            <Wallet size={32} className="text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Agent Account Balance</p>
              <p className="text-2xl font-bold">৳{getTotalBalance('agent').toLocaleString()}</p>
            </div>
            <Wallet size={32} className="text-blue-200" />
          </div>
        </div>
      </div>

      {/* Account Buttons */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Select Account</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {accounts.filter(acc => acc.isActive).map(account => (
            <button
              key={account._id}
              onClick={() => setSelectedAccount(account)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedAccount?._id === account._id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-left">
                <p className="font-medium text-sm capitalize">{account.provider}</p>
                <p className="text-xs text-gray-500 capitalize">{account.accountType}</p>
                <p className="text-xs text-gray-600">{account.accountNumber}</p>
                <p className="font-bold text-sm mt-1">৳{account.balance.toLocaleString()}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Account Details & Transaction Options */}
      {selectedAccount && (
        <AccountDetails
          account={selectedAccount}
          handCash={handCash}
          onTransaction={handleTransaction}
        />
      )}

      {/* Transaction History */}
      {showTransactionHistory && (
        <TransactionHistory transactions={transactions} />
      )}

      {/* Hand Cash Modal */}
      <HandCashModal
        isOpen={showHandCashModal}
        currentCash={handCash}
        onClose={() => setShowHandCashModal(false)}
        onUpdate={async (newAmount) => {
          try {
            await mfsAPI.updateHandCash(newAmount);
            setHandCash(newAmount);
            toast.success('Hand cash updated');
          } catch (error) {
            toast.error('Failed to update hand cash');
          }
        }}
      />
    </div>
  );
};

const AccountDetails = ({ account, handCash, onTransaction }) => {
  const [transactionType, setTransactionType] = useState('');
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    amount: '',
    notes: ''
  });

  const getTransactionOptions = () => {
    if (account.accountType === 'agent') {
      return [
        { value: 'cash_out', label: 'Cash Out', desc: 'Agent account increases, hand cash decreases' },
        { value: 'cash_in', label: 'Cash In', desc: 'Agent account decreases, hand cash increases' },
        { value: 'b2b', label: 'B2B', desc: 'Agent to agent transfer' }
      ];
    } else {
      return [
        { value: 'send_money', label: 'Send Money', desc: 'Personal account decreases, hand cash increases' },
        { value: 'receive_money', label: 'Receive Money', desc: 'Personal account increases, hand cash decreases' },
        { value: 'payment', label: 'Payment', desc: 'Personal account decreases, hand cash increases' }
      ];
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseFloat(formData.amount);
    
    if (amount <= 0) {
      toast.error('Amount must be greater than 0');
      return;
    }

    // Validate sufficient balance for outgoing transactions
    if (['cash_in', 'send_money', 'payment', 'b2b'].includes(transactionType) && amount > account.balance) {
      toast.error('Insufficient account balance');
      return;
    }

    // Validate sufficient hand cash for incoming transactions
    if (['cash_out', 'receive_money'].includes(transactionType) && amount > handCash) {
      toast.error('Insufficient hand cash');
      return;
    }

    onTransaction({
      transactionType,
      mfsAccount: account._id,
      ...formData,
      amount
    });

    // Reset form
    setFormData({ customerName: '', customerPhone: '', amount: '', notes: '' });
    setTransactionType('');
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center gap-4 mb-6">
        <div className="bg-blue-100 p-3 rounded-lg">
          <Wallet className="text-blue-600" size={24} />
        </div>
        <div>
          <h3 className="text-lg font-semibold capitalize">{account.provider} - {account.accountType}</h3>
          <p className="text-gray-600">{account.accountNumber} • {account.accountName}</p>
          <p className="text-xl font-bold text-blue-600">৳{account.balance.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {getTransactionOptions().map(option => (
          <button
            key={option.value}
            onClick={() => setTransactionType(option.value)}
            className={`p-4 rounded-lg border-2 text-left transition-all ${
              transactionType === option.value
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <p className="font-medium text-sm">{option.label}</p>
            <p className="text-xs text-gray-500 mt-1">{option.desc}</p>
          </button>
        ))}
      </div>

      {transactionType && (
        <form onSubmit={handleSubmit} className="space-y-4 border-t pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Customer Name (Optional)</label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="Optional"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Customer Phone (Optional)</label>
              <input
                type="text"
                value={formData.customerPhone}
                onChange={(e) => setFormData({...formData, customerPhone: e.target.value})}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="Optional"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Amount (৳)</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                className="w-full border rounded-lg px-3 py-2"
                min="1"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Notes (Optional)</label>
              <input
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2"
            >
              <ArrowUpDown size={16} />
              Complete Transaction
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

const TransactionHistory = ({ transactions }) => {
  const [filter, setFilter] = useState({
    type: '',
    provider: '',
    dateFrom: '',
    dateTo: ''
  });

  const filteredTransactions = transactions.filter(txn => {
    if (filter.type && txn.transactionType !== filter.type) return false;
    if (filter.provider && txn.mfsAccount?.provider !== filter.provider) return false;
    if (filter.dateFrom && new Date(txn.createdAt) < new Date(filter.dateFrom)) return false;
    if (filter.dateTo && new Date(txn.createdAt) > new Date(filter.dateTo)) return false;
    return true;
  });

  const getTypeColor = (type) => {
    const colors = {
      cash_in: 'bg-green-100 text-green-800',
      cash_out: 'bg-red-100 text-red-800',
      send_money: 'bg-blue-100 text-blue-800',
      receive_money: 'bg-purple-100 text-purple-800',
      payment: 'bg-orange-100 text-orange-800',
      b2b: 'bg-gray-100 text-gray-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Transaction History</h2>
      
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <select
          value={filter.type}
          onChange={(e) => setFilter({...filter, type: e.target.value})}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">All Types</option>
          <option value="cash_in">Cash In</option>
          <option value="cash_out">Cash Out</option>
          <option value="send_money">Send Money</option>
          <option value="receive_money">Receive Money</option>
          <option value="payment">Payment</option>
          <option value="b2b">B2B</option>
        </select>

        <select
          value={filter.provider}
          onChange={(e) => setFilter({...filter, provider: e.target.value})}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">All Providers</option>
          <option value="bkash">bKash</option>
          <option value="nagad">Nagad</option>
          <option value="rocket">Rocket</option>
        </select>

        <input
          type="date"
          value={filter.dateFrom}
          onChange={(e) => setFilter({...filter, dateFrom: e.target.value})}
          className="border rounded-lg px-3 py-2"
        />

        <input
          type="date"
          value={filter.dateTo}
          onChange={(e) => setFilter({...filter, dateTo: e.target.value})}
          className="border rounded-lg px-3 py-2"
        />
      </div>

      {/* Transaction List */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Type</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Customer</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Amount</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Account</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredTransactions.map(txn => (
              <tr key={txn._id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(txn.transactionType)}`}>
                    {txn.transactionType.replace('_', ' ').toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-sm">{txn.customerName}</p>
                    <p className="text-xs text-gray-500">{txn.customerPhone}</p>
                  </div>
                </td>
                <td className="px-4 py-3 font-medium">৳{txn.amount?.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <div className="text-sm">
                    <p className="capitalize">{txn.mfsAccount?.provider}</p>
                    <p className="text-xs text-gray-500">{txn.mfsAccount?.accountNumber}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {new Date(txn.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredTransactions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No transactions found matching the filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default MFSBusiness;

// Hand Cash Modal Component
const HandCashModal = ({ isOpen, currentCash, onClose, onUpdate }) => {
  const [amount, setAmount] = useState('');
  const [operation, setOperation] = useState('set');

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (isNaN(val) || val < 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    let newAmount;
    if (operation === 'set') {
      newAmount = val;
    } else if (operation === 'add') {
      newAmount = currentCash + val;
    } else {
      newAmount = currentCash - val;
    }
    
    onUpdate(Math.max(0, newAmount));
    setAmount('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
        <h3 className="text-lg font-semibold mb-4">Update Hand Cash</h3>
        
        <div className="bg-purple-50 rounded-lg p-3 mb-4">
          <p className="text-sm text-gray-600">Current Hand Cash</p>
          <p className="text-2xl font-bold text-purple-600">৳{currentCash.toLocaleString()}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Operation</label>
            <select
              value={operation}
              onChange={(e) => setOperation(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="set">Set Amount</option>
              <option value="add">Add Cash</option>
              <option value="subtract">Remove Cash</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Amount (৳)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Enter amount"
              required
              min="0"
            />
          </div>
          
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};