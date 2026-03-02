import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { t } from '../utils/translations';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  UsersRound,
  ShoppingCart,
  CreditCard,
  BarChart3,
  Bell,
  FileText,
  Wallet,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  Keyboard,
  FileLock,
  File
} from 'lucide-react';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const getNavigation = () => {
    const baseNavigation = [
      { name: t('dashboard'), href: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'staff', 'teacher', 'student'] },
    ];

    if (user?.role === 'student') {
      return baseNavigation;
    }

    const managementNavigation = [
      { name: t('students'), href: '/students', icon: Users, roles: ['admin', 'staff', 'teacher'] },
      { name: t('applications'), href: '/applications', icon: FileText, roles: ['admin'] },
      { name: t('notices'), href: '/notices', icon: Bell, roles: ['admin', 'staff', 'teacher', 'student'] },
      { name: t('teachers'), href: '/teachers', icon: GraduationCap, roles: ['admin'] },
      { name: t('staff'), href: '/staff', icon: Users, roles: ['admin'] },
      { name: t('customers'), href: '/customers', icon: Users, roles: ['admin', 'staff'] },
      { name: t('batches'), href: '/batches', icon: UsersRound, roles: ['admin', 'staff', 'teacher'] },
      { name: t('services'), href: '/services', icon: ShoppingCart, roles: ['admin', 'staff'] },
      { name: t('transactions'), href: '/transactions', icon: CreditCard, roles: ['admin', 'staff'] },
      { name: t('mfsBusiness'), href: '/mfs', icon: Wallet, roles: ['admin', 'staff'] },
      { name: t('mfsAccounts'), href: '/mfs-accounts', icon: CreditCard, roles: ['admin'] },
      { name: t('reports'), href: '/reports', icon: BarChart3, roles: ['admin', 'staff'] },
      { name: t('PDF download'), href: '/pdf-download', icon: File, roles: ['admin', 'staff'] },
      { name: 'Typing Test', href: '/typing_test.html', icon: Keyboard, roles: ['teacher', 'student'], external: true },
    ];

    return [...baseNavigation, ...managementNavigation.filter(item =>
      item.roles.includes(user?.role)
    )];
  };

  const navigation = getNavigation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const NavLink = ({ item, onClick }) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.href;
    
    if (item.external) {
      return (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 px-3 py-2.5 text-xl font-medium rounded-xl transition-all duration-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
          onClick={onClick}
        >
          <div className="flex items-center  justify-center w-8 h-8 rounded-lg transition-all duration-200 bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600">
            <Icon className="h-4 w-4" />
          </div>
          <span className="flex-1 text-xl">{item.name}</span>
        </a>
      );
    }
    
    return (
      <Link
        to={item.href}
        className={`group flex items-center gap-3 px-3 py-2.5 text-[0.8125rem] font-medium rounded-xl transition-all duration-200 ${isActive
          ? 'text-indigo-700 font-semibold'
          : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
          }`}
        style={isActive ? { background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(139, 92, 246, 0.06))' } : {}}
        onClick={onClick}
      >
        <div className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 ${isActive
          ? 'bg-indigo-100 text-indigo-600'
          : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600'
          }`}>
          <Icon className="h-4 w-4" />
        </div>
        <span className="flex-1 text-[18px]">{item.name}</span>
        {isActive && (
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
        )}
      </Link>
    );
  };

  const SidebarContent = ({ onLinkClick }) => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-slate-100">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)' }}>
          <span className="text-white font-extrabold text-sm">K</span>
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-sm font-bold text-slate-900 truncate">{t('companyShort')}</h1>
          <p className="text-[0.6875rem] text-slate-400 truncate">{t('digitalPostOffice')}</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-hidden">
        <nav className="h-full px-3 py-4 overflow-y-auto">
          <p className="px-3 mb-2 text-[0.6875rem] font-semibold text-slate-400 uppercase tracking-wider">{t('menu')}</p>
          <div className="space-y-0.5">
            {navigation.map((item) => (
              <NavLink key={item.name} item={item} onClick={onLinkClick} />
            ))}
          </div>
        </nav>
      </div>

      {/* User section */}
      <div className="px-3 py-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-bold" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">{user?.name}</p>
            <p className="text-[0.6875rem] text-slate-400 capitalize">{user?.role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
            title={t('logout')}
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #f8fafc 50%, #f0fdf4 100%)' }}>
      {/* Mobile sidebar overlay */}
      <div className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
        <div className={`fixed inset-y-0 left-0 flex w-72 flex-col bg-white shadow-2xl transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="absolute top-4 right-4">
            <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all duration-200">
              <X className="h-5 w-5" />
            </button>
          </div>
          <SidebarContent onLinkClick={() => setSidebarOpen(false)} />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow overflow-hidden bg-white border-r border-slate-100" style={{ boxShadow: '4px 0 20px rgba(0, 0, 0, 0.03)' }}>
          <SidebarContent />
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-3 px-4 sm:px-6 lg:px-8" style={{ background: 'rgba(248, 250, 252, 0.8)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(226, 232, 240, 0.5)' }}>
          <button
            type="button"
            className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all duration-200 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex flex-1 gap-x-2 self-stretch">
            <div className="flex flex-1" />
            <div className="flex items-center gap-x-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-50/80 text-xs">
                <Sparkles className="h-3 w-3 text-indigo-500" />
                <span className="font-semibold text-indigo-600">{user?.name}</span>
                <span className="text-indigo-400 capitalize">• {user?.role}</span>
              </div>
              <a
                href="/pdf-download"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 text-xl  text-black-500 hover:text-blue-1000 hover:bg-blue-900 hover:text-white rounded-xl transition-all duration-200"
              >
                
                <File className="h-6 w-6" />
                <span className="font-medium">PDF Download</span>
              </a>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 text-sm text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline font-medium">{t('logout')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-6 sm:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;