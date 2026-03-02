import React, { useState, useEffect } from 'react';
import { reportsAPI } from '../utils/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, ComposedChart, Area, AreaChart, RadialBarChart, RadialBar, FunnelChart, Funnel, LabelList } from 'recharts';
import { Download, Calendar, TrendingUp, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight, Target, Zap, Clock, Award } from 'lucide-react';
import toast from 'react-hot-toast';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

const StatCard = ({ title, value, icon: Icon, color, change, subtitle }) => (
  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
        {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
        {change !== undefined && (
          <div className={`flex items-center text-sm mt-1 ${
            change >= 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {change >= 0 ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
            {Math.abs(change).toFixed(1)}% vs last month
          </div>
        )}
      </div>
      <Icon className={`h-8 w-8 ${color}`} />
    </div>
  </div>
);

const Reports = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [comparisonData, setComparisonData] = useState(null);
  const [advancedData, setAdvancedData] = useState(null);
  const [realTimeData, setRealTimeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchReportsData();
    const interval = setInterval(fetchRealTimeData, 30000);
    return () => clearInterval(interval);
  }, [dateRange]);

  const fetchReportsData = async () => {
    try {
      const [dashboardRes, analyticsRes, comparisonRes] = await Promise.all([
        reportsAPI.getDashboard(),
        reportsAPI.getAnalytics({ startDate: dateRange.startDate, endDate: dateRange.endDate }),
        reportsAPI.getComparison()
      ]);
      
      setDashboardData(dashboardRes.data);
      setAnalyticsData(analyticsRes.data);
      setComparisonData(comparisonRes.data);
      
      // Try to fetch advanced analytics, but don't fail if it doesn't exist
      try {
        const advancedRes = await reportsAPI.getAdvancedAnalytics();
        setAdvancedData(advancedRes.data);
      } catch (advError) {
        console.log('Advanced analytics not available:', advError);
        setAdvancedData(null);
      }
    } catch (error) {
      console.error('API Error:', error);
      toast.error('Failed to fetch reports data');
    } finally {
      setLoading(false);
    }
  };

  const fetchRealTimeData = async () => {
    try {
      const realTimeRes = await reportsAPI.getRealTime();
      setRealTimeData(realTimeRes.data);
    } catch (error) {
      console.log('Real-time data not available:', error);
    }
  };

  const handleExportReport = () => {
    // This would typically generate and download a PDF or Excel report
    toast.success('Report export feature coming soon!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Prepare comprehensive chart data with accurate calculations
  const revenueComparisonData = analyticsData?.financial ? [
    { 
      name: 'Service Sales', 
      value: analyticsData.financial.serviceRevenue?.reduce((sum, item) => sum + (item.revenue || 0), 0) || 0, 
      fill: COLORS[0] 
    },
    { 
      name: 'Student Fees', 
      value: analyticsData.financial.studentFeeRevenue?.reduce((sum, item) => sum + (item.revenue || 0), 0) || 0, 
      fill: COLORS[1] 
    },
    { 
      name: 'MFS Commission', 
      value: analyticsData.financial.mfsRevenue?.reduce((sum, item) => sum + (item.revenue || 0), 0) || 0, 
      fill: COLORS[2] 
    }
  ] : [];

  const expenseData = analyticsData?.financial ? [
    { 
      name: 'General Expenses', 
      value: analyticsData.financial.expenses?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0, 
      fill: COLORS[3] 
    },
    { 
      name: 'Salaries', 
      value: analyticsData.financial.salaries?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0, 
      fill: COLORS[4] 
    }
  ] : [];

  // Combine all revenue sources by date for daily trend
  const dailyRevenueData = analyticsData?.financial ? (() => {
    const dateMap = {};
    
    // Add service revenue
    analyticsData.financial.serviceRevenue?.forEach(item => {
      if (!dateMap[item._id]) dateMap[item._id] = { date: item._id, revenue: 0 };
      dateMap[item._id].revenue += item.revenue || 0;
    });
    
    // Add student fee revenue
    analyticsData.financial.studentFeeRevenue?.forEach(item => {
      if (!dateMap[item._id]) dateMap[item._id] = { date: item._id, revenue: 0 };
      dateMap[item._id].revenue += item.revenue || 0;
    });
    
    // Add MFS revenue
    analyticsData.financial.mfsRevenue?.forEach(item => {
      if (!dateMap[item._id]) dateMap[item._id] = { date: item._id, revenue: 0 };
      dateMap[item._id].revenue += item.revenue || 0;
    });
    
    return Object.values(dateMap).sort((a, b) => new Date(a.date) - new Date(b.date));
  })() : [];

  const totalRevenue = revenueComparisonData.reduce((sum, item) => sum + (item.value || 0), 0);
  const totalExpenses = expenseData.reduce((sum, item) => sum + (item.value || 0), 0);
  const profit = totalRevenue - totalExpenses;

  // Debug logging
  console.log('Dashboard Data:', dashboardData);
  console.log('Analytics Data:', analyticsData);
  console.log('Comparison Data:', comparisonData);
  console.log('Advanced Data:', advancedData);
  console.log('Total Revenue:', totalRevenue);

  const renderOverviewTab = () => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Total Revenue" 
            value={`৳${totalRevenue.toLocaleString()}`} 
            icon={DollarSign} 
            color="text-green-600" 
            change={comparisonData?.revenue?.growth} 
            subtitle="All sources combined" 
          />
          <StatCard 
            title="Net Profit" 
            value={`৳${profit.toLocaleString()}`} 
            icon={TrendingUp} 
            color={profit >= 0 ? "text-green-600" : "text-red-600"} 
            subtitle="Revenue - Expenses" 
          />
          <StatCard 
            title="Total Students" 
            value={dashboardData?.userStats?.totalStudents || 0} 
            icon={Users} 
            color="text-blue-600" 
            change={comparisonData?.students?.growth} 
          />
          <StatCard 
            title="MFS Balance" 
            value={`৳${(dashboardData?.mfsStats?.totalMFSBalance || 0).toLocaleString()}`} 
            icon={Activity} 
            color="text-purple-600" 
            subtitle={`Hand Cash: ৳${dashboardData?.mfsStats?.handCash || 0}`} 
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Sources</h3>
            {revenueComparisonData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie 
                    data={revenueComparisonData} 
                    cx="50%" 
                    cy="50%" 
                    labelLine={false} 
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} 
                    outerRadius={80} 
                    fill="#8884d8" 
                    dataKey="value"
                  >
                    {revenueComparisonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`৳${value.toLocaleString()}`, 'Revenue']} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-gray-500">
                No revenue data available for selected period
              </div>
            )}
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Expense Breakdown</h3>
            {expenseData.length > 0 && expenseData.some(item => item.value > 0) ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie 
                    data={expenseData.filter(item => item.value > 0)} 
                    cx="50%" 
                    cy="50%" 
                    labelLine={false} 
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} 
                    outerRadius={80} 
                    fill="#8884d8" 
                    dataKey="value"
                  >
                    {expenseData.filter(item => item.value > 0).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`৳${value.toLocaleString()}`, 'Expense']} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-gray-500">
                No expense data available for selected period
              </div>
            )}
          </div>
        </div>
        
        {dailyRevenueData.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dailyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => [`৳${value.toLocaleString()}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    );
  };

  const renderPredictionsTab = () => {
    const currentRevenue = totalRevenue;
    const predictedRevenue = currentRevenue * 1.1; // Simple 10% growth prediction
    const predictionData = [
      { name: 'Current Month', value: currentRevenue, fill: '#10B981' },
      { name: 'Next Month (Predicted)', value: predictedRevenue, fill: '#F59E0B' }
    ];

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Forecast</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={predictionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`৳${value.toLocaleString()}`, 'Revenue']} />
                <Bar dataKey="value" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Growth Prediction</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-sm text-gray-600">Predicted Growth Rate</div>
                <div className="text-2xl font-bold text-blue-600">10.0%</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-sm text-gray-600">Next Month Revenue</div>
                <div className="text-2xl font-bold text-green-600">৳{predictedRevenue.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPerformanceTab = () => {
    const mockStaffData = [
      { name: 'Staff Member 1', efficiency: 0.85, totalHours: 160 },
      { name: 'Staff Member 2', efficiency: 0.92, totalHours: 155 },
      { name: 'Staff Member 3', efficiency: 0.78, totalHours: 140 }
    ];

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Staff Performance Rankings</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Staff</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Efficiency</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hours</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockStaffData.map((staff, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{staff.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div className="bg-green-600 h-2 rounded-full" style={{ width: `${Math.min(staff.efficiency * 100, 100)}%` }}></div>
                          </div>
                          <span className="text-sm text-gray-900">{(staff.efficiency * 100).toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{staff.totalHours.toFixed(1)}h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">KPI Dashboard</h3>
            <div className="space-y-4">
              {[
                ['Revenue Growth', '12.5%'],
                ['New Students', dashboardData?.userStats?.totalStudents || 0],
                ['Avg Transaction', `৳${(totalRevenue / 30).toFixed(0)}`],
                ['Staff Utilization', '85%']
              ].map(([key, value]) => (
                <div key={key} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">{key}</span>
                  <span className="text-lg font-bold text-blue-600">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderRealTimeTab = () => {
    // Use real dashboard data for real-time metrics
    const realTimeStats = {
      todayStats: {
        transactions: dashboardData?.recentTransactions?.length || 0,
        revenue: dashboardData?.revenueStats?.todayRevenue || 0,
        newStudents: dashboardData?.registrationStats?.monthlyRegistrations || 0,
      },
      activeUsers: dashboardData?.userStats?.totalStaff || 0,
      hourlyRevenue: [] // This would need real hourly data from backend
    };

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard 
            title="Today Transactions" 
            value={realTimeStats.todayStats.transactions} 
            icon={Activity} 
            color="text-blue-600" 
          />
          <StatCard 
            title="Today Revenue" 
            value={`৳${realTimeStats.todayStats.revenue.toLocaleString()}`} 
            icon={DollarSign} 
            color="text-green-600" 
          />
          <StatCard 
            title="New Registrations" 
            value={realTimeStats.todayStats.newStudents} 
            icon={Users} 
            color="text-purple-600" 
          />
          <StatCard 
            title="Total Staff" 
            value={realTimeStats.activeUsers} 
            icon={Clock} 
            color="text-orange-600" 
          />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
          {dashboardData?.recentTransactions?.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Handled By</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {dashboardData.recentTransactions.map((transaction, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {transaction.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                        ৳{transaction.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {transaction.handledBy?.name || 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex items-center justify-center h-32 text-gray-500">
              No recent transactions available
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Advanced Analytics</h1>
          <p className="mt-1 text-sm text-gray-600">Comprehensive business insights with predictive analytics</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          {realTimeData && (
            <div className="flex items-center space-x-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live: ৳{realTimeData.todayStats?.revenue || 0} today</span>
            </div>
          )}
          <button onClick={handleExportReport} className="btn-primary flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Advanced Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'overview', name: 'Overview', icon: Activity },
              { id: 'predictions', name: 'Predictions', icon: Target },
              { id: 'performance', name: 'Performance', icon: Award },
              { id: 'realtime', name: 'Real-time', icon: Zap }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && renderOverviewTab()}
          {activeTab === 'predictions' && renderPredictionsTab()}
          {activeTab === 'performance' && renderPerformanceTab()}
          {activeTab === 'realtime' && renderRealTimeTab()}
        </div>
      </div>
    </div>
  );
};

export default Reports;