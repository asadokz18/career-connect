import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiUrl } from '../utils/api';
import { X, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';

const ReportModal = ({ job, onClose }) => {
  const { t, i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';

  const [reason, setReason] = useState('Asking for upfront money / Registration fee');
  const [details, setDetails] = useState('');
  const [reporterPhone, setReporterPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const reasonsList = [
    { key: 'Asking for upfront money / Registration fee', label: t('reportModal.reason1') },
    { key: 'Fake or misleading job details', label: t('reportModal.reason2') },
    { key: 'Inappropriate or offensive behavior', label: t('reportModal.reason3') },
    { key: 'Company does not exist', label: t('reportModal.reason4') },
    { key: 'Duplicate / Spam listing', label: t('reportModal.reason5') },
    { key: 'Other', label: t('reportModal.reason6') }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(apiUrl(`/api/jobs/${job._id}/report`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reason,
          details,
          reporterPhone
        })
      });

      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        setError(data.message || 'Report failed');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 rtl:right-auto rtl:left-5 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="py-6 text-center space-y-3">
            <div className="w-14 h-14 bg-emerald-100 text-[#128C56] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              {t('reportModal.success')}
            </h3>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-rose-600 mb-2">
              <ShieldAlert className="w-6 h-6" />
              <h2 className="text-xl font-bold text-slate-900">
                {t('reportModal.title')}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              {t('reportModal.subtitle')}
            </p>

            {error && (
              <div className="mb-3 p-3 bg-rose-50 text-rose-700 text-xs rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('reportModal.reason')}
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                >
                  {reasonsList.map(r => (
                    <option key={r.key} value={r.key}>{r.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('reportModal.details')}
                </label>
                <textarea
                  rows="3"
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  placeholder={t('reportModal.detailsPlaceholder')}
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('reportModal.phone')}
                </label>
                <input
                  type="tel"
                  value={reporterPhone}
                  onChange={(e) => setReporterPhone(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  placeholder="0333XXXXX"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  {t('applyModal.cancel')}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-md transition-all disabled:opacity-50"
                >
                  {loading ? t('reportModal.submitting') : t('reportModal.submit')}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportModal;
