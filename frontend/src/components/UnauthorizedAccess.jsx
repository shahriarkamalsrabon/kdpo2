import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldX, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getRoleDisplayName } from '../utils/permissions';

const UnauthorizedAccess = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #f8fafc 50%, #fef2f2 100%)' }}>
      <div className="max-w-md w-full text-center animate-fade-in-up">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6" style={{ background: 'linear-gradient(135deg, #fca5a5, #f87171)', boxShadow: '0 8px 32px rgba(248, 113, 113, 0.3)' }}>
          <ShieldX className="h-10 w-10 text-white" />
        </div>

        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Access Denied
        </h2>
        <p className="mt-2 text-base text-slate-500">
          You don't have permission to access this page.
        </p>

        <div className="mt-6 rounded-2xl bg-white border border-slate-100 p-6" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)' }}>
          <div className="text-sm text-slate-600">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-slate-400 font-medium">Your Role:</span>
              <span className="inline-flex px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">
                {getRoleDisplayName(user?.role)}
              </span>
            </div>
            <p className="text-slate-400 text-xs">
              This page requires different permissions than your current role allows.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:translate-y-[-1px]"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)' }}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <p className="text-xs text-slate-400">
            If you believe this is an error, please contact your administrator.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedAccess;