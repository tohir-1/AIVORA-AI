module.exports = {
  // Start & Welcome
  welcome: `🇺🇿 Assalomu alaykum!
AIVORA AI botiga xush kelibsiz!

Men sizning bepul sun'iy intellekt yordamchingizman.

Quyidagi imkoniyatlardan foydalanishingiz mumkin:

🤖 AI Chat
✍️ AI Writer
💻 AI Coder
🌐 AI Translator
📱 AI Social
📄 AI Summary
💡 AI Ideas

AIVORA AI — har doim bepul!`,

  chooseLanguage: '🌐 Tilni tanlang / Выберите язык / Choose language:',
  languageSet: '✅ Til o\'zbekcha qilib o\'rnatildi!',
  
  // Main Menu
  menu: {
    chat: '🤖 AI Chat',
    writer: '✍️ AI Writer',
    coder: '💻 AI Coder',
    translator: '🌐 Translator',
    social: '📱 Social Media',
    summary: '📄 Summary',
    ideas: '💡 Idea Generator',
    settings: '⚙️ Settings',
    invite: '👥 Invite Friends',
    about: 'ℹ️ About',
    back: '⬅️ Orqaga',
    newChat: '🆕 Yangi suhbat',
    home: '🏠 Bosh menyu'
  },

  // Mode descriptions
  modes: {
    chat: '🤖 AI Chat rejimiga o\'tdingiz.\nSavolingizni yozing, men javob beraman!\n\nYangi suhbat boshlash uchun /newbuyrug\'ini yuboring.',
    writer: '✍️ AI Writer rejimiga o\'tdingiz.\nNima yozishni xohlaysiz?\n\nMasalan:\n• Insho yoz\n• Telegram post yoz\n• Reklama matni yoz\n• YouTube ssenariysi yoz',
    coder: '💻 AI Coder rejimiga o\'tdingiz.\nKod yozish, tushuntirish yoki optimallashtirish uchun so\'rov yuboring.\n\nMasalan:\n• Python da calculator yoz\n• HTML CSS bilan landing page\n• Bu kodni tushuntir: ...',
    translator: '🌐 AI Translator rejimiga o\'tdingiz.\nTarjima qilish uchun matnni yuboring.\n\nMasalan:\n• UZ→EN: Salom, qalaysan?\n• RU→UZ: Привет, как дела?\n• EN→RU: Hello, how are you?',
    social: '📱 AI Social rejimiga o\'tdingiz.\nIjtimoiy tarmoqlar uchun kontent yarating.\n\nMasalan:\n• Instagram bio yoz\n• Telegram kanal tavsifi\n• TikTok ssenariysi\n• Username g\'oyalari',
    summary: '📄 AI Summary rejimiga o\'tdingiz.\nUzun matnni yuboring, men qisqartiraman, tahlil qilaman yoki xulosa chiqaraman.',
    ideas: '💡 AI Idea Generator rejimiga o\'tdingiz.\nG\'oya so\'rang!\n\nMasalan:\n• Biznes g\'oyalari\n• Telegram bot g\'oyalari\n• Startap g\'oyalari\n• Kontent g\'oyalari'
  },

  // Responses
  thinking: '⏳ O\'ylayapman...',
  error: '❌ Xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.',
  aiUnavailable: '⚠️ AI xizmati hozircha mavjud emas.\n\nIltimos, keyinroq qayta urinib ko\'ring yoki admin bilan bog\'laning.\n\nAIVORA AI — bepul xizmat.',
  rateLimited: '⏱ Juda ko\'p so\'rov yubordingiz. 1 daqiqa kutib turing.',
  blocked: '🚫 Siz bloklangansiz. Admin bilan bog\'laning.',
  emptyMessage: 'Iltimos, matn yuboring.',
  conversationCleared: '✅ Suhbat tozalandi. Yangi suhbat boshlandi!',
  
  // Settings
  settingsTitle: '⚙️ Sozlamalar',
  currentLanguage: 'Hozirgi til: O\'zbekcha 🇺🇿',
  changeLanguage: '🌐 Tilni o\'zgartirish',
  
  // Invite / Referral
  inviteTitle: '👥 Do\'stlarni taklif qiling!',
  inviteText: (link, count) => `Sizning shaxsiy taklif havolangiz:

${link}

📊 Siz taklif qilgan do\'stlar: ${count}

Do\'stlaringizni taklif qiling va AIVORA AI ni birga o\'rganing!
(Hech qanday mukofot yo\'q — faqat bepul AI xizmatini ulashing 😊)`,
  
  // About
  about: `ℹ️ AIVORA AI haqida

AIVORA AI — mutlaqo bepul sun'iy intellekt yordamchisi.

✨ Imkoniyatlar:
• AI Chat — suhbat
• AI Writer — matn yozish
• AI Coder — kod yozish
• Translator — tarjima
• Social Media — kontent
• Summary — qisqartirish
• Idea Generator — g\'oyalar

🌍 Tillar: O\'zbekcha, Русский, English
💰 Narx: 100% BEPUL
🚫 Kredit, premium yoki to\'lov yo\'q

AIVORA AI — har doim bepul!`,

  // Admin
  adminOnly: '⛔ Bu buyruq faqat adminlar uchun.',
  adminPanel: '🛠 Admin Panel',
  stats: (total, today, active, referrals) => `📊 Statistika:

👥 Jami foydalanuvchilar: ${total}
📅 Bugungi yangilar: ${today}
🟢 Faol (7 kun): ${active}
🔗 Jami referallar: ${referrals}`,
  
  // Writer sub modes
  writerPrompt: (type) => {
    const prompts = {
      essay: 'Insho mavzusini yozing:',
      article: 'Maqola mavzusini yozing:',
      post: 'Telegram post mavzusini yozing:',
      ad: 'Reklama mahsulot/xizmatini yozing:',
      youtube: 'YouTube video mavzusini yozing:',
      caption: 'Instagram post haqida yozing:'
    };
    return prompts[type] || 'Nima yozishni xohlaysiz?';
  },

  help: `ℹ️ Yordam

/start — Botni qayta ishga tushirish
/new — Yangi suhbat boshlash
/language — Tilni o\'zgartirish
/help — Yordam

Asosiy menyudan istalgan rejimni tanlang va so\'rovingizni yozing.

AIVORA AI — har doim bepul!`
};
