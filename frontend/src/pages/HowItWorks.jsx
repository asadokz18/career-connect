import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CheckCircle, PhoneCall, ShieldCheck, UserCheck, MessageSquare, ArrowRight } from 'lucide-react';

const HowItWorks = () => {
  const { t, i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-[#128C56] uppercase tracking-wider bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
          {isUrdu ? 'رہنمائی' : 'Platform Guide'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#0B2341]">
          {isUrdu ? 'کیریئر کنیکٹ کیسے کام کرتا ہے؟' : 'How CareerConnect Works'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {isUrdu
            ? 'ہم نے ہر پاکستانی کے لیے نوکری تلاش کرنا اور آجر کے لیے ملازمین رکھنا انتہائی آسان اور محفوظ بنا دیا ہے۔'
            : 'We designed the platform to be transparent, straightforward, and zero-friction for both workers and companies.'}
        </p>
      </div>

      {/* For Job Seekers (Workers) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-8">
        <div className="border-b border-slate-100 pb-4">
          <span className="text-xs font-bold text-[#128C56] uppercase tracking-wider">
            {isUrdu ? 'ملازمت کے متلاشی افراد کے لیے' : 'For Job Seekers'}
          </span>
          <h2 className="text-2xl font-black text-[#0B2341] mt-1">
            {isUrdu ? '3 آسان مراحل میں نوکری حاصل کریں' : 'Get Hired in 3 Simple Steps'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#128C56] font-bold flex items-center justify-center">
              1
            </div>
            <h3 className="text-base font-bold text-[#0B2341]">
              {isUrdu ? 'نوکری تلاش کریں' : '1. Search Opportunities'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isUrdu
                ? 'اپنے شہر اور ہنر کے مطابق نوکریاں دیکھیں۔ بغیر ڈگری اور بغیر سی وی والی نوکریوں کے لیے خصوصی فلٹر استعمال کریں۔'
                : 'Browse by city and your skill. Use our special education filter to view jobs that require no degree or CV.'}
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#128C56] font-bold flex items-center justify-center">
              2
            </div>
            <h3 className="text-base font-bold text-[#0B2341]">
              {isUrdu ? 'صرف فون نمبر سے درخواست دیں' : '2. Apply With Your Phone'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isUrdu
                ? 'کوئی طویل دستاویزات نہیں۔ صرف اپنا موبائل نمبر درج کریں اور درخواست جمع کروائیں۔'
                : 'No complex paperwork. Enter your name and phone number to submit your application in under 30 seconds.'}
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#128C56] font-bold flex items-center justify-center">
              3
            </div>
            <h3 className="text-base font-bold text-[#0B2341]">
              {isUrdu ? 'براہ راست رابطہ یا واٹس ایپ' : '3. Direct Call or WhatsApp'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isUrdu
                ? 'آجر آپ کے فون پر رابطہ کرے گا، یا آپ دیے گئے واٹس ایپ بٹن سے خود مالک سے فوری بات کر سکتے ہیں۔'
                : 'The employer calls you directly, or you can message them on WhatsApp with one click.'}
            </p>
          </div>
        </div>
      </div>

      {/* For Employers */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-8">
        <div className="border-b border-slate-100 pb-4">
          <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
            {isUrdu ? 'آجروں اور کمپنیوں کے لیے' : 'For Employers & Businesses'}
          </span>
          <h2 className="text-2xl font-black text-[#0B2341] mt-1">
            {isUrdu ? 'محنتی اور بااعتماد عملہ باآسانی تلاش کریں' : 'Hire Dedicated Staff Across Pakistan'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
              1
            </div>
            <h3 className="text-base font-bold text-[#0B2341]">
              {isUrdu ? 'مفت اشتہار پوسٹ کریں' : '1. Post Your Vacancy'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isUrdu
                ? 'مطلوبہ کام، تنخواہ، شہر اور تعلیم کی شرط واضح درج کریں۔ اگر ڈگری کی ضرورت نہیں تو اس کا انتخاب کریں۔'
                : 'Specify role, salary, location, and whether education is optional or mandatory.'}
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
              2
            </div>
            <h3 className="text-base font-bold text-[#0B2341]">
              {isUrdu ? 'امیدواروں کی درخواستیں دیکھیں' : '2. Review Applications'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isUrdu
                ? 'اپنے ڈیش بورڈ سے امیدواروں کے فون نمبر، تجربہ اور ہنر ایک کلک پر دیکھیں۔'
                : 'Access candidate contacts, experience levels, and skills organized cleanly in your employer hub.'}
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
              3
            </div>
            <h3 className="text-base font-bold text-[#0B2341]">
              {isUrdu ? 'فوری ہائر کریں' : '3. Hire Immediately'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isUrdu
                ? 'امیدوار کو فون یا واٹس ایپ پر بلائیں اور انٹرویو کر کے فورا کام پر رکھیں۔'
                : 'Call or WhatsApp suitable candidates and hire reliable personnel quickly.'}
            </p>
          </div>
        </div>
      </div>

      {/* Safety Pledge */}
      <div className="bg-emerald-950 text-white p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <ShieldCheck className="w-12 h-12 text-emerald-400 shrink-0" />
          <div>
            <h3 className="text-xl font-bold">
              {isUrdu ? '100% مفت اور باوقار روزگار کی ضمانت' : '100% Free & Dignified Employment'}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200 mt-1">
              {isUrdu
                ? 'کیریئر کنیکٹ پر کسی بھی امیدوار سے کوئی معاوضہ نہیں لیا جاتا۔ ہم جعل سازی اور دھوکہ دہی کی سخت نگرانی کرتے ہیں۔'
                : 'CareerConnect is permanently free for job seekers. We actively moderate all listings to keep our community safe.'}
            </p>
          </div>
        </div>
        <Link
          to="/jobs"
          className="px-6 py-3 bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-sm rounded-xl shrink-0"
        >
          {isUrdu ? 'ابھی تلاش کریں' : 'Start Searching Now'}
        </Link>
      </div>
    </div>
  );
};

export default HowItWorks;
