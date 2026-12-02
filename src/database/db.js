const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const path = require('path');
const config = require('../config/config');

// Ensure data directory exists
const dataDir = path.dirname(config.databasePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new DatabaseSync(config.databasePath);

// Enable foreign keys
db.exec('PRAGMA foreign_keys = ON;');
db.exec('PRAGMA journal_mode = WAL;');

// Initialize schema
const schemaPath = path.join(__dirname, 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');
db.exec(schema);

// Helper to create prepared-like statements compatible with previous API
function prepare(sql) {
  return {
    get: (...params) => {
      const stmt = db.prepare(sql);
      return stmt.get(...params);
    },
    all: (...params) => {
      const stmt = db.prepare(sql);
      return stmt.all(...params);
    },
    run: (...params) => {
      const stmt = db.prepare(sql);
      const result = stmt.run(...params);
      return {
        lastInsertRowid: Number(result.lastInsertRowid),
        changes: result.changes
      };
    }
  };
}

const stmts = {
  // Users
  getUser: prepare('SELECT * FROM users WHERE telegram_id = ?'),
  createUser: prepare(`
    INSERT INTO users (telegram_id, first_name, last_name, username, language, referral_code, referred_by)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `),
  updateUserLanguage: prepare("UPDATE users SET language = ?, last_active = datetime('now') WHERE telegram_id = ?"),
  updateLastActive: prepare("UPDATE users SET last_active = datetime('now') WHERE telegram_id = ?"),
  updateReferralCount: prepare('UPDATE users SET referral_count = referral_count + 1 WHERE telegram_id = ?'),
  getUserByReferralCode: prepare('SELECT * FROM users WHERE referral_code = ?'),
  getAllUsersCount: prepare('SELECT COUNT(*) as count FROM users'),
  getTodayUsersCount: prepare("SELECT COUNT(*) as count FROM users WHERE date(created_at) = date('now')"),
  getActiveUsersCount: prepare("SELECT COUNT(*) as count FROM users WHERE datetime(last_active) > datetime('now', '-7 days')"),
  blockUser: prepare('UPDATE users SET is_blocked = 1 WHERE telegram_id = ?'),
  unblockUser: prepare('UPDATE users SET is_blocked = 0 WHERE telegram_id = ?'),
  isBlocked: prepare('SELECT is_blocked FROM users WHERE telegram_id = ?'),
  
  // Referrals
  createReferral: prepare('INSERT INTO referrals (referrer_id, referred_id) VALUES (?, ?)'),
  getReferralCount: prepare('SELECT COUNT(*) as count FROM referrals WHERE referrer_id = ?'),
  getTopReferrers: prepare(`
    SELECT u.telegram_id, u.first_name, u.username, u.referral_count
    FROM users u
    WHERE u.referral_count > 0
    ORDER BY u.referral_count DESC
    LIMIT 10
  `),
  
  // Conversations
  createConversation: prepare(`
    INSERT INTO conversations (user_id, mode, title) VALUES (?, ?, ?)
  `),
  getActiveConversation: prepare(`
    SELECT * FROM conversations 
    WHERE user_id = ? AND mode = ? 
    ORDER BY updated_at DESC LIMIT 1
  `),
  updateConversation: prepare("UPDATE conversations SET updated_at = datetime('now') WHERE id = ?"),
  deleteConversations: prepare('DELETE FROM conversations WHERE user_id = ? AND mode = ?'),
  
  // Messages
  addMessage: prepare(`
    INSERT INTO messages (conversation_id, role, content) VALUES (?, ?, ?)
  `),
  getMessages: prepare(`
    SELECT role, content FROM messages 
    WHERE conversation_id = ? 
    ORDER BY created_at ASC
  `),
  getRecentMessages: prepare(`
    SELECT role, content FROM messages 
    WHERE conversation_id = ? 
    ORDER BY created_at DESC LIMIT ?
  `),
  
  // Rate limiting
  getRateLimit: prepare('SELECT * FROM rate_limits WHERE user_id = ?'),
  upsertRateLimit: prepare(`
    INSERT INTO rate_limits (user_id, request_count, window_start)
    VALUES (?, 1, datetime('now'))
    ON CONFLICT(user_id) DO UPDATE SET
      request_count = CASE
        WHEN datetime(window_start) < datetime('now', '-1 minute') THEN 1
        ELSE request_count + 1
      END,
      window_start = CASE
        WHEN datetime(window_start) < datetime('now', '-1 minute') THEN datetime('now')
        ELSE window_start
      END
  `),
  
  // Blocked users table
  addBlocked: prepare(`
    INSERT OR REPLACE INTO blocked_users (telegram_id, reason, blocked_by) VALUES (?, ?, ?)
  `),
  removeBlocked: prepare('DELETE FROM blocked_users WHERE telegram_id = ?'),
  getBlocked: prepare('SELECT * FROM blocked_users WHERE telegram_id = ?')
};

module.exports = { db, stmts };
