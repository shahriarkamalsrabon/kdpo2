import React, { useState, useEffect } from 'react';
import { Plus, Wallet, TrendingUp, TrendingDown, DollarSign, RefreshCw } from 'lucide-react';
import { mfsAPI } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

const MFSDashboard = () => {
  const [handCash, setHandCash] = useState(() => {
    const saved = localStorage.getItem('mfs_hand_cash');
    return saved ? parseFloat(saved) : 0;
  });
  const [showHandCashModal, setShowHandCashModal] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showTransactionModal, setShowTransactionModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [accountsRes, transactionsRes, statsRes] = await Promise.all([
        mfsAPI.getAccounts(),
        mfsAPI.getTransactions({ limit: 20 }),
        mfsAPI.getStats(),
      ]);
      setAccounts(accountsRes.data);
      setTransactions(transactionsRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error fetching MFS data:', error);
      toast.error('Failed to load MFS data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateHandCash = (newAmount) => {
    setHandCash(newAmount);
    localStorage.setItem('mfs_hand_cash', newAmount.toString());
    toast.success('Hand cash updated');
  };

  const handleAddAccount = async (formData) => {
    try {
      const res = await mfsAPI.createAccount(formData);
      setAccounts(prev => [...prev, res.data]);
      setShowAccountModal(false);
      toast.success('MFS account added successfully');
    } catch (error) {
      console.error('Error adding account:', error);
      toast.error(error.response?.data?.message || 'Failed to add account');
    }
  };

  const handleTransaction = async (formData) => {
    try {
      const amount = parseFloat(formData.amount);
      
      // Update hand cash before API call
      let newHandCash = handCash;
      if (formData.transactionType === 'cash_in') {
        newHandCash = handCash + amount;
      } else {
        newHandCash = handCash - amount;
      }
      
      const res = await mfsAPI.createTransaction(formData);
      setTransactions(prev => [res.data, ...prev]);
      
      // Update hand cash in state and localStorage
      setHandCash(newHandCash);
      localStorage.setItem('mfs_hand_cash', newHandCash.toString());
      
      // Refresh accounts to get updated balances
      const accountsRes = await mfsAPI.getAccounts();
      setAccounts(accountsRes.data);
      setShowTransactionModal(false);
      toast.success('Transaction created successfully');
      // Refresh stats
      const statsRes = await mfsAPI.getStats();
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error creating transaction:', error);
      toast.error(error.response?.data?.message || 'Failed to create transaction');
    }
  };

  if (loading) return <LoadingSpinner />;

  const todayCashIn = stats.todayStats?.find(s => s._id === 'cash_in') || {};
  const todayCashOut = stats.todayStats?.find(s => s._id === 'cash_out') || {};

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">MFS Business</h1>
        <div className="flex gap-2">
          <button
            onClick={fetchData}
            className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
          <button
            onClick={() => setShowAccountModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
          >
            <Plus size={16} />
            Add Account
          </button>
          <button
            onClick={() => setShowTransactionModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700"
          >
            <DollarSign size={16} />
            New Transaction
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Hand Cash</p>
              <p className="text-xl font-bold text-purple-600">
                ৳{handCash.toLocaleString()}
              </p>
              <button
                onClick={() => setShowHandCashModal(true)}
                className="text-xs text-blue-600 hover:underline mt-1"
              >
                Update Cash
              </button>
            </div>
            <Wallet className="text-purple-600" size={24} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today Cash In</p>
              <p className="text-xl font-bold text-green-600">
                ৳{(todayCashIn.totalAmount || 0).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">{todayCashIn.count || 0} transactions</p>
            </div>
            <TrendingUp className="text-green-600" size={24} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today Cash Out</p>
              <p className="text-xl font-bold text-red-600">
                ৳{(todayCashOut.totalAmount || 0).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">{todayCashOut.count || 0} transactions</p>
            </div>
            <TrendingDown className="text-red-600" size={24} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today Commission</p>
              <p className="text-xl font-bold text-blue-600">
                ৳{((todayCashIn.totalCommission || 0) + (todayCashOut.totalCommission || 0)).toLocaleString()}
              </p>
            </div>
            <Wallet className="text-blue-600" size={24} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Accounts</p>
              <p className="text-xl font-bold">{accounts.filter(a => a.isActive).length}</p>
            </div>
            <Wallet className="text-gray-600" size={24} />
          </div>
        </div>
      </div>

      {/* Accounts */}
      <div className="bg-white rounded-lg shadow mb-6">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">MFS Accounts</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Provider</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Account</th>
                <th className="px-4 py-2 text-left">Balance</th>
                <th className="px-4 py-2 text-left">Commission (In/Out)</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {accounts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                    No accounts yet. Click "Add Account" to get started.
                  </td>
                </tr>
              ) : (
                accounts.map(account => (
                  <tr key={account._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2 capitalize font-medium">{account.provider}</td>
                    <td className="px-4 py-2 capitalize">{account.accountType}</td>
                    <td className="px-4 py-2">
                      <div>{account.accountNumber}</div>
                      <div className="text-xs text-gray-500">{account.accountName}</div>
                    </td>
                    <td className="px-4 py-2 font-medium">৳{account.balance.toLocaleString()}</td>
                    <td className="px-4 py-2 text-sm">
                      <span className="text-green-600">৳{account.commission?.cashIn || 0}</span>
                      {' / '}
                      <span className="text-red-600">৳{account.commission?.cashOut || 0}</span>
                    </td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded text-xs ${account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                        {account.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Customer</th>
                <th className="px-4 py-2 text-left">Amount</th>
                <th className="px-4 py-2 text-left">Commission</th>
                <th className="px-4 py-2 text-left">Account</th>
                <th className="px-4 py-2 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                    No transactions yet.
                  </td>
                </tr>
              ) : (
                transactions.map(transaction => (
                  <tr key={transaction._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded text-xs ${transaction.transactionType === 'cash_in'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                        }`}>
                        {transaction.transactionType.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <div className="font-medium">{transaction.customerName}</div>
                      <div className="text-sm text-gray-500">{transaction.customerPhone}</div>
                    </td>
                    <td className="px-4 py-2 font-medium">৳{transaction.amount?.toLocaleString()}</td>
                    <td className="px-4 py-2">৳{transaction.commission}</td>
                    <td className="px-4 py-2 capitalize">
                      {transaction.mfsAccount?.provider} ({transaction.mfsAccount?.accountType})
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Hand Cash Modal */}
      <HandCashModal
        isOpen={showHandCashModal}
        currentCash={handCash}
        onClose={() => setShowHandCashModal(false)}
        onUpdate={handleUpdateHandCash}
      />

      {/* Account Modal */}
      <AccountModal
        isOpen={showAccountModal}
        onClose={() => setShowAccountModal(false)}
        onSubmit={handleAddAccount}
      />

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={showTransactionModal}
        accounts={accounts.filter(a => a.isActive)}
        handCash={handCash}
        updateHandCash={handleUpdateHandCash}
        onClose={() => setShowTransactionModal(false)}
        onSubmit={handleTransaction}
      />
    </div>
  );
};

// ─── Hand Cash Modal ───────────────────────────────────────────────────────────
const HandCashModal = ({ isOpen, currentCash, onClose, onUpdate }) => {
  const [amount, setAmount] = useState('');
  const [operation, setOperation] = useState('set');

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (isNaN(val) || val < 0) return;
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

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Update Hand Cash">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-purple-50 rounded-lg p-3">
          <p className="text-sm text-gray-600">Current Hand Cash</p>
          <p className="text-2xl font-bold text-purple-600">৳{currentCash.toLocaleString()}</p>
        </div>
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
          <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">Update</button>
        </div>
      </form>
    </Modal>
  );
};

// ─── Account Modal ─────────────────────────────────────────────────────────────
const AccountModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    provider: 'bkash',
    accountType: 'agent',
    accountNumber: '',
    accountName: '',
    balance: 0,
    commissionCashIn: 5,
    commissionCashOut: 5,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const submitData = {
      provider: formData.provider,
      accountType: formData.accountType,
      accountNumber: formData.accountNumber,
      accountName: formData.accountName,
      balance: parseFloat(formData.balance) || 0,
      commission: {
        cashIn: parseFloat(formData.commissionCashIn) || 0,
        cashOut: parseFloat(formData.commissionCashOut) || 0,
      },
    };
    await onSubmit(submitData);
    setSubmitting(false);
    // Reset form
    setFormData({
      provider: 'bkash', accountType: 'agent', accountNumber: '',
      accountName: '', balance: 0, commissionCashIn: 5, commissionCashOut: 5,
    });
  };

  const field = (key) => ({
    value: formData[key],
    onChange: (e) => setFormData({ ...formData, [key]: e.target.value }),
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add MFS Account" size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Provider</label>
            <select {...field('provider')} className="w-full border rounded-lg px-3 py-2" required>
              <option value="bkash">bKash</option>
              <option value="nagad">Nagad</option>
              <option value="rocket">Rocket</option>
              <option value="upay">Upay</option>
              <option value="cellfin">CellFin</option>
              <option value="mcash">mCash</option>
              <option value="handcash">HandCash</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Account Type</label>
            <select {...field('accountType')} className="w-full border rounded-lg px-3 py-2" required>
              <option value="personal">Personal</option>
              <option value="agent">Agent</option>
              <option value="merchant">Merchant</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Account Number</label>
            <input type="text" {...field('accountNumber')} className="w-full border rounded-lg px-3 py-2" placeholder="01XXXXXXXXX" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Account Name</label>
            <input type="text" {...field('accountName')} className="w-full border rounded-lg px-3 py-2" placeholder="Account holder name" required />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Initial Balance (৳)</label>
            <input type="number" {...field('balance')} className="w-full border rounded-lg px-3 py-2" min="0" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Cash In Commission (৳)</label>
            <input type="number" {...field('commissionCashIn')} className="w-full border rounded-lg px-3 py-2" min="0" step="0.01" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Cash Out Commission (৳)</label>
            <input type="number" {...field('commissionCashOut')} className="w-full border rounded-lg px-3 py-2" min="0" step="0.01" />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={submitting} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">
            {submitting ? 'Adding...' : 'Add Account'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// ─── Transaction Modal ─────────────────────────────────────────────────────────
const TransactionModal = ({ isOpen, accounts, onClose, onSubmit, handCash, updateHandCash }) => {
  const [formData, setFormData] = useState({
    transactionType: 'cash_in',
    mfsAccount: '',
    customerName: '',
    customerPhone: '',
    amount: '',
    mfsTransactionId: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const amount = parseFloat(formData.amount);

    if (formData.transactionType === 'cash_out' && amount > handCash) {
      toast.error(`Insufficient hand cash. Available: ৳${handCash.toLocaleString()}`);
      return;
    }

    if (!formData.mfsAccount) {
      toast.error('Please select an MFS account');
      return;
    }

    setSubmitting(true);
    await onSubmit({ ...formData, amount });
    setSubmitting(false);
    setFormData({
      transactionType: 'cash_in', mfsAccount: '', customerName: '',
      customerPhone: '', amount: '', mfsTransactionId: '', notes: '',
    });
  };

  const field = (key) => ({
    value: formData[key],
    onChange: (e) => setFormData({ ...formData, [key]: e.target.value }),
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="New MFS Transaction" size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Hand cash info */}
        <div className="bg-purple-50 rounded-lg p-3 flex items-center justify-between">
          <span className="text-sm text-gray-600">Available Hand Cash</span>
          <span className="font-bold text-purple-600">৳{handCash.toLocaleString()}</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Transaction Type</label>
            <select {...field('transactionType')} className="w-full border rounded-lg px-3 py-2" required>
              <option value="cash_in">Cash In (Customer deposits)</option>
              <option value="cash_out">Cash Out (Customer withdraws)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">MFS Account</label>
            <select {...field('mfsAccount')} className="w-full border rounded-lg px-3 py-2" required>
              <option value="">Select Account</option>
              {accounts.map(account => (
                <option key={account._id} value={account._id}>
                  {account.provider.toUpperCase()} - {account.accountNumber} ({account.accountType})
                </option>
              ))}
            </select>
            {accounts.length === 0 && (
              <p className="text-xs text-red-500 mt-1">No active accounts. Please add an account first.</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Customer Name</label>
            <input type="text" {...field('customerName')} className="w-full border rounded-lg px-3 py-2" placeholder="Full name" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Customer Phone</label>
            <input type="text" {...field('customerPhone')} className="w-full border rounded-lg px-3 py-2" placeholder="01XXXXXXXXX" required />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Amount (৳)</label>
            <input type="number" {...field('amount')} className="w-full border rounded-lg px-3 py-2" placeholder="0" required min="1" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">MFS Transaction ID</label>
            <input type="text" {...field('mfsTransactionId')} className="w-full border rounded-lg px-3 py-2" placeholder="TXN ID from MFS app" required />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Notes (optional)</label>
          <textarea {...field('notes')} className="w-full border rounded-lg px-3 py-2" rows="2" placeholder="Any additional notes..." />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
          <button
            type="submit"
            disabled={submitting || accounts.length === 0}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
          >
            {submitting ? 'Creating...' : 'Create Transaction'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default MFSDashboard;