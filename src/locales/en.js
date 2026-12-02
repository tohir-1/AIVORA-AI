module.exports = {
  welcome: `🇬🇧 Hello!
Welcome to AIVORA AI!

I am your completely free AI assistant.

You can use the following features:

🤖 AI Chat
✍️ AI Writer
💻 AI Coder
🌐 AI Translator
📱 AI Social
📄 AI Summary
💡 AI Ideas

AIVORA AI — always free!`,

  chooseLanguage: '🌐 Tilni tanlang / Выберите язык / Choose language:',
  languageSet: '✅ Language set to English!',
  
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
    back: '⬅️ Back',
    newChat: '🆕 New Chat',
    home: '🏠 Main Menu'
  },

  modes: {
    chat: '🤖 You entered AI Chat mode.\nWrite your question and I will answer!\n\nSend /new to start a new conversation.',
    writer: '✍️ You entered AI Writer mode.\nWhat would you like me to write?\n\nExamples:\n• Write an essay\n• Write a Telegram post\n• Write an ad text\n• YouTube video script',
    coder: '💻 You entered AI Coder mode.\nSend a request to write, explain or optimize code.\n\nExamples:\n• Write a calculator in Python\n• HTML CSS landing page\n• Explain this code: ...',
    translator: '🌐 You entered AI Translator mode.\nSend text to translate.\n\nExamples:\n• UZ→EN: Salom, qalaysan?\n• RU→UZ: Привет, как дела?\n• EN→RU: Hello, how are you?',
    social: '📱 You entered AI Social mode.\nCreate content for social media.\n\nExamples:\n• Instagram bio\n• Telegram channel description\n• TikTok script\n• Username ideas',
    summary: '📄 You entered AI Summary mode.\nSend a long text — I will summarize, analyze or extract key points.',
    ideas: '💡 You entered AI Idea Generator mode.\nAsk for ideas!\n\nExamples:\n• Business ideas\n• Telegram bot ideas\n• Startup ideas\n• Content ideas'
  },

  thinking: '⏳ Thinking...',
  error: '❌ An error occurred. Please try again.',
  aiUnavailable: '⚠️ AI service is currently unavailable.\n\nPlease try again later or contact the admin.\n\nAIVORA AI — free service.',
  rateLimited: '⏱ Too many requests. Please wait 1 minute.',
  blocked: '🚫 You are blocked. Contact the administrator.',
  emptyMessage: 'Please send some text.',
  conversationCleared: '✅ Conversation cleared. New chat started!',
  
  settingsTitle: '⚙️ Settings',
  currentLanguage: 'Current language: English 🇬🇧',
  changeLanguage: '🌐 Change language',
  
  inviteTitle: '👥 Invite Friends!',
  inviteText: (link, count) => `Your personal referral link:

${link}

📊 Friends you invited: ${count}

Invite your friends and explore AIVORA AI together!
(No rewards — just share the free AI service 😊)`,
  
  about: `ℹ️ About AIVORA AI

AIVORA AI is a completely free AI assistant.

✨ Features:
• AI Chat — conversation
• AI Writer — text writing
• AI Coder — code generation
• Translator — translation
• Social Media — content
• Summary — summarization
• Idea Generator — ideas

🌍 Languages: O'zbekcha, Русский, English
💰 Price: 100% FREE
🚫 No credits, premium or payments

AIVORA AI — always free!`,

  adminOnly: '⛔ This command is for admins only.',
  adminPanel: '🛠 Admin Panel',
  stats: (total, today, active, referrals) => `📊 Statistics:

👥 Total users: ${total}
📅 New today: ${today}
🟢 Active (7 days): ${active}
🔗 Total referrals: ${referrals}`,

  help: `ℹ️ Help

/start — Restart the bot
/new — Start a new chat
/language — Change language
/help — Help

Select any mode from the main menu and send your request.

AIVORA AI — always free!`
};
