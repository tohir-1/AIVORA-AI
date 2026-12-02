module.exports = {
  welcome: `🇷🇺 Здравствуйте!
Добро пожаловать в AIVORA AI!

Я ваш бесплатный помощник на основе искусственного интеллекта.

Вы можете использовать следующие возможности:

🤖 AI Chat
✍️ AI Writer
💻 AI Coder
🌐 AI Translator
📱 AI Social
📄 AI Summary
💡 AI Ideas

AIVORA AI — всегда бесплатно!`,

  chooseLanguage: '🌐 Tilni tanlang / Выберите язык / Choose language:',
  languageSet: '✅ Язык установлен: Русский!',
  
  menu: {
    chat: '🤖 AI Chat',
    writer: '✍️ AI Writer',
    coder: '💻 AI Coder',
    translator: '🌐 Translator',
    social: '📱 Social Media',
    summary: '📄 Summary',
    ideas: '💡 Idea Generator',
    settings: '⚙️ Настройки',
    invite: '👥 Пригласить друзей',
    about: 'ℹ️ О боте',
    back: '⬅️ Назад',
    newChat: '🆕 Новый чат',
    home: '🏠 Главное меню'
  },

  modes: {
    chat: '🤖 Вы перешли в режим AI Chat.\nНапишите ваш вопрос, я отвечу!\n\nДля нового чата отправьте /new',
    writer: '✍️ Вы перешли в режим AI Writer.\nЧто вы хотите написать?\n\nНапример:\n• Напиши сочинение\n• Напиши Telegram пост\n• Напиши рекламный текст\n• Сценарий для YouTube',
    coder: '💻 Вы перешли в режим AI Coder.\nОтправьте запрос на написание, объяснение или оптимизацию кода.\n\nНапример:\n• Напиши калькулятор на Python\n• HTML CSS лендинг\n• Объясни этот код: ...',
    translator: '🌐 Вы перешли в режим AI Translator.\nОтправьте текст для перевода.\n\nНапример:\n• UZ→EN: Salom, qalaysan?\n• RU→UZ: Привет, как дела?\n• EN→RU: Hello, how are you?',
    social: '📱 Вы перешли в режим AI Social.\nСоздайте контент для соцсетей.\n\nНапример:\n• Instagram био\n• Описание Telegram канала\n• Сценарий для TikTok\n• Идеи для username',
    summary: '📄 Вы перешли в режим AI Summary.\nОтправьте длинный текст — я сокращу, проанализирую или сделаю выводы.',
    ideas: '💡 Вы перешли в режим AI Idea Generator.\nЗапросите идеи!\n\nНапример:\n• Бизнес идеи\n• Идеи Telegram ботов\n• Идеи стартапов\n• Идеи контента'
  },

  thinking: '⏳ Думаю...',
  error: '❌ Произошла ошибка. Пожалуйста, попробуйте снова.',
  aiUnavailable: '⚠️ AI сервис временно недоступен.\n\nПожалуйста, попробуйте позже или свяжитесь с администратором.\n\nAIVORA AI — бесплатный сервис.',
  rateLimited: '⏱ Слишком много запросов. Подождите 1 минуту.',
  blocked: '🚫 Вы заблокированы. Свяжитесь с администратором.',
  emptyMessage: 'Пожалуйста, отправьте текст.',
  conversationCleared: '✅ Чат очищен. Начат новый разговор!',
  
  settingsTitle: '⚙️ Настройки',
  currentLanguage: 'Текущий язык: Русский 🇷🇺',
  changeLanguage: '🌐 Изменить язык',
  
  inviteTitle: '👥 Пригласите друзей!',
  inviteText: (link, count) => `Ваша личная реферальная ссылка:

${link}

📊 Вы пригласили друзей: ${count}

Приглашайте друзей и изучайте AIVORA AI вместе!
(Никаких наград — просто делитесь бесплатным AI 😊)`,
  
  about: `ℹ️ О AIVORA AI

AIVORA AI — полностью бесплатный AI-помощник.

✨ Возможности:
• AI Chat — общение
• AI Writer — написание текстов
• AI Coder — написание кода
• Translator — перевод
• Social Media — контент
• Summary — сокращение
• Idea Generator — идеи

🌍 Языки: O'zbekcha, Русский, English
💰 Цена: 100% БЕСПЛАТНО
🚫 Нет кредитов, премиума или платежей

AIVORA AI — всегда бесплатно!`,

  adminOnly: '⛔ Эта команда только для администраторов.',
  adminPanel: '🛠 Панель администратора',
  stats: (total, today, active, referrals) => `📊 Статистика:

👥 Всего пользователей: ${total}
📅 Новых сегодня: ${today}
🟢 Активных (7 дней): ${active}
🔗 Всего рефералов: ${referrals}`,

  help: `ℹ️ Помощь

/start — Перезапустить бота
/new — Начать новый чат
/language — Изменить язык
/help — Помощь

Выберите любой режим из главного меню и напишите запрос.

AIVORA AI — всегда бесплатно!`
};
