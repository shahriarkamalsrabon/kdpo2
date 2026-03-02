import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { mfsAPI } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

const MFSAccounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    setLoading(true);
    try {
      const res = await mfsAPI.getAccounts();
      setAccounts(res.data);
    } catch (error) {
      console.error('Error fetching accounts:', error);
      toast.error('Failed to load accounts');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAccount = async (formData) => {
    try {
      const res = await mfsAPI.createAccount(formData);
      setAccounts(prev => [...prev, res.data]);
      setShowModal(false);
      toast.success('Account added successfully');
    } catch (error) {
      console.error('Error adding account:', error);
      toast.error(error.response?.data?.message || 'Failed to add account');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">MFS Accounts</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={16} />
          Add Account
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Provider</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Type</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Account</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Balance</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Status</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {accounts.map(account => (
              <tr key={account._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 capitalize font-medium">{account.provider}</td>
                <td className="px-6 py-4 capitalize">{account.accountType}</td>
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium">{account.accountNumber}</p>
                    <p className="text-sm text-gray-500">{account.accountName}</p>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium">৳{account.balance.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {account.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEditingAccount(account);
                        setShowModal(true);
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {accounts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No accounts found. Add your first MFS account to get started.</p>
          </div>
        )}
      </div>

      <AccountModal
        isOpen={showModal}
        account={editingAccount}
        onClose={() => {
          setShowModal(false);
          setEditingAccount(null);
        }}
        onSubmit={handleAddAccount}
      />
    </div>
  );
};

const AccountModal = ({ isOpen, account, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    provider: 'bkash',
    accountType: 'agent',
    accountNumber: '',
    accountName: '',
    balance: 0,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (account) {
      setFormData({
        provider: account.provider,
        accountType: account.accountType,
        accountNumber: account.accountNumber,
        accountName: account.accountName,
        balance: account.balance,
      });
    } else {
      setFormData({
        provider: 'bkash',
        accountType: 'agent',
        accountNumber: '',
        accountName: '',
        balance: 0,
      });
    }
  }, [account]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await onSubmit(formData);
    setSubmitting(false);
    setFormData({
      provider: 'bkash',
      accountType: 'agent',
      accountNumber: '',
      accountName: '',
      balance: 0,
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={account ? 'Edit Account' : 'Add MFS Account'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Provider</label>
            <select
              value={formData.provider}
              onChange={(e) => setFormData({...formData, provider: e.target.value})}
              className="w-full border rounded-lg px-3 py-2"
              required
            >
              <option value="bkash">bKash</option>
              <option value="nagad">Nagad</option>
              <option value="rocket">Rocket</option>
              <option value="upay">Upay</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Account Type</label>
            <select
              value={formData.accountType}
              onChange={(e) => setFormData({...formData, accountType: e.target.value})}
              className="w-full border rounded-lg px-3 py-2"
              required
            >
              <option value="personal">Personal</option>
              <option value="agent">Agent</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Account Number</label>
            <input
              type="text"
              value={formData.accountNumber}
              onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="01XXXXXXXXX"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Account Name</label>
            <input
              type="text"
              value={formData.accountName}
              onChange={(e) => setFormData({...formData, accountName: e.target.value})}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Account holder name"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Initial Balance (৳)</label>
          <input
            type="number"
            value={formData.balance}
            onChange={(e) => setFormData({...formData, balance: parseFloat(e.target.value) || 0})}
            className="w-full border rounded-lg px-3 py-2"
            min="0"
          />
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Saving...' : (account ? 'Update' : 'Add Account')}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default MFSAccounts;