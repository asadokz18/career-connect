import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { UserPlus, User, Building2, Phone, Lock, AlertCircle, CheckCircle } from 'lucide-react';

const Register = () => {
  const { t, i18n } = useTranslation();
  const { register } = useAuth();
  const navigate = useNavigate();
  const isUrdu = i18n.language === 'ur';

  const [role, setRole] = useState('jobseeker');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('Islamabad');
  const [educationLevel, setEducationLevel] = useState('No Formal Education');
  const [skills, setSkills] = useState('');
  const [preferredCategory, setPreferredCategory] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyDescription, setCompanyDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const citiesList = [
    'Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar',
    'Quetta', 'Faisalabad', 'Multan', 'Abbottabad', 'Swat', 'Kohat', 'Mardan', 'Orakzai'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !password.trim()) {
      setError(isUrdu ? 'نام، موبائل فون اور پاس ورڈ درج کرنا لازمی ہے۔' : 'Name, phone, and password are required.');
      return;
    }

    setLoading(true);

    const userData = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      password,
      role,
      city,
      educationLevel,
      skills: skills ? skills.split(',').map(s => s.trim()) : [],
      preferredCategory,
      companyName: role === 'employer' ? companyName : '',
      companyDescription: role === 'employer' ? companyDescription : ''
    };

    const res = await register(userData);
    setLoading(false);

    if (res.success) {
      if (role === 'employer') {
        navigate('/employer/dashboard');
      } else {
        navigate('/seeker/dashboard');
      }
    } else {
      setError(res.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-emerald-100 text-[#128C56] rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <UserPlus className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-[#0B2341]">
            {t('auth.registerTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            {t('auth.registerSubtitle')}
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2 text-center">
            {t('auth.iAm')}
          </label>
          <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => setRole('jobseeker')}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                role === 'jobseeker'
                  ? 'bg-white text-[#128C56] shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-4 h-4" />
              <span>{t('auth.roleJobSeeker')}</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('employer')}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                role === 'employer'
                  ? 'bg-white text-[#0B2341] shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>{t('auth.roleEmployer')}</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-2.5 text-xs text-rose-700 font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name & Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('auth.fullName')} *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isUrdu ? "اپنا نام درج کریں (Enter your name)" : "Enter your name"}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('auth.mobileNumber')} *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0333XXXXX"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Email & Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('auth.email')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="optional@example.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('auth.password')} *
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* City Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('auth.city')}
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              >
                {citiesList.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* If Job Seeker: Education Level */}
            {role === 'jobseeker' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('auth.education')}
                </label>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
                >
                  <option value="No Formal Education">{t('education.none')}</option>
                  <option value="Primary">{t('education.primary')}</option>
                  <option value="Middle">{t('education.middle')}</option>
                  <option value="Matric">{t('education.matric')}</option>
                  <option value="Intermediate">{t('education.intermediate')}</option>
                  <option value="Diploma">{t('education.diploma')}</option>
                  <option value="Bachelor's">{t('education.bachelors')}</option>
                  <option value="Master's">{t('education.masters')}</option>
                </select>
              </div>
            )}

            {/* If Employer: Company Name */}
            {role === 'employer' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('auth.companyName')} *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Al-Noor Logistics"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Job Seeker Skills & Category */}
          {role === 'jobseeker' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isUrdu ? 'آپ کا ہنر / کام' : 'Your Skills / Work'}
                </label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g. Driver, Helper, Electrician"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isUrdu ? 'پسندیدہ کام' : 'Preferred Category'}
                </label>
                <input
                  type="text"
                  value={preferredCategory}
                  onChange={(e) => setPreferredCategory(e.target.value)}
                  placeholder="e.g. Office Boy, Security Guard"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Employer Business Description */}
          {role === 'employer' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('auth.companyDesc')}
              </label>
              <textarea
                rows="2"
                value={companyDescription}
                onChange={(e) => setCompanyDescription(e.target.value)}
                placeholder="Brief description of your business or services..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              ></textarea>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? (isUrdu ? 'اکاؤنٹ بن رہا ہے...' : 'Creating Account...') : t('auth.registerBtn')}
          </button>
        </form>

        <div className="text-center pt-2 text-xs text-slate-600">
          <span>{t('auth.haveAccount')} </span>
          <Link to="/login" className="font-bold text-[#128C56] hover:underline">
            {t('auth.loginBtn')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
