import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Search,
  Filter,
  MapPin,
  GraduationCap,
  Banknote,
  RotateCcw,
  Briefcase,
  FileCheck,
  CheckCircle2,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import JobCard from '../components/JobCard';
import { apiUrl } from '../utils/api';

const JobsList = () => {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const isUrdu = i18n.language === 'ur';

  // State from URL query or defaults
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [city, setCity] = useState(searchParams.get('city') || 'All');
  const [province, setProvince] = useState(searchParams.get('province') || 'All');
  const [categoryGroup, setCategoryGroup] = useState(searchParams.get('categoryGroup') || 'All');
  const [educationLevel, setEducationLevel] = useState(searchParams.get('education') || searchParams.get('educationLevel') || 'All');
  const [jobType, setJobType] = useState(searchParams.get('jobType') || 'All');
  const [noCvRequired, setNoCvRequired] = useState(searchParams.get('noCvRequired') === 'true');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Keep the filters in sync when a category link changes the query string
  // while the user is already on the jobs page.
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setCity(searchParams.get('city') || 'All');
    setProvince(searchParams.get('province') || 'All');
    setCategoryGroup(searchParams.get('categoryGroup') || 'All');
    setEducationLevel(searchParams.get('education') || searchParams.get('educationLevel') || 'All');
    setJobType(searchParams.get('jobType') || 'All');
    setNoCvRequired(searchParams.get('noCvRequired') === 'true');
    setSort(searchParams.get('sort') || 'newest');
  }, [searchParams]);

  // Sync and fetch jobs
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (search) query.append('search', search);
      if (city && city !== 'All') query.append('city', city);
      if (province && province !== 'All') query.append('province', province);
      if (categoryGroup && categoryGroup !== 'All') query.append('categoryGroup', categoryGroup);
      if (educationLevel && educationLevel !== 'All' && educationLevel !== 'Any Education Level') {
        query.append('educationLevel', educationLevel);
      }
      if (jobType && jobType !== 'All') query.append('jobType', jobType);
      if (noCvRequired) query.append('noCvRequired', 'true');
      if (sort) query.append('sort', sort);

      const res = await fetch(apiUrl(`/api/jobs?${query.toString()}`));
      const data = await res.json();
      if (data.success) {
        setJobs(data.jobs);
      }
    } catch (err) {
      console.error('Failed to load jobs', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [city, province, categoryGroup, educationLevel, jobType, noCvRequired, sort]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const resetFilters = () => {
    setSearch('');
    setCity('All');
    setProvince('All');
    setCategoryGroup('All');
    setEducationLevel('All');
    setJobType('All');
    setNoCvRequired(false);
    setSort('newest');
    setSearchParams({});
  };

  const citiesList = [
    'All', 'Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar',
    'Quetta', 'Faisalabad', 'Multan', 'Abbottabad', 'Swat', 'Kohat', 'Mardan', 'Orakzai'
  ];

  const educationOptions = [
    { value: 'All', labelEn: 'Any Education Level', labelUr: 'کسی بھی تعلیم کے لیے' },
    { value: 'No Formal Education Required', labelEn: 'No Degree / Formal Education', labelUr: 'بغیر تعلیم کے (ڈگری کی شرط نہیں)' },
    { value: 'Primary', labelEn: 'Primary Pass', labelUr: 'پرائمری پاس' },
    { value: 'Middle', labelEn: 'Middle Pass', labelUr: 'مڈل پاس' },
    { value: 'Matric', labelEn: 'Matric Pass', labelUr: 'میٹرک پاس' },
    { value: 'Intermediate', labelEn: 'Intermediate (FA/FSc)', labelUr: 'انٹرمیڈیٹ (ایف اے / ایف ایس سی)' },
    { value: 'Diploma', labelEn: 'Diploma Holder (DAE/Vocational)', labelUr: 'ڈپلومہ ہولڈر' },
    { value: "Bachelor's", labelEn: "Bachelor's Degree", labelUr: 'بیچلرز ڈگری' },
    { value: "Master's", labelEn: "Master's Degree", labelUr: 'ماسٹرز ڈگری' }
  ];

  const categoryGroups = [
    { value: 'All', labelEn: 'All Groups', labelUr: 'تمام گروپس' },
    { value: 'No Education', labelEn: 'Jobs Without Formal Education', labelUr: 'بغیر رسمی تعلیم کی نوکریاں' },
    { value: 'Matric & Middle', labelEn: 'Matric & Middle Level', labelUr: 'میٹرک و مڈل پاس نوکریاں' },
    { value: 'Intermediate & Diploma', labelEn: 'Intermediate & Diploma', labelUr: 'انٹرمیڈیٹ و ڈپلومہ' },
    { value: 'Graduate & Professional', labelEn: 'Graduate & Professional', labelUr: 'گریجویٹ و پروفیشنل' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header Banner */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0B2341]">
          {isUrdu ? 'ملازمتیں اور روزگار کے مواقع' : 'Browse Employment Opportunities'}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          {isUrdu
            ? 'پاکستان بھر میں بلا تفریق تعلیم و تجربہ تمام اقسام کی نوکریاں تلاش کریں۔'
            : 'Explore verified vacancies across Pakistan for all skill and education levels.'}
        </p>
      </div>

      {/* Main Search & Sort Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row gap-3 items-center justify-between">
        
        {/* Search input */}
        <form onSubmit={handleSearchSubmit} className="flex-1 w-full flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('filters.keywordPlaceholder')}
              className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all"
          >
            {t('hero.searchButton')}
          </button>
        </form>

        {/* Sort & Mobile Filter Toggle */}
        <div className="w-full md:w-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
              {isUrdu ? 'ترتیب:' : 'Sort:'}
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none"
            >
              <option value="newest">{isUrdu ? 'سب سے نئی' : 'Newest First'}</option>
              <option value="salary_high">{isUrdu ? 'زیادہ تنخواہ' : 'Highest Salary'}</option>
              <option value="oldest">{isUrdu ? 'پرانی' : 'Oldest First'}</option>
            </select>
          </div>

          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#128C56]" />
            <span>{t('filters.title')}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* SIDEBAR FILTERS (Desktop & Mobile) */}
        <aside className={`lg:block ${showMobileFilters ? 'block' : 'hidden'} bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-base">
              <Filter className="w-4 h-4 text-[#128C56]" />
              <span>{t('filters.title')}</span>
            </div>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs text-rose-600 hover:underline font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t('filters.clearAll')}</span>
            </button>
          </div>

          {/* Education Filter (Special Focus) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              🎓 {t('filters.education')}
            </label>
            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {educationOptions.map(opt => (
                <label
                  key={opt.value}
                  className={`flex items-center gap-2.5 p-2 rounded-xl cursor-pointer text-xs transition-colors ${
                    educationLevel === opt.value
                      ? 'bg-emerald-50 text-[#128C56] font-bold border border-emerald-200'
                      : 'hover:bg-slate-50 text-slate-700 font-medium'
                  }`}
                >
                  <input
                    type="radio"
                    name="education"
                    value={opt.value}
                    checked={educationLevel === opt.value}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    className="text-[#128C56] focus:ring-[#128C56]"
                  />
                  <span>{isUrdu ? opt.labelUr : opt.labelEn}</span>
                </label>
              ))}
            </div>
          </div>

          {/* City / District Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              📍 {t('filters.city')}
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
            >
              {citiesList.map(c => (
                <option key={c} value={c}>{c === 'All' ? t('filters.allCities') : c}</option>
              ))}
            </select>
          </div>

          {/* Category Group Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              💼 {isUrdu ? 'شعبہ جاتی کیٹیگری' : 'Category Group'}
            </label>
            <select
              value={categoryGroup}
              onChange={(e) => setCategoryGroup(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
            >
              {categoryGroups.map(cg => (
                <option key={cg.value} value={cg.value}>
                  {isUrdu ? cg.labelUr : cg.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* Job Type Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              ⏰ {t('filters.jobType')}
            </label>
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
            >
              <option value="All">{t('filters.allTypes')}</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Daily Wage (دہاڑی)">Daily Wage (دہاڑی)</option>
              <option value="Contract">Contract</option>
              <option value="Shift-based">Shift-based</option>
            </select>
          </div>

          {/* Toggle: No CV Required Only */}
          <div className="pt-2 border-t border-slate-100">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={noCvRequired}
                onChange={(e) => setNoCvRequired(e.target.checked)}
                className="w-4 h-4 rounded text-[#128C56] focus:ring-[#128C56]"
              />
              <span className="text-xs font-bold text-slate-800">
                {t('filters.noCvOnly')}
              </span>
            </label>
          </div>
        </aside>

        {/* JOBS RESULTS COLUMN */}
        <main className="lg:col-span-3 space-y-4">
          
          {/* Results count & active filter summary */}
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              {isUrdu ? `${jobs.length} ملازمتیں دستیاب ہیں` : `Showing ${jobs.length} open opportunities`}
            </span>
            {educationLevel !== 'All' && (
              <span className="bg-emerald-100 text-[#128C56] font-bold px-2 py-0.5 rounded-md">
                {educationLevel}
              </span>
            )}
          </div>

          {loading ? (
            <div className="py-24 text-center">
              <div className="w-10 h-10 border-4 border-[#128C56] border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-xs text-slate-500 mt-3 font-semibold">
                {isUrdu ? 'ملازمتیں لوڈ ہو رہی ہیں...' : 'Loading verified opportunities...'}
              </p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">
                {isUrdu ? 'کوئی نوکری نہیں ملی' : 'No Matching Jobs Found'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                {isUrdu
                  ? 'براہ کرم تلاش کا لفظ یا فلٹرز تبدیل کر کے دوبارہ کوشش کریں، یا فلٹرز ری سیٹ کریں۔'
                  : 'Try adjusting your search criteria or resetting filters to see more results.'}
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 bg-[#128C56] text-white rounded-xl text-xs font-bold shadow-xs hover:bg-[#0f7648]"
              >
                {t('filters.clearAll')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {jobs.map(job => (
                <JobCard key={job._id} job={job} onApplySuccess={fetchJobs} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default JobsList;
