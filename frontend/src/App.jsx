import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Notices from './pages/Notices';
import Register from './pages/Register';
import Applications from './pages/Applications';
import PDFDownload from './pages/PDFDownload';

import Batches from './pages/Batches';
import Services from './pages/Services';
import ServiceSalesReport from './pages/ServiceSalesReport';
import Transactions from './pages/Transactions';
import Reports from './pages/Reports';
import Customers from './pages/Customers';
import Staff from './pages/Staff';
import StudentDashboard from './pages/StudentDashboard';
import MFSBusiness from './pages/MFSBusiness';
import MFSAccounts from './pages/MFSAccounts';
import RoleDashboard from './pages/RoleDashboard';
import Layout from './components/Layout';
import PublicNavbar from './components/PublicNavbar';
import ErrorBoundary from './components/ErrorBoundary';
import RoleBasedRoute from './components/RoleBasedRoute';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router future={{ v7_relativeSplatPath: true }}>
          <div className="App">
            <Toaster position="top-right" />
            <Routes>
              <Route path="/" element={
                <>
                  <PublicNavbar />
                  <Home />
                </>
              } />
              <Route path="/pdf-download" element={
               <RoleBasedRoute allowedRoles={['admin', 'staff', 'teacher']}>
                 <Layout>
                  <PDFDownload />

                 </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Layout>
                    <RoleDashboard />
                  </Layout>
                </ProtectedRoute>
              } />
              <Route path="/students" element={
                <RoleBasedRoute allowedRoles={['admin', 'staff', 'teacher']}>
                  <Layout>
                    <Students />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/teachers" element={
                <RoleBasedRoute allowedRoles={['admin']}>
                  <Layout>
                    <Teachers />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/staff" element={
                <RoleBasedRoute allowedRoles={['admin']}>
                  <Layout>
                    <Staff />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/customers" element={
                <RoleBasedRoute allowedRoles={['admin', 'staff']}>
                  <Layout>
                    <Customers />
                  </Layout>
                </RoleBasedRoute>
              } />

              <Route path="/register" element={<Register />} />
              <Route path="/applications" element={
                <RoleBasedRoute allowedRoles={['admin']}>
                  <Layout>
                    <Applications />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/notices" element={
                <RoleBasedRoute allowedRoles={['admin', 'staff', 'teacher', 'student']}>
                  <Layout>
                    <Notices />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/batches" element={
                <RoleBasedRoute allowedRoles={['admin', 'staff', 'teacher']}>
                  <Layout>
                    <Batches />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/services" element={
                <RoleBasedRoute allowedRoles={['admin', 'staff']}>
                  <Layout>
                    <Services />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/service-sales-report" element={
                <RoleBasedRoute allowedRoles={['admin', 'staff']}>
                  <Layout>
                    <ServiceSalesReport />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/transactions" element={
                <RoleBasedRoute allowedRoles={['admin', 'staff']}>
                  <Layout>
                    <Transactions />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/reports" element={
                <RoleBasedRoute allowedRoles={['admin', 'staff']}>
                  <Layout>
                    <Reports />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/mfs" element={
                <RoleBasedRoute allowedRoles={['admin', 'staff']}>
                  <Layout>
                    <MFSBusiness />
                  </Layout>
                </RoleBasedRoute>
              } />
              <Route path="/mfs-accounts" element={
                <RoleBasedRoute allowedRoles={['admin']}>
                  <Layout>
                    <MFSAccounts />
                  </Layout>
                </RoleBasedRoute>
              } />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
