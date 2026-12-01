import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  MapPin,
  Briefcase,
  GraduationCap,
  Banknote,
  CheckCircle2,
  FileCheck,
  MessageCircle,
  Phone,
  ArrowLeft,
  ShieldAlert,
  Clock,
  Sparkles,
  Share2,
  Building2,
  AlertCircle
} from 'lucide-react';
import ApplyModal from '../components/ApplyModal';
import ReportModal from '../components/ReportModal';
import { apiUrl } from '../utils/api';

const JobDetail = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(apiUrl(`/api/jobs/${id}`));
        const data = await res.json();
        if (data.success) {
          setJob(data.job);
        }
      } catch (err) {
        console.error('Failed to load job details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="w-12 h-12 border-4 border-[#128C56] border-t-transparent rounded-full animate-spin mx-auto"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-800">
          {isUrdu ? 'ملازمت کا اشتہار نہیں ملا' : 'Job Vacancy Not Found'}
        </h2>
        <Link to="/jobs" className="inline-block px-5 py-2.5 bg-[#128C56] text-white rounded-xl font-bold text-sm">
          {t('jobDetail.back')}
        </Link>
      </div>
    );
  }

  const cleanWhatsApp = (job.whatsappContact || '').replace(/[\s-+]/g, '');
  const whatsAppUrl = cleanWhatsApp ? `https://wa.me/${cleanWhatsApp.startsWith('0') ? '92' + cleanWhatsApp.slice(1) : cleanWhatsApp}?text=${encodeURIComponent(`Salam, I am interested in your job posting for "${job.title}" on CareerConnect.`)}` : '';

  const displayTitle = isUrdu && job.titleUrdu ? job.titleUrdu : job.title;
  const displayDesc = isUrdu && job.descriptionUrdu ? job.descriptionUrdu : job.description;

  const formatSalary = () => {
    if (job.isSalaryNegotiable && (!job.salaryMin || job.salaryMin === 0)) {
      return t('jobCard.negotiable');
    }
    const period = job.salaryPeriod === 'day' ? t('jobCard.perDay') : t('jobCard.perMonth');
    if (job.salaryMin && job.salaryMax) {
      return `Rs ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()} ${period}`;
    }
    if (job.salaryMin) {
      return `Rs ${job.salaryMin.toLocaleString()}+ ${period}`;
    }
    return t('jobCard.negotiable');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back button */}
      <Link
        to="/jobs"
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#128C56] transition-colors"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        <span>{t('jobDetail.back')}</span>
      </Link>

      {/* Main Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {job.noCvRequired && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-[#128C56]">
                <FileCheck className="w-3.5 h-3.5" />
                {t('jobCard.noCv')}
              </span>
            )}
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
              {job.jobType}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
              {job.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors text-xs flex items-center gap-1.5"
              title="Share Job Link"
            >
              <Share2 className="w-4 h-4" />
              <span>{copied ? (isUrdu ? 'لنک کاپی ہو گیا!' : 'Copied!') : (isUrdu ? 'شیئر کریں' : 'Share')}</span>
            </button>
            <button
              onClick={() => setShowReportModal(true)}
              className="p-2 text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors text-xs flex items-center gap-1.5"
              title={t('jobDetail.reportJob')}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>{t('jobDetail.reportJob')}</span>
            </button>
          </div>
        </div>

        {/* Title and Employer Name */}
        <div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0B2341] tracking-tight">
            {displayTitle}
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-base sm:text-lg font-bold text-slate-700">
              {job.company}
            </span>
            {job.isVerifiedEmployer && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#128C56] bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t('jobCard.verified')}
              </span>
            )}
          </div>
        </div>

        {/* Key Specification Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-100">
          <div>
            <span className="text-xs font-semibold text-slate-500 block mb-0.5">
              {t('jobDetail.salary')}
            </span>
            <span className="text-sm sm:text-base font-bold text-slate-900">
              {formatSalary()}
            </span>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-500 block mb-0.5">
              {t('jobDetail.education')}
            </span>
            <span className="text-sm sm:text-base font-bold text-[#128C56]">
              {job.educationLevel}
            </span>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-500 block mb-0.5">
              {t('jobDetail.location')}
            </span>
            <span className="text-sm sm:text-base font-bold text-slate-900">
              {job.city}, {job.province}
            </span>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-500 block mb-0.5">
              {t('jobDetail.experience')}
            </span>
            <span className="text-sm sm:text-base font-bold text-slate-900">
              {job.experience}
            </span>
          </div>
        </div>

        {/* Action Call to Action */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowApplyModal(true)}
            className="flex-1 sm:flex-initial px-8 py-3.5 bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-sm sm:text-base rounded-2xl shadow-md transition-all hover:shadow-lg active:scale-95"
          >
            {t('jobDetail.applyButton')}
          </button>

          {cleanWhatsApp && (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base rounded-2xl shadow-md transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t('jobDetail.whatsappDirect')}</span>
            </a>
          )}

          {job.phoneContact && (
            <a
              href={`tel:${job.phoneContact}`}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm sm:text-base rounded-2xl transition-all"
            >
              <Phone className="w-4 h-4 text-[#128C56]" />
              <span>{job.phoneContact}</span>
            </a>
          )}
        </div>
      </div>

      {/* Description & Requirements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Description & Skills */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-bold text-[#0B2341]">
              {t('jobDetail.description')}
            </h2>
            <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {displayDesc}
            </div>

            {/* Key requirements list */}
            {job.requirements && job.requirements.length > 0 && (
              <div>
                <h3 className="text-base font-bold text-[#0B2341] mb-3">
                  {t('jobDetail.requirements')}
                </h3>
                <ul className="space-y-2">
                  {job.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#128C56] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Required Skills tags */}
            {job.skills && job.skills.length > 0 && (
              <div>
                <h3 className="text-base font-bold text-[#0B2341] mb-2.5">
                  {t('jobDetail.skills')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-800 rounded-xl text-xs font-semibold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Simple Application Instructions & Safety Advice */}
        <div className="space-y-6">
          
          {/* Easy Instructions for Workers in Urdu and English */}
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#128C56] font-bold text-base">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span>{isUrdu ? 'درخواست دینے کا آسان طریقہ' : 'Easy Application Steps'}</span>
            </div>
            <ol className="space-y-3 text-xs sm:text-sm text-slate-700 list-decimal list-inside leading-relaxed">
              <li>
                {isUrdu ? 'اوپر دیے گئے بٹن "درخواست دیں" پر کلک کریں۔' : 'Click the green "Apply for this Position" button above.'}
              </li>
              <li>
                {isUrdu ? 'اپنا نام، موبائل نمبر اور شہر درج کریں۔' : 'Provide your name, phone number, and city.'}
              </li>
              <li>
                {isUrdu ? 'سی وی کی کوئی مجبوری نہیں، بغیر سی وی کے بھی جمع کرائیں۔' : 'No CV required. You can apply directly with your contact number.'}
              </li>
              <li>
                {isUrdu ? 'مالک خود آپ کے فون پر کال کرے گا یا واٹس ایپ پر پیغام بھیجے گا۔' : 'The employer will review and directly contact you on your phone.'}
              </li>
            </ol>
          </div>

          {/* Scam Protection Alert Box */}
          <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
              <span>{isUrdu ? 'اہم تنبیہ: جعلی نوکریوں سے ہوشیار' : 'Security Notice for Applicants'}</span>
            </div>
            <p className="text-xs text-amber-900 leading-relaxed">
              {isUrdu
                ? 'کیریئر کنیکٹ پر کسی بھی نوکری کے لیے کوئی رجسٹریشن فیس یا پیشگی رقم طلب نہیں کی جاتی۔ اگر کوئی آپ سے پیسے مانگے تو فوری نیچے شکایت درج کریں۔'
                : 'Never send money or pay upfront registration or interview fees to any company. Legitimate employers never ask candidates for cash.'}
            </p>
            <button
              onClick={() => setShowReportModal(true)}
              className="text-xs font-bold text-amber-800 underline hover:text-amber-950"
            >
              {isUrdu ? 'مشکوک اشتہار کی شکایت کریں' : 'Report this job if suspicious'}
            </button>
          </div>
        </div>
      </div>

      {showApplyModal && (
        <ApplyModal
          job={job}
          onClose={() => setShowApplyModal(false)}
        />
      )}

      {showReportModal && (
        <ReportModal
          job={job}
          onClose={() => setShowReportModal(false)}
        />
      )}
    </div>
  );
};

export default JobDetail;
