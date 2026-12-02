const { t } = require('../locales');
const { mainMenu, languageKeyboard } = require('../keyboards/menu');
const userService = require('../services/userService');
const config = require('../config/config');

async function handleStart(ctx) {
  const from = ctx.from;
  const startPayload = ctx.startPayload || null;
  
  // Check if blocked
  if (userService.isUserBlocked(from.id)) {
    const user = userService.getUser(from.id);
    const lang = user?.language || 'uz';
    return ctx.reply(t(lang, 'blocked'));
  }
  
  const user = userService.getOrCreateUser(from, startPayload);
  
  // If new user or no language preference confirmed, ask for language
  // We always show language selection on /start for simplicity and clarity
  await ctx.reply(t('uz', 'chooseLanguage'), languageKeyboard());
}

async function handleLanguageSelect(ctx) {
  const lang = ctx.match[1]; // uz, ru, en
  const from = ctx.from;
  
  userService.setLanguage(from.id, lang);
  
  await ctx.answerCbQuery();
  await ctx.editMessageText(t(lang, 'languageSet'));
  
  // Send welcome + main menu
  await ctx.reply(t(lang, 'welcome'), mainMenu(lang));
}

async function handleHelp(ctx) {
  const user = userService.getUser(ctx.from.id);
  const lang = user?.language || 'uz';
  await ctx.reply(t(lang, 'help'), mainMenu(lang));
}

module.exports = {
  handleStart,
  handleLanguageSelect,
  handleHelp
};
