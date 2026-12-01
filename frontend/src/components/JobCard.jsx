import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  MapPin,
  Briefcase,
  GraduationCap,
  Banknote,
  CheckCircle2,
  FileCheck,
  MessageCircle,
  ExternalLink,
  Clock,
  Sparkles
} from 'lucide-react';
import ApplyModal from './ApplyModal';

const JobCard = ({ job, onApplySuccess }) => {
  const { t, i18n } = useTranslation();
  const [showApplyModal, setShowApplyModal] = useState(false);
  const isUrdu = i18n.language === 'ur';

  // Format Pakistani Rupee salary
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

  const getEducationBadgeColor = (edu) => {
    if (edu === 'No Formal Education Required') return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    if (edu === 'Matric' || edu === 'Middle' || edu === 'Primary') return 'bg-blue-50 text-blue-800 border-blue-200';
    if (edu === 'Diploma' || edu === 'Intermediate') return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    return 'bg-purple-50 text-purple-800 border-purple-200';
  };

  const displayTitle = isUrdu && job.titleUrdu ? job.titleUrdu : job.title;
  const displayCategory = isUrdu && job.categoryUrdu ? job.categoryUrdu : job.category;

  const cleanWhatsApp = (job.whatsappContact || '').replace(/[\s-+]/g, '');
  const whatsAppUrl = cleanWhatsApp ? `https://wa.me/${cleanWhatsApp.startsWith('0') ? '92' + cleanWhatsApp.slice(1) : cleanWhatsApp}?text=${encodeURIComponent(`Salam, I saw your job advertisement for "${job.title}" on CareerConnect and want to apply.`)}` : '';

  return (
    <>
      <div className={`bg-white rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 p-5 sm:p-6 flex flex-col justify-between ${
        job.isFeatured ? 'border-emerald-300 ring-1 ring-emerald-300/40 shadow-sm' : 'border-slate-200'
      }`}>
        
        {/* Top Badges & Meta */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {job.isFeatured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  {t('jobCard.featured')}
                </span>
              )}
              {job.noCvRequired && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#128C56]">
                  <FileCheck className="w-3 h-3" />
                  {t('jobCard.noCv')}
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                {job.jobType}
              </span>
            </div>

            {job.isVerifiedEmployer && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#128C56] bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t('jobCard.verified')}
              </span>
            )}
          </div>

          {/* Job Title & Company */}
          <Link to={`/jobs/${job._id}`} className="group block">
            <h3 className="text-lg sm:text-xl font-bold text-[#0B2341] group-hover:text-[#128C56] transition-colors leading-snug">
              {displayTitle}
            </h3>
            <p className="text-sm font-semibold text-slate-600 mt-1">
              {job.company}
            </p>
          </Link>

          {/* Job Key Details Pill Grid */}
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-xl">
              <MapPin className="w-4 h-4 text-[#128C56] shrink-0" />
              <span className="truncate">{job.city}, {job.province}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-xl">
              <Banknote className="w-4 h-4 text-amber-600 shrink-0" />
              <span className="truncate font-bold text-slate-800">{formatSalary()}</span>
            </div>

            <div className="flex items-center gap-1.5 p-2 rounded-xl border col-span-2 sm:col-span-1" style={{ borderColor: 'transparent' }}>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold truncate ${getEducationBadgeColor(job.educationLevel)}`}>
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span className="truncate">{job.educationLevel}</span>
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-xl col-span-2 sm:col-span-1">
              <Clock className="w-4 h-4 text-slate-500 shrink-0" />
              <span className="truncate">{job.experience}</span>
            </div>
          </div>

          {/* Short description preview */}
          <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 mt-3 leading-relaxed">
            {isUrdu && job.descriptionUrdu ? job.descriptionUrdu : job.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <Link
            to={`/jobs/${job._id}`}
            className="px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#0B2341] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            {t('jobCard.viewDetails')}
          </Link>

          <div className="flex items-center gap-1.5">
            {cleanWhatsApp && (
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors"
                title={t('jobCard.whatsapp')}
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            )}

            <button
              onClick={() => setShowApplyModal(true)}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#128C56] hover:bg-[#0f7648] rounded-xl shadow-sm transition-all hover:shadow active:scale-95"
            >
              {t('jobCard.applyNow')}
            </button>
          </div>
        </div>
      </div>

      {showApplyModal && (
        <ApplyModal
          job={job}
          onClose={() => setShowApplyModal(false)}
          onSuccess={() => {
            setShowApplyModal(false);
            if (onApplySuccess) onApplySuccess();
          }}
        />
      )}
    </>
  );
};

export default JobCard;
