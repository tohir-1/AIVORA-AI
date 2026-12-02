require('dotenv').config();
const { Telegraf, session } = require('telegraf');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const config = require('./config/config');

// Ensure database is initialized
require('./database/db');

const { handleStart, handleLanguageSelect, handleHelp } = require('./handlers/start');
const { handleMessage, handleNewChat } = require('./handlers/chat');
const {
  isAdmin,
  handleAdmin,
  handleAdminStats,
  handleAdminAIStatus,
  handleAdminBroadcast,
  processBroadcast,
  handleAdminBlock,
  handleAdminUnblock,
  processBlockAction
} = require('./admin/admin');
const { languageKeyboard, settingsKeyboard, mainMenu } = require('./keyboards/menu');
const userService = require('./services/userService');
const { t } = require('./locales');

if (!config.botToken) {
  console.error('❌ BOT_TOKEN is not set in .env file!');
  console.error('Please copy .env.example to .env and add your bot token from @BotFather');
  process.exit(1);
}

const bot = new Telegraf(config.botToken);

// Middleware: update last active
bot.use(async (ctx, next) => {
  if (ctx.from) {
    try {
      const user = userService.getUser(ctx.from.id);
      if (user) {
        userService.getOrCreateUser(ctx.from); // updates last_active
      }
    } catch (e) {}
  }
  return next();
});

// Commands
bot.start(handleStart);
bot.help(handleHelp);
bot.command('new', handleNewChat);
bot.command('language', async (ctx) => {
  await ctx.reply(t('uz', 'chooseLanguage'), languageKeyboard());
});
bot.command('admin', handleAdmin);

// Callback queries
bot.action(/^lang_(uz|ru|en)$/, handleLanguageSelect);

bot.action('change_lang', async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.reply(t('uz', 'chooseLanguage'), languageKeyboard());
});

bot.action('back_main', async (ctx) => {
  const user = userService.getUser(ctx.from.id);
  const lang = user?.language || 'uz';
  await ctx.answerCbQuery();
  try {
    await ctx.deleteMessage();
  } catch (e) {}
  await ctx.reply(t(lang, 'welcome'), mainMenu(lang));
});

bot.action('admin_stats', handleAdminStats);
bot.action('admin_ai_status', handleAdminAIStatus);
bot.action('admin_broadcast', handleAdminBroadcast);
bot.action('admin_block', handleAdminBlock);
bot.action('admin_unblock', handleAdminUnblock);

// Text messages
bot.on('text', async (ctx) => {
  // Admin broadcast / block flows first
  if (await processBroadcast(ctx)) return;
  if (await processBlockAction(ctx)) return;
  
  // Normal message handling
  await handleMessage(ctx);
});

// Error handling
bot.catch((err, ctx) => {
  console.error('Bot error:', err);
  try {
    const user = userService.getUser(ctx.from?.id);
    const lang = user?.language || 'uz';
    ctx.reply(t(lang, 'error')).catch(() => {});
  } catch (e) {}
});

// ===================== Express Web Server (Mini App) =====================
const app = express();

app.use(helmet({
  contentSecurityPolicy: false // Allow Telegram Mini App
}));
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Rate limiting for API
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: { error: 'Too many requests' }
});

app.use('/api/', apiLimiter);

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', name: 'AIVORA AI', free: true });
});

// Stats endpoint (public basic)
app.get('/api/stats', (req, res) => {
  try {
    const stats = userService.getStats();
    res.json({
      totalUsers: stats.total,
      free: true,
      languages: ['uz', 'ru', 'en']
    });
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
});

// AI status
app.get('/api/ai-status', async (req, res) => {
  try {
    const aiService = require('./services/aiService');
    const status = await aiService.checkAIStatus();
    res.json(status);
  } catch (e) {
    res.status(500).json({ available: false, message: e.message });
  }
});

// Fallback to index.html for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start everything
async function start() {
  // Launch bot
  bot.launch().then(() => {
    console.log('✅ AIVORA AI Telegram Bot started successfully!');
    console.log(`🤖 Bot username: @${config.botUsername}`);
    console.log(`🌍 Languages: Uzbek, Russian, English`);
    console.log(`💰 Completely FREE - No credits, no payments`);
  }).catch(err => {
    console.error('Failed to start bot:', err.message);
    process.exit(1);
  });
  
  // Start web server
  app.listen(config.port, () => {
    console.log(`🌐 Web interface running on http://localhost:${config.port}`);
    console.log(`📱 Mini App ready at ${config.baseUrl}`);
  });
  
  // Graceful stop
  process.once('SIGINT', () => bot.stop('SIGINT'));
  process.once('SIGTERM', () => bot.stop('SIGTERM'));
}

start();
