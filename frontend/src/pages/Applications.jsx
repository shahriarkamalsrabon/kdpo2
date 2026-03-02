import React, { useState, useEffect } from 'react';
import { registrationsAPI } from '../utils/api';
import { CheckCircle, XCircle, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await registrationsAPI.getApplications();
      setApplications(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    try {
      await registrationsAPI.approveApplication(selectedApp._id);
      toast.success('Application approved successfully');
      setShowApproveModal(false);
      fetchApplications();
    } catch (error) {
      toast.error('Failed to approve application');
    }
  };

  const handleReject = async () => {
    try {
      await registrationsAPI.rejectApplication(selectedApp._id, { reason: rejectionReason });
      toast.success('Application rejected');
      setShowRejectModal(false);
      setRejectionReason('');
      fetchApplications();
    } catch (error) {
      toast.error('Failed to reject application');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Student Applications</h1>
        <p className="mt-1 text-sm text-gray-600">Review student course registration applications</p>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mobile</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applied</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {applications.map((app) => (
                <tr key={app._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{app.nameEnglish}</div>
                      <div className="text-sm text-gray-500">{app.nameBangla}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{app.mobile}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(app.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(app.status)}`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => {
                        setSelectedApp(app);
                        setShowDetailsModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    {app.status === 'pending' && (
                      <>
                        <button
                          onClick={() => {
                            setSelectedApp(app);
                            setShowApproveModal(true);
                          }}
                          className="text-green-600 hover:text-green-800"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedApp(app);
                            setShowRejectModal(true);
                          }}
                          className="text-red-600 hover:text-red-800"
                        >
                          <XCircle className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approve Modal */}
      <Modal isOpen={showApproveModal} onClose={() => setShowApproveModal(false)} title="Approve Application">
        <div className="space-y-4">
          <p>Are you sure you want to approve the application from <strong>{selectedApp?.nameEnglish}</strong>?</p>
          <p className="text-sm text-gray-600">This will create a student account using their provided email and password.</p>
          <div className="flex justify-end space-x-3">
            <button onClick={() => setShowApproveModal(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleApprove} className="btn-primary">Approve</button>
          </div>
        </div>
      </Modal>

      {/* Reject Modal */}
      <Modal isOpen={showRejectModal} onClose={() => setShowRejectModal(false)} title="Reject Application">
        <div className="space-y-4">
          <p>Reject application from <strong>{selectedApp?.nameEnglish}</strong></p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
            <textarea
              className="input-field"
              rows={3}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button onClick={() => setShowRejectModal(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleReject} className="btn-primary bg-red-600 hover:bg-red-700">Reject</button>
          </div>
        </div>
      </Modal>

      {/* Details Modal */}
      <Modal isOpen={showDetailsModal} onClose={() => setShowDetailsModal(false)} title="Application Details" size="lg">
        {selectedApp && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><strong>English Name:</strong> {selectedApp.nameEnglish}</div>
              <div><strong>Bangla Name:</strong> {selectedApp.nameBangla}</div>
              <div><strong>Father's Name:</strong> {selectedApp.fatherName}</div>
              <div><strong>Mother's Name:</strong> {selectedApp.motherName}</div>
              <div><strong>Date of Birth:</strong> {new Date(selectedApp.dateOfBirth).toLocaleDateString()}</div>
              <div><strong>Gender:</strong> {selectedApp.gender}</div>
              <div><strong>NID/Birth:</strong> {selectedApp.nidOrBirth}</div>
              <div><strong>Mobile:</strong> {selectedApp.mobile}</div>
              <div><strong>Guardian Mobile:</strong> {selectedApp.guardianMobile}</div>
            </div>
            <div>
              <strong>Permanent Address:</strong>
              <p className="text-gray-600">{selectedApp.permanentAddress}</p>
            </div>
            <div>
              <strong>Present Address:</strong>
              <p className="text-gray-600">{selectedApp.presentAddress}</p>
            </div>
            <div>
              <strong>Education:</strong>
              <div className="mt-2 space-y-2">
                {selectedApp.education?.map((edu, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div><strong>Exam:</strong> {edu.examName}</div>
                      <div><strong>Year:</strong> {edu.passingYear}</div>
                      <div><strong>GPA/CGPA:</strong> {edu.result}</div>
                      <div><strong>Board:</strong> {edu.board}</div>
                      <div><strong>Roll:</strong> {edu.rollNumber}</div>
                      <div><strong>Registration:</strong> {edu.registrationNumber}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Applications;