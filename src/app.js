import { signals, initialOpportunities, initialExperiments, agents } from './data.js';

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
const clone = (value) => JSON.parse(JSON.stringify(value));
const escapeHTML = (value) =>
  String(value == null ? '' : value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const makeId = () =>
  crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(16).slice(2);
const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : clone(fallback);
  } catch {
    return clone(fallback);
  }
};
const state = {
  opportunities: load('sf.opportunities.v2', initialOpportunities),
  experiments: load('sf.experiments.v2', initialExperiments),
};
const save = () => {
  localStorage.setItem('sf.opportunities.v2', JSON.stringify(state.opportunities));
  localStorage.setItem('sf.experiments.v2', JSON.stringify(state.experiments));
};
let toastTimer;
function notify(message) {
  const node = $('#toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('show'), 2400);
}
function icon(name) {
  return '<svg aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
}
function route(name) {
  const allowed = [
    'home',
    'radar',
    'ideas',
    'tests',
    'projects',
    'markets',
    'agents',
    'guide',
    'settings',
  ];
  const current = allowed.includes(name) ? name : 'home';
  $$('.page').forEach((p) => p.classList.toggle('active', p.id === 'page-' + current));
  $$('.nav-link[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === current));
  const labels = {
    home: 'Мой маршрут',
    radar: 'Пульс рынка',
    ideas: 'Идеи для заработка',
    tests: 'Проверка идеи',
    projects: 'Мои проекты',
    markets: 'Рынки и страны',
    agents: 'Команда ИИ',
    guide: 'Обучение без жаргона',
    settings: 'Настройки',
  };
  $('#crumb-current').textContent = labels[current];
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function go(name) {
  location.hash = name;
  route(name);
}
const categoryIcon = (value) =>
  value.includes('Игры')
    ? 'game'
    : value.includes('разработ')
      ? 'cpu'
      : value.includes('услуг')
        ? 'shop'
        : 'bulb';
const categoryColor = (value) =>
  value.includes('Игры')
    ? 'green'
    : value.includes('разработ')
      ? 'blue'
      : value.includes('услуг')
        ? 'orange'
        : 'lilac';
const stageLabel = (value) =>
  ({ discovery: 'Изучаем', validation: 'Проверяем спрос', building: 'Делаем', parked: 'На паузе' })[
    value
  ] || value;
function renderHomeSignals() {
  $('#home-signals').innerHTML = signals.slice(0, 3).map(renderSignalCard).join('');
}
function renderSignalCard(item) {
  const cls = item.theme || 'ai';
  return (
    '<article class="signal-card"><div class="signal-art ' +
    cls +
    '"><span class="art-symbol">' +
    icon(item.icon || 'cpu') +
    '</span><span class="art-word">' +
    escapeHTML(item.short || 'РЫНОК') +
    '</span></div><div class="signal-content"><div class="signal-meta"><span class="signal-tag ' +
    escapeHTML(item.tagColor || '') +
    '">' +
    escapeHTML(item.category) +
    '</span><span>' +
    escapeHTML(item.date) +
    '</span></div><h3>' +
    escapeHTML(item.title) +
    '</h3><p>' +
    escapeHTML(item.summary) +
    '</p><div class="signal-bottom"><span>' +
    escapeHTML(item.region) +
    ' · пример для изучения</span><a href="' +
    escapeHTML(item.url) +
    '" target="_blank" rel="noopener noreferrer">Источник ↗</a></div></div></article>'
  );
}
function renderRadar() {
  const query = ($('#signal-search')?.value || '').toLowerCase();
  const region = $('#signal-region')?.value || 'all';
  const category = $('#signal-category')?.value || 'all';
  const rows = signals.filter(
    (x) =>
      (x.title + ' ' + x.summary + ' ' + x.source).toLowerCase().includes(query) &&
      (region === 'all' || x.region === region) &&
      (category === 'all' || x.category === category),
  );
  $('#signals-list').innerHTML =
    rows.map(renderSignalCard).join('') ||
    '<div class="no-results">По такому запросу пока ничего нет. Попробуй другие слова.</div>';
}
function renderIdeas() {
  const query = ($('#opportunity-search')?.value || '').toLowerCase();
  const region = $('#opportunity-region')?.value || 'all';
  const status = $('#opportunity-status')?.value || 'all';
  const rows = state.opportunities.filter(
    (x) =>
      (x.title + ' ' + x.problem + ' ' + x.category + ' ' + (x.buyer || ''))
        .toLowerCase()
        .includes(query) &&
      (region === 'all' || x.region === region) &&
      (status === 'all' || x.status === status),
  );
  $('#opportunities-list').innerHTML =
    rows
      .map((item) => {
        const color = categoryColor(item.category);
        const proof = item.firstStep || 'Поговорить с 5 потенциальными покупателями';
        return (
          '<article class="idea-card"><div class="idea-icon ' +
          color +
          '">' +
          icon(categoryIcon(item.category)) +
          '</div><div class="idea-main"><div class="idea-meta"><span class="idea-category">' +
          escapeHTML(item.category.toUpperCase()) +
          ' · ' +
          escapeHTML(item.region) +
          '</span><span class="idea-score">' +
          item.score +
          '/100</span></div><h3>' +
          escapeHTML(item.title) +
          '</h3><p>' +
          escapeHTML(item.problem) +
          '</p><div class="idea-extra"><b>Кто может заплатить:</b> ' +
          escapeHTML(item.buyer || 'Пока ищем') +
          '<br><b>Первый дешёвый шаг:</b> ' +
          escapeHTML(proof) +
          '</div><div class="idea-actions"><button class="tiny-button" data-plan="' +
          item.id +
          '">＋ Проверить спрос</button><button class="tiny-button" data-cycle="' +
          item.id +
          '">Сменить этап: ' +
          stageLabel(item.status) +
          '</button></div></div></article>'
        );
      })
      .join('') ||
    '<div class="no-results">Идей пока нет. Добавь первую — даже если она сырая.</div>';
}
function renderTests() {
  const stages = [
    { id: 'planned', title: 'Надо сделать' },
    { id: 'running', title: 'Проверяем' },
    { id: 'learned', title: 'Узнали новое' },
  ];
  $('#experiment-board').innerHTML = stages
    .map((stage) => {
      const rows = state.experiments.filter((x) => x.stage === stage.id);
      const cards = rows
        .map((item) => {
          const linked = state.opportunities.find((x) => x.id === item.opportunity);
          return (
            '<article class="experiment-card"><b>' +
            escapeHTML(item.title) +
            '</b><p>' +
            escapeHTML(item.hypothesis) +
            '</p><small>УСПЕХ = ' +
            escapeHTML(item.success) +
            '</small><p>' +
            escapeHTML(linked ? linked.title : 'Самостоятельный тест') +
            '</p><select data-stage="' +
            item.id +
            '" aria-label="Изменить этап"><option value="planned" ' +
            (stage.id === 'planned' ? 'selected' : '') +
            '>Надо сделать</option><option value="running" ' +
            (stage.id === 'running' ? 'selected' : '') +
            '>Проверяем</option><option value="learned" ' +
            (stage.id === 'learned' ? 'selected' : '') +
            '>Узнали новое</option></select></article>'
          );
        })
        .join('');
      return (
        '<section class="kanban-column"><div class="kanban-title">' +
        stage.title +
        '<span>' +
        rows.length +
        '</span></div>' +
        (cards || '<p class="mini-meta">Пока пусто — это нормально.</p>') +
        '</section>'
      );
    })
    .join('');
}
function renderAgents() {
  $('#agent-grid').innerHTML = agents
    .map(
      (item) =>
        '<article class="agent-card"><div class="agent-icon">' +
        item.icon +
        '</div><h3>' +
        escapeHTML(item.name) +
        '</h3><p>' +
        escapeHTML(item.description) +
        '</p><small>' +
        escapeHTML(item.role) +
        '</small></article>',
    )
    .join('');
}
function refreshOpportunityOptions() {
  $('#experiment-opportunity').innerHTML =
    '<option value="">Не связывать с идеей</option>' +
    state.opportunities
      .map((x) => '<option value="' + x.id + '">' + escapeHTML(x.title) + '</option>')
      .join('');
}
function openDialog(id) {
  const el = $('#' + id);
  if (el && el.showModal) el.showModal();
}
function closeDialog(id) {
  const el = $('#' + id);
  if (el) el.close();
}
function addOpportunity(form) {
  const data = new FormData(form);
  const title = String(data.get('title') || '').trim();
  const problem = String(data.get('problem') || '').trim();
  if (!title || !problem) return;
  state.opportunities.unshift({
    id: makeId(),
    title,
    problem,
    buyer: String(data.get('buyer') || 'Пока ищем'),
    region: String(data.get('region')),
    category: String(data.get('category')),
    firstStep: String(data.get('firstStep') || 'Поговорить с пятью покупателями'),
    score: 50,
    status: 'discovery',
  });
  save();
  form.reset();
  closeDialog('opportunity-dialog');
  renderIdeas();
  refreshOpportunityOptions();
  go('ideas');
  notify('Идея добавлена. Следующий шаг — проверить спрос.');
}
function addExperiment(form) {
  const data = new FormData(form);
  const title = String(data.get('title') || '').trim();
  const hypothesis = String(data.get('hypothesis') || '').trim();
  const success = String(data.get('success') || '').trim();
  if (!title || !hypothesis || !success) return;
  state.experiments.unshift({
    id: makeId(),
    title,
    hypothesis,
    success,
    opportunity: String(data.get('opportunity') || ''),
    stage: 'planned',
  });
  save();
  form.reset();
  closeDialog('experiment-dialog');
  renderTests();
  go('tests');
  notify('Тест создан. Маленький шаг — уже прогресс.');
}
document.addEventListener('click', (event) => {
  const nav = event.target.closest('[data-nav]');
  if (nav) {
    event.preventDefault();
    go(nav.dataset.nav);
    return;
  }
  const close = event.target.closest('[data-close]');
  if (close) {
    closeDialog(close.dataset.close);
    return;
  }
  const plan = event.target.closest('[data-plan]');
  if (plan) {
    refreshOpportunityOptions();
    $('#experiment-opportunity').value = plan.dataset.plan;
    openDialog('experiment-dialog');
    return;
  }
  const cycle = event.target.closest('[data-cycle]');
  if (cycle) {
    const item = state.opportunities.find((x) => x.id === cycle.dataset.cycle);
    if (item) {
      const stages = ['discovery', 'validation', 'building', 'parked'];
      item.status = stages[(stages.indexOf(item.status) + 1) % stages.length];
      save();
      renderIdeas();
      notify('Этап изменён: ' + stageLabel(item.status));
    }
  }
});
window.addEventListener('hashchange', () => route(location.hash.slice(1)));
['new-opportunity', 'new-opportunity-2'].forEach((id) => {
  $('#' + id)?.addEventListener('click', () => openDialog('opportunity-dialog'));
});
$('#new-experiment')?.addEventListener('click', () => {
  refreshOpportunityOptions();
  openDialog('experiment-dialog');
});
$('#opportunity-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  addOpportunity(e.currentTarget);
});
$('#experiment-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  addExperiment(e.currentTarget);
});
['signal-search', 'signal-region', 'signal-category'].forEach((id) =>
  $('#' + id)?.addEventListener('input', renderRadar),
);
['opportunity-search', 'opportunity-region', 'opportunity-status'].forEach((id) =>
  $('#' + id)?.addEventListener('input', renderIdeas),
);
$('#experiment-board')?.addEventListener('change', (event) => {
  const select = event.target.closest('[data-stage]');
  if (!select) return;
  const item = state.experiments.find((x) => x.id === select.dataset.stage);
  if (item) {
    item.stage = select.value;
    save();
    renderTests();
    notify('Статус проверки обновлён.');
  }
});
$('#search-focus')?.addEventListener('click', () => {
  go('radar');
  $('#signal-search').focus();
});
$('#reset-demo')?.addEventListener('click', () => {
  if (!confirm('Сбросить созданные идеи и тесты и вернуть начальные демонстрационные данные?'))
    return;
  localStorage.removeItem('sf.opportunities.v2');
  localStorage.removeItem('sf.experiments.v2');
  state.opportunities = clone(initialOpportunities);
  state.experiments = clone(initialExperiments);
  renderIdeas();
  renderTests();
  notify('Демонстрационные данные восстановлены.');
});
renderHomeSignals();
renderRadar();
renderIdeas();
renderTests();
renderAgents();
route(location.hash.slice(1));
