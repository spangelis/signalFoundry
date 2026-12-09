import { signals, initialOpportunities, initialExperiments, agents, sources } from "./data.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const id = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const readStore = (key, fallback) => { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : structuredClone(fallback); } catch { return structuredClone(fallback); } };
const state = {
  opportunities: readStore("sf.opportunities.v1", initialOpportunities),
  experiments: readStore("sf.experiments.v1", initialExperiments),
};
const persist = () => {
  localStorage.setItem("sf.opportunities.v1", JSON.stringify(state.opportunities));
  localStorage.setItem("sf.experiments.v1", JSON.stringify(state.experiments));
};
const toast = message => {
  const node = $("#toast"); node.textContent = message; node.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(() => node.classList.remove("show"), 2300);
};
const scoreLabel = score => score >= 80 ? "HIGH POTENTIAL" : score >= 65 ? "WORTH VALIDATING" : "EARLY HYPOTHESIS";
const tagClass = category => category.includes("AI") ? "tag" : category.includes("Game") ? "tag amber-tag" : "tag blue-tag";
const setRoute = route => {
  const valid = ["overview","signals","opportunities","experiments","projects","radar","agents","sources","settings"];
  const active = valid.includes(route) ? route : "overview";
  $$(".page").forEach(page => page.classList.toggle("active", page.id === `page-${active}`));
  $$("[data-route]").forEach(link => link.classList.toggle("active", link.dataset.route === active));
  $("#breadcrumb-current").textContent = ({
    overview:"Обзор",signals:"Сигналы",opportunities:"Возможности",experiments:"Эксперименты",
    projects:"Проекты",radar:"Радар рынков",agents:"Команда агентов",sources:"Источники",settings:"Настройки"
  })[active];
  window.scrollTo({top:0,behavior:"smooth"});
};
const nav = route => { location.hash = route; setRoute(route); };
const statusLabel = value => ({discovery:"Discovery",validation:"Validation",building:"Building",parked:"Parked"}[value] || value);
const renderStats = () => {
  $("#stat-opportunities").textContent = state.opportunities.length;
  $("#stat-experiments").textContent = state.experiments.length;
  $("#signal-count").textContent = signals.length;
  $("#stat-signals").textContent = signals.length;
};
const renderOpportunities = () => {
  const recent = [...state.opportunities].sort((a,b)=>b.score-a.score).slice(0,4);
  $("#recent-opportunities").innerHTML = recent.map(item => `<div class="mini-opportunity"><div><b>${escapeHTML(item.title)}</b><p>${escapeHTML(item.problem)}</p><div class="mini-meta">${escapeHTML(item.region)} · ${statusLabel(item.status)} · ${escapeHTML(item.category)}</div></div><div class="mini-score">${item.score}<div class="score-label">SCORE</div></div></div>`).join("") || '<div class="no-results">Пока нет возможностей. Добавь первую гипотезу.</div>';
  const query = ($("#opportunity-search")?.value || "").toLowerCase();
  const region = $("#opportunity-region")?.value || "all";
  const status = $("#opportunity-status")?.value || "all";
  const filtered = state.opportunities.filter(item => `${item.title} ${item.problem} ${item.category}`.toLowerCase().includes(query) && (region === "all" || item.region === region) && (status === "all" || item.status === status));
  $("#opportunities-list").innerHTML = filtered.map(item => `<article class="opportunity-card"><div class="card-top"><span class="${tagClass(item.category)}">${escapeHTML(item.category)}</span><div style="text-align:right"><div class="opportunity-score">${item.score}</div><div class="score-label">POTENTIAL</div></div></div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.problem)}</p><div class="card-bottom"><span>${escapeHTML(item.region)} · ${statusLabel(item.status)}</span><span>${escapeHTML(item.buyer || "Buyer TBD")}</span></div><div class="opportunity-actions"><button class="tiny-btn" data-plan="${item.id}">＋ Эксперимент</button><button class="tiny-btn" data-status="${item.id}">Изменить этап</button></div></article>`).join("") || '<div class="no-results">Ничего не найдено. Измени фильтры или добавь гипотезу.</div>';
  renderStats();
};
const renderSignals = () => {
  const query = ($("#signal-search")?.value || "").toLowerCase();
  const region = $("#signal-region")?.value || "all";
  const category = $("#signal-category")?.value || "all";
  const filtered = signals.filter(item => `${item.title} ${item.summary} ${item.source}`.toLowerCase().includes(query) && (region === "all" || item.region === region) && (category === "all" || item.category === category));
  $("#signals-list").innerHTML = filtered.map(item => `<article class="signal-card"><div class="card-top"><span class="${tagClass(item.category)}">${escapeHTML(item.category)}</span><span class="card-date">${escapeHTML(item.date)}</span></div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.summary)}</p><div class="card-bottom"><span>${escapeHTML(item.region)} · ${escapeHTML(item.type)}</span><a class="source-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Источник ↗</a></div></article>`).join("") || '<div class="no-results">Сигналов по фильтру нет.</div>';
};
const renderExperiments = () => {
  const stages = [{id:"planned",label:"Запланировано"},{id:"running",label:"В работе"},{id:"learned",label:"Получены выводы"}];
  $("#experiment-board").innerHTML = stages.map(stage => {
    const items = state.experiments.filter(item => item.stage === stage.id);
    return `<section class="kanban-column"><div class="kanban-head">${stage.label}<span>${items.length}</span></div>${items.map(item => `<article class="experiment-card"><b>${escapeHTML(item.title)}</b><p>${escapeHTML(item.hypothesis)}</p><small>SUCCESS: ${escapeHTML(item.success)}</small><p class="mini-meta">${escapeHTML(state.opportunities.find(op => op.id === item.opportunity)?.title || "Independent experiment")}</p><select data-experiment-stage="${item.id}" aria-label="Изменить этап эксперимента"><option value="planned" ${stage.id==="planned"?"selected":""}>Запланировано</option><option value="running" ${stage.id==="running"?"selected":""}>В работе</option><option value="learned" ${stage.id==="learned"?"selected":""}>Получены выводы</option></select></article>`).join("") || '<p class="mini-meta">Пока пусто</p>'}</section>`;
  }).join("");
  renderStats();
};
const renderAgents = () => {
  $("#agent-grid").innerHTML = agents.map(agent => `<article class="agent-card"><div class="agent-icon">${agent.icon}</div><h3>${escapeHTML(agent.name)}</h3><p>${escapeHTML(agent.description)}</p><small>${escapeHTML(agent.role)}</small></article>`).join("");
};
const renderSources = () => {
  $("#source-table").innerHTML = sources.map(source => `<div class="source-row"><div><b>${escapeHTML(source.name)}</b><p>${escapeHTML(source.description)}</p></div><div><p>${escapeHTML(source.data)}</p></div><span class="source-status">${escapeHTML(source.status)}</span></div>`).join("");
};
const renderAll = () => { renderStats(); renderOpportunities(); renderSignals(); renderExperiments(); renderAgents(); renderSources(); };
const openDialog = name => { const dialog = $(`#${name}`); if (dialog?.showModal) dialog.showModal(); };
const closeDialog = name => $(`#${name}`)?.close();
const updateExperimentOptions = () => {
  $("#experiment-opportunity").innerHTML = '<option value="">Не привязывать</option>' + state.opportunities.map(item => `<option value="${item.id}">${escapeHTML(item.title)}</option>`).join("");
};
const addOpportunity = form => {
  const data = new FormData(form);
  const title = String(data.get("title") || "").trim();
  const problem = String(data.get("problem") || "").trim();
  if (!title || !problem) return;
  state.opportunities.unshift({id:id(),title,problem,region:String(data.get("region")),category:String(data.get("category")),score:50,status:"discovery",buyer:"Buyer TBD"});
  persist(); renderOpportunities(); updateExperimentOptions(); form.reset(); closeDialog("opportunity-dialog"); nav("opportunities"); toast("Гипотеза добавлена в портфель");
};
const addExperiment = form => {
  const data = new FormData(form);
  const title = String(data.get("title") || "").trim();
  const hypothesis = String(data.get("hypothesis") || "").trim();
  const success = String(data.get("success") || "").trim();
  if (!title || !hypothesis || !success) return;
  state.experiments.unshift({id:id(),title,hypothesis,success,opportunity:String(data.get("opportunity") || ""),stage:"planned"});
  persist(); renderExperiments(); form.reset(); closeDialog("experiment-dialog"); nav("experiments"); toast("Эксперимент добавлен");
};
document.addEventListener("click", event => {
  const route = event.target.closest("[data-route]");
  if (route) { event.preventDefault(); nav(route.dataset.route); return; }
  const routeLink = event.target.closest("[data-route-link]");
  if (routeLink) { event.preventDefault(); nav(routeLink.dataset.routeLink); return; }
  const close = event.target.closest("[data-close]");
  if (close) { closeDialog(close.dataset.close); return; }
  const plan = event.target.closest("[data-plan]");
  if (plan) { updateExperimentOptions(); $("#experiment-opportunity").value = plan.dataset.plan; openDialog("experiment-dialog"); return; }
  const status = event.target.closest("[data-status]");
  if (status) {
    const item = state.opportunities.find(op => op.id === status.dataset.status);
    if (item) { const states = ["discovery","validation","building","parked"]; item.status = states[(states.indexOf(item.status)+1)%states.length]; persist(); renderOpportunities(); toast("Этап гипотезы: "+statusLabel(item.status)); }
  }
});
window.addEventListener("hashchange", () => setRoute(location.hash.slice(1)));
$("#new-opportunity")?.addEventListener("click",()=>openDialog("opportunity-dialog"));
$("#new-opportunity-2")?.addEventListener("click",()=>openDialog("opportunity-dialog"));
$("#new-experiment")?.addEventListener("click",()=>{updateExperimentOptions();openDialog("experiment-dialog");});
$("#opportunity-form")?.addEventListener("submit",event=>{event.preventDefault();addOpportunity(event.currentTarget);});
$("#experiment-form")?.addEventListener("submit",event=>{event.preventDefault();addExperiment(event.currentTarget);});
["opportunity-search","opportunity-region","opportunity-status"].forEach(key=>$("#"+key)?.addEventListener("input",renderOpportunities));
["signal-search","signal-region","signal-category"].forEach(key=>$("#"+key)?.addEventListener("input",renderSignals));
$("#experiment-board")?.addEventListener("change",event=>{
  const select=event.target.closest("[data-experiment-stage]"); if (!select) return;
  const item=state.experiments.find(exp=>exp.id===select.dataset.experimentStage); if (!item) return;
  item.stage=select.value; persist(); renderExperiments(); toast("Этап эксперимента обновлён");
});
$("#refresh-signals")?.addEventListener("click",()=>{renderSignals();toast("Демонстрационные сигналы обновлены");});
$("#search-focus")?.addEventListener("click",()=>{nav("signals");$("#signal-search").focus();});
$("#reset-demo")?.addEventListener("click",()=>{
  if (!confirm("Удалить все локальные гипотезы и эксперименты и восстановить демо-данные?")) return;
  localStorage.removeItem("sf.opportunities.v1");localStorage.removeItem("sf.experiments.v1");
  state.opportunities=structuredClone(initialOpportunities);state.experiments=structuredClone(initialExperiments);renderAll();toast("Локальные данные сброшены");
});
renderAll(); setRoute(location.hash.slice(1));
