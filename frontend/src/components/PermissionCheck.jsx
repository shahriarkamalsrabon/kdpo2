import React from 'react';
import { useAuth } from '../context/AuthContext';
import { hasPermission } from '../utils/permissions';

const PermissionCheck = ({ 
  permission, 
  allowedRoles, 
  children, 
  fallback = null,
  requireAll = false 
}) => {
  const { user } = useAuth();

  // Check by permission name
  if (permission) {
    if (!hasPermission(user?.role, permission)) {
      return fallback;
    }
  }

  // Check by allowed roles
  if (allowedRoles && allowedRoles.length > 0) {
    if (!allowedRoles.includes(user?.role)) {
      return fallback;
    }
  }

  return children;
};

export default PermissionCheck;