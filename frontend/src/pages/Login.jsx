import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { t } from '../utils/translations';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        toast.success(t('loginSuccessful'));
      } else {
        toast.error(result.error || t('loginFailed'));
      }
    } catch (error) {
      toast.error(t('errorDuringLogin'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 40%, #312e81 70%, #1e40af 100%)' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #818cf8, transparent)' }}></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-15" style={{ background: 'radial-gradient(circle, #34d399, transparent)' }}></div>
        <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }}></div>
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-4 sm:px-6">
        {/* Logo & Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)' }}>
            <Lock className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{t('welcomeBack')}</h1>
          <p className="text-indigo-200/70 mt-2 text-base">{t('signInTo')}</p>
        </div>

        {/* Login Card */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3), 0 0 60px rgba(99, 102, 241, 0.1)' }}>
            <form className="p-6 sm:p-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
                  {t('emailAddress')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-4.5 w-4.5 text-slate-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full pl-11 pr-4 py-3.5 border-[1.5px] border-slate-200 rounded-xl bg-white/80 text-slate-800 placeholder-slate-400 transition-all duration-300 focus:border-indigo-400 focus:ring-[3px] focus:ring-indigo-500/10 focus:outline-none hover:border-slate-300 text-[0.9375rem]"
                    placeholder={t('enterYourEmail')}
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
                  {t('password')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4.5 w-4.5 text-slate-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    className="w-full pl-11 pr-12 py-3.5 border-[1.5px] border-slate-200 rounded-xl bg-white/80 text-slate-800 placeholder-slate-400 transition-all duration-300 focus:border-indigo-400 focus:ring-[3px] focus:ring-indigo-500/10 focus:outline-none hover:border-slate-300 text-[0.9375rem]"
                    placeholder={t('enterYourPassword')}
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-bold text-[0.9375rem] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:translate-y-[-1px]"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 16px rgba(99, 102, 241, 0.35)' }}
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
                ) : (
                  <>
                    {t('signIn')}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200/80"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-3 text-slate-400 font-medium uppercase tracking-wider">{t('demoAccess')}</span>
                </div>
              </div>

              {/* Demo credentials */}
              <div className="rounded-xl border-[1.5px] border-dashed border-indigo-200 bg-indigo-50/50 p-4">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="h-4 w-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-indigo-700 mb-1">{t('demoCredentials')}</p>
                    <p className="text-indigo-500 text-xs font-mono">
                      admin@kdpo.com / password123
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Footer links */}
        <div className="text-center mt-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <p className="text-indigo-200/60 text-sm">
            {t('wantToRegister')}{' '}
            <Link to="/register" className="text-indigo-300 hover:text-white transition-colors font-semibold">
              {t('applyNow')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;