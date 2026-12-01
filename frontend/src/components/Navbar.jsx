import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import {
  Briefcase,
  Globe,
  User,
  PlusCircle,
  Menu,
  X,
  LogOut,
  ShieldCheck,
  Building2,
  FileText
} from 'lucide-react';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { user, logout, isAuthenticated, isAdmin, isEmployer } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentLang = i18n.language || 'en';

  const toggleLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Platform Name */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <img
              src="/logo.png"
              alt="CareerConnect Logo"
              className="h-14 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:flex flex-col">
              <span className="text-xl font-extrabold text-[#0B2341] tracking-tight flex items-center gap-1.5">
                Career<span className="text-[#128C56]">Connect</span>
              </span>
              <span className="text-xs font-semibold text-[#128C56] font-urdu tracking-wider">
                ہر کسی کے لیے روزگار
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link
              to="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive('/') ? 'text-[#128C56] bg-emerald-50' : 'text-slate-700 hover:text-[#128C56] hover:bg-slate-50'
              }`}
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/jobs"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive('/jobs') ? 'text-[#128C56] bg-emerald-50' : 'text-slate-700 hover:text-[#128C56] hover:bg-slate-50'
              }`}
            >
              {t('nav.findJobs')}
            </Link>
            <Link
              to="/categories"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive('/categories') ? 'text-[#128C56] bg-emerald-50' : 'text-slate-700 hover:text-[#128C56] hover:bg-slate-50'
              }`}
            >
              {t('nav.categories')}
            </Link>
            <Link
              to="/how-it-works"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive('/how-it-works') ? 'text-[#128C56] bg-emerald-50' : 'text-slate-700 hover:text-[#128C56] hover:bg-slate-50'
              }`}
            >
              {t('nav.howItWorks')}
            </Link>

            {/* Role specific quick links */}
            {isAuthenticated && (
              <>
                {isEmployer && (
                  <Link
                    to="/employer/dashboard"
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                      isActive('/employer/dashboard') ? 'text-[#128C56] bg-emerald-50' : 'text-slate-700 hover:text-[#128C56] hover:bg-slate-50'
                    }`}
                  >
                    <Building2 className="w-4 h-4 text-[#128C56]" />
                    {t('nav.employerPortal')}
                  </Link>
                )}
                {!isEmployer && !isAdmin && (
                  <Link
                    to="/seeker/dashboard"
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                      isActive('/seeker/dashboard') ? 'text-[#128C56] bg-emerald-50' : 'text-slate-700 hover:text-[#128C56] hover:bg-slate-50'
                    }`}
                  >
                    <FileText className="w-4 h-4 text-[#128C56]" />
                    {t('nav.myApplications')}
                  </Link>
                )}
                {isAdmin && (
                  <Link
                    to="/admin/dashboard"
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                      isActive('/admin/dashboard') ? 'text-amber-700 bg-amber-50' : 'text-slate-700 hover:text-amber-700 hover:bg-slate-50'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-amber-600" />
                    {t('nav.admin')}
                  </Link>
                )}
              </>
            )}
          </nav>

          {/* Right Action Section: Language Toggle & User Auth */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Language Switcher Pill Button */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => toggleLanguage('en')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  currentLang === 'en'
                    ? 'bg-white text-[#0B2341] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Switch to English"
              >
                English
              </button>
              <button
                onClick={() => toggleLanguage('ur')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg font-urdu transition-all ${
                  currentLang === 'ur'
                    ? 'bg-[#128C56] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="اردو زبان میں تبدیل کریں"
              >
                اردو
              </button>
            </div>

            {/* Post Job Button */}
            <Link
              to="/post-job"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white bg-[#128C56] hover:bg-[#0f7648] shadow-sm transition-all hover:shadow hover:-translate-y-0.5 active:translate-y-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('nav.postJob')}</span>
            </Link>

            {/* Auth Actions */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-2">
                <Link
                  to={isAdmin ? '/admin/dashboard' : isEmployer ? '/employer/dashboard' : '/seeker/dashboard'}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#128C56] font-bold flex items-center justify-center text-xs">
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="max-w-[120px] truncate">{user?.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-500 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                  title={t('nav.logout')}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-bold text-slate-700 hover:text-[#128C56] transition-colors"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl text-sm font-bold text-[#0B2341] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all"
                >
                  {t('nav.register')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Quick Lang Switch on Mobile */}
            <button
              onClick={() => toggleLanguage(currentLang === 'en' ? 'ur' : 'en')}
              className="px-2.5 py-1 text-xs font-bold rounded-lg border border-slate-300 bg-slate-50 text-slate-800"
            >
              {currentLang === 'en' ? 'اردو' : 'English'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Language / زبان</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleLanguage('en')}
                className={`px-3 py-1 rounded text-xs font-bold ${currentLang === 'en' ? 'bg-[#0B2341] text-white' : 'bg-slate-100 text-slate-700'}`}
              >
                English
              </button>
              <button
                onClick={() => toggleLanguage('ur')}
                className={`px-3 py-1 rounded text-xs font-bold font-urdu ${currentLang === 'ur' ? 'bg-[#128C56] text-white' : 'bg-slate-100 text-slate-700'}`}
              >
                اردو
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-50"
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/jobs"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-50"
            >
              {t('nav.findJobs')}
            </Link>
            <Link
              to="/categories"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-50"
            >
              {t('nav.categories')}
            </Link>
            <Link
              to="/how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-50"
            >
              {t('nav.howItWorks')}
            </Link>

            {isAuthenticated && (
              <>
                {isEmployer && (
                  <Link
                    to="/employer/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-base font-semibold text-[#128C56] hover:bg-emerald-50 flex items-center gap-2"
                  >
                    <Building2 className="w-5 h-5" />
                    {t('nav.employerPortal')}
                  </Link>
                )}
                {!isEmployer && !isAdmin && (
                  <Link
                    to="/seeker/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-base font-semibold text-[#128C56] hover:bg-emerald-50 flex items-center gap-2"
                  >
                    <FileText className="w-5 h-5" />
                    {t('nav.myApplications')}
                  </Link>
                )}
                {isAdmin && (
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-base font-semibold text-amber-700 hover:bg-amber-50 flex items-center gap-2"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    {t('nav.admin')}
                  </Link>
                )}
              </>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to="/post-job"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-white bg-[#128C56]"
            >
              <PlusCircle className="w-5 h-5" />
              <span>{t('nav.postJob')}</span>
            </Link>

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-rose-600 bg-rose-50"
              >
                <LogOut className="w-5 h-5" />
                <span>{t('nav.logout')} ({user?.name})</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl font-bold text-slate-800 bg-slate-100 text-center"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl font-bold text-white bg-[#0B2341] text-center"
                >
                  {t('nav.register')}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
