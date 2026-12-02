# ✦ AIVORA AI

**Completely Free Multilingual Telegram AI Bot**

🇺🇿 O'zbekcha | 🇷🇺 Русский | 🇬🇧 English

> No credits. No premium. No payments. Always free.

---

## Features

- 🤖 **AI Chat** — Natural conversations with context memory
- ✍️ **AI Writer** — Essays, articles, posts, ads, YouTube scripts, captions
- 💻 **AI Coder** — HTML, CSS, JavaScript, Python code generation & explanation
- 🌐 **AI Translator** — Uzbek ↔ Russian ↔ English
- 📱 **AI Social** — Instagram bio, Telegram descriptions, TikTok scripts, usernames
- 📄 **AI Summary** — Summarize, extract key points, analyze texts
- 💡 **Idea Generator** — Business, startup, bot, content ideas
- 👥 **Referral System** — Optional invite links (no rewards)
- 🛠 **Admin Panel** — Stats, broadcast, block/unblock users
- 🌐 **Web Interface** — Modern dark landing page + Mini App ready

---

## Tech Stack

- **Backend:** Node.js + Telegraf.js
- **Database:** SQLite (better-sqlite3)
- **AI:** Ollama (local free) / Groq free tier / Hugging Face / OpenAI-compatible
- **Web:** Express + modern HTML/CSS/JS

---

## Quick Start (Windows / Linux / macOS)

### 1. Requirements

- Node.js 18+ ([download](https://nodejs.org))
- Telegram Bot Token from [@BotFather](https://t.me/BotFather)
- (Recommended) [Ollama](https://ollama.com) for fully free local AI

### 2. Install

```bash
# Clone or extract the project
cd AIVORA-AI

# Install dependencies
npm install

# Copy environment file
copy .env.example .env        # Windows
# cp .env.example .env        # Linux/macOS
```

### 3. Configure `.env`

Open `.env` and set:

```env
BOT_TOKEN=123456:ABC-your-real-token-from-BotFather
ADMIN_IDS=your_telegram_id
BOT_USERNAME=YourBotUsername
```

**Get your Telegram ID:** message [@userinfobot](https://t.me/userinfobot)

### 4. AI Setup (choose one)

#### Option A — Ollama (Recommended, 100% free, local)

1. Install Ollama from https://ollama.com
2. Run a model:
   ```bash
   ollama pull llama3.2
   ollama serve
   ```
3. In `.env`:
   ```env
   AI_PROVIDER=ollama
   OLLAMA_MODEL=llama3.2
   ```

#### Option B — Groq (Free tier, cloud)

1. Get free API key at https://console.groq.com
2. In `.env`:
   ```env
   AI_PROVIDER=groq
   GROQ_API_KEY=gsk_your_key
   ```

#### Option C — Hugging Face

```env
AI_PROVIDER=huggingface
HF_API_KEY=hf_your_key
```

### 5. Run

```bash
npm start
```

You should see:

```
✅ AIVORA AI Telegram Bot started successfully!
🌐 Web interface running on http://localhost:3000
```

Open Telegram, find your bot and press **Start**.

---

## Project Structure

```
AIVORA-AI/
├── src/
│   ├── bot.js              # Main entry + Express server
│   ├── config/config.js
│   ├── database/
│   │   ├── db.js
│   │   └── schema.sql
│   ├── handlers/
│   │   ├── start.js
│   │   └── chat.js
│   ├── services/
│   │   ├── aiService.js
│   │   ├── userService.js
│   │   └── referralService.js
│   ├── keyboards/menu.js
│   ├── locales/            # uz.js, ru.js, en.js
│   └── admin/admin.js
├── public/                 # Web interface
├── data/                   # SQLite database (auto-created)
├── .env.example
├── package.json
└── README.md
```

---

## Admin Commands

- `/admin` — Open admin panel
- Stats, Broadcast message, Block/Unblock users, AI status

Only users listed in `ADMIN_IDS` can access.

---

## Deployment

### Railway / Render / Fly.io

1. Push code to GitHub (do **not** commit `.env`)
2. Create new project
3. Set environment variables from `.env.example`
4. Start command: `npm start`
5. For Ollama you need a VPS with GPU or use cloud AI providers (Groq/HF)

### VPS (Ubuntu)

```bash
# Install Node
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install Ollama (optional)
curl -fsSL https://ollama.com/install.sh | sh
ollama pull llama3.2

# Run with PM2
npm install -g pm2
cd AIVORA-AI
npm install
pm2 start src/bot.js --name aivora
pm2 save
```

---

## Important Notes

- **100% Free** — There is no credit system, no premium, no payments.
- If the AI provider is unavailable, the bot clearly tells the user.
- Never put paid APIs and pretend they are free.
- Rate limiting is enabled to prevent abuse.
- Database is SQLite — easy backup (copy `data/aivora.db`).

---

## License

MIT — Use freely, modify, deploy.

---

**AIVORA AI — Always Free** ✨
