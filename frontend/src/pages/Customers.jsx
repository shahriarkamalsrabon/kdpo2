import React, { useState, useEffect } from 'react';
import { usersAPI, transactionsAPI, customersAPI, serviceSalesAPI } from '../utils/api';
import { UserPlus, Eye, DollarSign, Calendar, Phone, Mail, Plus, Minus } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import DataTable from '../components/DataTable';
import { t } from '../utils/translations';

const CustomerForm = ({ customer, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    businessName: '',
    nid: '',
    customerStatus: 'green',
    statusNotes: '',
    ...customer
  });

  const statusOptions = [
    { value: 'green', label: t('good'), color: '#10b981' },
    { value: 'red', label: t('bad'), color: '#ef4444' },
    { value: 'blue', label: t('medium'), color: '#3b82f6' },
    { value: 'yellow', label: t('special'), color: '#f59e0b' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, role: 'customer' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="form-grid">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('name')} *</label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('phone')} *</label>
          <input
            type="tel"
            required
            className="input-field"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('email')}</label>
          <input
            type="email"
            className="input-field"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('businessName')}</label>
          <input
            type="text"
            className="input-field"
            value={formData.businessName}
            onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('nidNumber')}</label>
          <input
            type="text"
            className="input-field"
            value={formData.nid}
            onChange={(e) => setFormData({ ...formData, nid: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('customerStatus')}</label>
          <select
            className="input-field"
            value={formData.customerStatus}
            onChange={(e) => setFormData({ ...formData, customerStatus: e.target.value })}
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('statusNotes')}</label>
        <textarea
          className="input-field"
          rows={2}
          value={formData.statusNotes}
          onChange={(e) => setFormData({ ...formData, statusNotes: e.target.value })}
          placeholder={t('additionalNotes')}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('address')}</label>
        <textarea
          className="input-field"
          rows={3}
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        />
      </div>
      <div className="flex justify-end space-x-3">
        <button type="button" onClick={onCancel} className="btn-secondary">
          {t('cancel')}
        </button>
        <button type="submit" className="btn-primary">
          {customer ? t('update') : t('create')} {t('customers').slice(0, -3)}
        </button>
      </div>
    </form>
  );
};

const DueAmountModal = ({ customer, type, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    paymentMethod: 'cash'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const amount = parseFloat(formData.amount);
      if (amount <= 0) {
        toast.error(t('amountMustBeGreater'));
        return;
      }

      if (type === 'collect' && amount > customer.dueAmount) {
        toast.error(t('collectionCannotExceed'));
        return;
      }

      const data = {
        amount,
        description: formData.description,
        ...(type === 'collect' && { paymentMethod: formData.paymentMethod })
      };

      if (type === 'add') {
        await customersAPI.addDueAmount(customer._id, data);
        toast.success(t('dueAmountAddedSuccess'));
      } else {
        await customersAPI.collectDueAmount(customer._id, data);
        toast.success(t('dueAmountCollectedSuccess'));
      }

      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-medium text-gray-900">{customer.name}</h4>
        <p className="text-sm text-gray-600">Current Due: ৳{customer.dueAmount || 0}</p>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Amount *
        </label>
        <input
          type="number"
          step="0.01"
          required
          className="input-field"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          placeholder="Enter amount"
        />
      </div>

      {type === 'collect' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Payment Method
          </label>
          <select
            className="input-field"
            value={formData.paymentMethod}
            onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
          >
            <option value="cash">Cash</option>
            <option value="bkash">bKash</option>
            <option value="nagad">Nagad</option>
            <option value="rocket">Rocket</option>
            <option value="bank_transfer">Bank Transfer</option>
          </select>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          className="input-field"
          rows={3}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder={`Reason for ${type === 'add' ? 'adding' : 'collecting'} due amount`}
        />
      </div>

      <div className="flex justify-end space-x-3">
        <button type="button" onClick={onClose} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Processing...' : (type === 'add' ? 'Add Due Amount' : 'Collect Due Amount')}
        </button>
      </div>
    </form>
  );
};

const CustomerLedger = ({ customer, onClose, onDueAmountUpdate }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({ totalAmount: 0, totalTransactions: 0 });
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    fetchCustomerTransactions();
  }, [customer, refreshKey]);

  const refreshTransactions = () => {
    setRefreshKey(prev => prev + 1);
  };

  const fetchCustomerTransactions = async () => {
    try {
      console.log('Fetching transactions for customer:', customer._id);
      
      // Fetch both regular transactions and service sales
      const [transactionsRes, serviceSalesRes] = await Promise.all([
        transactionsAPI.getTransactions({ customerRef: customer._id }),
        serviceSalesAPI.getSales({ customerId: customer._id })
      ]);
      
      console.log('Regular transactions response:', transactionsRes.data);
      console.log('Service sales response:', serviceSalesRes.data);
      
      const regularTxns = Array.isArray(transactionsRes.data) ? transactionsRes.data : 
                         transactionsRes.data.transactions || [];
      const serviceSales = serviceSalesRes.data.sales || serviceSalesRes.data || [];
      
      // Filter only customer-related transactions (due_amount_add, due_amount_collect)
      const customerTxns = regularTxns.filter(txn => 
        txn.type === 'due_amount_add' || txn.type === 'due_amount_collect'
      );
      
      console.log('All regular transactions:', regularTxns.length);
      console.log('Customer-specific transactions:', customerTxns);
      console.log('Regular transaction types:', regularTxns.map(t => ({ type: t.type, description: t.description, amount: t.amount })));
      console.log('Service sales:', serviceSales);
      
      // Convert service sales to transaction format
      const serviceTxns = serviceSales.map(sale => ({
        _id: sale._id,
        createdAt: sale.createdAt,
        type: 'service_sale',
        description: sale.serviceName,
        amount: sale.totalAmount,
        paymentMethod: 'N/A',
        status: sale.paymentStatus === 'paid' ? 'completed' : 
                sale.paymentStatus === 'partial' ? 'pending' : 'pending',
        service: { name: sale.serviceName },
        dueAmount: sale.dueAmount
      }));
      
      // Combine and sort by date
      const allTxns = [...customerTxns, ...serviceTxns].sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );
      
      console.log('Combined transactions:', allTxns);
      
      setTransactions(allTxns);
      
      // Calculate total amount: service sales + due additions - due collections
      const total = allTxns.reduce((sum, txn) => {
        if (txn.type === 'due_amount_collect') {
          return sum; // Don't add due collections to total
        }
        return sum + (txn.amount || 0);
      }, 0);
      setSummary({
        totalAmount: total,
        totalTransactions: allTxns.length
      });
    } catch (error) {
      console.error('Fetch customer transactions error:', error);
      toast.error('Failed to fetch customer transactions');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: 'date',
      header: 'Date',
      accessor: 'createdAt',
      render: (txn) => new Date(txn.createdAt).toLocaleDateString()
    },
    {
      key: 'type',
      header: 'Type',
      accessor: 'type',
      render: (txn) => txn.type?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'N/A'
    },
    {
      key: 'service',
      header: 'Service/Description',
      accessor: 'description',
      render: (txn) => txn.service?.name || txn.description || 'N/A'
    },
    {
      key: 'amount',
      header: 'Amount',
      accessor: 'amount',
      render: (txn) => `৳${txn.amount || 0}`
    },
    {
      key: 'paymentMethod',
      header: 'Payment Method',
      accessor: 'paymentMethod',
      render: (txn) => txn.paymentMethod?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'N/A'
    },
    {
      key: 'status',
      header: 'Status',
      accessor: 'status',
      render: (txn) => {
        let statusText = 'Unknown';
        let statusClass = 'bg-gray-100 text-gray-800';
        
        if (txn.type === 'service_sale') {
          if (txn.dueAmount > 0) {
            statusText = 'Due';
            statusClass = 'bg-red-100 text-red-800';
          } else {
            statusText = 'Paid';
            statusClass = 'bg-green-100 text-green-800';
          }
        } else {
          statusText = txn.status === 'completed' ? 'Paid' : 'Due';
          statusClass = txn.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
        }
        
        return (
          <span className={`px-2 py-1 text-xs rounded-full ${statusClass}`}>
            {statusText}
          </span>
        );
      }
    }
  ];

  return (
    <div className="space-y-6">
      {/* Customer Info */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="text-lg font-semibold text-gray-900 mb-2">{customer.name}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4 text-gray-500" />
            <span>{customer.phone}</span>
          </div>
          {customer.email && (
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-gray-500" />
              <span>{customer.email}</span>
            </div>
          )}
          {customer.businessName && (
            <div className="flex items-center space-x-2">
              <span className="text-gray-500">Business:</span>
              <span>{customer.businessName}</span>
            </div>
          )}
          {customer.address && (
            <div className="flex items-center space-x-2">
              <span className="text-gray-500">Address:</span>
              <span>{customer.address}</span>
            </div>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-blue-600">Total Amount</p>
              <p className="text-2xl font-semibold text-blue-900">৳{summary.totalAmount}</p>
            </div>
          </div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-green-600">Total Transactions</p>
              <p className="text-2xl font-semibold text-green-900">{summary.totalTransactions}</p>
            </div>
          </div>
        </div>
        <div className={`p-4 rounded-lg ${
          customer.dueAmount > 0 ? 'bg-red-50' : 'bg-gray-50'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <DollarSign className={`h-8 w-8 ${
                customer.dueAmount > 0 ? 'text-red-600' : 'text-gray-600'
              }`} />
              <div className="ml-3">
                <p className={`text-sm font-medium ${
                  customer.dueAmount > 0 ? 'text-red-600' : 'text-gray-600'
                }`}>Due Amount</p>
                <p className={`text-2xl font-semibold ${
                  customer.dueAmount > 0 ? 'text-red-900' : 'text-gray-900'
                }`}>৳{customer.dueAmount || 0}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => onDueAmountUpdate('add')}
                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                title="Add Due Amount"
              >
                <Plus className="h-4 w-4" />
              </button>
              {customer.dueAmount > 0 && (
                <button
                  onClick={() => onDueAmountUpdate('collect')}
                  className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200"
                  title="Collect Due Amount"
                >
                  <Minus className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div>
        <h5 className="text-lg font-medium text-gray-900 mb-4">Transaction History</h5>
        <DataTable
          data={transactions}
          columns={columns}
          loading={loading}
          emptyMessage="No transactions found for this customer"
        />
      </div>

      <div className="flex justify-end">
        <button onClick={onClose} className="btn-secondary">
          Close
        </button>
      </div>
    </div>
  );
};

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [showDueModal, setShowDueModal] = useState(false);
  const [dueModalType, setDueModalType] = useState('add');
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [dueStats, setDueStats] = useState({ totalDue: 0, customersWithDue: 0, topDebtors: [] });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      console.log('Fetching customers with role: customer');
      const response = await usersAPI.getUsers({ role: 'customer' });
      console.log('Full response:', response);
      console.log('Response data:', response.data);
      
      const customerData = response.data.users || response.data || [];
      console.log('Processed customer data:', customerData);
      
      setCustomers(customerData);
      
      // Calculate due amount statistics
      const totalDue = customerData.reduce((sum, customer) => sum + (customer.dueAmount || 0), 0);
      const customersWithDue = customerData.filter(customer => customer.dueAmount > 0).length;
      const topDebtors = customerData
        .filter(customer => customer.dueAmount > 0)
        .sort((a, b) => (b.dueAmount || 0) - (a.dueAmount || 0))
        .slice(0, 5);
      
      setDueStats({ totalDue, customersWithDue, topDebtors });
    } catch (error) {
      console.error('Fetch customers error:', error);
      toast.error('Failed to fetch customers');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingCustomer) {
        await usersAPI.updateUser(editingCustomer._id, formData);
        toast.success('Customer updated successfully');
      } else {
        await usersAPI.createUser(formData);
        toast.success('Customer created successfully');
      }
      setShowModal(false);
      setEditingCustomer(null);
      fetchCustomers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setShowModal(true);
  };

  const handleDelete = async (customer) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await usersAPI.deleteUser(customer._id);
        toast.success('Customer deleted successfully');
        fetchCustomers();
      } catch (error) {
        toast.error('Failed to delete customer');
      }
    }
  };

  const handleViewLedger = (customer) => {
    setSelectedCustomer(customer);
    setShowLedger(true);
  };

  const handleDueAmountUpdate = (type) => {
    setDueModalType(type);
    setShowDueModal(true);
  };

  const handleDueAmountSuccess = () => {
    fetchCustomers();
    // Refresh selected customer data
    if (selectedCustomer) {
      usersAPI.getUser(selectedCustomer._id)
        .then(response => setSelectedCustomer(response.data))
        .catch(error => console.error('Failed to refresh customer data:', error));
    }
    // Close the due modal
    setShowDueModal(false);
  };

  const columns = [
    {
      key: 'status',
      header: 'Status',
      accessor: 'customerStatus',
      render: (customer) => {
        const colors = {
          red: { bg: '#fef2f2', border: '#ef4444', dot: '#dc2626' },
          green: { bg: '#f0fdf4', border: '#10b981', dot: '#059669' },
          blue: { bg: '#eff6ff', border: '#3b82f6', dot: '#2563eb' },
          yellow: { bg: '#fffbeb', border: '#f59e0b', dot: '#d97706' }
        };
        const color = colors[customer.customerStatus] || colors.green;
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: color.dot }} />
            <span style={{ padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 600, background: color.bg, color: color.dot, border: `1px solid ${color.border}` }}>
              {customer.customerStatus?.toUpperCase()}
            </span>
          </div>
        );
      }
    },
    {
      key: 'name',
      header: 'Name',
      accessor: 'name'
    },
    {
      key: 'phone',
      header: 'Phone',
      accessor: 'phone'
    },
    {
      key: 'email',
      header: 'Email',
      accessor: 'email',
      render: (customer) => customer.email || 'N/A'
    },
    {
      key: 'businessName',
      header: 'Business',
      accessor: 'businessName',
      render: (customer) => customer.businessName || 'N/A'
    },
    {
      key: 'dueAmount',
      header: 'Due Amount',
      accessor: 'dueAmount',
      render: (customer) => (
        <span className={`font-medium ${
          customer.dueAmount > 0 ? 'text-red-600' : 'text-gray-600'
        }`}>
          ৳{customer.dueAmount || 0}
        </span>
      )
    },
    {
      key: 'ledger',
      header: 'Ledger',
      accessor: '_id',
      render: (customer) => (
        <button
          onClick={() => handleViewLedger(customer)}
          className="text-blue-600 hover:text-blue-900 flex items-center space-x-1"
        >
          <Eye className="h-4 w-4" />
          <span>View</span>
        </button>
      )
    },
    {
      key: 'status',
      header: 'Status',
      accessor: 'isActive',
      render: (customer) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          customer.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {customer.isActive ? 'Active' : 'Inactive'}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{t('customers')}</h1>
          <p className="mt-1 text-sm text-gray-600">{t('manageCustomerInfo')}</p>
        </div>
        <button
          onClick={() => {
            setEditingCustomer(null);
            setShowModal(true);
          }}
          className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <UserPlus className="h-4 w-4" />
          <span>{t('addCustomer')}</span>
        </button>
      </div>

      {/* Due Amount Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-red-50 p-6 rounded-lg">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-red-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-red-600">{t('totalDueAmount')}</p>
              <p className="text-2xl font-semibold text-red-900">৳{dueStats.totalDue}</p>
            </div>
          </div>
        </div>
        <div className="bg-yellow-50 p-6 rounded-lg">
          <div className="flex items-center">
            <UserPlus className="h-8 w-8 text-yellow-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-yellow-600">{t('customersWithDue')}</p>
              <p className="text-2xl font-semibold text-yellow-900">{dueStats.customersWithDue}</p>
            </div>
          </div>
        </div>
        <div className="bg-blue-50 p-6 rounded-lg">
          <div className="flex items-center">
            <UserPlus className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-blue-600">{t('totalCustomers')}</p>
              <p className="text-2xl font-semibold text-blue-900">{customers.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top 5 Highest Due Customers */}
      {dueStats.topDebtors.length > 0 && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('topHighestDueCustomers')}</h3>
          <div className="space-y-3">
            {dueStats.topDebtors.map((customer, index) => (
              <div key={customer._id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{customer.name}</p>
                    <p className="text-sm text-gray-600">{customer.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-semibold text-red-600">৳{customer.dueAmount}</span>
                  <button
                    onClick={() => handleViewLedger(customer)}
                    className="text-blue-600 hover:text-blue-900 text-sm"
                  >
                    {t('viewLedger')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white shadow rounded-lg overflow-hidden">
        {/* Debug info */}
        <div className="p-4 bg-gray-50 border-b">
          <p className="text-sm text-gray-600">Debug: Found {customers.length} customers</p>
          {customers.length > 0 && (
            <div className="mt-2">
              <p className="text-xs text-gray-500">First customer: {customers[0]?.name} - {customers[0]?.phone}</p>
            </div>
          )}
        </div>
        <DataTable
          data={customers}
          columns={columns}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingCustomer(null);
        }}
        title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
        size="lg"
      >
        <CustomerForm
          customer={editingCustomer}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowModal(false);
            setEditingCustomer(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={showLedger}
        onClose={() => {
          setShowLedger(false);
          setSelectedCustomer(null);
        }}
        title={`Customer Ledger - ${selectedCustomer?.name}`}
        size="xl"
      >
        {selectedCustomer && (
          <CustomerLedger
            customer={selectedCustomer}
            onClose={() => {
              setShowLedger(false);
              setSelectedCustomer(null);
            }}
            onDueAmountUpdate={(type) => {
              setDueModalType(type);
              setShowDueModal(true);
            }}
            refreshTransactions={() => {
              // This will be handled by the refreshKey in CustomerLedger
            }}
          />
        )}
      </Modal>

      <Modal
        isOpen={showDueModal}
        onClose={() => setShowDueModal(false)}
        title={`${dueModalType === 'add' ? 'Add' : 'Collect'} Due Amount - ${selectedCustomer?.name}`}
        size="md"
      >
        {selectedCustomer && (
          <DueAmountModal
            customer={selectedCustomer}
            type={dueModalType}
            onClose={() => setShowDueModal(false)}
            onSuccess={handleDueAmountSuccess}
          />
        )}
      </Modal>
    </div>
  );
};

export default Customers;