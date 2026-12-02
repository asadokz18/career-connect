import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Heart, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const { t, i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';
  const location = useLocation();
  const isJobsWithoutDegreeActive =
    location.pathname === '/jobs' &&
    new URLSearchParams(location.search).get('education') === 'No Formal Education Required';

  return (
    <footer className="bg-[#0B2341] text-slate-300 border-t border-slate-800 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Info & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="CareerConnect Logo"
                className="h-14 w-auto bg-white/10 p-1.5 rounded-xl object-contain"
              />
              <div>
                <h3 className="text-xl font-black text-white tracking-tight">
                  Career<span className="text-[#22C55E]">Connect</span>
                </h3>
                <p className="text-xs text-emerald-400 font-urdu font-semibold">
                  ہر کسی کے لیے روزگار
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t('footer.about')}
            </p>
            <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300">
                <span className="font-bold text-white">100% Free for Workers:</span> Never pay any registration or training fee to any employer.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white tracking-wide border-b border-white/10 pb-2">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-400 hover:underline underline-offset-4 transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="hover:text-emerald-400 hover:underline underline-offset-4 transition-colors">
                  {t('nav.findJobs')}
                </Link>
              </li>
              <li>
                <Link
                  to="/jobs?education=No+Formal+Education+Required"
                  className={`${isJobsWithoutDegreeActive ? 'text-emerald-300' : 'text-slate-300 hover:text-emerald-400'} hover:underline font-medium transition-colors`}
                >
                  {isUrdu ? 'بغیر ڈگری کے نوکریاں' : 'Jobs Without Degree'}
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-emerald-400 hover:underline underline-offset-4 transition-colors">
                  {t('nav.categories')}
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-emerald-400 hover:underline underline-offset-4 transition-colors">
                  {t('nav.howItWorks')}
                </Link>
              </li>
              <li>
                <Link to="/post-job" className="hover:text-emerald-400 hover:underline underline-offset-4 transition-colors">
                  {t('nav.postJob')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Job Categories */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white tracking-wide border-b border-white/10 pb-2">
              {t('footer.categories')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/jobs?categoryGroup=No+Education" className="hover:text-emerald-400 hover:underline underline-offset-4 transition-colors">
                  {t('categories.groupNoEdu')}
                </Link>
              </li>
              <li>
                <Link to="/jobs?categoryGroup=Matric+%26+Middle" className="hover:text-emerald-400 hover:underline underline-offset-4 transition-colors">
                  {t('categories.groupMiddle')}
                </Link>
              </li>
              <li>
                <Link to="/jobs?categoryGroup=Intermediate+%26+Diploma" className="hover:text-emerald-400 hover:underline underline-offset-4 transition-colors">
                  {t('categories.groupDiploma')}
                </Link>
              </li>
              <li>
                <Link to="/jobs?categoryGroup=Graduate+%26+Professional" className="hover:text-emerald-400 hover:underline underline-offset-4 transition-colors">
                  {t('categories.groupGraduate')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Pakistan Nationwide Locations & Safety */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white tracking-wide border-b border-white/10 pb-2">
              {isUrdu ? 'ملک گیر کوریج' : 'Nationwide Coverage'}
            </h4>
            <div className="flex flex-wrap gap-1.5 text-xs text-slate-300">
              {['Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar', 'Quetta', 'Faisalabad', 'Multan', 'Abbottabad', 'Swat', 'Kohat', 'Mardan', 'Orakzai'].map(city => (
                <Link
                  key={city}
                  to={`/jobs?city=${city}`}
                  className="px-2.5 py-1 bg-white/5 hover:bg-emerald-600/30 hover:border-emerald-400/50 rounded-lg border border-white/10 transition-colors cursor-pointer"
                >
                  {city}
                </Link>
              ))}
            </div>
            <div className="pt-2 text-xs text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <Link
                to="/jobs"
                className="hover:text-emerald-300 hover:underline underline-offset-4 transition-colors"
                aria-label="Browse jobs across Pakistan"
              >
                Federal, Punjab, Sindh, KPK, Balochistan &amp; GB
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} CareerConnect Pakistan. {t('footer.allRights')}
          </p>
          <div className="flex items-center gap-2">
            <span className="font-urdu text-sm font-bold text-emerald-400">
              ہر کسی کے لیے روزگار – روزگار سب کے لیے
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
