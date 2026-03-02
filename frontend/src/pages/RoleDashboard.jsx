import React from 'react';
import { useAuth } from '../context/AuthContext';
import Dashboard from './Dashboard';
import StudentDashboard from './StudentDashboard';
import { getRoleDisplayName, getUserCapabilities } from '../utils/permissions';

const RoleDashboard = () => {
  const { user } = useAuth();

  // Show student dashboard for students
  if (user?.role === 'student') {
    return <StudentDashboard />;
  }

  // Show admin/staff/teacher dashboard for others
  return (
    <div className="space-y-6">
      {/* Role-specific welcome message */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Welcome, {user?.name}!</h1>
            <p className="text-blue-100 mt-1">{getRoleDisplayName(user?.role)}</p>
            <p className="text-blue-100 text-sm">
              {user?.employeeId && `Employee ID: ${user.employeeId}`}
            </p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm">Your Capabilities:</p>
            <ul className="text-blue-100 text-xs mt-1 space-y-1">
              {getUserCapabilities(user?.role).slice(0, 3).map((capability, index) => (
                <li key={index}>• {capability}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      {/* Main dashboard content */}
      <Dashboard />
    </div>
  );
};

export default RoleDashboard;