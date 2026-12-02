const { stmts } = require('../database/db');
const userService = require('./userService');

function getReferralStats(telegramId) {
  const user = userService.getUser(telegramId);
  if (!user) return { count: 0, link: '' };
  
  const count = user.referral_count || 0;
  return { count, code: user.referral_code };
}

function getTopReferrers() {
  return stmts.getTopReferrers.all();
}

module.exports = {
  getReferralStats,
  getTopReferrers
};
