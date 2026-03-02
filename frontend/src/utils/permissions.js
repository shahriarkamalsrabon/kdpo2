// Role-based permissions configuration
export const PERMISSIONS = {
  // Dashboard access
  DASHBOARD: ['admin', 'staff', 'teacher', 'student'],
  
  // User management
  VIEW_STUDENTS: ['admin', 'staff', 'teacher'],
  MANAGE_STUDENTS: ['admin', 'staff'],
  VIEW_TEACHERS: ['admin', 'staff'],
  MANAGE_TEACHERS: ['admin'],
  VIEW_STAFF: ['admin', 'staff'],
  MANAGE_STAFF: ['admin', 'staff'],
  VIEW_CUSTOMERS: ['admin', 'staff'],
  MANAGE_CUSTOMERS: ['admin', 'staff'],
  

  
  // Batch management
  VIEW_BATCHES: ['admin', 'staff', 'teacher'],
  MANAGE_BATCHES: ['admin', 'staff'],
  
  // Service management
  VIEW_SERVICES: ['admin', 'staff'],
  MANAGE_SERVICES: ['admin', 'staff'],
  
  // Transaction management
  VIEW_TRANSACTIONS: ['admin', 'staff'],
  MANAGE_TRANSACTIONS: ['admin', 'staff'],
  
  // Reports
  VIEW_REPORTS: ['admin', 'staff'],
  
  // System administration
  SYSTEM_ADMIN: ['admin'],
};

// Check if user has permission
export const hasPermission = (userRole, permission) => {
  if (!userRole || !permission) return false;
  return PERMISSIONS[permission]?.includes(userRole) || false;
};

// Check if user can access route
export const canAccessRoute = (userRole, route) => {
  const routePermissions = {
    '/dashboard': PERMISSIONS.DASHBOARD,
    '/students': PERMISSIONS.VIEW_STUDENTS,
    '/teachers': PERMISSIONS.VIEW_TEACHERS,
    '/staff': PERMISSIONS.VIEW_STAFF,
    '/customers': PERMISSIONS.VIEW_CUSTOMERS,

    '/batches': PERMISSIONS.VIEW_BATCHES,
    '/services': PERMISSIONS.VIEW_SERVICES,
    '/transactions': PERMISSIONS.VIEW_TRANSACTIONS,
    '/reports': PERMISSIONS.VIEW_REPORTS,
  };
  
  return routePermissions[route]?.includes(userRole) || false;
};

// Get user role display name
export const getRoleDisplayName = (role) => {
  const roleNames = {
    admin: 'Administrator',
    staff: 'Staff Member',
    teacher: 'Teacher',
    student: 'Student',
    customer: 'Customer'
  };
  
  return roleNames[role] || role;
};

// Get user capabilities based on role
export const getUserCapabilities = (role) => {
  const capabilities = {
    admin: [
      'Full system access',
      'Manage all users',
      'View all reports',
      'System configuration'
    ],
    staff: [
      'Manage students and customers',
      'Handle transactions',
      'View reports',
      'Manage services'
    ],
    teacher: [
      'View students',
      'Manage batches and training',
      'Track student progress'
    ],
    student: [
      'View personal dashboard',
      'Track training progress',
      'View transaction history'
    ],
    customer: [
      'Service transactions only'
    ]
  };
  
  return capabilities[role] || [];
};