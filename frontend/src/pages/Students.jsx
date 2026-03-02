import React, { useState, useEffect } from 'react';
import { usersAPI, batchesAPI, settingsAPI, studentFeesAPI } from '../utils/api';
import { Plus, UserPlus, Users, BookOpen, Eye, DollarSign, CreditCard, History } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import DataTable from '../components/DataTable';
import StudentDetails from '../components/StudentDetails';
import StudentFeeManager from '../components/StudentFeeManager';
import { t } from '../utils/translations';

const StudentForm = ({ student, batches, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    nameEnglish: '',
    nameBangla: '',
    fatherName: '',
    motherName: '',
    dateOfBirth: '',
    gender: '',
    nidOrBirth: '',
    mobile: '',
    guardianMobile: '',
    permanentAddress: '',
    presentAddress: '',
    email: '',
    password: '',
    batch: '',
    education: [{ examName: '', passingYear: '', result: '', board: '', rollNumber: '', registrationNumber: '' }],
    ...student
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const submitData = { 
      ...formData, 
      role: 'student',
      name: formData.nameEnglish, // For compatibility
      phone: formData.mobile // For compatibility
    };
    if (!submitData.password) {
      delete submitData.password;
    }
    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="form-grid">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('nameEnglish')} *</label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.nameEnglish}
            onChange={(e) => setFormData({ ...formData, nameEnglish: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('nameBangla')}</label>
          <input
            type="text"
            className="input-field"
            value={formData.nameBangla}
            onChange={(e) => setFormData({ ...formData, nameBangla: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('fatherName')} *</label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.fatherName}
            onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('motherName')} *</label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.motherName}
            onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('mobileNumber')} *</label>
          <input
            type="tel"
            required
            className="input-field"
            value={formData.mobile}
            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('guardianMobile')} *</label>
          <input
            type="tel"
            required
            className="input-field"
            value={formData.guardianMobile}
            onChange={(e) => setFormData({ ...formData, guardianMobile: e.target.value })}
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
        {!student && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('password')} *</label>
            <input
              type="password"
              required={!student}
              className="input-field"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('dateOfBirth')}</label>
          <input
            type="date"
            className="input-field"
            value={formData.dateOfBirth}
            onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('gender')}</label>
          <select
            className="select-field"
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
          >
            <option value="">{t('selectGender')}</option>
            <option value="male">{t('male')}</option>
            <option value="female">{t('female')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('nidBirth')}</label>
          <input
            type="text"
            className="input-field"
            value={formData.nidOrBirth}
            onChange={(e) => setFormData({ ...formData, nidOrBirth: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('batch')}</label>
          <select
            className="select-field"
            value={formData.batch}
            onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
          >
            <option value="">{t('selectBatch')}</option>
            {batches.map(batch => (
              <option key={batch._id} value={batch._id}>
                {batch.name} - {batch.course}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('permanentAddress')}</label>
        <textarea
          className="input-field"
          rows={2}
          value={formData.permanentAddress}
          onChange={(e) => setFormData({ ...formData, permanentAddress: e.target.value })}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('presentAddress')}</label>
        <textarea
          className="input-field"
          rows={2}
          value={formData.presentAddress}
          onChange={(e) => setFormData({ ...formData, presentAddress: e.target.value })}
        />
      </div>

      <div className="flex justify-end space-x-3">
        <button type="button" onClick={onCancel} className="btn-secondary">
          {t('cancel')}
        </button>
        <button type="submit" className="btn-primary">
          {student ? t('update') : t('create')} {t('students').slice(0, -3)}
        </button>
      </div>
    </form>
  );
};

const Students = () => {
  const [students, setStudents] = useState([]);
  const [batches, setBatches] = useState([]);
  const [courses, setCourses] = useState([]);
  const [feeStats, setFeeStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showFeeModal, setShowFeeModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [studentsRes, batchesRes] = await Promise.all([
        usersAPI.getUsers({ role: 'student' }),
        batchesAPI.getBatches()
      ]);
      setStudents(studentsRes.data.users || []);
      setBatches(batchesRes.data.batches || []);
      
      // Fetch fee statistics
      try {
        const feesRes = await studentFeesAPI.getFees();
        const fees = feesRes.data.data || [];
        const stats = {
          totalFees: fees.reduce((sum, fee) => sum + (fee.totalFee || 0), 0),
          totalPaid: fees.reduce((sum, fee) => sum + (fee.paidAmount || 0), 0),
          totalDue: fees.reduce((sum, fee) => sum + (fee.dueAmount || 0), 0),
          studentsWithFees: new Set(fees.map(fee => fee.student?._id).filter(Boolean)).size
        };
        setFeeStats(stats);
      } catch (feeError) {
        console.log('No fee data available yet');
        setFeeStats({
          totalFees: 0,
          totalPaid: 0,
          totalDue: 0,
          studentsWithFees: 0
        });
      }
    } catch (error) {
      toast.error(t('failedToFetchData'));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingStudent) {
        await usersAPI.updateUser(editingStudent._id, formData);
        toast.success(t('studentUpdatedSuccess'));
      } else {
        await usersAPI.createUser(formData);
        toast.success(t('studentCreatedSuccess'));
      }
      setShowModal(false);
      setEditingStudent(null);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || t('operationFailed'));
    }
  };

  const handleEdit = (student) => {
    const editData = {
      ...student,
      nameEnglish: student.nameEnglish || student.name,
      nameBangla: student.nameBangla || '',
      fatherName: student.fatherName || '',
      motherName: student.motherName || '',
      mobile: student.mobile || student.phone,
      guardianMobile: student.guardianMobile || student.guardianPhone || '',
      permanentAddress: student.permanentAddress || student.address || '',
      presentAddress: student.presentAddress || student.address || '',
      nidOrBirth: student.nidOrBirth || '',
      education: student.education || [{ examName: '', passingYear: '', result: '', board: '', rollNumber: '', registrationNumber: '' }],
      batch: student.batch?._id || student.batch || ''
    };
    setEditingStudent(editData);
    setShowModal(true);
  };

  const handleDelete = async (student) => {
    if (window.confirm(t('confirmDeleteStudent'))) {
      try {
        await usersAPI.deleteUser(student._id);
        toast.success(t('studentDeletedSuccess'));
        fetchData();
      } catch (error) {
        toast.error(t('failedToDeleteStudent'));
      }
    }
  };

  const handleViewDetails = (student) => {
    setSelectedStudentId(student._id);
    setShowDetailsModal(true);
  };

  const handleViewFees = (student) => {
    setSelectedStudent(student);
    setShowFeeModal(true);
  };

  const columns = [
    {
      key: 'studentId',
      header: t('studentId'),
      accessor: 'studentId'
    },
    {
      key: 'name',
      header: t('name'),
      accessor: 'name',
      render: (student) => student.nameEnglish || student.name
    },
    {
      key: 'email',
      header: t('email'),
      accessor: 'email'
    },
    {
      key: 'phone',
      header: t('phone'),
      accessor: 'phone',
      render: (student) => student.mobile || student.phone
    },
    {
      key: 'gender',
      header: t('gender'),
      accessor: 'gender',
      render: (student) => student.gender ? student.gender.charAt(0).toUpperCase() + student.gender.slice(1) : t('notAvailable')
    },
    {
      key: 'batch',
      header: t('batch'),
      accessor: 'batch',
      render: (student) => (
        <div className="flex items-center space-x-1">
          <Users className="h-3 w-3 text-gray-400" />
          <span className="text-sm">
            {student.batch?.name || t('notAssigned')}
          </span>
        </div>
      )
    },

    {
      key: 'status',
      header: t('status'),
      accessor: 'isActive',
      render: (student) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          student.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {student.isActive ? t('active') : t('inactive')}
        </span>
      )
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
          <h1 className="text-2xl font-semibold text-gray-900">{t('students')}</h1>
          <p className="mt-1 text-sm text-gray-600">{t('manageStudentRegistrations')}</p>
        </div>
        <button
          onClick={() => {
            setEditingStudent(null);
            setShowModal(true);
          }}
          className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <UserPlus className="h-4 w-4" />
          <span>{t('addStudent')}</span>
        </button>
      </div>

      {/* Fee Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">{t('totalFees')}</p>
              <p className="text-2xl font-bold text-gray-900">৳{feeStats?.totalFees || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <CreditCard className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">{t('collected')}</p>
              <p className="text-2xl font-bold text-gray-900">৳{feeStats?.totalPaid || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <History className="h-8 w-8 text-red-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">{t('dueAmount')}</p>
              <p className="text-2xl font-bold text-gray-900">৳{feeStats?.totalDue || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">{t('totalStudentsCount')}</p>
              <p className="text-2xl font-bold text-gray-900">{students.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-900">{t('studentList')}</h2>
            <div className="text-sm text-gray-600">
              {t('totalStudentsCount')}: {students.length}
            </div>
          </div>
        </div>
        <DataTable
          data={students}
          columns={columns}
          onEdit={handleEdit}
          onDelete={handleDelete}
          customActions={[
            {
              label: t('viewDetails'),
              icon: Eye,
              onClick: handleViewDetails,
              className: 'text-blue-600 hover:text-blue-800'
            },
            {
              label: t('manageFees'),
              icon: DollarSign,
              onClick: handleViewFees,
              className: 'text-green-600 hover:text-green-800'
            }
          ]}
        />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingStudent(null);
        }}
        title={editingStudent ? t('editStudent') : t('addNewStudent')}
        size="lg"
      >
        <StudentForm
          student={editingStudent}
          batches={batches}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowModal(false);
            setEditingStudent(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedStudentId(null);
        }}
        title={t('studentDetails')}
        size="lg"
      >
        {selectedStudentId && (
          <StudentDetails
            studentId={selectedStudentId}
            onClose={() => {
              setShowDetailsModal(false);
              setSelectedStudentId(null);
            }}
          />
        )}
      </Modal>

      <Modal
        isOpen={showFeeModal}
        onClose={() => {
          setShowFeeModal(false);
          setSelectedStudent(null);
        }}
        title={t('studentFeeManagement')}
        size="xl"
      >
        {selectedStudent && (
          <StudentFeeManager
            student={selectedStudent}
            onClose={() => {
              setShowFeeModal(false);
              setSelectedStudent(null);
            }}
          />
        )}
      </Modal>
    </div>
  );
};

export default Students;