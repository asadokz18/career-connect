import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

const CategoriesPage = () => {
  const { t, i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';

  const categoryTiers = [
    {
      group: 'No Education',
      titleEn: 'Jobs Without Formal Education',
      titleUr: 'بغیر رسمی تعلیم کی نوکریاں',
      descEn: 'Direct employment based on physical fitness, honesty, and diligence. University degree or CV is never required.',
      descUr: 'محنت، دیانت داری اور عملی صلاحیت کی بنیاد پر نوکریاں۔ ڈگری یا سی وی کی کوئی ضرورت نہیں۔',
      icon: '🛠️',
      color: 'emerald',
      roles: [
        'Office Boy', 'Helper', 'Cleaner', 'Security Guard', 'Driver',
        'Delivery Rider', 'Waiter', 'Cook', 'Kitchen Helper', 'Factory Worker',
        'Labour', 'Housekeeping Staff', 'Gardener', 'Warehouse Worker', 'Packing Staff'
      ]
    },
    {
      group: 'Matric & Middle',
      titleEn: 'Matric and Middle Level Jobs',
      titleUr: 'میٹرک اور مڈل پاس افراد کے لیے نوکریاں',
      descEn: 'Entry-level clerical, retail counter sales, customer care, and computer operating positions across Pakistan.',
      descUr: 'دفتری معاونت، کمپیوٹر آپریٹنگ، کاؤنٹر سیلز اور کسٹمر کیئر کی اسامیاں۔',
      icon: '📋',
      color: 'blue',
      roles: [
        'Office Assistant', 'Receptionist', 'Data Entry Operator', 'Computer Operator',
        'Shop Assistant', 'Salesman', 'Call Center Agent', 'Store Keeper',
        'Junior Clerk', 'Customer Support Representative'
      ]
    },
    {
      group: 'Intermediate & Diploma',
      titleEn: 'Intermediate and Diploma Jobs',
      titleUr: 'انٹرمیڈیٹ اور ڈپلومہ ہولڈرز کے لیے نوکریاں',
      descEn: 'Specialized polytechnic, technical trades, design, hardware support, and junior web roles.',
      descUr: 'پولی ٹیکنیک، ووکیشنل ڈپلومہ، تکنیکی ہنر، برقی کام اور گرافک ڈیزائننگ۔',
      icon: '⚡',
      color: 'indigo',
      roles: [
        'IT Support Assistant', 'Technician', 'Graphic Designer', 'Electrician',
        'Accountant Assistant', 'Junior Web Developer', 'Digital Marketing Assistant', 'Lab Technician'
      ]
    },
    {
      group: 'Graduate & Professional',
      titleEn: 'Graduate and Professional Jobs',
      titleUr: 'گریجویٹ اور پروفیشنل نوکریاں',
      descEn: 'Engineers, software developers, finance executives, educators, and project leaders.',
      descUr: 'سافٹ ویئر انجینئرنگ، تدریس، مالیاتی امور اور پراجیکٹ مینجمنٹ۔',
      icon: '🎓',
      color: 'purple',
      roles: [
        'Software Engineer', 'Web Developer', 'SEO Specialist', 'Accountant',
        'Teacher', 'HR Officer', 'Marketing Executive', 'Business Development Officer',
        'Project Manager', 'Data Analyst'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-[#128C56] uppercase tracking-wider bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
          {isUrdu ? 'جامع کیٹیگریز' : 'All Inclusive Categories'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#0B2341]">
          {isUrdu ? 'ہر شعبے میں ملازمت کے مواقع' : 'Explore All Job Categories'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {isUrdu
            ? 'ہم نے تعلیم کے تمام درجات کے لیے الگ الگ شعبہ جات بنائے ہیں تاکہ ہر شخص باآسانی کام تلاش کر سکے۔'
            : 'We have categorized opportunities clearly so every Pakistani can immediately discover jobs matching their background.'}
        </p>
      </div>

      {/* Category Tiers */}
      <div className="space-y-10">
        {categoryTiers.map((tier) => (
          <div
            key={tier.group}
            className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{tier.icon}</span>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0B2341]">
                    {isUrdu ? tier.titleUr : tier.titleEn}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    {isUrdu ? tier.descUr : tier.descEn}
                  </p>
                </div>
              </div>

              <Link
                to={`/jobs?categoryGroup=${encodeURIComponent(tier.group)}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#128C56] hover:underline shrink-0"
              >
                <span>{isUrdu ? 'اس گروپ کی تمام نوکریاں' : 'View Group Jobs'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            {/* Sub-category badges list */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {tier.roles.map(role => (
                <Link
                  key={role}
                  to={`/jobs?search=${encodeURIComponent(role)}`}
                  className="p-3 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200/80 rounded-2xl transition-all duration-200 group flex items-center justify-between text-left rtl:text-right"
                >
                  <span className="text-xs font-bold text-slate-700 group-hover:text-[#128C56]">
                    {role}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#128C56] opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-180" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;
