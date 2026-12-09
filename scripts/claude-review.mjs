import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const BASE = (process.env.CLAUDEXIA_BASE_URL || 'https://api.claudexia.tech/v1').replace(/\/$/, '');
const KEY = process.env.CLAUDEXIA_API_KEY;
const DEFAULT_MODEL = process.env.CLAUDEXIA_MODEL || 'claude-opus-5-5';
const MAX_CONTEXT_CHARS = 42000;
const timeoutMs = 180000;

if (!KEY) {
  console.error('Нет CLAUDEXIA_API_KEY. Создай новый ключ в кабинете и задай его через переменную окружения. Не записывай ключ в файлы проекта.');
  process.exit(1);
}

async function api(path, options = {}) {
  const response = await fetch(BASE + path, {
    ...options,
    headers: {
      Authorization: `Bearer ${KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    signal: AbortSignal.timeout(timeoutMs)
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`Claudexia ${path}: HTTP ${response.status}: ${body.slice(0, 1200)}`);
  try { return body ? JSON.parse(body) : {}; }
  catch { throw new Error(`Claudexia вернула не JSON на ${path}: ${body.slice(0, 500)}`); }
}

function extractModels(payload) {
  const rows = Array.isArray(payload) ? payload : payload.data || payload.models || [];
  return rows.map(x => typeof x === 'string' ? x : x.id || x.name).filter(Boolean);
}

function chooseClaudeModel(ids, preferred) {
  if (ids.includes(preferred)) return preferred;
  const claude = ids.filter(x => /claude/i.test(x));
  const opus = claude.find(x => /opus/i.test(x));
  const sonnet = claude.find(x => /sonnet/i.test(x));
  return opus || sonnet || claude[0] || null;
}

async function loadContext() {
  const files = [
    'README.md',
    'docs/vision.md',
    'docs/architecture.md',
    'docs/agents.md',
    'docs/first-earnings.md',
    'docs/go-to-market.md',
    'docs/scoring.md',
    'docs/roadmap.md',
    'docs/ai-providers.md',
    'docs/claude-review-prompt.md'
  ];
  const pieces = [];
  for (const file of files) {
    try {
      const content = await readFile(new URL('../' + file, import.meta.url), 'utf8');
      pieces.push(`\\n\\n===== ${file} =====\\n${content}`);
    } catch (error) {
      console.warn(`Пропускаю ${file}: ${error.message}`);
    }
  }
  const combined = pieces.join('');
  return combined.length > MAX_CONTEXT_CHARS
    ? combined.slice(0, MAX_CONTEXT_CHARS) + '\\n\\n[КОНТЕКСТ ОБРЕЗАН ПО ЛИМИТУ]'
    : combined;
}

const [modelsPayload, infoPayload] = await Promise.all([
  api('/models'),
  api('/models/info').catch(error => ({ warning: error.message }))
]);
const modelIds = extractModels(modelsPayload);
const model = chooseClaudeModel(modelIds, DEFAULT_MODEL);
if (!model) {
  console.error('В /models не нашёл Claude-модели. Доступные ID:', modelIds.join(', '));
  process.exit(1);
}

const context = await loadContext();
const system = [
  'Ты — независимый продуктово-технический совет Signal Foundry.',
  'Будь критичен, но конструктивен. Твоя цель — помочь одному начинающему основателю дойти до первого реального платежа, сохраняя низкие расходы.',
  'Не выдумывай факты, исследования, рыночные цифры или возможности API. Разделяй проверенные сведения, гипотезы и рекомендации.',
  'Пиши на русском. Объясняй аналитические и предпринимательские термины простыми словами.',
  'Если данных недостаточно, явно укажи, что именно нужно проверить.'
].join(' ');

const user = `Проведи глубокое архитектурно-продуктовое ревью Signal Foundry. Прочитай приложенные материалы и дай структурированный отчёт по требованиям из задания. Не трать место на пересказ README. Сконцентрируйся на слабых местах, конкретных улучшениях интерфейса, понятном пути к первым деньгам, приоритетах ближайших 30 дней и экономной оркестрации моделей.

Особенно важно: проверь, не стала ли система слишком широкой; предложи один узкий первый рынок и один конкретный оффер; объясни, что основатель должен сделать завтра, что он должен получить на выходе и как понять, что эксперимент сработал. Приведи пример хорошего экрана Opportunity с простыми словами, действиями и доказательствами.

=== КОНТЕКСТ ПРОЕКТА ===
${context}`;

console.log(`Модель: ${model}`);
console.log(`Найдено моделей: ${modelIds.length}`);
console.log('Подробности тарифов получены:', !infoPayload.warning);

const result = await api('/chat/completions', {
  method: 'POST',
  body: JSON.stringify({
    model,
    temperature: 0.2,
    max_tokens: 12000,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user }
    ]
  })
});

const answer = result.choices?.[0]?.message?.content;
if (!answer) {
  throw new Error('В ответе нет choices[0].message.content. Проверь формат ответа API.');
}
await mkdir(new URL('../reports/', import.meta.url), { recursive: true });
const timestamp = new Date().toISOString();
const report = [
  '# Независимое ревью Signal Foundry от Claude',
  '',
  `- Дата: ${timestamp}`,
  `- Модель: ${model}`,
  `- Количество найденных моделей: ${modelIds.length}`,
  '- Источник контекста: документы проекта из текущей рабочей копии.',
  '',
  answer,
  ''
].join('\\n');
const output = new URL('../reports/claude-review.md', import.meta.url);
await writeFile(output, report, 'utf8');
console.log(`Готово. Отчёт сохранён в ${output.pathname}`);
