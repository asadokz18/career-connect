import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import {
  Building2,
  Users,
  Briefcase,
  PlusCircle,
  Phone,
  MessageCircle,
  FileCheck,
  CheckCircle,
  XCircle,
  Clock,
  Trash2,
  ExternalLink,
  ChevronDown
} from 'lucide-react';

const EmployerDashboard = () => {
  const { t, i18n } = useTranslation();
  const { user, token } = useAuth();
  const isUrdu = i18n.language === 'ur';

  const [activeTab, setActiveTab] = useState('applications');
  const [applications, setApplications] = useState([]);
  const [myJobs, setMyJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterJobId, setFilterJobId] = useState('All');

  const fetchEmployerData = async () => {
    try {
      setLoading(true);
      // Fetch employer applications
      const appRes = await fetch(apiUrl('/api/applications/employer'), {
        headers: { Authorization: `Bearer ${token}` }
      });
      const appData = await appRes.json();
      if (appData.success) {
        setApplications(appData.applications);
      }

      // Fetch all jobs by this employer
      const jobsRes = await fetch(apiUrl('/api/jobs'));
      const jobsData = await jobsRes.json();
      if (jobsData.success) {
        const filtered = jobsData.jobs.filter(j => String(j.employerId) === String(user?._id));
        setMyJobs(filtered);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchEmployerData();
    }
  }, [token]);

  const handleStatusChange = async (appId, newStatus) => {
    try {
      const res = await fetch(apiUrl(`/api/applications/${appId}/status`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setApplications(prev => prev.map(a => a._id === appId ? { ...a, status: newStatus } : a));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm(isUrdu ? 'کیا آپ واقعی اس ملازمت کے اشتہار کو حذف کرنا چاہتے ہیں؟' : 'Are you sure you want to delete this job vacancy?')) {
      return;
    }
    try {
      const res = await fetch(apiUrl(`/api/jobs/${jobId}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setMyJobs(prev => prev.filter(j => j._id !== jobId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredApplications = filterJobId === 'All'
    ? applications
    : applications.filter(a => String(a.jobId) === filterJobId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
              {user?.companyName || user?.name}
            </h1>
            {user?.isVerified && (
              <span className="text-xs font-bold text-[#128C56] bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {t('jobCard.verified')}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {t('dashboard.employerSubtitle')}
          </p>
        </div>

        <Link
          to="/post-job"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-sm rounded-2xl shadow-md transition-all active:scale-95"
        >
          <PlusCircle className="w-5 h-5" />
          <span>{t('dashboard.postNewJob')}</span>
        </Link>
      </div>

      {/* Stats Counter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-[#128C56] flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{applications.length}</p>
            <p className="text-xs font-semibold text-slate-500">{t('dashboard.receivedApplications')}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{myJobs.length}</p>
            <p className="text-xs font-semibold text-slate-500">{t('dashboard.activeJobs')}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{user?.city || 'Pakistan'}</p>
            <p className="text-xs font-semibold text-slate-500">{isUrdu ? 'آپ کا مرکز' : 'Primary Location'}</p>
          </div>
        </div>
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
          {isUrdu ? 'موصول ہونے والی درخواستیں' : 'Candidate Applications'} ({applications.length})
        </button>

        <button
          onClick={() => setActiveTab('jobs')}
          className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors ${
            activeTab === 'jobs'
              ? 'border-[#128C56] text-[#128C56]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          {isUrdu ? 'میرے پوسٹ کردہ اشتہارات' : 'My Posted Jobs'} ({myJobs.length})
        </button>
      </div>

      {/* APPLICATIONS TAB */}
      {activeTab === 'applications' && (
        <div className="space-y-4">
          {/* Job Filter Dropdown */}
          <div className="flex items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200">
            <span className="text-xs font-bold text-slate-700">
              {isUrdu ? 'ملازمت کے لحاظ سے فلٹر:' : 'Filter Candidates by Vacancy:'}
            </span>
            <select
              value={filterJobId}
              onChange={(e) => setFilterJobId(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none"
            >
              <option value="All">{isUrdu ? 'تمام نوکریاں' : 'All Posted Jobs'}</option>
              {myJobs.map(j => (
                <option key={j._id} value={j._id}>{j.title}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="py-16 text-center">
              <div className="w-10 h-10 border-4 border-[#128C56] border-t-transparent rounded-full animate-spin mx-auto"></div>
            </div>
          ) : filteredApplications.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
              <Users className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-800">
                {isUrdu ? 'کوئی درخواست موصول نہیں ہوئی' : 'No Applications Received Yet'}
              </h3>
              <p className="text-xs text-slate-500">
                {isUrdu ? 'جب امیدوار درخواست دیں گے تو ان کی معلومات یہاں نظر آئے گی۔' : 'When candidates apply, their full contacts will appear here.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredApplications.map(app => {
                const cleanPhone = (app.phone || '').replace(/[\s-+]/g, '');
                const whatsAppUrl = cleanPhone ? `https://wa.me/${cleanPhone.startsWith('0') ? '92' + cleanPhone.slice(1) : cleanPhone}?text=${encodeURIComponent(`Salam ${app.fullName}, regarding your job application for "${app.jobTitle}" on CareerConnect.`)}` : '';

                return (
                  <div
                    key={app._id}
                    className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                      <div>
                        <span className="text-xs font-bold text-[#128C56] bg-emerald-50 px-2 py-0.5 rounded-md">
                          {app.jobTitle}
                        </span>
                        <h3 className="text-lg font-bold text-[#0B2341] mt-1">
                          {app.fullName}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {app.city} • {app.educationLevel} • {app.experienceYears}
                        </p>
                      </div>

                      {/* Status Selector */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">
                          {isUrdu ? 'حیثیت:' : 'Status:'}
                        </span>
                        <select
                          value={app.status}
                          onChange={(e) => handleStatusChange(app._id, e.target.value)}
                          className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none"
                        >
                          <option value="applied">{t('dashboard.status.applied')}</option>
                          <option value="under_review">{t('dashboard.status.under_review')}</option>
                          <option value="shortlisted">{t('dashboard.status.shortlisted')}</option>
                          <option value="interview">{t('dashboard.status.interview')}</option>
                          <option value="accepted">{t('dashboard.status.accepted')}</option>
                          <option value="rejected">{t('dashboard.status.rejected')}</option>
                        </select>
                      </div>
                    </div>

                    {/* Candidate Details & Note */}
                    {app.message && (
                      <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 italic">
                        "{app.message}"
                      </div>
                    )}

                    {app.skills && app.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {app.skills.map((s, i) => (
                          <span key={i} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Direct Contact Actions */}
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${app.phone}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#128C56]" />
                          <span>{app.phone}</span>
                        </a>

                        {cleanPhone && (
                          <a
                            href={whatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>

                      {app.resumeUrl && (
                        <a
                          href={apiUrl(app.resumeUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-[#128C56] hover:underline"
                        >
                          {t('dashboard.viewCv')}
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* JOBS TAB */}
      {activeTab === 'jobs' && (
        <div className="space-y-4">
          {myJobs.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
              <Briefcase className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-800">
                {isUrdu ? 'آپ نے ابھی تک کوئی اشتہار پوسٹ نہیں کیا' : 'No Vacancies Posted Yet'}
              </h3>
              <Link
                to="/post-job"
                className="inline-block px-5 py-2.5 bg-[#128C56] text-white font-bold text-xs rounded-xl shadow-xs"
              >
                {t('dashboard.postNewJob')}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {myJobs.map(job => (
                <div
                  key={job._id}
                  className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-slate-500">
                      {job.city} • {job.jobType} • {job.educationLevel}
                    </span>
                    <h3 className="text-lg font-bold text-[#0B2341]">
                      {job.title}
                    </h3>
                    <p className="text-xs font-bold text-[#128C56]">
                      {job.category}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/jobs/${job._id}`}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
                    >
                      {t('jobCard.viewDetails')}
                    </Link>
                    <button
                      onClick={() => handleDeleteJob(job._id)}
                      className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl"
                      title="Delete Job"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EmployerDashboard;
