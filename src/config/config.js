require('dotenv').config();

const config = {
  botToken: process.env.BOT_TOKEN || '',
  adminIds: (process.env.ADMIN_IDS || '')
    .split(',')
    .map(id => parseInt(id.trim(), 10))
    .filter(id => !isNaN(id)),
  botUsername: process.env.BOT_USERNAME || 'AivoraAI_Bot',
  port: parseInt(process.env.PORT || '3000', 10),
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  
  ai: {
    provider: process.env.AI_PROVIDER || 'ollama',
    ollama: {
      baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
      model: process.env.OLLAMA_MODEL || 'llama3.2'
    },
    groq: {
      apiKey: process.env.GROQ_API_KEY || '',
      model: process.env.GROQ_MODEL || 'llama-3.1-8b-instant'
    },
    huggingface: {
      apiKey: process.env.HF_API_KEY || '',
      model: process.env.HF_MODEL || 'meta-llama/Meta-Llama-3-8B-Instruct'
    },
    openaiCompatible: {
      url: process.env.OPENAI_COMPATIBLE_URL || '',
      key: process.env.OPENAI_COMPATIBLE_KEY || '',
      model: process.env.OPENAI_COMPATIBLE_MODEL || ''
    }
  },
  
  rateLimitPerMinute: parseInt(process.env.RATE_LIMIT_PER_MINUTE || '20', 10),
  maxHistoryMessages: parseInt(process.env.MAX_HISTORY_MESSAGES || '20', 10),
  databasePath: process.env.DATABASE_PATH || './data/aivora.db'
};

module.exports = config;
