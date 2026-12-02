const uz = require('./uz');
const ru = require('./ru');
const en = require('./en');

const locales = { uz, ru, en };

function t(lang, key, ...args) {
  const locale = locales[lang] || locales.uz;
  const keys = key.split('.');
  let value = locale;
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      value = locales.uz[key] || key;
      break;
    }
  }
  
  if (typeof value === 'function') {
    return value(...args);
  }
  return value || key;
}

module.exports = { t, locales };
