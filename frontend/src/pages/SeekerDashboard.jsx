import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import {
  User,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  FileText,
  Clock,
  CheckCircle,
  ExternalLink,
  Edit3,
  Search
} from 'lucide-react';

const SeekerDashboard = () => {
  const { t, i18n } = useTranslation();
  const { user, token, updateUserProfile } = useAuth();
  const isUrdu = i18n.language === 'ur';

  const [activeTab, setActiveTab] = useState('applications');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit profile state
  const [name, setName] = useState(user?.name || '');
  const [city, setCity] = useState(user?.city || 'Islamabad');
  const [educationLevel, setEducationLevel] = useState(user?.educationLevel || 'No Formal Education');
  const [skills, setSkills] = useState(user?.skills ? user.skills.join(', ') : '');
  const [experienceYears, setExperienceYears] = useState(user?.experienceYears || 'Fresh / No Experience');
  const [bio, setBio] = useState(user?.bio || '');
  const [updating, setUpdating] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch(apiUrl('/api/applications/my'), {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (data.success) {
          setApplications(data.applications);
        }
      } catch (err) {
        console.error('Failed to load user applications', err);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchApplications();
    }
  }, [token]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setSaveSuccess(false);

    try {
      const res = await fetch(apiUrl('/api/auth/profile'), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name,
          city,
          educationLevel,
          skills: skills ? skills.split(',').map(s => s.trim()) : [],
          experienceYears,
          bio
        })
      });
      const data = await res.json();
      if (data.success) {
        updateUserProfile(data.user);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'applied':
        return <span className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs font-bold">{t('dashboard.status.applied')}</span>;
      case 'under_review':
        return <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">{t('dashboard.status.under_review')}</span>;
      case 'shortlisted':
        return <span className="px-3 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-full text-xs font-bold">{t('dashboard.status.shortlisted')}</span>;
      case 'interview':
        return <span className="px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full text-xs font-bold">{t('dashboard.status.interview')}</span>;
      case 'accepted':
        return <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded-full text-xs font-bold">{t('dashboard.status.accepted')}</span>;
      case 'rejected':
        return <span className="px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full text-xs font-bold">{t('dashboard.status.rejected')}</span>;
      default:
        return <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold">{status}</span>;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-[#128C56] font-black text-2xl flex items-center justify-center shadow-inner">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#0B2341]">
              {user?.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-1 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#128C56]" />
                {user?.phone}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#128C56]" />
                {user?.city}
              </span>
              <span className="flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-purple-600" />
                {user?.educationLevel}
              </span>
            </div>
          </div>
        </div>

        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all"
        >
          <Search className="w-4 h-4" />
          <span>{isUrdu ? 'نئی نوکریاں تلاش کریں' : 'Explore Open Jobs'}</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('applications')}
          className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors ${
            activeTab === 'applications'
              ? 'border-[#128C56] text-[#128C56]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          {isUrdu ? 'میری درخواستیں' : 'My Applications'} ({applications.length})
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors ${
            activeTab === 'profile'
              ? 'border-[#128C56] text-[#128C56]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          {isUrdu ? 'پروفائل میں ترمیم' : 'Edit Profile'}
        </button>
      </div>

      {/* Applications Tab */}
      {activeTab === 'applications' && (
        <div className="space-y-4">
          {loading ? (
            <div className="py-16 text-center">
              <div className="w-10 h-10 border-4 border-[#128C56] border-t-transparent rounded-full animate-spin mx-auto"></div>
            </div>
          ) : applications.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
              <FileText className="w-14 h-14 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-800">
                {isUrdu ? 'ابھی تک کوئی درخواست نہیں دی گئی' : 'No Applications Submitted Yet'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                {isUrdu
                  ? 'اپنی پسند کی نوکری تلاش کریں اور بغیر سی وی کے فوری اپلائی کریں۔'
                  : 'Start browsing jobs and apply directly with your phone number.'}
              </p>
              <Link
                to="/jobs"
                className="inline-block px-5 py-2.5 bg-[#128C56] text-white font-bold text-xs rounded-xl shadow-xs"
              >
                {t('nav.findJobs')}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {applications.map(app => (
                <div
                  key={app._id}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-slate-500">
                      {new Date(app.createdAt).toLocaleDateString()}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0B2341]">
                      {app.jobTitle}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-slate-600">
                      {app.company}
                    </p>
                    {app.message && (
                      <p className="text-xs text-slate-500 italic mt-1">
                        "{app.message}"
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    {getStatusBadge(app.status)}
                    <Link
                      to={`/jobs/${app.jobId}`}
                      className="p-2 text-slate-400 hover:text-[#128C56] rounded-lg hover:bg-slate-50"
                      title="View Job"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Edit Profile Tab */}
      {activeTab === 'profile' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm max-w-2xl">
          <h2 className="text-lg font-bold text-[#0B2341] mb-4">
            {isUrdu ? 'ذاتی معلومات اپ ڈیٹ کریں' : 'Update Personal Information'}
          </h2>

          {saveSuccess && (
            <div className="mb-4 p-3 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>{isUrdu ? 'پروفائل کامیابی سے محفوظ ہو گیا!' : 'Profile saved successfully!'}</span>
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('auth.fullName')}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('auth.city')}
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('auth.education')}
                </label>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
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
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isUrdu ? 'ہنر اور مہارتیں' : 'Skills & Talents'}
              </label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. Driver, Helper, Electrician"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isUrdu ? 'مختصر تعارف / تجربہ' : 'Brief Bio / Experience'}
              </label>
              <textarea
                rows="3"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Mention past jobs, driving license, or certifications..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={updating}
              className="px-6 py-2.5 bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-sm rounded-xl shadow-sm transition-all"
            >
              {updating ? (isUrdu ? 'محفوظ ہو رہا ہے...' : 'Saving...') : (isUrdu ? 'تبدیلیاں محفوظ کریں' : 'Save Changes')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default SeekerDashboard;
