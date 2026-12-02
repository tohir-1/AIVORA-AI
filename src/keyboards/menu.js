const { Markup } = require('telegraf');
const { t } = require('../locales');

function mainMenu(lang = 'uz') {
  return Markup.keyboard([
    [t(lang, 'menu.chat'), t(lang, 'menu.writer')],
    [t(lang, 'menu.coder'), t(lang, 'menu.translator')],
    [t(lang, 'menu.social'), t(lang, 'menu.summary')],
    [t(lang, 'menu.ideas')],
    [t(lang, 'menu.settings'), t(lang, 'menu.invite')],
    [t(lang, 'menu.about')]
  ]).resize();
}

function languageKeyboard() {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback('🇺🇿 O\'zbekcha', 'lang_uz'),
      Markup.button.callback('🇷🇺 Русский', 'lang_ru'),
      Markup.button.callback('🇬🇧 English', 'lang_en')
    ]
  ]);
}

function settingsKeyboard(lang = 'uz') {
  return Markup.inlineKeyboard([
    [Markup.button.callback(t(lang, 'changeLanguage'), 'change_lang')],
    [Markup.button.callback(t(lang, 'menu.back'), 'back_main')]
  ]);
}

function modeKeyboard(lang = 'uz') {
  return Markup.keyboard([
    [t(lang, 'menu.newChat'), t(lang, 'menu.home')]
  ]).resize();
}

function adminKeyboard(lang = 'uz') {
  return Markup.inlineKeyboard([
    [Markup.button.callback('📊 Stats', 'admin_stats')],
    [Markup.button.callback('📢 Broadcast', 'admin_broadcast')],
    [Markup.button.callback('🚫 Block User', 'admin_block')],
    [Markup.button.callback('✅ Unblock User', 'admin_unblock')],
    [Markup.button.callback('🤖 AI Status', 'admin_ai_status')]
  ]);
}

function removeKeyboard() {
  return Markup.removeKeyboard();
}

module.exports = {
  mainMenu,
  languageKeyboard,
  settingsKeyboard,
  modeKeyboard,
  adminKeyboard,
  removeKeyboard
};
