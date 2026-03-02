import React, { useState, useEffect } from 'react';
import { reportsAPI, noticesAPI } from '../utils/api';
import { Users, GraduationCap, BookOpen, DollarSign, TrendingUp, ArrowUpRight, Activity, Bell, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { t } from '../utils/translations';

const StatCard = ({ title, value, icon: Icon, gradient, iconBg, index }) => (
  <div
    className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1"
    style={{ animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: `${index * 0.1}s`, opacity: 0 }}
  >
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{value}</p>
      </div>
      <div className={`flex items-center justify-center w-12 h-12 rounded-xl transition-transform duration-300 group-hover:scale-110`} style={{ background: iconBg }}>
        <Icon className="h-6 w-6" style={{ color: gradient }} />
      </div>
    </div>
    {/* Bottom gradient line */}
    <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl" style={{ background: `linear-gradient(90deg, ${gradient}, transparent)`, opacity: 0.5 }}></div>
  </div>
);

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await noticesAPI.getNotices();
      const noticesData = response.data.data || response.data || [];
      setNotices(Array.isArray(noticesData) ? noticesData.slice(0, 3) : []);
    } catch (error) {
      console.error('Failed to fetch notices:', error);
      setNotices([]);
    }
  };

  const fetchDashboardData = async () => {
    try {
      const response = await reportsAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      toast.error(t('failedToFetchDashboard'));
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-slate-200 border-t-indigo-500"></div>
          <p className="text-sm text-slate-400 font-medium">{t('loadingDashboard')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div className="animate-fade-in-up">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{t('dashboard')}</h1>
        <p className="mt-1 text-sm sm:text-base text-slate-500">
          {t('welcomeMessage')}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t('totalStudents')}
          value={dashboardData?.userStats?.totalStudents || 0}
          icon={Users}
          gradient="#6366f1"
          iconBg="rgba(99, 102, 241, 0.1)"
          index={0}
        />
        <StatCard
          title={t('totalTeachers')}
          value={dashboardData?.userStats?.totalTeachers || 0}
          icon={GraduationCap}
          gradient="#10b981"
          iconBg="rgba(16, 185, 129, 0.1)"
          index={1}
        />
        <StatCard
          title={t('pendingRegistrations')}
          value={dashboardData?.registrationStats?.pendingRegistrations || 0}
          icon={BookOpen}
          gradient="#f59e0b"
          iconBg="rgba(245, 158, 11, 0.1)"
          index={2}
        />
        <StatCard
          title={t('todaysRevenue')}
          value={`৳${dashboardData?.revenueStats?.todayRevenue || 0}`}
          icon={DollarSign}
          gradient="#8b5cf6"
          iconBg="rgba(139, 92, 246, 0.1)"
          index={3}
        />
      </div>

      {/* Revenue & Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Revenue Overview */}
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50" style={{ animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: '0.4s', opacity: 0 }}>
          <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl" style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
              <TrendingUp className="h-4.5 w-4.5 text-emerald-500" />
            </div>
            <h3 className="text-base font-bold text-slate-900">{t('revenueOverview')}</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center p-4 rounded-xl bg-emerald-50/50 border border-emerald-100/50">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('today')}</span>
                <p className="text-xl font-extrabold text-emerald-600 mt-0.5">
                  ৳{dashboardData?.revenueStats?.todayRevenue || 0}
                </p>
              </div>
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                <ArrowUpRight className="h-3 w-3" />
                {t('today')}
              </div>
            </div>
            <div className="flex justify-between items-center p-4 rounded-xl bg-indigo-50/50 border border-indigo-100/50">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('monthly')}</span>
                <p className="text-xl font-extrabold text-indigo-600 mt-0.5">
                  ৳{dashboardData?.revenueStats?.monthlyRevenue || 0}
                </p>
              </div>
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold">
                <Activity className="h-3 w-3" />
                {t('monthly')}
              </div>
            </div>
            <div className="flex justify-between items-center p-4 rounded-xl bg-purple-50/50 border border-purple-100/50">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('mfsBalance')}</span>
                <p className="text-xl font-extrabold text-purple-600 mt-0.5">
                  ৳{dashboardData?.mfsStats?.totalMFSBalance || 0}
                </p>
              </div>
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-semibold">
                <DollarSign className="h-3 w-3" />
                এমএফএস
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50" style={{ animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: '0.5s', opacity: 0 }}>
          <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl" style={{ background: 'rgba(139, 92, 246, 0.1)' }}>
              <Activity className="h-4.5 w-4.5 text-violet-500" />
            </div>
            <h3 className="text-base font-bold text-slate-900">{t('quickStats')}</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center p-4 rounded-xl bg-slate-50 border border-slate-100/50">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('totalStaff')}</span>
                <p className="text-xl font-extrabold text-slate-800 mt-0.5">
                  {dashboardData?.userStats?.totalStaff || 0}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                <Users className="h-5 w-5 text-indigo-600" />
              </div>
            </div>
            <div className="flex justify-between items-center p-4 rounded-xl bg-slate-50 border border-slate-100/50">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('monthlyExpenses')}</span>
                <p className="text-xl font-extrabold text-slate-800 mt-0.5">
                  ৳{(dashboardData?.expenseStats?.monthlyExpenses || 0) + (dashboardData?.expenseStats?.monthlySalaries || 0)}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Notices */}
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50" style={{ animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: '0.6s', opacity: 0 }}>
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-100">
                <Bell className="h-4.5 w-4.5 text-blue-500" />
              </div>
              <h3 className="text-base font-bold text-slate-900">{t('recentNotices')}</h3>
            </div>
            <a href="/notices" className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition-all">
              <Plus className="h-4 w-4" />
            </a>
          </div>
          <div className="p-6">
            {Array.isArray(notices) && notices.length > 0 ? (
              <div className="space-y-3">
                {notices.map((notice) => {
                  const getPriorityColor = (priority) => {
                    switch (priority) {
                      case 'urgent': return 'border-l-red-500 bg-red-50';
                      case 'important': return 'border-l-orange-500 bg-orange-50';
                      default: return 'border-l-blue-500 bg-blue-50';
                    }
                  };
                  
                  return (
                    <div key={notice._id} className={`border-l-4 pl-3 py-2 rounded-r-lg ${getPriorityColor(notice.priority || 'normal')}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-gray-900 text-sm truncate">{notice.title}</h4>
                        {notice.priority && notice.priority !== 'normal' && (
                          <span className={`px-1.5 py-0.5 text-xs font-medium rounded ${
                            notice.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {notice.priority === 'urgent' ? '🚨' : '⚠️'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">
                        প্রাপক: {notice.recipients === 'all_students' ? t('allStudents') : 
                             notice.recipients === 'batch' ? `${t('batchPrefix')}${notice.targetBatch?.name}` :
                             `${t('studentPrefix')}${notice.targetStudent?.name}`}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(notice.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  );
                })}
                <div className="text-center pt-2">
                  <a 
                    href="/notices" 
                    className="text-blue-600 hover:text-blue-800 text-xs font-medium hover:underline"
                  >
                    {t('viewAll')} →
                  </a>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <Bell className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <p className="text-xs text-gray-500 mb-2">{t('noNoticesYet')}</p>
                <a 
                  href="/notices" 
                  className="text-blue-600 hover:text-blue-800 text-xs font-medium hover:underline"
                >
                  {t('createNotice')} →
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50" style={{ animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: '0.6s', opacity: 0 }}>
        <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl" style={{ background: 'rgba(245, 158, 11, 0.1)' }}>
            <DollarSign className="h-4.5 w-4.5 text-amber-500" />
          </div>
          <h3 className="text-base font-bold text-slate-900">{t('recentTransactions')}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-slate-50/80">
                <th className="px-6 py-3.5 text-left text-[0.6875rem] font-semibold text-slate-400 uppercase tracking-wider">{t('date')}</th>
                <th className="px-6 py-3.5 text-left text-[0.6875rem] font-semibold text-slate-400 uppercase tracking-wider">{t('type')}</th>
                <th className="px-6 py-3.5 text-left text-[0.6875rem] font-semibold text-slate-400 uppercase tracking-wider">{t('customer')}</th>
                <th className="px-6 py-3.5 text-left text-[0.6875rem] font-semibold text-slate-400 uppercase tracking-wider">{t('amount')}</th>
                <th className="px-6 py-3.5 text-left text-[0.6875rem] font-semibold text-slate-400 uppercase tracking-wider">{t('handledBy')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {dashboardData?.recentTransactions?.length > 0 ? (
                dashboardData.recentTransactions.map((transaction, index) => (
                  <tr key={transaction._id} className="hover:bg-indigo-50/30 transition-colors duration-150">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold capitalize">
                        {transaction.type.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">
                      {transaction.student?.name || transaction.customer?.name || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-emerald-600">
                      ৳{transaction.amount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                      {transaction.handledBy?.name}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-slate-300" />
                      </div>
                      <p className="text-sm text-slate-400 font-medium">{t('noRecentTransactions')}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;