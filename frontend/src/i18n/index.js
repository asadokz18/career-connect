import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en.json';
import urTranslations from './locales/ur.json';

const savedLanguage = localStorage.getItem('careerconnect_lang') || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslations },
      ur: { translation: urTranslations }
    },
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

// Apply document direction and font style whenever language changes
const applyLanguageDirection = (lng) => {
  const isUrdu = lng === 'ur';
  document.documentElement.dir = isUrdu ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
  localStorage.setItem('careerconnect_lang', lng);

  if (isUrdu) {
    document.body.classList.add('font-urdu');
    document.body.classList.remove('font-sans');
  } else {
    document.body.classList.add('font-sans');
    document.body.classList.remove('font-urdu');
  }
};

applyLanguageDirection(savedLanguage);

i18n.on('languageChanged', (lng) => {
  applyLanguageDirection(lng);
});

export default i18n;
