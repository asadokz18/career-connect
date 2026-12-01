import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import { X, CheckCircle, Upload, AlertCircle, Phone, User, GraduationCap, MapPin, Briefcase } from 'lucide-react';
import confetti from 'canvas-confetti';

const ApplyModal = ({ job, onClose, onSuccess }) => {
  const { t, i18n } = useTranslation();
  const { user, isAuthenticated, token } = useAuth();
  const isUrdu = i18n.language === 'ur';

  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || 'Islamabad');
  const [educationLevel, setEducationLevel] = useState(user?.educationLevel || 'No Formal Education');
  const [experienceYears, setExperienceYears] = useState(user?.experienceYears || 'Fresh / No Experience');
  const [skills, setSkills] = useState(user?.skills ? user.skills.join(', ') : '');
  const [message, setMessage] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleFileUpload = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    setUploading(true);
    try {
      const res = await fetch(apiUrl('/api/upload'), {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        return data.fileUrl;
      }
    } catch (err) {
      console.error('File upload failed', err);
    } finally {
      setUploading(false);
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !phone.trim()) {
      setError(isUrdu ? 'براہ کرم اپنا نام اور موبائل نمبر درج کریں۔' : 'Please provide your full name and mobile number.');
      return;
    }

    if (!isAuthenticated) {
      setError(isUrdu ? 'درخواست دینے کے لیے پہلے لاگ ان کریں یا نیا اکاؤنٹ بنائیں۔' : 'Please login or register to submit your application.');
      return;
    }

    try {
      let resumeUrl = user?.resumeUrl || '';
      if (resumeFile) {
        resumeUrl = await handleFileUpload(resumeFile);
      }

      const res = await fetch(apiUrl('/api/applications'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          jobId: job._id,
          fullName,
          phone,
          city,
          educationLevel,
          experienceYears,
          skills: skills ? skills.split(',').map(s => s.trim()) : [],
          message,
          resumeUrl,
          appliedWithoutCv: !resumeUrl
        })
      });

      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
        setTimeout(() => {
          if (onSuccess) onSuccess();
        }, 2200);
      } else {
        setError(data.message || 'Submission failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-scaleUp">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 rtl:right-auto rtl:left-5 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-[#128C56] rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              {t('applyModal.successTitle')}
            </h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
              {t('applyModal.successMessage')}
            </p>
            <div className="p-3 bg-emerald-50 rounded-2xl text-xs text-[#128C56] font-semibold">
              {isUrdu ? 'آجر آپ سے جلد اس نمبر پر رابطہ کرے گا:' : 'Employer will contact you at:'} <span className="font-bold underline">{phone}</span>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold text-[#128C56] uppercase tracking-wider">
                {t('jobCard.applyNow')}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0B2341] mt-1">
                {job.title}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {job.company} • {job.city}
              </p>

              {/* No CV Banner */}
              {job.noCvRequired && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs font-bold text-[#128C56]">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>{t('applyModal.noCvBadge')}</span>
                </div>
              )}
            </div>

            {error && (
              <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs font-semibold text-rose-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('applyModal.fullName')} *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
                      placeholder={isUrdu ? "اپنا نام درج کریں (Enter your name)" : "Enter your name"}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('applyModal.phone')} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
                    placeholder="0333XXXXX"
                  />
                </div>
              </div>

              {/* City & Education */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('applyModal.city')}
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
                    placeholder="e.g. Rawalpindi / Lahore"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('applyModal.education')}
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

              {/* Skills */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('applyModal.skills')}
                </label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
                  placeholder="e.g. Driving, Helper, Computer basics, Cooking"
                />
              </div>

              {/* Note / Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('applyModal.note')}
                </label>
                <textarea
                  rows="2"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
                  placeholder={t('applyModal.notePlaceholder')}
                ></textarea>
              </div>

              {/* Optional CV Upload */}
              <div className="pt-1">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('applyModal.uploadCv')}
                </label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResumeFile(e.target.files[0])}
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  {isUrdu ? 'اگر سی وی نہیں ہے تو پریشان نہ ہوں، بغیر سی وی کے بھی درخواست قبول ہو جائے گی۔' : 'No CV? No problem! You can submit directly without a resume.'}
                </p>
              </div>

              {/* Buttons */}
              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  {t('applyModal.cancel')}
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-6 py-2.5 text-sm font-bold text-white bg-[#128C56] hover:bg-[#0f7648] rounded-xl shadow-md transition-all hover:shadow-lg disabled:opacity-50"
                >
                  {uploading ? t('applyModal.submitting') : t('applyModal.submit')}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplyModal;
