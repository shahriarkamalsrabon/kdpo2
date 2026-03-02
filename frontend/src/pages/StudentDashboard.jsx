import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { batchesAPI, studentFeesAPI, noticesAPI } from '../utils/api';
import { User, BookOpen, DollarSign, Calendar, Users, Bell } from 'lucide-react';
import toast from 'react-hot-toast';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white overflow-hidden shadow rounded-lg">
    <div className="p-4 sm:p-5">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${color}`} />
        </div>
        <div className="ml-3 sm:ml-5 w-0 flex-1">
          <dl>
            <dt className="text-xs sm:text-sm font-medium text-gray-500 truncate">{title}</dt>
            <dd className="text-base sm:text-lg font-medium text-gray-900">{value}</dd>
          </dl>
        </div>
      </div>
    </div>
  </div>
);

const StudentDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState({
    batch: null,
    totalPaid: 0,
    totalDue: 0,
    totalFees: 0,
    coursesEnrolled: 0
  });
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudentData();
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await noticesAPI.getNotices();
      const noticesData = response.data.data || response.data || [];
      setNotices(Array.isArray(noticesData) ? noticesData.slice(0, 5) : []);
    } catch (error) {
      console.error('Failed to fetch notices:', error);
      setNotices([]);
    }
  };

  const fetchStudentData = async () => {
    try {
      let totalPaid = 0, totalDue = 0, totalFees = 0;
      
      if (user && user._id) {
        try {
          const feesRes = await studentFeesAPI.getStudentSummary(user._id);
          if (feesRes.data.success) {
            const feeData = feesRes.data.data;
            totalPaid = feeData?.totalPaid || 0;
            totalDue = feeData?.totalDue || 0;
            totalFees = feeData?.totalFees || 0;
          }
        } catch (error) {
          console.log('No fee data for student:', error.response?.data?.message);
        }
      }

      // Fetch batch information if student has a batch
      let batchInfo = null;
      if (user.batch) {
        try {
          const batchRes = await batchesAPI.getBatches({ _id: user.batch });
          batchInfo = Array.isArray(batchRes.data.batches) && batchRes.data.batches.length > 0 ? batchRes.data.batches[0] : null;
        } catch (error) {
          console.log('No batch found for student');
        }
      }

      setDashboardData({
        batch: batchInfo,
        totalPaid,
        totalDue,
        totalFees,
        coursesEnrolled: totalFees > 0 ? 1 : 0
      });
    } catch (error) {
      toast.error('Failed to fetch student data');
      console.error('Student dashboard error:', error);
    } finally {
      setLoading(false);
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
    <div className="space-y-4 sm:space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow p-6 text-white">
        <div className="flex items-center">
          <User className="h-12 w-12 mr-4" />
          <div>
            <h1 className="text-2xl font-bold">Welcome, {user.nameEnglish || user.name}!</h1>
            <p className="text-blue-100">Student ID: {user.studentId}</p>
            <p className="text-blue-100">Email: {user.email}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Course Enrolled"
          value={dashboardData.coursesEnrolled}
          icon={BookOpen}
          color="text-blue-600"
        />
        <StatCard
          title="Total Fees"
          value={`৳${dashboardData.totalFees}`}
          icon={DollarSign}
          color="text-blue-600"
        />
        <StatCard
          title="Total Paid"
          value={`৳${dashboardData.totalPaid}`}
          icon={DollarSign}
          color="text-green-600"
        />
        <StatCard
          title="Due Amount"
          value={`৳${dashboardData.totalDue}`}
          icon={DollarSign}
          color="text-red-600"
        />
        <StatCard
          title="Batch Status"
          value={dashboardData.batch ? 'Enrolled' : 'Not Assigned'}
          icon={Users}
          color={dashboardData.batch ? 'text-green-600' : 'text-yellow-600'}
        />
      </div>

      {/* Current Batch Information */}
      {dashboardData.batch && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Batch</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Batch Name</p>
              <p className="font-medium">{dashboardData.batch.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Course Type</p>
              <p className="font-medium">{dashboardData.batch?.course || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Teacher</p>
              <p className="font-medium">{dashboardData.batch.teacher?.name || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Schedule</p>
              <p className="font-medium">
                {dashboardData.batch.schedule?.days?.join(', ') || 'N/A'}
                {dashboardData.batch.schedule?.startTime && dashboardData.batch.schedule?.endTime && (
                  <span className="block text-sm text-gray-500">
                    {dashboardData.batch.schedule.startTime} - {dashboardData.batch.schedule.endTime}
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Personal Information */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">English Name</p>
            <p className="font-medium">{user.nameEnglish || user.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Bangla Name</p>
            <p className="font-medium">{user.nameBangla || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Father's Name</p>
            <p className="font-medium">{user.fatherName || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Mother's Name</p>
            <p className="font-medium">{user.motherName || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Phone</p>
            <p className="font-medium">{user.mobile || user.phone}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Guardian Phone</p>
            <p className="font-medium">{user.guardianMobile || user.guardianPhone || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Date of Birth</p>
            <p className="font-medium">
              {user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString() : 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Gender</p>
            <p className="font-medium">
              {user.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1) : 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">NID/Birth Certificate</p>
            <p className="font-medium">{user.nidOrBirth || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Permanent Address</p>
            <p className="font-medium">{user.permanentAddress || user.address || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Present Address</p>
            <p className="font-medium">{user.presentAddress || user.address || 'N/A'}</p>
          </div>
        </div>
        
        {/* Education Section */}
        {user.education && user.education.length > 0 && (
          <div className="mt-6">
            <h4 className="text-md font-semibold text-gray-800 mb-3">Educational Qualifications</h4>
            <div className="space-y-3">
              {user.education.map((edu, index) => (
                <div key={index} className="bg-gray-50 p-3 rounded-lg">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                    
                    <div>
                      <span className="text-gray-600">Year:</span>
                      <p className="font-medium">{edu.passingYear || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Result:</span>
                      <p className="font-medium">{edu.result || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Recent Notices */}
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-slate-100">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-100">
            <Bell className="h-5 w-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Recent Notices</h3>
        </div>
        {Array.isArray(notices) && notices.length > 0 ? (
          <div className="p-6 space-y-4">
            {notices.map((notice) => {
              const getPriorityColor = (priority) => {
                switch (priority) {
                  case 'urgent': return 'border-l-red-500 bg-red-50';
                  case 'important': return 'border-l-orange-500 bg-orange-50';
                  default: return 'border-l-blue-500 bg-blue-50';
                }
              };
              
              const getCategoryIcon = (category) => {
                switch (category) {
                  case 'announcement': return '📢';
                  case 'deadline': return '⏰';
                  case 'event': return '📅';
                  case 'exam': return '📝';
                  case 'holiday': return '🎉';
                  default: return '📋';
                }
              };
              
              return (
                <div key={notice._id} className={`border-l-4 pl-4 py-3 rounded-r-xl transition-all hover:shadow-md ${getPriorityColor(notice.priority || 'normal')}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{getCategoryIcon(notice.category)}</span>
                        <h4 className="font-semibold text-gray-900">{notice.title}</h4>
                        {notice.priority && notice.priority !== 'normal' && (
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            notice.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                            notice.priority === 'important' ? 'bg-orange-100 text-orange-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {notice.priority.charAt(0).toUpperCase() + notice.priority.slice(1)}
                          </span>
                        )}
                      </div>
                      <div 
                        className="text-sm text-gray-600 mb-2 prose prose-sm max-w-none"
                        dangerouslySetInnerHTML={{ 
                          __html: notice.message.length > 100 ? 
                            notice.message.substring(0, 100) + '...' : 
                            notice.message 
                        }}
                      />
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>From: {notice.sentBy?.name || 'Admin'}</span>
                        <span>{new Date(notice.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="text-center pt-4 border-t border-slate-100">
              <a 
                href="/notices" 
                className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all text-sm font-medium"
              >
                View All Notices
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Bell className="h-8 w-8 text-gray-300" />
            </div>
            <p className="text-gray-500 mb-4">No notices available</p>
            <a 
              href="/notices" 
              className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all text-sm font-medium"
            >
              Go to Notices Page
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        )}
      </div>


    </div>
  );
};

export default StudentDashboard;