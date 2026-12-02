const { t } = require('../locales');
const { modeKeyboard, mainMenu } = require('../keyboards/menu');
const userService = require('../services/userService');
const aiService = require('../services/aiService');
const config = require('../config/config');

// Store user current mode in memory (also can be in DB)
const userModes = new Map();

function setMode(userId, mode) {
  userModes.set(userId, mode);
}

function getMode(userId) {
  return userModes.get(userId) || null;
}

function clearMode(userId) {
  userModes.delete(userId);
}

async function enterMode(ctx, mode) {
  const user = userService.getUser(ctx.from.id);
  if (!user) return;
  
  if (userService.isUserBlocked(ctx.from.id)) {
    return ctx.reply(t(user.language, 'blocked'));
  }
  
  setMode(ctx.from.id, mode);
  await ctx.reply(t(user.language, `modes.${mode}`), modeKeyboard(user.language));
}

async function handleMessage(ctx) {
  const from = ctx.from;
  const text = ctx.message?.text;
  
  if (!text || text.startsWith('/')) return;
  
  const user = userService.getUser(from.id);
  if (!user) {
    return ctx.reply('Please /start the bot first.');
  }
  
  const lang = user.language || 'uz';
  
  if (userService.isUserBlocked(from.id)) {
    return ctx.reply(t(lang, 'blocked'));
  }
  
  // Rate limit
  if (!userService.checkRateLimit(from.id, config.rateLimitPerMinute)) {
    return ctx.reply(t(lang, 'rateLimited'));
  }
  
  const mode = getMode(from.id);
  
  // Check if user pressed a menu button
  const menuLabels = {
    [t(lang, 'menu.chat')]: 'chat',
    [t(lang, 'menu.writer')]: 'writer',
    [t(lang, 'menu.coder')]: 'coder',
    [t(lang, 'menu.translator')]: 'translator',
    [t(lang, 'menu.social')]: 'social',
    [t(lang, 'menu.summary')]: 'summary',
    [t(lang, 'menu.ideas')]: 'ideas',
    [t(lang, 'menu.settings')]: 'settings',
    [t(lang, 'menu.invite')]: 'invite',
    [t(lang, 'menu.about')]: 'about',
    [t(lang, 'menu.home')]: 'home',
    [t(lang, 'menu.newChat')]: 'new'
  };
  
  if (menuLabels[text]) {
    const action = menuLabels[text];
    
    if (action === 'home') {
      clearMode(from.id);
      return ctx.reply(t(lang, 'welcome'), mainMenu(lang));
    }
    
    if (action === 'new') {
      const currentMode = getMode(from.id) || 'chat';
      aiService.clearConversation(from.id, currentMode);
      return ctx.reply(t(lang, 'conversationCleared'), modeKeyboard(lang));
    }
    
    if (action === 'settings') {
      const { settingsKeyboard } = require('../keyboards/menu');
      return ctx.reply(t(lang, 'settingsTitle') + '\n\n' + t(lang, 'currentLanguage'), settingsKeyboard(lang));
    }
    
    if (action === 'invite') {
      const { getReferralLink } = require('../services/userService');
      const link = getReferralLink(user, config.botUsername);
      return ctx.reply(t(lang, 'inviteText', link, user.referral_count || 0));
    }
    
    if (action === 'about') {
      return ctx.reply(t(lang, 'about'), mainMenu(lang));
    }
    
    // Enter AI mode
    return enterMode(ctx, action);
  }
  
  // If no mode selected, treat as chat
  const activeMode = mode || 'chat';
  
  // Send thinking message
  const thinkingMsg = await ctx.reply(t(lang, 'thinking'));
  
  try {
    const reply = await aiService.generateResponse(from.id, activeMode, text, lang);
    
    // Delete thinking message
    try {
      await ctx.telegram.deleteMessage(ctx.chat.id, thinkingMsg.message_id);
    } catch (e) {}
    
    // Split long messages if needed (Telegram limit ~4096)
    if (reply.length > 4000) {
      const chunks = reply.match(/[\s\S]{1,4000}/g) || [reply];
      for (const chunk of chunks) {
        await ctx.reply(chunk, { parse_mode: 'Markdown' }).catch(() => {
          // Fallback without markdown if parsing fails
          ctx.reply(chunk);
        });
      }
    } else {
      await ctx.reply(reply, { parse_mode: 'Markdown' }).catch(() => {
        ctx.reply(reply);
      });
    }
  } catch (err) {
    try {
      await ctx.telegram.deleteMessage(ctx.chat.id, thinkingMsg.message_id);
    } catch (e) {}
    
    if (err.message === 'AI_UNAVAILABLE' || err.message === 'AI_EMPTY_RESPONSE') {
      await ctx.reply(t(lang, 'aiUnavailable'));
    } else {
      console.error('Message handler error:', err);
      await ctx.reply(t(lang, 'error'));
    }
  }
}

async function handleNewChat(ctx) {
  const user = userService.getUser(ctx.from.id);
  const lang = user?.language || 'uz';
  const mode = getMode(ctx.from.id) || 'chat';
  
  aiService.clearConversation(ctx.from.id, mode);
  await ctx.reply(t(lang, 'conversationCleared'), modeKeyboard(lang));
}

module.exports = {
  handleMessage,
  handleNewChat,
  enterMode,
  setMode,
  getMode,
  clearMode
};
