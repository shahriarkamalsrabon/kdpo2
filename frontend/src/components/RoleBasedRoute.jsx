import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import UnauthorizedAccess from './UnauthorizedAccess';

const RoleBasedRoute = ({ children, allowedRoles = [], showUnauthorized = true }) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return showUnauthorized ? <UnauthorizedAccess /> : <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default RoleBasedRoute;