import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import {
  ShieldCheck,
  Users,
  Briefcase,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Trash2,
  BadgeCheck,
  ShieldAlert
} from 'lucide-react';

const AdminDashboard = () => {
  const { t, i18n } = useTranslation();
  const { token, user } = useAuth();
  const isUrdu = i18n.language === 'ur';

  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, reportsRes] = await Promise.all([
        fetch(apiUrl('/api/admin/stats'), { headers: { Authorization: `Bearer ${token}` } }),
        fetch(apiUrl('/api/admin/users'), { headers: { Authorization: `Bearer ${token}` } }),
        fetch(apiUrl('/api/admin/reports'), { headers: { Authorization: `Bearer ${token}` } })
      ]);

      const [statsData, usersData, reportsData] = await Promise.all([
        statsRes.json(),
        usersRes.json(),
        reportsRes.json()
      ]);

      if (statsData.success) setStats(statsData.stats);
      if (usersData.success) setUsers(usersData.users);
      if (reportsData.success) setReports(reportsData.reports);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchAdminData();
    }
  }, [token]);

  const handleToggleVerify = async (userId) => {
    try {
      const res = await fetch(apiUrl(`/api/admin/users/${userId}/verify`), {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setUsers(prev => prev.map(u => u._id === userId ? { ...u, isVerified: data.user.isVerified } : u));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await fetch(apiUrl(`/api/admin/users/${userId}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setUsers(prev => prev.filter(u => u._id !== userId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleResolveReport = async (reportId, action) => {
    try {
      const res = await fetch(apiUrl(`/api/admin/reports/${reportId}`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'resolved', action })
      });
      const data = await res.json();
      if (data.success) {
        setReports(prev => prev.map(r => r._id === reportId ? { ...r, status: 'resolved' } : r));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="bg-amber-950 text-white p-6 sm:p-8 rounded-3xl flex items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-800/80 rounded-full text-xs font-bold text-amber-200 mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Admin Control Panel</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            {t('dashboard.adminTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-amber-200 mt-1">
            {t('dashboard.adminSubtitle')}
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-2xl font-black text-[#0B2341]">{stats.totalUsers}</p>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">Total Registered Users</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-2xl font-black text-[#128C56]">{stats.totalJobSeekers}</p>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">Job Seekers</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-2xl font-black text-blue-700">{stats.totalEmployers}</p>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">Employers</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-rose-200 shadow-sm bg-rose-50/40">
            <p className="text-2xl font-black text-rose-600">{stats.pendingReports}</p>
            <p className="text-xs font-semibold text-rose-800 mt-0.5">Reported Jobs</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors ${
            activeTab === 'overview' ? 'border-amber-600 text-amber-800' : 'border-transparent text-slate-500'
          }`}
        >
          User & Employer Management ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('reports')}
          className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors ${
            activeTab === 'reports' ? 'border-amber-600 text-amber-800' : 'border-transparent text-slate-500'
          }`}
        >
          Reported Jobs & Anti-Fraud ({reports.length})
        </button>
      </div>

      {/* TAB 1: USER MANAGEMENT */}
      {activeTab === 'overview' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left rtl:text-right text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase">
                <tr>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">City / Education</th>
                  <th className="px-6 py-4">Verification</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {users.map(u => (
                  <tr key={u._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-bold text-slate-900 block">{u.name}</span>
                      {u.companyName && (
                        <span className="text-[11px] text-slate-500">{u.companyName}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-700">{u.phone}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-md font-bold uppercase text-[10px] ${
                        u.role === 'admin' ? 'bg-amber-100 text-amber-800' : u.role === 'employer' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {u.city} • {u.educationLevel}
                    </td>
                    <td className="px-6 py-4">
                      {u.role === 'employer' ? (
                        <button
                          onClick={() => handleToggleVerify(u._id)}
                          className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                            u.isVerified
                              ? 'bg-emerald-100 text-[#128C56] hover:bg-emerald-200'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          {u.isVerified ? 'Verified Badge ✓' : 'Unverified'}
                        </button>
                      ) : (
                        <span className="text-slate-400">N/A</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => handleDeleteUser(u._id)}
                          className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg"
                          title="Remove User"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: REPORTS & FRAUD MODERATION */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          {reports.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-2">
              <CheckCircle className="w-12 h-12 text-[#128C56] mx-auto" />
              <h3 className="text-lg font-bold text-slate-800">Clean Slate!</h3>
              <p className="text-xs text-slate-500">No reported listings or safety complaints currently active.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {reports.map(rep => (
                <div
                  key={rep._id}
                  className="bg-white p-6 rounded-3xl border border-rose-200 shadow-sm space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                        {rep.reason}
                      </span>
                      <h3 className="text-base font-bold text-[#0B2341] mt-1">
                        Reported Job: {rep.jobTitle}
                      </h3>
                    </div>

                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      rep.status === 'resolved' ? 'bg-emerald-100 text-[#128C56]' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {rep.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl">
                    "{rep.details || 'Candidate reported suspicious behavior or upfront money request.'}"
                  </p>

                  <div className="text-[11px] text-slate-400">
                    Reported by: {rep.reportedBy} {rep.reporterPhone && `(${rep.reporterPhone})`}
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                    <button
                      onClick={() => handleResolveReport(rep._id, 'dismiss')}
                      className="px-3 py-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
                    >
                      Dismiss Report
                    </button>
                    <button
                      onClick={() => handleResolveReport(rep._id, 'delete_job')}
                      className="px-3 py-1.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl"
                    >
                      Delete Job & Protect Workers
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

export default AdminDashboard;
