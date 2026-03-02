import React, { useState, useEffect } from 'react';
import { settingsAPI, studentFeesAPI } from '../utils/api';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from './Modal';

const AddCourseModal = ({ student, onClose, onSuccess }) => {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [customFee, setCustomFee] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await settingsAPI.getSettings();
      setSettings(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch course prices');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCourse) {
      toast.error('Please select a course');
      return;
    }

    setLoading(true);
    try {
      const defaultFee = selectedCourse === '3-month' 
        ? settings?.course3MonthPrice || 3000
        : settings?.course6MonthPrice || 5000;
      const feeAmount = customFee || defaultFee;

      await studentFeesAPI.createFee({
        studentId: student._id,
        course: selectedCourse,
        batchId: student.batch?._id,
        totalFee: feeAmount,
        dueDate: dueDate || undefined
      });

      toast.success('Course fee record created successfully');
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create fee record');
    } finally {
      setLoading(false);
    }
  };

  const getDefaultFee = () => {
    if (!selectedCourse || !settings) return 0;
    return selectedCourse === '3-month' 
      ? settings.course3MonthPrice 
      : settings.course6MonthPrice;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Select Course *
        </label>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="select-field"
          required
        >
          <option value="">Choose a course</option>
          <option value="3-month">3-Month Course - ৳{settings?.course3MonthPrice || 3000}</option>
          <option value="6-month">6-Month Course - ৳{settings?.course6MonthPrice || 5000}</option>
        </select>
      </div>

      {selectedCourse && (
        <div className="bg-gray-50 p-3 rounded">
          <p className="text-sm"><strong>Course:</strong> {selectedCourse}</p>
          <p className="text-sm"><strong>Default Fee:</strong> ৳{getDefaultFee()}</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Custom Fee Amount (optional)
        </label>
        <input
          type="number"
          value={customFee}
          onChange={(e) => setCustomFee(e.target.value)}
          placeholder={selectedCourse ? `Default: ${getDefaultFee()}` : 'Enter custom amount'}
          className="input-field"
        />
        <p className="text-xs text-gray-500 mt-1">
          Leave empty to use default fee
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Due Date (optional)
        </label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="input-field"
        />
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onClose}
          className="btn-secondary"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn-primary"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Fee Record'}
        </button>
      </div>
    </form>
  );
};

const StudentFeeManager = ({ student, onClose }) => {
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [feeData, setFeeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [notes, setNotes] = useState('');
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  useEffect(() => {
    fetchFeeData();
  }, [student]);

  const fetchFeeData = async () => {
    try {
      const response = await studentFeesAPI.getStudentSummary(student._id);
      setFeeData(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch fee data');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (feeId) => {
    try {
      const amount = parseFloat(paymentAmount);
      if (!amount || amount <= 0) {
        toast.error('Please enter a valid amount');
        return;
      }

      await studentFeesAPI.collectPayment(feeId, {
        amount,
        paymentMethod: 'cash',
        notes
      });

      toast.success('Payment collected successfully');
      setPaymentAmount('');
      setNotes('');
      setShowPaymentForm(false);
      fetchFeeData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Payment failed');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Fee Management - {student.name}</h3>
        <button
          onClick={() => setShowAddCourse(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Course Fee</span>
        </button>
      </div>

      {feeData?.fees?.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No course fees found for this student.</p>
          <p className="text-sm">Click "Add Course Fee" to create a fee record.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Fee Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-3 rounded">
              <p className="text-sm text-blue-600">Total Fees</p>
              <p className="text-xl font-bold text-blue-900">৳{feeData?.totalFees || 0}</p>
            </div>
            <div className="bg-green-50 p-3 rounded">
              <p className="text-sm text-green-600">Paid</p>
              <p className="text-xl font-bold text-green-900">৳{feeData?.totalPaid || 0}</p>
            </div>
            <div className="bg-red-50 p-3 rounded">
              <p className="text-sm text-red-600">Due</p>
              <p className="text-xl font-bold text-red-900">৳{feeData?.totalDue || 0}</p>
            </div>
          </div>

          {/* Course List */}
          <div className="space-y-3">
            {feeData?.fees?.map((fee) => (
              <div key={fee._id} className="border rounded p-3">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium">{fee.course}</h4>
                    <p className="text-sm text-gray-600">Batch: {fee.batch?.name || 'Not assigned'}</p>
                    <p className="text-sm text-gray-600">Enrolled: {new Date(fee.enrollmentDate).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded ${
                    fee.status === 'paid' ? 'bg-green-100 text-green-800' :
                    fee.status === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {fee.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div>
                    <p className="text-sm text-gray-600">Total Fee</p>
                    <p className="font-semibold">৳{fee.totalFee}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Paid</p>
                    <p className="font-semibold text-green-600">৳{fee.paidAmount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Due</p>
                    <p className="font-semibold text-red-600">৳{fee.dueAmount}</p>
                  </div>
                </div>

                {fee.dueAmount > 0 && (
                  <div className="border-t pt-3">
                    {showPaymentForm === fee._id ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 gap-3">
                          <input
                            type="number"
                            placeholder="Payment amount"
                            value={paymentAmount}
                            onChange={(e) => setPaymentAmount(e.target.value)}
                            max={fee.dueAmount}
                            className="input-field"
                          />
                        </div>
                        <input
                          type="text"
                          placeholder="Notes (optional)"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="input-field"
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handlePayment(fee._id)}
                            className="btn-primary text-sm"
                          >
                            Collect Payment
                          </button>
                          <button
                            onClick={() => setShowPaymentForm(false)}
                            className="btn-secondary text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowPaymentForm(fee._id)}
                        className="btn-primary text-sm"
                      >
                        Collect Due (৳{fee.dueAmount})
                      </button>
                    )}
                  </div>
                )}

                {/* Payment History */}
                {fee.payments?.length > 0 && (
                  <div className="border-t pt-3 mt-3">
                    <h6 className="font-medium mb-2">Payment History</h6>
                    <div className="space-y-2">
                      {fee.payments.map((payment, index) => (
                        <div key={index} className="flex justify-between items-center text-sm bg-gray-50 p-2 rounded">
                          <div>
                            <span className="font-medium">৳{payment.amount}</span>
                            {payment.notes && <span className="text-gray-500 ml-2">- {payment.notes}</span>}
                          </div>
                          <span className="text-gray-600">{new Date(payment.paymentDate).toLocaleDateString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal
        isOpen={showAddCourse}
        onClose={() => setShowAddCourse(false)}
        title="Add Course Fee"
        size="md"
      >
        <AddCourseModal
          student={student}
          onClose={() => setShowAddCourse(false)}
          onSuccess={fetchFeeData}
        />
      </Modal>
    </div>
  );
};

export default StudentFeeManager;