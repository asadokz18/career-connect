import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import { PlusCircle, Building2, MapPin, Banknote, GraduationCap, Phone, CheckCircle, AlertCircle } from 'lucide-react';

const PostJob = () => {
  const { t, i18n } = useTranslation();
  const { user, token, isAuthenticated, isEmployer, isAdmin } = useAuth();
  const navigate = useNavigate();
  const isUrdu = i18n.language === 'ur';

  const [title, setTitle] = useState('');
  const [titleUrdu, setTitleUrdu] = useState('');
  const [company, setCompany] = useState(user?.companyName || user?.name || '');
  const [categoryGroup, setCategoryGroup] = useState('No Education');
  const [category, setCategory] = useState('Driver');
  const [educationLevel, setEducationLevel] = useState('No Formal Education Required');
  const [educationMandatory, setEducationMandatory] = useState(false);
  const [city, setCity] = useState(user?.city || 'Islamabad');
  const [province, setProvince] = useState('Punjab');
  const [address, setAddress] = useState('');
  const [jobType, setJobType] = useState('Full-time');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [salaryPeriod, setSalaryPeriod] = useState('month');
  const [isSalaryNegotiable, setIsSalaryNegotiable] = useState(true);
  const [experience, setExperience] = useState('Fresh / No Experience');
  const [description, setDescription] = useState('');
  const [descriptionUrdu, setDescriptionUrdu] = useState('');
  const [requirements, setRequirements] = useState('');
  const [skills, setSkills] = useState('');
  const [noCvRequired, setNoCvRequired] = useState(true);
  const [whatsappContact, setWhatsappContact] = useState(user?.whatsappNumber || user?.phone || '');
  const [phoneContact, setPhoneContact] = useState(user?.phone || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categoryGroupsData = {
    'No Education': [
      'Office Boy', 'Helper', 'Cleaner', 'Security Guard', 'Driver',
      'Delivery Rider', 'Waiter', 'Cook', 'Kitchen Helper', 'Factory Worker',
      'Labour', 'Housekeeping Staff', 'Gardener', 'Warehouse Worker', 'Packing Staff'
    ],
    'Matric & Middle': [
      'Office Assistant', 'Receptionist', 'Data Entry Operator', 'Computer Operator',
      'Shop Assistant', 'Salesman', 'Call Center Agent', 'Store Keeper',
      'Junior Clerk', 'Customer Support Representative'
    ],
    'Intermediate & Diploma': [
      'IT Support Assistant', 'Technician', 'Graphic Designer', 'Electrician',
      'Accountant Assistant', 'Junior Web Developer', 'Digital Marketing Assistant', 'Lab Technician'
    ],
    'Graduate & Professional': [
      'Software Engineer', 'Web Developer', 'SEO Specialist', 'Accountant',
      'Teacher', 'HR Officer', 'Marketing Executive', 'Business Development Officer',
      'Project Manager', 'Data Analyst'
    ]
  };

  const citiesList = [
    'Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar',
    'Quetta', 'Faisalabad', 'Multan', 'Abbottabad', 'Swat', 'Kohat', 'Mardan', 'Orakzai'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/post-job' } });
      return;
    }

    if (!title || !company || !city || !description) {
      setError(isUrdu ? 'براہ کرم تمام لازمی خانے پر کریں۔' : 'Please complete all required fields.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(apiUrl('/api/jobs'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          titleUrdu,
          company,
          categoryGroup,
          category,
          educationLevel,
          educationMandatory,
          city,
          province,
          address,
          jobType,
          salaryMin: Number(salaryMin) || 0,
          salaryMax: Number(salaryMax) || 0,
          salaryPeriod,
          isSalaryNegotiable,
          experience,
          description,
          descriptionUrdu,
          requirements: requirements ? requirements.split('\n').filter(r => r.trim()) : [],
          skills: skills ? skills.split(',').map(s => s.trim()) : [],
          noCvRequired,
          whatsappContact,
          phoneContact
        })
      });

      const data = await res.json();
      if (data.success) {
        navigate(`/jobs/${data.job._id}`);
      } else {
        setError(data.message || 'Failed to post job');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-10 space-y-8">
        
        {/* Title */}
        <div className="border-b border-slate-100 pb-5">
          <div className="flex items-center gap-2 text-[#128C56] font-bold text-xs uppercase tracking-wider mb-1">
            <PlusCircle className="w-4 h-4" />
            <span>{isUrdu ? 'آجر پورٹل' : 'Employer Portal'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
            {isUrdu ? 'ملازمت کا نیا اشتہار دیں' : 'Post a New Job Vacancy'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isUrdu
              ? 'اپنے ادارے یا کاروبار کے لیے مناسب امیدوار تلاش کرنے کے لیے درست معلومات درج کریں۔'
              : 'Reach qualified and dedicated candidates across Pakistan by providing accurate job details.'}
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-2.5 text-xs text-rose-700 font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* 1. Job Title & Title in Urdu */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'ملازمت کا عنوان (انگلش)' : 'Job Title (English)'} *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Delivery Driver / Office Boy"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'ملازمت کا عنوان (اردو میں)' : 'Job Title (Urdu - Optional)'}
              </label>
              <input
                type="text"
                value={titleUrdu}
                onChange={(e) => setTitleUrdu(e.target.value)}
                placeholder="مثلاً: ڈرائیور / آفس بوائے"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none font-urdu"
              />
            </div>
          </div>

          {/* 2. Company Name & Category Group */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'کمپنی / ادارے کا نام' : 'Company / Employer Name'} *
              </label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Al-Noor Logistics"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'شعبہ جاتی گروپ' : 'Category Group'} *
              </label>
              <select
                value={categoryGroup}
                onChange={(e) => {
                  setCategoryGroup(e.target.value);
                  setCategory(categoryGroupsData[e.target.value][0]);
                }}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              >
                <option value="No Education">{isUrdu ? 'بغیر تعلیم کی نوکریاں' : 'Jobs Without Formal Education'}</option>
                <option value="Matric & Middle">{isUrdu ? 'میٹرک و مڈل کی نوکریاں' : 'Matric & Middle Level'}</option>
                <option value="Intermediate & Diploma">{isUrdu ? 'انٹرمیڈیٹ و ڈپلومہ' : 'Intermediate & Diploma'}</option>
                <option value="Graduate & Professional">{isUrdu ? 'گریجویٹ و پروفیشنل' : 'Graduate & Professional'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'ملازمت کی مخصوص قسم' : 'Specific Role'} *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              >
                {(categoryGroupsData[categoryGroup] || []).map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 3. Education Requirement & Mandatory Switch */}
          <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                🎓 {isUrdu ? 'مطلوبہ تعلیمی معیار' : 'Required Education Level'}
              </label>
              <select
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              >
                <option value="No Formal Education Required">{t('education.none')}</option>
                <option value="Primary">{t('education.primary')}</option>
                <option value="Middle">{t('education.middle')}</option>
                <option value="Matric">{t('education.matric')}</option>
                <option value="Intermediate">{t('education.intermediate')}</option>
                <option value="Diploma">{t('education.diploma')}</option>
                <option value="Bachelor's">{t('education.bachelors')}</option>
                <option value="Master's">{t('education.masters')}</option>
                <option value="Any Education Level">{t('education.all')}</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 pt-2 sm:pt-0">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={educationMandatory}
                  onChange={(e) => setEducationMandatory(e.target.checked)}
                  className="w-4 h-4 rounded text-[#128C56] focus:ring-[#128C56]"
                />
                <span className="text-xs font-bold text-slate-800">
                  {isUrdu ? 'کیا ڈگری / تعلیم لازمی شرط ہے؟' : 'Is this degree strictly mandatory?'}
                </span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={noCvRequired}
                  onChange={(e) => setNoCvRequired(e.target.checked)}
                  className="w-4 h-4 rounded text-[#128C56] focus:ring-[#128C56]"
                />
                <span className="text-xs font-bold text-emerald-800">
                  {isUrdu ? 'امیدوار بغیر سی وی کے اپلائی کر سکتے ہیں (تجویز کردہ)' : 'Allow applying without a CV (Recommended)'}
                </span>
              </label>
            </div>
          </div>

          {/* 4. Location Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'شہر' : 'City'} *
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              >
                {citiesList.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'صوبہ' : 'Province'}
              </label>
              <select
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              >
                <option value="Punjab">Punjab</option>
                <option value="Sindh">Sindh</option>
                <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa</option>
                <option value="Balochistan">Balochistan</option>
                <option value="Islamabad Capital Territory">Islamabad Capital Territory</option>
                <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                <option value="Azad Kashmir">Azad Kashmir</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'مقام کا پتہ / علاقہ' : 'Office / Work Address'}
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Blue Area, Sector I-9"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              />
            </div>
          </div>

          {/* 5. Salary Details */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'کم از کم تنخواہ (روپے)' : 'Min Salary (PKR)'}
              </label>
              <input
                type="number"
                value={salaryMin}
                onChange={(e) => setSalaryMin(e.target.value)}
                placeholder="e.g. 35000"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'زیادہ سے زیادہ تنخواہ' : 'Max Salary (PKR)'}
              </label>
              <input
                type="number"
                value={salaryMax}
                onChange={(e) => setSalaryMax(e.target.value)}
                placeholder="e.g. 45000"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {isUrdu ? 'ادائیگی کی مدت' : 'Payment Period'}
              </label>
              <select
                value={salaryPeriod}
                onChange={(e) => setSalaryPeriod(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              >
                <option value="month">{isUrdu ? 'ماہانہ تنخواہ' : 'Per Month'}</option>
                <option value="day">{isUrdu ? 'روزانہ دہاڑی' : 'Daily Wage (دہاڑی)'}</option>
              </select>
            </div>

            <div className="pb-2.5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSalaryNegotiable}
                  onChange={(e) => setIsSalaryNegotiable(e.target.checked)}
                  className="w-4 h-4 rounded text-[#128C56]"
                />
                <span className="text-xs font-bold text-slate-700">
                  {isUrdu ? 'تنخواہ پر بات چیت ممکن ہے' : 'Salary Negotiable'}
                </span>
              </label>
            </div>
          </div>

          {/* 6. Contact details: WhatsApp & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                💬 {isUrdu ? 'واٹس ایپ نمبر (براہ راست امیدواروں کا رابطہ)' : 'WhatsApp Number for Direct Messaging'}
              </label>
              <input
                type="tel"
                value={whatsappContact}
                onChange={(e) => setWhatsappContact(e.target.value)}
                placeholder="0333XXXXX"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                📞 {isUrdu ? 'کال کے لیے فون نمبر' : 'Phone Number for Calls'}
              </label>
              <input
                type="tel"
                value={phoneContact}
                onChange={(e) => setPhoneContact(e.target.value)}
                placeholder="0333XXXXX"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:outline-none"
              />
            </div>
          </div>

          {/* 7. Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {isUrdu ? 'ملازمت کی مکمل تفصیل' : 'Job Description'} *
            </label>
            <textarea
              rows="4"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain duties, shift timings, lunch/accommodation perks..."
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3.5 bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-sm sm:text-base rounded-2xl shadow-md transition-all hover:shadow-lg disabled:opacity-50"
            >
              {loading ? (isUrdu ? 'اشتہار شائع ہو رہا ہے...' : 'Publishing...') : (isUrdu ? 'ملازمت کا اشتہار شائع کریں' : 'Publish Job Vacancy')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
