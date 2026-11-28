// js/i18n.js — الترجمة وتبديل اللغة (عربي / English)
const I18N = (() => {
  const KEY = 'erp_lang';
  const dict = { ar: {}, en: {} };
  let lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'ar';

  function t(key, params) {
    let s = dict[lang][key] ?? dict.ar[key] ?? key;   // إن لم توجد ترجمة: العربي ثم المفتاح
    if (params) for (const k in params) s = s.replaceAll('{' + k + '}', params[k]);
    return s;
  }
  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  }
  function setLang(l) { localStorage.setItem(KEY, l); location.reload(); }
  function add(l, obj) { Object.assign(dict[l], obj); }

  return { t, apply, setLang, add, get lang() { return lang; } };
})();
const T = I18N.t;