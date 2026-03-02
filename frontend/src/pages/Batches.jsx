import React, { useState, useEffect } from 'react';
import { batchesAPI, usersAPI, settingsAPI } from '../utils/api';
import { Plus, Users, UserPlus, UserMinus } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import DataTable from '../components/DataTable';
import { t } from '../utils/translations';

const BatchForm = ({ batch, teachers, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    course: '',
    teacher: '',
    startDate: '',
    endDate: '',
    schedule: {
      days: [],
      startTime: '',
      endTime: ''
    },
    maxStudents: '',
    ...batch
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleDayChange = (day) => {
    const days = formData.schedule.days.includes(day)
      ? formData.schedule.days.filter(d => d !== day)
      : [...formData.schedule.days, day];
    
    setFormData({
      ...formData,
      schedule: { ...formData.schedule, days }
    });
  };

  const weekDays = [t('monday'), t('tuesday'), t('wednesday'), t('thursday'), t('friday'), t('saturday'), t('sunday')];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="form-grid">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('batchName')} *</label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('courseType')} *</label>
          <select
            required
            className="select-field"
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
          >
            <option value="">{t('selectCourseType')}</option>
            <option value="3-month">{t('threeMonthCourse')}</option>
            <option value="6-month">{t('sixMonthCourse')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacher')} *</label>
          <select
            required
            className="select-field"
            value={formData.teacher}
            onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
          >
            <option value="">{t('selectTeacher')}</option>
            {teachers.map(teacher => (
              <option key={teacher._id} value={teacher._id}>{teacher.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('startDate')} *</label>
          <input
            type="date"
            required
            className="input-field"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('endDate')}</label>
          <input
            type="date"
            className="input-field"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('maxStudents')}</label>
          <input
            type="number"
            className="input-field"
            value={formData.maxStudents}
            onChange={(e) => setFormData({ ...formData, maxStudents: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('startTime')}</label>
          <input
            type="time"
            className="input-field"
            value={formData.schedule.startTime}
            onChange={(e) => setFormData({
              ...formData,
              schedule: { ...formData.schedule, startTime: e.target.value }
            })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('endTime')}</label>
          <input
            type="time"
            className="input-field"
            value={formData.schedule.endTime}
            onChange={(e) => setFormData({
              ...formData,
              schedule: { ...formData.schedule, endTime: e.target.value }
            })}
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{t('classDays')}</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {weekDays.map(day => (
            <label key={day} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.schedule.days.includes(day)}
                onChange={() => handleDayChange(day)}
                className="mr-2"
              />
              <span className="text-sm">{day}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="flex justify-end space-x-3">
        <button type="button" onClick={onCancel} className="btn-secondary">
          {t('cancel')}
        </button>
        <button type="submit" className="btn-primary">
          {batch ? t('update') : t('create')} {t('batch')}
        </button>
      </div>
    </form>
  );
};

const StudentManagementModal = ({ batch, students, onClose, onAddStudent, onRemoveStudent }) => {
  const [availableStudents, setAvailableStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');

  useEffect(() => {
    fetchAvailableStudents();
  }, [batch]);

  const fetchAvailableStudents = async () => {
    try {
      const response = await usersAPI.getUsers({ role: 'student' });
      const students = response.data.users || [];
      const enrolled = batch.students.map(s => s._id);
      const available = students.filter(student => !enrolled.includes(student._id));
      setAvailableStudents(available);
    } catch (error) {
      toast.error(t('failedToFetchStudents'));
    }
  };

  const handleAddStudent = async () => {
    if (selectedStudent) {
      await onAddStudent(selectedStudent);
      setSelectedStudent('');
      fetchAvailableStudents();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-medium mb-4">{t('addStudentToBatch')}</h4>
        <div className="flex space-x-2">
          <select
            className="select-field flex-1"
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
          >
            <option value="">{t('selectStudent')}</option>
            {availableStudents.map(student => (
              <option key={student._id} value={student._id}>
                {student.name} ({student.studentId})
              </option>
            ))}
          </select>
          <button
            onClick={handleAddStudent}
            disabled={!selectedStudent}
            className="btn-primary flex items-center space-x-1"
          >
            <UserPlus className="h-4 w-4" />
            <span>{t('add')}</span>
          </button>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium mb-4">{t('enrolledStudents')} ({batch.students.length})</h4>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {batch.students.map(student => (
            <div key={student._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <div>
                <span className="font-medium">{student.name}</span>
                <span className="text-sm text-gray-500 ml-2">({student.studentId})</span>
              </div>
              <button
                onClick={() => onRemoveStudent(student._id)}
                className="text-red-600 hover:text-red-800"
              >
                <UserMinus className="h-4 w-4" />
              </button>
            </div>
          ))}
          {batch.students.length === 0 && (
            <p className="text-gray-500 text-center py-4">{t('noStudentsEnrolled')}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={onClose} className="btn-secondary">
          {t('close')}
        </button>
      </div>
    </div>
  );
};

const Batches = () => {
  const [batches, setBatches] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);
  const [editingBatch, setEditingBatch] = useState(null);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [prices, setPrices] = useState({
    course3MonthPrice: 0,
    course6MonthPrice: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [batchesRes, teachersRes, settingsRes] = await Promise.all([
        batchesAPI.getBatches(),
        usersAPI.getUsers({ role: 'teacher' }),
        settingsAPI.getSettings()
      ]);
      setBatches(batchesRes.data.batches || []);
      setTeachers(teachersRes.data.users || []);
      const settingsData = settingsRes.data.data;
      setSettings(settingsData);
      setPrices({
        course3MonthPrice: settingsData?.course3MonthPrice || 3000,
        course6MonthPrice: settingsData?.course6MonthPrice || 5000
      });
    } catch (error) {
      toast.error(t('failedToFetchData'));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingBatch) {
        await batchesAPI.updateBatch(editingBatch._id, formData);
        toast.success(t('batchUpdatedSuccess'));
      } else {
        await batchesAPI.createBatch(formData);
        toast.success(t('batchCreatedSuccess'));
      }
      setShowModal(false);
      setEditingBatch(null);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || t('operationFailed'));
    }
  };

  const handleEdit = (batch) => {
    setEditingBatch(batch);
    setShowModal(true);
  };

  const handleDelete = async (batch) => {
    if (window.confirm(t('confirmDeleteBatch'))) {
      try {
        await batchesAPI.deleteBatch(batch._id);
        toast.success(t('batchDeletedSuccess'));
        fetchData();
      } catch (error) {
        toast.error(t('failedToDeleteBatch'));
      }
    }
  };

  const handleManageStudents = (batch) => {
    setSelectedBatch(batch);
    setShowStudentModal(true);
  };

  const handleAddStudent = async (studentId) => {
    try {
      await batchesAPI.addStudentToBatch(selectedBatch._id, studentId);
      toast.success(t('studentAddedToBatch'));
      fetchData();
      const updatedBatch = batches.find(b => b._id === selectedBatch._id);
      setSelectedBatch(updatedBatch);
    } catch (error) {
      toast.error(t('failedToAddStudent'));
    }
  };

  const handleRemoveStudent = async (studentId) => {
    try {
      await batchesAPI.removeStudentFromBatch(selectedBatch._id, studentId);
      toast.success(t('studentRemovedFromBatch'));
      fetchData();
      const updatedBatch = batches.find(b => b._id === selectedBatch._id);
      setSelectedBatch(updatedBatch);
    } catch (error) {
      toast.error(t('failedToRemoveStudent'));
    }
  };

  const handleUpdatePrices = async () => {
    try {
      await settingsAPI.updateCoursePrices(prices);
      toast.success(t('coursePricesUpdatedSuccess'));
      setShowPriceModal(false);
      fetchData();
    } catch (error) {
      toast.error(t('failedToUpdatePrices'));
    }
  };

  const columns = [
    {
      key: 'name',
      header: t('batchName'),
      accessor: 'name'
    },
    {
      key: 'course',
      header: t('courseType'),
      accessor: 'course'
    },
    {
      key: 'teacher',
      header: t('teacher'),
      accessor: 'teacher.name'
    },
    {
      key: 'students',
      header: t('students'),
      accessor: 'students',
      render: (batch) => (
        <div className="flex items-center space-x-2">
          <span>{batch.students.length}</span>
          <button
            onClick={() => handleManageStudents(batch)}
            className="text-blue-600 hover:text-blue-800"
          >
            <Users className="h-4 w-4" />
          </button>
        </div>
      )
    },
    {
      key: 'schedule',
      header: t('schedule'),
      accessor: 'schedule',
      render: (batch) => (
        <div className="text-sm">
          <div>{batch.schedule.days.join(', ')}</div>
          <div className="text-gray-500">
            {batch.schedule.startTime} - {batch.schedule.endTime}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      header: t('status'),
      accessor: 'isActive',
      render: (batch) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          batch.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {batch.isActive ? t('active') : t('inactive')}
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
          <h1 className="text-2xl font-semibold text-gray-900">{t('batches')}</h1>
          <p className="mt-1 text-sm text-gray-600">{t('manageBatches')}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowPriceModal(true)}
            className="btn-secondary flex items-center space-x-2"
          >
            <span>{t('coursePrices')}</span>
          </button>
          <button
            onClick={() => {
              setEditingBatch(null);
              setShowModal(true);
            }}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>{t('addBatch')}</span>
          </button>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <DataTable
          data={batches}
          columns={columns}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingBatch(null);
        }}
        title={editingBatch ? t('editBatch') : t('addNewBatch')}
        size="lg"
      >
        <BatchForm
          batch={editingBatch}
          teachers={teachers}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowModal(false);
            setEditingBatch(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={showStudentModal}
        onClose={() => {
          setShowStudentModal(false);
          setSelectedBatch(null);
        }}
        title={`${t('manageStudents')} - ${selectedBatch?.name}`}
        size="lg"
      >
        {selectedBatch && (
          <StudentManagementModal
            batch={selectedBatch}
            onClose={() => {
              setShowStudentModal(false);
              setSelectedBatch(null);
            }}
            onAddStudent={handleAddStudent}
            onRemoveStudent={handleRemoveStudent}
          />
        )}
      </Modal>

      <Modal
        isOpen={showPriceModal}
        onClose={() => setShowPriceModal(false)}
        title={t('coursePrices')}
        size="md"
      >
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('threeMonthCourseFee')}
            </label>
            <input
              type="number"
              value={prices.course3MonthPrice}
              onChange={(e) => setPrices({
                ...prices,
                course3MonthPrice: parseInt(e.target.value) || 0
              })}
              className="input-field"
            />
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('sixMonthCourseFee')}
            </label>
            <input
              type="number"
              value={prices.course6MonthPrice}
              onChange={(e) => setPrices({
                ...prices,
                course6MonthPrice: parseInt(e.target.value) || 0
              })}
              className="input-field"
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button onClick={() => setShowPriceModal(false)} className="btn-secondary">
              {t('cancel')}
            </button>
            <button onClick={handleUpdatePrices} className="btn-primary">
              {t('savePrices')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Batches;