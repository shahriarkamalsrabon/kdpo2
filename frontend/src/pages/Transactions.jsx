import React, { useState, useEffect } from 'react';
import { transactionsAPI } from '../utils/api';
import { Plus, TrendingUp, TrendingDown, DollarSign, Calendar, Filter } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import DataTable from '../components/DataTable';
import { t } from '../utils/translations';

const TransactionForm = ({ transaction, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    type: 'revenue',
    title: '',
    amount: '',
    category: '',
    description: '',
    ...transaction
  });

  const revenueCategories = [
    'Course Fee', 'Service Sale', 'Photocopy', 'Printing', 'Photo Service', 
    'Online Application', 'Computer Training', 'Other Revenue'
  ];

  const expenseCategories = [
    'Office Rent', 'Electricity Bill', 'Internet Bill', 'Staff Salary',
    'Equipment Purchase', 'Maintenance', 'Supplies', 'Marketing', 'Other Expense'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
          <select
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value, category: '' })}
          >
            <option value="revenue">Revenue</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="">Select Category</option>
            {(formData.type === 'revenue' ? revenueCategories : expenseCategories).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
        <input
          type="text"
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Enter transaction title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Amount (৳) *</label>
        <input
          type="number"
          step="0.01"
          min="0"
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Additional details..."
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          {transaction ? 'Update' : 'Add'} {formData.type === 'revenue' ? 'Revenue' : 'Expense'}
        </button>
      </div>
    </form>
  );
};

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      const [transactionsRes, statsRes] = await Promise.all([
        transactionsAPI.getTransactions(filters),
        transactionsAPI.getTransactionStats()
      ]);
      
      setTransactions(transactionsRes.data.transactions || transactionsRes.data);
      setStats(statsRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingTransaction && editingTransaction._id) {
        await transactionsAPI.updateTransaction(editingTransaction._id, formData);
        toast.success('Transaction updated successfully');
      } else {
        await transactionsAPI.createTransaction(formData);
        toast.success('Transaction added successfully');
      }
      setShowModal(false);
      setEditingTransaction(null);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setShowModal(true);
  };

  const handleDelete = async (transaction) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await transactionsAPI.deleteTransaction(transaction._id);
        toast.success('Transaction deleted successfully');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete transaction');
      }
    }
  };

  const columns = [
    {
      key: 'date',
      header: 'Date',
      accessor: 'createdAt',
      render: (transaction) => new Date(transaction.createdAt).toLocaleDateString('en-GB')
    },
    {
      key: 'type',
      header: 'Type',
      accessor: 'type',
      render: (transaction) => (
        <span className={`px-2 py-1 text-xs rounded-full font-medium ${
          transaction.type === 'revenue' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {transaction.type === 'revenue' ? 'Revenue' : 'Expense'}
        </span>
      )
    },
    {
      key: 'title',
      header: 'Title',
      accessor: 'title'
    },
    {
      key: 'category',
      header: 'Category',
      accessor: 'category'
    },
    {
      key: 'amount',
      header: 'Amount',
      accessor: 'amount',
      render: (transaction) => (
        <span className={`font-semibold ${
          transaction.type === 'revenue' ? 'text-green-600' : 'text-red-600'
        }`}>
          {transaction.type === 'revenue' ? '+' : '-'}৳{transaction.amount}
        </span>
      )
    },
    {
      key: 'handledBy',
      header: 'Handled By',
      accessor: 'handledBy',
      render: (transaction) => transaction.handledBy?.name || 'N/A'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{t('transactions')}</h1>
          <p className="mt-1 text-sm text-gray-600">{t('manageTransactions')}</p>
        </div>
        <div className="flex space-x-2 mt-4 sm:mt-0">
          <button
            onClick={() => {
              setEditingTransaction({ type: 'revenue' });
              setShowModal(true);
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            <TrendingUp className="h-4 w-4" />
            <span>{t('addRevenue')}</span>
          </button>
          <button
            onClick={() => {
              setEditingTransaction({ type: 'expense' });
              setShowModal(true);
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            <TrendingDown className="h-4 w-4" />
            <span>{t('addExpense')}</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{t('todaysRevenue')}</p>
              <p className="text-2xl font-semibold text-green-600">৳{stats.today?.revenue || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <TrendingDown className="h-8 w-8 text-red-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{t('todaysExpense')}</p>
              <p className="text-2xl font-semibold text-red-600">৳{stats.today?.expense || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{t('todaysBalance')}</p>
              <p className={`text-2xl font-semibold ${
                (stats.today?.balance || 0) >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                ৳{stats.today?.balance || 0}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{t('totalBalance')}</p>
              <p className={`text-2xl font-semibold ${
                (stats.total?.balance || 0) >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                ৳{stats.total?.balance || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex items-center space-x-2 mb-3">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">{t('filters')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          <div>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            >
              <option value="">{t('allTypes')}</option>
              <option value="revenue">{t('revenue')}</option>
              <option value="expense">{t('expense')}</option>
            </select>
          </div>
          <div>
            <input
              type="text"
              placeholder={t('category')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            />
          </div>
          <div>
            <input
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
            />
          </div>
          <div>
            <input
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
            />
          </div>
          <div>
            <button
              onClick={() => setFilters({ type: '', category: '', startDate: '', endDate: '' })}
              className="w-full px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
            >
              {t('clear')}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <DataTable
          data={transactions}
          columns={columns}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingTransaction(null);
        }}
        title={editingTransaction?._id ? 'Edit Transaction' : `Add ${editingTransaction?.type === 'expense' ? 'Expense' : 'Revenue'}`}
        size="lg"
      >
        <TransactionForm
          transaction={editingTransaction}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowModal(false);
            setEditingTransaction(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default Transactions;