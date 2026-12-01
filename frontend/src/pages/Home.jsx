import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Search,
  MapPin,
  GraduationCap,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  PhoneCall,
  Briefcase,
  Users,
  Building,
  Check,
  Clock,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import JobCard from '../components/JobCard';
import { apiUrl } from '../utils/api';

const Home = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isUrdu = i18n.language === 'ur';

  const [keyword, setKeyword] = useState('');
  const [city, setCity] = useState('');
  const [education, setEducation] = useState('');
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch(apiUrl('/api/jobs'));
        const data = await res.json();
        if (data.success) {
          setRecentJobs(data.jobs.slice(0, 6));
        }
      } catch (err) {
        console.error('Failed to load jobs', err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.append('search', keyword.trim());
    if (city && city !== 'All') params.append('city', city);
    if (education && education !== 'All') params.append('education', education);
    navigate(`/jobs?${params.toString()}`);
  };

  const citiesList = [
    'All', 'Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar',
    'Quetta', 'Faisalabad', 'Multan', 'Abbottabad', 'Swat', 'Kohat', 'Mardan', 'Orakzai'
  ];

  const educationList = [
    { value: 'All', labelEn: 'All Education Levels', labelUr: 'تمام تعلیمی درجات' },
    { value: 'No Formal Education Required', labelEn: 'No Degree / Formal Education', labelUr: 'بغیر رسمی تعلیم کے (ڈگری کی شرط نہیں)' },
    { value: 'Primary', labelEn: 'Primary Pass', labelUr: 'پرائمری پاس' },
    { value: 'Middle', labelEn: 'Middle Pass', labelUr: 'مڈل پاس' },
    { value: 'Matric', labelEn: 'Matric Pass', labelUr: 'میٹرک پاس' },
    { value: 'Intermediate', labelEn: 'Intermediate (FA/FSc)', labelUr: 'انٹرمیڈیٹ (ایف اے / ایف ایس سی)' },
    { value: 'Diploma', labelEn: 'Diploma Holder (DAE/Vocational)', labelUr: 'ڈپلومہ ہولڈر' },
    { value: "Bachelor's", labelEn: "Bachelor's Degree", labelUr: 'بیچلرز ڈگری' },
    { value: "Master's", labelEn: "Master's Degree", labelUr: 'ماسٹرز ڈگری' }
  ];

  return (
    <div className="space-y-16 sm:space-y-24">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-b from-emerald-50/70 via-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-4xl mx-auto space-y-5">
            {/* National Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-200 text-[#128C56] text-xs sm:text-sm font-bold shadow-sm">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>{t('hero.badge')}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0B2341] tracking-tight leading-tight">
              {t('hero.titlePrefix')}{' '}
              <span className="text-[#128C56] underline decoration-emerald-300 decoration-wavy decoration-2">
                {t('hero.titleHighlight')}
              </span>
            </h1>

            {/* Urdu Tagline Displayed Prominently */}
            <p className="text-xl sm:text-2xl font-bold text-[#128C56] font-urdu tracking-wide">
              ہر کسی کے لیے باوقار اور شفاف روزگار
            </p>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* QUICK SEARCH BAR */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-8 bg-white p-3 sm:p-4 rounded-3xl shadow-xl border border-slate-200/80 flex flex-col md:flex-row gap-3 items-stretch transition-all hover:shadow-2xl"
            >
              {/* Keyword input */}
              <div className="flex-1 flex items-center gap-3 px-4 py-2.5 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-[#128C56] focus-within:bg-white transition-all">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder={t('hero.searchPlaceholder')}
                  className="w-full bg-transparent text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none"
                />
              </div>

              {/* City Dropdown */}
              <div className="w-full md:w-48 flex items-center gap-2 px-3.5 py-2.5 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-[#128C56] focus-within:bg-white transition-all">
                <MapPin className="w-4 h-4 text-[#128C56] shrink-0" />
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none"
                >
                  <option value="">{t('hero.selectCity')}</option>
                  {citiesList.map(c => (
                    <option key={c} value={c}>{c === 'All' ? t('hero.selectCity') : c}</option>
                  ))}
                </select>
              </div>

              {/* Education Level Special Dropdown */}
              <div className="w-full md:w-56 flex items-center gap-2 px-3.5 py-2.5 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-[#128C56] focus-within:bg-white transition-all">
                <GraduationCap className="w-4 h-4 text-purple-600 shrink-0" />
                <select
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none"
                >
                  <option value="">{t('hero.selectEducation')}</option>
                  {educationList.map(edu => (
                    <option key={edu.value} value={edu.value}>
                      {isUrdu ? edu.labelUr : edu.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="px-8 py-3.5 rounded-2xl bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-sm shadow-md transition-all hover:shadow-lg active:scale-95 flex items-center justify-center gap-2 shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>{t('hero.searchButton')}</span>
              </button>
            </form>

            {/* Popular quick tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs pt-2 text-slate-500">
              <span className="font-semibold text-slate-700">{t('hero.popularSearches')}</span>
              {[
                { en: 'Driver', ur: 'ڈرائیور' },
                { en: 'Office Boy', ur: 'آفس بوائے' },
                { en: 'Data Entry', ur: 'ڈیٹا انٹری' },
                { en: 'Security Guard', ur: 'سیکیورٹی گارڈ' },
                { en: 'Cook', ur: 'باورچی' },
                { en: 'Electrician', ur: 'الیکٹریشن' },
                { en: 'Software Engineer', ur: 'سافٹ ویئر انجینئر' }
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setKeyword(item.en);
                    navigate(`/jobs?search=${encodeURIComponent(item.en)}`);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-emerald-300 hover:text-[#128C56] transition-colors font-medium shadow-xs"
                >
                  {isUrdu ? item.ur : item.en}
                </button>
              ))}
            </div>
          </div>

          {/* PLATFORM IMPACT COUNTERS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <p className="text-2xl sm:text-3xl font-black text-[#0B2341]">2,500+</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">{t('hero.statJobs')}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm text-center bg-emerald-50/30">
              <p className="text-2xl sm:text-3xl font-black text-[#128C56]">1,200+</p>
              <p className="text-xs sm:text-sm font-semibold text-emerald-800 mt-1">{t('hero.statNoDegree')}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <p className="text-2xl sm:text-3xl font-black text-[#0B2341]">40+</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">{t('hero.statCities')}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <p className="text-2xl sm:text-3xl font-black text-amber-600">8,900+</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">{t('hero.statHired')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIAL EDUCATION TIERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold text-[#128C56] uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {isUrdu ? 'تعلیم کی بنیاد پر مواقع' : 'Opportunities for Every Education Level'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B2341]">
            {t('categories.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t('categories.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* 1. Jobs Without Formal Education */}
          <div className="bg-gradient-to-b from-emerald-50/50 to-white p-6 rounded-3xl border border-emerald-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#128C56] flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform">
                🛠️
              </div>
              <h3 className="text-lg font-bold text-[#0B2341] group-hover:text-[#128C56] transition-colors">
                {t('categories.groupNoEdu')}
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {t('categories.groupNoEduDesc')}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['Driver', 'Office Boy', 'Cleaner', 'Cook', 'Guard', 'Rider', 'Helper', 'Labour'].map(role => (
                  <span key={role} className="text-[11px] font-medium bg-emerald-100/60 text-emerald-900 px-2 py-0.5 rounded-md">
                    {role}
                  </span>
                ))}
              </div>
            </div>
            <Link
              to="/jobs?categoryGroup=No+Education"
              className="mt-6 inline-flex items-center justify-between text-xs font-bold text-[#128C56] group-hover:underline pt-3 border-t border-emerald-100"
            >
              <span>{isUrdu ? 'تمام نوکریاں دیکھیں' : 'Explore All Jobs'}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          {/* 2. Matric & Middle Level Jobs */}
          <div className="bg-gradient-to-b from-blue-50/50 to-white p-6 rounded-3xl border border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform">
                📋
              </div>
              <h3 className="text-lg font-bold text-[#0B2341] group-hover:text-blue-700 transition-colors">
                {t('categories.groupMiddle')}
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {t('categories.groupMiddleDesc')}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['Data Entry', 'Receptionist', 'Salesman', 'Call Center', 'Office Assistant'].map(role => (
                  <span key={role} className="text-[11px] font-medium bg-blue-100/60 text-blue-900 px-2 py-0.5 rounded-md">
                    {role}
                  </span>
                ))}
              </div>
            </div>
            <Link
              to="/jobs?categoryGroup=Matric+%26+Middle"
              className="mt-6 inline-flex items-center justify-between text-xs font-bold text-blue-700 group-hover:underline pt-3 border-t border-blue-100"
            >
              <span>{isUrdu ? 'تمام نوکریاں دیکھیں' : 'Explore All Jobs'}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          {/* 3. Intermediate & Diploma Jobs */}
          <div className="bg-gradient-to-b from-indigo-50/50 to-white p-6 rounded-3xl border border-indigo-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform">
                ⚡
              </div>
              <h3 className="text-lg font-bold text-[#0B2341] group-hover:text-indigo-700 transition-colors">
                {t('categories.groupDiploma')}
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {t('categories.groupDiplomaDesc')}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['Electrician', 'Technician', 'Graphic Designer', 'IT Support', 'Web Dev'].map(role => (
                  <span key={role} className="text-[11px] font-medium bg-indigo-100/60 text-indigo-900 px-2 py-0.5 rounded-md">
                    {role}
                  </span>
                ))}
              </div>
            </div>
            <Link
              to="/jobs?categoryGroup=Intermediate+%26+Diploma"
              className="mt-6 inline-flex items-center justify-between text-xs font-bold text-indigo-700 group-hover:underline pt-3 border-t border-indigo-100"
            >
              <span>{isUrdu ? 'تمام نوکریاں دیکھیں' : 'Explore All Jobs'}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          {/* 4. Graduate & Professional Jobs */}
          <div className="bg-gradient-to-b from-purple-50/50 to-white p-6 rounded-3xl border border-purple-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform">
                🎓
              </div>
              <h3 className="text-lg font-bold text-[#0B2341] group-hover:text-purple-700 transition-colors">
                {t('categories.groupGraduate')}
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {t('categories.groupGraduateDesc')}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['Software Eng.', 'Accountant', 'Teacher', 'HR Officer', 'Project Manager'].map(role => (
                  <span key={role} className="text-[11px] font-medium bg-purple-100/60 text-purple-900 px-2 py-0.5 rounded-md">
                    {role}
                  </span>
                ))}
              </div>
            </div>
            <Link
              to="/jobs?categoryGroup=Graduate+%26+Professional"
              className="mt-6 inline-flex items-center justify-between text-xs font-bold text-purple-700 group-hover:underline pt-3 border-t border-purple-100"
            >
              <span>{isUrdu ? 'تمام نوکریاں دیکھیں' : 'Explore All Jobs'}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* RECENT JOBS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2341]">
              {isUrdu ? 'تازہ ترین نوکریاں' : 'Latest Verified Vacancies'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {isUrdu ? 'راولپنڈی، اسلام آباد، لاہور، کراچی اور پشاور سمیت تمام شہروں میں' : 'Across Islamabad, Rawalpindi, Lahore, Karachi, Peshawar & beyond'}
            </p>
          </div>

          <Link
            to="/jobs"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#128C56] hover:text-[#0f7648]"
          >
            <span>{isUrdu ? 'تمام نوکریاں دیکھیں' : 'Browse All Jobs'}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-[#128C56] border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentJobs.map(job => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* WHY CAREERCONNECT & URDU AUDIO/VISUAL GUIDANCE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0B2341] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
            <div className="space-y-4">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/30">
                {isUrdu ? 'کیریئر کنیکٹ کیوں؟' : 'Why CareerConnect?'}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {isUrdu ? 'تعلیم اور ڈگری کی رکاوٹیں ختم' : 'Removing Degree Barriers for Pakistani Workers'}
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                {isUrdu 
                  ? 'پاکستان میں لاکھوں باصلاحیت اور محنتی افراد محض ڈگری نہ ہونے کی وجہ سے روزگار سے محروم رہ جاتے ہیں۔ کیریئر کنیکٹ کا مقصد ہر محنتی انسان کو اس کی صلاحیت کے مطابق باعزت روزگار مہیا کرنا ہے۔' 
                  : 'Millions of honest, hardworking individuals in Pakistan are held back simply because they lack formal university degrees. CareerConnect levels the field so employers can hire based on skills, punctuality, and work ethic.'}
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  { en: '100% Free for Job Seekers - No CV Required', ur: 'تمام امیدواروں کے لیے مکمل مفت – بغیر سی وی کے درخواست' },
                  { en: 'Direct WhatsApp Contact with Employers', ur: 'آجروں کے ساتھ واٹس ایپ پر براہ راست فوری رابطہ' },
                  { en: 'Verified Employer Badges against Fraud', ur: 'جعلسازی کے خاتمے کے لیے تصدیق شدہ آجروں کے بیجز' },
                  { en: 'Full English & Urdu Bilingual Interface', ur: 'مکمل اردو اور انگلش دونوں زبانوں میں آسان استعمال' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-200">
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>{isUrdu ? item.ur : item.en}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action Card for Uneducated candidates */}
            <div className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 text-center space-y-4">
              <div className="w-16 h-16 bg-[#128C56] text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                <PhoneCall className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">
                {isUrdu ? 'کیا آپ کو فارم بھرنے میں مشکل ہے؟' : 'Need Help Applying?'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {isUrdu
                  ? 'پریشان نہ ہوں! آپ کو کسی لمبی چوڑی سی وی یا دستاویزات کی ضرورت نہیں۔ صرف اپنا موبائل نمبر درج کریں اور مالک سے براہ راست بات کریں۔'
                  : 'No complicated paperwork. Simply enter your mobile number and the employer will call you for an interview.'}
              </p>
              <Link
                to="/jobs?education=No+Formal+Education+Required"
                className="inline-block w-full py-3.5 px-6 rounded-2xl bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-sm shadow-md transition-all"
              >
                {isUrdu ? 'بغیر ڈگری کی نوکریاں دیکھیں' : 'View Jobs Without Degree'}
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
