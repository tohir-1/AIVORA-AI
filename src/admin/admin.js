const { t } = require('../locales');
const { adminKeyboard } = require('../keyboards/menu');
const userService = require('../services/userService');
const aiService = require('../services/aiService');
const config = require('../config/config');
const { stmts, db } = require('../database/db');

function isAdmin(userId) {
  return config.adminIds.includes(userId);
}

async function handleAdmin(ctx) {
  if (!isAdmin(ctx.from.id)) {
    const user = userService.getUser(ctx.from.id);
    const lang = user?.language || 'uz';
    return ctx.reply(t(lang, 'adminOnly'));
  }
  
  const user = userService.getUser(ctx.from.id);
  const lang = user?.language || 'uz';
  
  await ctx.reply(t(lang, 'adminPanel'), adminKeyboard(lang));
}

async function handleAdminStats(ctx) {
  if (!isAdmin(ctx.from.id)) return ctx.answerCbQuery('Admin only');
  
  const stats = userService.getStats();
  const user = userService.getUser(ctx.from.id);
  const lang = user?.language || 'uz';
  
  await ctx.answerCbQuery();
  await ctx.reply(t(lang, 'stats', stats.total, stats.today, stats.active, stats.referrals));
}

async function handleAdminAIStatus(ctx) {
  if (!isAdmin(ctx.from.id)) return ctx.answerCbQuery('Admin only');
  
  const status = await aiService.checkAIStatus();
  await ctx.answerCbQuery();
  await ctx.reply(`🤖 AI Status:\n\nProvider: ${status.provider}\nAvailable: ${status.available ? '✅ Yes' : '❌ No'}\n\n${status.message}`);
}

// Simple broadcast state
const broadcastState = new Map();

async function handleAdminBroadcast(ctx) {
  if (!isAdmin(ctx.from.id)) return ctx.answerCbQuery('Admin only');
  
  broadcastState.set(ctx.from.id, true);
  await ctx.answerCbQuery();
  await ctx.reply('📢 Broadcast mode.\nSend the message you want to broadcast to all users.\nSend /cancel to cancel.');
}

async function processBroadcast(ctx) {
  if (!broadcastState.get(ctx.from.id)) return false;
  if (!isAdmin(ctx.from.id)) return false;
  
  if (ctx.message.text === '/cancel') {
    broadcastState.delete(ctx.from.id);
    await ctx.reply('Broadcast cancelled.');
    return true;
  }
  
  broadcastState.delete(ctx.from.id);
  
  const message = ctx.message.text;
  const users = db.prepare('SELECT telegram_id FROM users WHERE is_blocked = 0').all();
  
  let success = 0;
  let failed = 0;
  
  await ctx.reply(`Broadcasting to ${users.length} users...`);
  
  for (const u of users) {
    try {
      await ctx.telegram.sendMessage(u.telegram_id, `📢 ${message}`);
      success++;
    } catch (e) {
      failed++;
    }
    // Small delay to avoid flood
    await new Promise(r => setTimeout(r, 50));
  }
  
  await ctx.reply(`✅ Broadcast done!\nSuccess: ${success}\nFailed: ${failed}`);
  return true;
}

// Block / Unblock simple flow
const blockState = new Map();

async function handleAdminBlock(ctx) {
  if (!isAdmin(ctx.from.id)) return ctx.answerCbQuery('Admin only');
  blockState.set(ctx.from.id, 'block');
  await ctx.answerCbQuery();
  await ctx.reply('🚫 Send the Telegram ID of the user to block.\n/cancel to cancel.');
}

async function handleAdminUnblock(ctx) {
  if (!isAdmin(ctx.from.id)) return ctx.answerCbQuery('Admin only');
  blockState.set(ctx.from.id, 'unblock');
  await ctx.answerCbQuery();
  await ctx.reply('✅ Send the Telegram ID of the user to unblock.\n/cancel to cancel.');
}

async function processBlockAction(ctx) {
  const state = blockState.get(ctx.from.id);
  if (!state || !isAdmin(ctx.from.id)) return false;
  
  if (ctx.message.text === '/cancel') {
    blockState.delete(ctx.from.id);
    await ctx.reply('Cancelled.');
    return true;
  }
  
  const targetId = parseInt(ctx.message.text.trim(), 10);
  if (isNaN(targetId)) {
    await ctx.reply('Invalid ID. Send a number.');
    return true;
  }
  
  blockState.delete(ctx.from.id);
  
  if (state === 'block') {
    userService.blockUser(targetId, 'Blocked by admin', ctx.from.id);
    await ctx.reply(`User ${targetId} has been blocked.`);
  } else {
    userService.unblockUser(targetId);
    await ctx.reply(`User ${targetId} has been unblocked.`);
  }
  
  return true;
}

module.exports = {
  isAdmin,
  handleAdmin,
  handleAdminStats,
  handleAdminAIStatus,
  handleAdminBroadcast,
  processBroadcast,
  handleAdminBlock,
  handleAdminUnblock,
  processBlockAction
};
