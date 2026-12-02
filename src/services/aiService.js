const config = require('../config/config');
const { stmts } = require('../database/db');

// System prompts for different modes
const SYSTEM_PROMPTS = {
  chat: {
    uz: 'Sen foydali, do\'stona va aqlli AI yordamchisan. O\'zbek tilida javob ber. Qisqa va aniq bo\'l. AIVORA AI nomli bepul bot sifatida ishlaysan.',
    ru: 'Ты полезный, дружелюбный и умный AI-помощник. Отвечай на русском языке. Будь кратким и точным. Ты работаешь как бесплатный бот AIVORA AI.',
    en: 'You are a helpful, friendly and smart AI assistant. Answer in English. Be concise and accurate. You work as the free AIVORA AI bot.'
  },
  writer: {
    uz: 'Sen professional yozuvchisan. Insho, maqola, post, reklama, ssenariy va boshqa matnlarni yuqori sifatda yoz. O\'zbek tilida yoz agar so\'ralmasa.',
    ru: 'Ты профессиональный писатель. Пиши эссе, статьи, посты, рекламу, сценарии и другие тексты высокого качества. Пиши на русском, если не указано иное.',
    en: 'You are a professional writer. Write essays, articles, posts, ads, scripts and other high-quality texts. Write in English unless specified otherwise.'
  },
  coder: {
    uz: 'Sen tajribali dasturchisan. Kod yoz, tushuntir, optimallashtir. Kodni to\'g\'ri formatda (markdown code block) qaytar. Tilni aniqlashga harakat qil.',
    ru: 'Ты опытный программист. Пиши код, объясняй, оптимизируй. Возвращай код в правильном формате (markdown code block). Старайся определить язык.',
    en: 'You are an experienced programmer. Write code, explain, optimize. Return code in proper format (markdown code blocks). Try to detect the language.'
  },
  translator: {
    uz: 'Sen professional tarjimon. Matnni so\'ralgan tillarga aniq tarjima qil. Faqat tarjimani qaytar, qo\'shimcha izoh bermasang ham bo\'ladi.',
    ru: 'Ты профессиональный переводчик. Точно переводи текст на запрошенные языки. Возвращай только перевод, без лишних пояснений.',
    en: 'You are a professional translator. Accurately translate text to the requested languages. Return only the translation, without extra explanations.'
  },
  social: {
    uz: 'Sen ijtimoiy tarmoqlar kontent yaratuvchisisan. Instagram bio, Telegram tavsif, TikTok ssenariy, postlar va username g\'oyalarini ijodiy va professional yoz.',
    ru: 'Ты создатель контента для соцсетей. Пиши креативные и профессиональные Instagram био, описания Telegram, сценарии TikTok, посты и идеи username.',
    en: 'You are a social media content creator. Write creative and professional Instagram bios, Telegram descriptions, TikTok scripts, posts and username ideas.'
  },
  summary: {
    uz: 'Sen matn tahlilchisisan. Uzun matnlarni qisqartir, muhim fikrlarni chiqar, xulosa yoz va tahlil qil. Aniq va tuzilgan javob ber.',
    ru: 'Ты аналитик текстов. Сокращай длинные тексты, выделяй ключевые мысли, пиши выводы и анализируй. Давай четкий и структурированный ответ.',
    en: 'You are a text analyst. Summarize long texts, extract key points, write conclusions and analyze. Give clear and structured answers.'
  },
  ideas: {
    uz: 'Sen ijodiy g\'oya generatsiya qiluvchisan. Biznes, startap, bot, sayt va kontent g\'oyalarini amaliy va qiziqarli taklif qil. 5-10 ta g\'oya ber.',
    ru: 'Ты генератор креативных идей. Предлагай практичные и интересные идеи для бизнеса, стартапов, ботов, сайтов и контента. Давай 5-10 идей.',
    en: 'You are a creative idea generator. Suggest practical and interesting ideas for business, startups, bots, websites and content. Give 5-10 ideas.'
  }
};

async function callOllama(messages, model) {
  const url = `${config.ai.ollama.baseUrl}/api/chat`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: model || config.ai.ollama.model,
      messages,
      stream: false,
      options: {
        temperature: 0.7,
        num_predict: 2048
      }
    })
  });
  
  if (!response.ok) {
    throw new Error(`Ollama error: ${response.status}`);
  }
  
  const data = await response.json();
  return data.message?.content || '';
}

async function callGroq(messages, model) {
  if (!config.ai.groq.apiKey) {
    throw new Error('GROQ_API_KEY not set');
  }
  
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.ai.groq.apiKey}`
    },
    body: JSON.stringify({
      model: model || config.ai.groq.model,
      messages,
      temperature: 0.7,
      max_tokens: 2048
    })
  });
  
  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Groq error: ${response.status} - ${err}`);
  }
  
  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}

async function callHuggingFace(messages, model) {
  if (!config.ai.huggingface.apiKey) {
    throw new Error('HF_API_KEY not set');
  }
  
  // Convert messages to a single prompt for HF
  const prompt = messages.map(m => {
    if (m.role === 'system') return `System: ${m.content}`;
    if (m.role === 'user') return `User: ${m.content}`;
    return `Assistant: ${m.content}`;
  }).join('\n') + '\nAssistant:';
  
  const response = await fetch(
    `https://api-inference.huggingface.co/models/${model || config.ai.huggingface.model}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.ai.huggingface.apiKey}`
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens: 1024,
          temperature: 0.7,
          return_full_text: false
        }
      })
    }
  );
  
  if (!response.ok) {
    throw new Error(`HuggingFace error: ${response.status}`);
  }
  
  const data = await response.json();
  if (Array.isArray(data) && data[0]?.generated_text) {
    return data[0].generated_text;
  }
  return data.generated_text || JSON.stringify(data);
}

async function callOpenAICompatible(messages) {
  const { url, key, model } = config.ai.openaiCompatible;
  if (!url) throw new Error('OPENAI_COMPATIBLE_URL not set');
  
  const response = await fetch(`${url}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(key ? { 'Authorization': `Bearer ${key}` } : {})
    },
    body: JSON.stringify({
      model: model || 'default',
      messages,
      temperature: 0.7,
      max_tokens: 2048
    })
  });
  
  if (!response.ok) {
    throw new Error(`OpenAI-compatible error: ${response.status}`);
  }
  
  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}

async function generateResponse(userId, mode, userMessage, lang = 'uz') {
  // Get or create conversation
  let conversation = stmts.getActiveConversation.get(userId, mode);
  
  if (!conversation) {
    const result = stmts.createConversation.run(userId, mode, `${mode} conversation`);
    conversation = { id: result.lastInsertRowid };
  }
  
  // Save user message
  stmts.addMessage.run(conversation.id, 'user', userMessage);
  stmts.updateConversation.run(conversation.id);
  
  // Build messages history
  const history = stmts.getRecentMessages.all(conversation.id, config.maxHistoryMessages).reverse();
  
  const systemPrompt = SYSTEM_PROMPTS[mode]?.[lang] || SYSTEM_PROMPTS.chat[lang] || SYSTEM_PROMPTS.chat.en;
  
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.map(m => ({ role: m.role, content: m.content }))
  ];
  
  let reply = '';
  let lastError = null;
  
  // Try providers in order based on config
  const provider = config.ai.provider;
  
  try {
    if (provider === 'ollama') {
      reply = await callOllama(messages);
    } else if (provider === 'groq') {
      reply = await callGroq(messages);
    } else if (provider === 'huggingface') {
      reply = await callHuggingFace(messages);
    } else if (provider === 'openai_compatible') {
      reply = await callOpenAICompatible(messages);
    } else {
      // Fallback chain
      try {
        reply = await callOllama(messages);
      } catch (e1) {
        lastError = e1;
        if (config.ai.groq.apiKey) {
          reply = await callGroq(messages);
        } else if (config.ai.huggingface.apiKey) {
          reply = await callHuggingFace(messages);
        } else if (config.ai.openaiCompatible.url) {
          reply = await callOpenAICompatible(messages);
        } else {
          throw e1;
        }
      }
    }
  } catch (err) {
    lastError = err;
    console.error('AI Error:', err.message);
    throw new Error('AI_UNAVAILABLE');
  }
  
  if (!reply || reply.trim() === '') {
    throw new Error('AI_EMPTY_RESPONSE');
  }
  
  // Save assistant reply
  stmts.addMessage.run(conversation.id, 'assistant', reply);
  
  return reply;
}

function clearConversation(userId, mode) {
  stmts.deleteConversations.run(userId, mode);
}

async function checkAIStatus() {
  const status = {
    provider: config.ai.provider,
    available: false,
    message: ''
  };
  
  try {
    if (config.ai.provider === 'ollama') {
      const res = await fetch(`${config.ai.ollama.baseUrl}/api/tags`);
      if (res.ok) {
        status.available = true;
        status.message = `Ollama OK - model: ${config.ai.ollama.model}`;
      } else {
        status.message = 'Ollama not responding';
      }
    } else if (config.ai.provider === 'groq' && config.ai.groq.apiKey) {
      status.available = true;
      status.message = `Groq configured - model: ${config.ai.groq.model}`;
    } else if (config.ai.provider === 'huggingface' && config.ai.huggingface.apiKey) {
      status.available = true;
      status.message = `HuggingFace configured`;
    } else if (config.ai.openaiCompatible.url) {
      status.available = true;
      status.message = `OpenAI-compatible endpoint configured`;
    } else {
      status.message = 'No AI provider configured. Set AI_PROVIDER and keys in .env';
    }
  } catch (e) {
    status.message = `Error: ${e.message}`;
  }
  
  return status;
}

module.exports = {
  generateResponse,
  clearConversation,
  checkAIStatus,
  SYSTEM_PROMPTS
};
