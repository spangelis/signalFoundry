import { readFile, mkdir, writeFile } from 'node:fs/promises';

const API_BASE = (process.env.CLAUDEXIA_BASE_URL || 'https://api.claudexia.tech/v1').replace(
  /\/$/,
  '',
);

const API_KEY = process.env.CLAUDEXIA_API_KEY;
const PREFERRED_MODEL = process.env.CLAUDEXIA_MODEL || '';
const MAX_CONTEXT_CHARS = 105000;
const REQUEST_TIMEOUT_MS = 180000;

const args = new Set(process.argv.slice(2));

if (!API_KEY) {
  console.error('Нет CLAUDEXIA_API_KEY. Создай новый ключ и задай его через переменную окружения.');
  process.exit(1);
}

async function requestApi(path, options = {}) {
  const response = await fetch(API_BASE + path, {
    ...options,
    headers: {
      Authorization: 'Bearer ' + API_KEY,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  const body = await response.text();

  if (!response.ok) {
    throw new Error('Claudexia ' + path + ': HTTP ' + response.status + ': ' + body.slice(0, 1000));
  }

  try {
    return body ? JSON.parse(body) : {};
  } catch {
    throw new Error('Claudexia вернула некорректный JSON: ' + body.slice(0, 300));
  }
}

function extractModelIds(payload) {
  const rows = Array.isArray(payload) ? payload : payload.data || payload.models || [];

  return rows
    .map((item) => (typeof item === 'string' ? item : item.id || item.name))
    .filter(Boolean);
}

const ALLOWED_MODEL_PATTERN = /(?:^|[/])claude-opus-5-5(?:$|[-_.])/i;

function isAllowedModel(modelId) {
  return ALLOWED_MODEL_PATTERN.test(modelId);
}

function chooseModel(modelIds) {
  if (PREFERRED_MODEL) {
    if (!isAllowedModel(PREFERRED_MODEL)) {
      throw new Error(
        'Разрешена только Claude Opus 5.5. Удали ввод модели или укажи точный ID Claude Opus 5.5 из каталога Claudexia.',
      );
    }

    if (!modelIds.includes(PREFERRED_MODEL)) {
      throw new Error('Указанная модель Claude Opus 5.5 отсутствует в текущем каталоге Claudexia.');
    }

    return PREFERRED_MODEL;
  }

  const allowedModels = modelIds.filter(isAllowedModel);

  return (
    allowedModels.find((modelId) => modelId.toLowerCase() === 'claude-opus-5-5') ||
    allowedModels[0] ||
    null
  );
}

function findModelDetails(value, modelId) {
  if (!value || typeof value !== 'object') {
    return null;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const match = findModelDetails(item, modelId);

      if (match) {
        return match;
      }
    }

    return null;
  }

  const identity = value.id || value.model || value.model_id || value.name;

  if (identity === modelId) {
    return value;
  }

  for (const child of Object.values(value)) {
    const match = findModelDetails(child, modelId);

    if (match) {
      return match;
    }
  }

  return null;
}

async function loadProjectContext() {
  const files = [
    'README.md',
    'AGENTS.md',
    'docs/vision.md',
    'docs/architecture.md',
    'docs/agents.md',
    'docs/roadmap.md',
    'docs/ai-providers.md',
    'docs/claude-review-prompt.md',
    'index.html',
    'vite.config.js',
    'src/main.jsx',
    'src/App.jsx',
    'src/demo-data.js',
    'src/styles.css',
  ];

  const sections = [];

  for (const file of files) {
    try {
      const content = await readFile(new URL('../' + file, import.meta.url), 'utf8');

      sections.push('\n\n===== ' + file + ' =====\n' + content);
    } catch (error) {
      console.warn('Пропускаю ' + file + ': ' + error.message);
    }
  }

  const context = sections.join('');

  if (context.length <= MAX_CONTEXT_CHARS) {
    return context;
  }

  return context.slice(0, MAX_CONTEXT_CHARS) + '\n\n[Контекст сокращён по установленному лимиту.]';
}

const [modelsPayload, modelInfoPayload] = await Promise.all([
  requestApi('/models'),
  requestApi('/models/info').catch((error) => ({
    warning: error.message,
  })),
]);

const modelIds = extractModelIds(modelsPayload);
const allowedModelIds = modelIds.filter(isAllowedModel).sort();

if (args.has('--list-models')) {
  console.log('Доступные модели (только Claude Opus 5.5):');

  if (allowedModelIds.length === 0) {
    console.log('Claude Opus 5.5 не найдена. Другие версии намеренно не используются.');
  } else {
    console.log(allowedModelIds.map((modelId) => '- ' + modelId).join('\n'));
  }

  console.log('\nИнформация о моделях и тарифах:');
  console.log(JSON.stringify(modelInfoPayload, null, 2).slice(0, 12000));
  process.exit(0);
}

const modelId = chooseModel(modelIds);

if (!modelId) {
  console.error(
    'Не нашёл Claude Opus 5.5 в каталоге Claudexia. Другие модели использовать запрещено.',
  );
  process.exit(1);
}

const modelDetails = findModelDetails(modelInfoPayload, modelId);

console.log('Выбрана модель: ' + modelId);

if (modelDetails) {
  console.log('Информация о модели:');
  console.log(JSON.stringify(modelDetails, null, 2));
} else {
  console.log('Подробности модели смотри в ответе /v1/models/info.');
}

const context = await loadProjectContext();

console.log('Размер контекста проекта: ' + context.length.toLocaleString('ru-RU') + ' символов.');

if (args.has('--dry-run')) {
  console.log('Предварительный просмотр завершён. Запрос к модели не отправлялся.');
  process.exit(0);
}

const systemPrompt = [
  'Ты — независимый продуктовый и технический совет Signal Foundry.',
  'Будь критичным и конструктивным.',
  'Помоги одному начинающему основателю дойти до первого реального платежа.',
  'Не выдумывай факты, исследования, рыночные цифры и возможности API.',
  'Отделяй факты, гипотезы, допущения и рекомендации.',
  'Пиши по-русски и объясняй сложные термины простыми словами.',
  'Если данных недостаточно, явно укажи, что именно нужно проверить.',
].join(' ');

const userPrompt = [
  'Это консультация до реализации. Не меняй файлы и не пиши код.',
  'Изучи обновлённый бриф основателя, документацию и текущие исходники интерфейса.',
  'Сначала оцени продуктовую концепцию и архитектурные риски, затем предложи конкретный UX и модель работы команды.',
  'Главный результат — не общий обзор, а один сильный готовый промпт для следующей Claude/Codex-сессии.',
  'В промпте определи первый вертикальный срез, который можно реализовать без переписывания всего проекта.',
  'Не выдавай предположения за факты, не выдумывай рыночные цифры и не обещай доход.',
  '',
  '=== КОНТЕКСТ ПРОЕКТА, БРИФ И ТЕКУЩИЕ ИСХОДНИКИ ===',
  context,
].join('\n');

console.log('Отправляю один ограниченный запрос на продуктово-техническое ревью.');

const result = await requestApi('/chat/completions', {
  method: 'POST',
  body: JSON.stringify({
    model: modelId,
    temperature: 0.2,
    max_tokens: 12000,
    messages: [
      {
        role: 'system',
        content: systemPrompt,
      },
      {
        role: 'user',
        content: userPrompt,
      },
    ],
  }),
});

const answer = result.choices?.[0]?.message?.content;

if (!answer) {
  throw new Error('В ответе нет choices[0].message.content. Проверь формат ответа API.');
}

await mkdir(new URL('../reports/', import.meta.url), {
  recursive: true,
});

const report = [
  '# Независимое ревью Signal Foundry от Claude',
  '',
  '- Дата: ' + new Date().toISOString(),
  '- Модель: ' + modelId,
  '- Доступных Claude Opus 5.5 ID: ' + allowedModelIds.length,
  '',
  answer,
  '',
].join('\n');

const outputPath = new URL('../reports/claude-review.md', import.meta.url);

await writeFile(outputPath, report, 'utf8');

console.log('Ревью сохранено: ' + outputPath.pathname);
