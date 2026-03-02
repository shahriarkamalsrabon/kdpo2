import React, { useState } from 'react';
import { Plus, Wallet, DollarSign } from 'lucide-react';

const MFSDashboard = () => {
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [handCash, setHandCash] = useState(5000);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">MFS Business</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAccountModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus size={16} />
            Add Account
          </button>
          <button
            onClick={() => setShowTransactionModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <DollarSign size={16} />
            New Transaction
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Hand Cash</p>
              <p className="text-xl font-bold text-purple-600">৳{handCash.toLocaleString()}</p>
            </div>
            <Wallet className="text-purple-600" size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today Cash In</p>
              <p className="text-xl font-bold text-green-600">৳0</p>
            </div>
            <Wallet className="text-green-600" size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today Cash Out</p>
              <p className="text-xl font-bold text-red-600">৳0</p>
            </div>
            <Wallet className="text-red-600" size={24} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="text-lg font-semibold mb-4">MFS Accounts</h2>
        <p className="text-gray-500">No accounts added yet. Click "Add Account" to get started.</p>
      </div>

      {showAccountModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h3 className="text-lg font-bold mb-4">Add MFS Account</h3>
            <p>Account modal is working!</p>
            <button 
              onClick={() => setShowAccountModal(false)}
              className="mt-4 bg-gray-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showTransactionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h3 className="text-lg font-bold mb-4">New Transaction</h3>
            <p>Transaction modal is working!</p>
            <button 
              onClick={() => setShowTransactionModal(false)}
              className="mt-4 bg-gray-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MFSDashboard;