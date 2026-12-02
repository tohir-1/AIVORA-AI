const { stmts } = require('../database/db');
const { v4: uuidv4 } = require('uuid');

function generateReferralCode() {
  return uuidv4().replace(/-/g, '').substring(0, 10);
}

function getOrCreateUser(from, startPayload = null) {
  let user = stmts.getUser.get(from.id);
  
  if (user) {
    stmts.updateLastActive.run(from.id);
    return user;
  }
  
  // New user
  const referralCode = generateReferralCode();
  let referredBy = null;
  
  if (startPayload) {
    // Check if payload is a valid referral code
    const referrer = stmts.getUserByReferralCode.get(startPayload);
    if (referrer && referrer.telegram_id !== from.id) {
      referredBy = referrer.telegram_id;
    }
  }
  
  try {
    stmts.createUser.run(
      from.id,
      from.first_name || '',
      from.last_name || '',
      from.username || '',
      'uz', // default language
      referralCode,
      referredBy
    );
    
    // Record referral if applicable
    if (referredBy) {
      try {
        stmts.createReferral.run(referredBy, from.id);
        stmts.updateReferralCount.run(referredBy);
      } catch (e) {
        // Already referred or error - ignore
      }
    }
    
    user = stmts.getUser.get(from.id);
  } catch (err) {
    // Race condition - user might have been created
    user = stmts.getUser.get(from.id);
  }
  
  return user;
}

function setLanguage(telegramId, lang) {
  if (!['uz', 'ru', 'en'].includes(lang)) return false;
  stmts.updateUserLanguage.run(lang, telegramId);
  return true;
}

function getUser(telegramId) {
  return stmts.getUser.get(telegramId);
}

function isUserBlocked(telegramId) {
  const user = stmts.getUser.get(telegramId);
  return user && user.is_blocked === 1;
}

function blockUser(telegramId, reason, adminId) {
  stmts.blockUser.run(telegramId);
  stmts.addBlocked.run(telegramId, reason || 'Blocked by admin', adminId);
}

function unblockUser(telegramId) {
  stmts.unblockUser.run(telegramId);
  stmts.removeBlocked.run(telegramId);
}

function getStats() {
  const total = stmts.getAllUsersCount.get().count;
  const today = stmts.getTodayUsersCount.get().count;
  const active = stmts.getActiveUsersCount.get().count;
  
  // Get total referrals
  const { db } = require('../database/db');
  const refResult = db.prepare('SELECT COUNT(*) as count FROM referrals').get();
  
  return {
    total,
    today,
    active,
    referrals: refResult.count
  };
}

function getReferralLink(user, botUsername) {
  return `https://t.me/${botUsername}?start=${user.referral_code}`;
}

function checkRateLimit(userId, limit = 20) {
  stmts.upsertRateLimit.run(userId);
  const record = stmts.getRateLimit.get(userId);
  
  if (!record) return true;
  
  // Check if window expired
  const windowStart = new Date(record.window_start + 'Z');
  const now = new Date();
  const diffMs = now - windowStart;
  
  if (diffMs > 60000) {
    return true; // Window expired
  }
  
  return record.request_count <= limit;
}

module.exports = {
  getOrCreateUser,
  setLanguage,
  getUser,
  isUserBlocked,
  blockUser,
  unblockUser,
  getStats,
  getReferralLink,
  checkRateLimit,
  generateReferralCode
};
