import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ActionIcon,
  Badge,
  Button,
  Modal,
  Progress,
  RingProgress,
  Slider,
  Textarea,
  TextInput,
  Tooltip,
} from '@mantine/core';
import {
  Activity,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Bot,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Command,
  Cpu,
  Database,
  ExternalLink,
  Gamepad2,
  GitBranch,
  Globe2,
  Layers3,
  LayoutGrid,
  Mail,
  MessageSquare,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  Radar,
  Rocket,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Wallet,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import {
  DEMO_LABEL,
  agents,
  categories,
  initialApprovals,
  initialBudget,
  initialEvents,
  initialProjects,
  sampleSignals,
} from './demo-data.js';

const STORAGE_KEY = 'signal-foundry.night-city.demo.v1';

const categoryIcons = {
  'ai-saas': Cpu,
  b2b: BriefcaseBusiness,
  indie: Gamepad2,
  agents: Bot,
};

const navigation = [
  { id: 'portfolio', label: 'Портфель', icon: LayoutGrid },
  { id: 'radar', label: 'Радар', icon: Radar },
  { id: 'orchestrator', label: 'Оркестратор', icon: Workflow },
  { id: 'arsenal', label: 'Арсенал', icon: Layers3 },
];

const initialData = {
  projects: initialProjects,
  events: initialEvents,
  approvals: initialApprovals,
  budget: initialBudget,
  installedMods: [],
  sprintRuns: 4,
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadDemoData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return clone(initialData);
    const parsed = JSON.parse(saved);
    return {
      ...clone(initialData),
      ...parsed,
      projects: Array.isArray(parsed.projects) ? parsed.projects : clone(initialProjects),
      events: Array.isArray(parsed.events) ? parsed.events : clone(initialEvents),
      approvals: Array.isArray(parsed.approvals) ? parsed.approvals : clone(initialApprovals),
      budget: { ...clone(initialBudget), ...(parsed.budget || {}) },
    };
  } catch {
    return clone(initialData);
  }
}

function projectProgress(project) {
  if (!project.milestones.length) return 0;
  const completed = project.milestones.filter((item) => item.done).length;
  return Math.round((completed / project.milestones.length) * 100);
}

function formatCredits(value) {
  return new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(value);
}

function getTime() {
  return new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());
}

function Sparkline({ values = [], tone = 'cyan' }) {
  const max = Math.max(...values, 1);
  const points = values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * 100;
      const y = 33 - (value / max) * 28;
      return x + ',' + y;
    })
    .join(' ');
  return (
    <svg className={'sparkline sparkline-' + tone} viewBox="0 0 100 36" preserveAspectRatio="none">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2.1" />
    </svg>
  );
}

function SectionKicker({ children, color = 'cyan' }) {
  return (
    <div className={'section-kicker kicker-' + color}>
      <span className="kicker-line" />
      {children}
    </div>
  );
}

function DataFlag({ children = 'DEMO DATA' }) {
  return (
    <span className="data-flag">
      <span className="status-dot dot-amber" />
      {children}
    </span>
  );
}

function StatusLabel({ status }) {
  const labels = {
    active: 'АКТИВЕН',
    parked: 'НА ПАУЗЕ',
    pending: 'ЖДЁТ РЕШЕНИЯ',
    approved: 'ОДОБРЕНО · ДЕМО',
    rejected: 'ОТКЛОНЕНО',
  };
  return <span className={'status-label status-' + status}>{labels[status] || status}</span>;
}

function ProjectRing({ project, size = 94 }) {
  const progress = projectProgress(project);
  return (
    <div className="project-ring">
      <RingProgress
        size={size}
        thickness={7}
        roundCaps
        sections={[{ value: progress, color: 'var(--neon-cyan)' }]}
        rootColor="rgba(255,255,255,.07)"
        label={
          <div className="ring-label">
            <strong>{progress}%</strong>
            <span>DONE</span>
          </div>
        }
      />
    </div>
  );
}

function CategoryTile({ category, projects, onClick, index }) {
  const Icon = categoryIcons[category.id] || Cpu;
  const completed = projects.reduce(
    (sum, project) => sum + project.milestones.filter((milestone) => milestone.done).length,
    0,
  );
  const total = projects.reduce((sum, project) => sum + project.milestones.length, 0);
  const progress = total ? Math.round((completed / total) * 100) : 0;
  return (
    <motion.button
      className={'district-tile district-' + category.accent}
      onClick={onClick}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.32 }}
      whileHover={{ y: -5, scale: 1.006 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="district-grid-glow" />
      <div className="district-topline">
        <span>{category.eyebrow}</span>
        <span>{category.coordinates}</span>
      </div>
      <div className="district-art">
        <div className="district-orbit orbit-one" />
        <div className="district-orbit orbit-two" />
        <div className="district-orbit orbit-three" />
        <div className="district-icon-wrap">
          <Icon size={34} strokeWidth={1.35} />
        </div>
        <span className="district-index">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="district-info">
        <div>
          <h3>{category.title}</h3>
          <p>{category.description}</p>
        </div>
        <div className="district-arrow">
          <ArrowUpRight size={20} />
        </div>
      </div>
      <div className="district-bottom">
        <div className="district-project-count">
          <span className="status-dot dot-live" />
          {projects.length} {projects.length === 1 ? 'PROJECT' : 'PROJECTS'}
        </div>
        <div className="district-progress">
          <span>{progress}%</span>
          <div className="micro-track">
            <i style={{ width: progress + '%' }} />
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function ProjectCard({ project, category, onClick, index = 0 }) {
  const progress = projectProgress(project);
  return (
    <motion.button
      className="project-card"
      onClick={onClick}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.055 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="project-card-top">
        <span className="project-code">
          {project.sprint} / {project.lane}
        </span>
        <StatusLabel status={project.status} />
      </div>
      <div className="project-card-main">
        <ProjectRing project={project} size={82} />
        <div className="project-card-copy">
          <span className="project-category">{category?.title || 'PROJECT'}</span>
          <h3>{project.name}</h3>
          <p>{project.subtitle}</p>
        </div>
      </div>
      <div className="project-card-footer">
        <div className="project-card-stats">
          <span>
            <Wallet size={13} /> {project.spent}/{project.budget} CR
          </span>
          <span>
            <Activity size={13} /> {project.tasks.filter((task) => task.state === 'running').length}{' '}
            RUNNING
          </span>
        </div>
        <span className="project-open">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="project-card-progress">
        <span style={{ width: progress + '%' }} />
      </div>
    </motion.button>
  );
}

function MetricCard({ label, value, detail, icon: Icon, tone = 'cyan', trend }) {
  return (
    <div className={'metric-card metric-' + tone}>
      <div className="metric-card-top">
        <span>{label}</span>
        <span className="metric-icon">
          <Icon size={17} />
        </span>
      </div>
      <strong>{value}</strong>
      <div className="metric-card-bottom">
        <span>{detail}</span>
        {trend && (
          <span className="metric-trend">
            <ArrowUpRight size={13} /> {trend}
          </span>
        )}
      </div>
    </div>
  );
}

function EventItem({ event }) {
  return (
    <div className="event-item">
      <span className={'event-marker marker-' + event.type} />
      <div className="event-copy">
        <div className="event-title-row">
          <strong>{event.title}</strong>
          <time>{event.time}</time>
        </div>
        <p>{event.detail}</p>
      </div>
    </div>
  );
}

function AgentAvatar({ agent, small = false }) {
  return (
    <div className={'agent-avatar avatar-' + agent.color + (small ? ' avatar-small' : '')}>
      {agent.initials}
    </div>
  );
}

function AgentRow({ agent, compact = false }) {
  const statusText = {
    online: 'READY',
    working: 'WORKING',
    review: 'IN REVIEW',
    standby: 'STANDBY',
  };
  return (
    <div className={'agent-row' + (compact ? ' agent-row-compact' : '')}>
      <AgentAvatar agent={agent} small={compact} />
      <div className="agent-row-copy">
        <strong>{agent.name}</strong>
        <span>{agent.belbin}</span>
        {!compact && <p>{agent.speciality}</p>}
      </div>
      <span className={'agent-state state-' + agent.status}>
        <i />
        {statusText[agent.status]}
      </span>
    </div>
  );
}

function Hotbar({ project, onAction, installedMods = [] }) {
  if (!project) return null;
  const actions = [
    { id: 'run', label: 'ЗАПУСТИТЬ СПРИНТ', icon: Play, primary: true },
    { id: 'scout', label: 'НАЙТИ 20 КОМПАНИЙ', icon: Radar },
    { id: 'draft', label: 'ЧЕРНОВИКИ ПИСЕМ', icon: Mail },
    { id: 'dry', label: 'DRY-RUN ОТВЕТА', icon: Zap },
  ];
  if (installedMods.includes('batch-approval')) {
    actions.push({ id: 'batch', label: 'APPROVE BATCH', icon: BadgeCheck });
  }
  actions.push({ id: 'offer', label: 'OFFER PACK', icon: Layers3 });
  return (
    <div className="hotbar-wrap">
      <div className="hotbar-label">
        <span className="status-dot dot-live" /> QUICK ACTIONS
      </div>
      <div className="hotbar">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              className={'hotbar-button' + (action.primary ? ' hotbar-primary' : '')}
              onClick={() => onAction(action.id)}
            >
              <Icon size={17} />
              <span>{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MiniChart({ values, label = 'SPEND / SPRINT', color = 'cyan' }) {
  const max = Math.max(...values, 1);
  const points = values
    .map((value, index) => {
      const x = 4 + (index / Math.max(values.length - 1, 1)) * 292;
      const y = 90 - (value / max) * 68;
      return x + ',' + y;
    })
    .join(' ');
  const area = '4,96 ' + points + ' 296,96';
  return (
    <div className="chart-wrap">
      <div className="chart-head">
        <span>{label}</span>
        <DataFlag />
      </div>
      <svg
        viewBox="0 0 300 110"
        className={'line-chart chart-' + color}
        role="img"
        aria-label="Демонстрационный график расходов"
      >
        <defs>
          <linearGradient id={'chart-fill-' + color} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity=".24" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="chart-area"
          d={'M ' + area.replaceAll(' ', ' L ') + ' Z'}
          fill={'url(#chart-fill-' + color + ')'}
        />
        {[25, 50, 75].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} className="chart-gridline" />
        ))}
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="296"
          cy={90 - (values[values.length - 1] / max) * 68}
          r="4"
          fill="currentColor"
        />
      </svg>
      <div className="chart-axis">
        <span>START</span>
        <span>SPRINT TIMELINE</span>
        <span>NOW</span>
      </div>
    </div>
  );
}

function EmptyState({ title, text, action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <Search size={22} />
      </div>
      <strong>{title}</strong>
      <p>{text}</p>
      {action}
    </div>
  );
}

function ApprovalCard({ item, onChange }) {
  return (
    <div className="approval-card">
      <div className="approval-card-top">
        <span className="approval-company">{item.company}</span>
        <StatusLabel status={item.status} />
      </div>
      <strong>{item.subject}</strong>
      <p>{item.preview}</p>
      <div className="approval-proof">
        <ShieldCheck size={13} /> {item.confidence}
      </div>
      {item.status === 'pending' ? (
        <div className="approval-actions">
          <button onClick={() => onChange(item.id, 'approved')} className="approval-approve">
            <Check size={14} /> ОДОБРИТЬ
          </button>
          <button onClick={() => onChange(item.id, 'rejected')} className="approval-reject">
            <X size={14} /> ОТКЛОНИТЬ
          </button>
        </div>
      ) : (
        <div className="approval-locked">
          <ShieldCheck size={13} />{' '}
          {item.status === 'approved'
            ? 'Одобрено в демо. Отправка отключена.'
            : 'Отклонено в демо.'}
        </div>
      )}
    </div>
  );
}

function PortfolioView({ projects, onCategory, onProject, onNewProject, events }) {
  const active = projects.filter((project) => project.status === 'active').length;
  const completed = projects.reduce(
    (sum, project) => sum + project.milestones.filter((item) => item.done).length,
    0,
  );
  const total = projects.reduce((sum, project) => sum + project.milestones.length, 0);
  const featured =
    projects.find((project) => project.id === 'small-business-outreach') || projects[0];

  return (
    <motion.div
      className="view-stack"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      <section className="portfolio-hero">
        <div className="hero-copy">
          <SectionKicker>PORTFOLIO COMMAND / YOUR PRIVATE NETWORK</SectionKicker>
          <h1>
            НЕ РАБОТАЙ
            <br />
            <span>ЗА АГЕНТОВ.</span>
          </h1>
          <p className="hero-lead">
            Задавай направление. Команды исследуют, спорят, собирают и проверяют. Ты принимаешь
            решения, которые двигают проекты к деньгам.
          </p>
          <div className="hero-actions">
            <Button
              className="btn-primary"
              leftSection={<Rocket size={16} />}
              onClick={() => onProject(featured.id)}
            >
              ОТКРЫТЬ ШТАБ
            </Button>
            <Button className="btn-ghost" leftSection={<Plus size={16} />} onClick={onNewProject}>
              НОВАЯ ИДЕЯ
            </Button>
          </div>
          <div className="hero-footnote">
            <span className="status-dot dot-live" /> SYSTEM NOMINAL{' '}
            <span className="footnote-divider" /> LOCAL DEMO INSTANCE
          </div>
        </div>
        <div className="hero-visual">
          <div className="city-grid" />
          <div className="city-scanline" />
          <div className="city-orbit city-orbit-a" />
          <div className="city-orbit city-orbit-b" />
          <div className="city-core">
            <div className="core-inner">
              <Command size={46} strokeWidth={1.2} />
            </div>
            <span className="core-tag">FOUNDER NODE</span>
          </div>
          <div className="city-node node-a">
            <span /> MARKET RADAR <b>04</b>
          </div>
          <div className="city-node node-b">
            <span /> AI COUNCIL <b>06</b>
          </div>
          <div className="city-node node-c">
            <span /> PROJECTS <b>04</b>
          </div>
          <div className="city-node node-d">
            <span /> BUDGET <b>OK</b>
          </div>
          <div className="visual-coordinates">
            NC-01 / SIGNAL NETWORK
            <br />
            LATENCY 42MS · SIMULATED
          </div>
        </div>
      </section>

      <section className="metrics-grid">
        <MetricCard
          label="АКТИВНЫЕ ПРОЕКТЫ"
          value={String(active).padStart(2, '0')}
          detail="команды в работе"
          icon={Activity}
          tone="cyan"
        />
        <MetricCard
          label="ЗАВЕРШЕНО ВЕХ"
          value={completed + '/' + total}
          detail="по проектным milestone"
          icon={BadgeCheck}
          tone="lime"
        />
        <MetricCard
          label="ОБЩИЙ БЮДЖЕТ"
          value="150 CR"
          detail="39 использовано · 12 резерв"
          icon={Wallet}
          tone="orange"
        />
        <MetricCard
          label="AI COUNCIL"
          value="06 / 06"
          detail="агенты на связи в симуляции"
          icon={Bot}
          tone="magenta"
        />
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <SectionKicker color="lime">CITY MAP / 4 DISTRICTS</SectionKicker>
            <h2>ВЫБЕРИ НАПРАВЛЕНИЕ</h2>
            <p>Категории — это районы. Внутри живут проекты и их команды.</p>
          </div>
          <DataFlag />
        </div>
        <div className="district-grid">
          {categories.map((category, index) => (
            <CategoryTile
              key={category.id}
              category={category}
              projects={projects.filter((project) => project.categoryId === category.id)}
              onClick={() => onCategory(category.id)}
              index={index}
            />
          ))}
        </div>
      </section>

      <section className="portfolio-lower">
        <div className="panel featured-panel">
          <div className="panel-heading">
            <div>
              <SectionKicker>PRIORITY PROJECT</SectionKicker>
              <h3>СЕЙЧАС В ФОКУСЕ</h3>
            </div>
            <span className="live-tag">
              <i /> {featured.status === 'active' ? 'ACTIVE' : 'PARKED'}
            </span>
          </div>
          <div className="featured-project">
            <ProjectRing project={featured} size={106} />
            <div className="featured-project-copy">
              <span className="project-code">
                {featured.sprint} / {featured.lane}
              </span>
              <h3>{featured.name}</h3>
              <p>{featured.subtitle}</p>
              <div className="featured-meta">
                <span>
                  <Wallet size={13} /> {featured.spent}/{featured.budget} CR
                </span>
                <span>
                  <Clock3 size={13} /> {featured.updated}
                </span>
              </div>
            </div>
          </div>
          <div className="featured-verdict">
            <ShieldCheck size={15} />
            <span>{featured.verdict}</span>
          </div>
          <Button
            className="btn-wide-ghost"
            rightSection={<ArrowRight size={16} />}
            onClick={() => onProject(featured.id)}
          >
            ПЕРЕЙТИ В ШТАБ ПРОЕКТА
          </Button>
        </div>
        <div className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <SectionKicker color="magenta">SYSTEM FEED</SectionKicker>
              <h3>ПОСЛЕДНИЕ СОБЫТИЯ</h3>
            </div>
            <span className="feed-live">
              <i /> LIVE DEMO
            </span>
          </div>
          <div className="event-list">
            {events.slice(0, 4).map((event) => (
              <EventItem key={event.id} event={event} />
            ))}
          </div>
          <div className="panel-footnote">
            События демонстрационной сессии · не реальные действия агентов
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function CategoryView({ category, projects, onBack, onProject, onNewProject }) {
  const Icon = categoryIcons[category.id] || Cpu;
  return (
    <motion.div
      className="view-stack"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      <button className="back-link" onClick={onBack}>
        <ArrowLeft size={16} /> НАЗАД К КАРТЕ ГОРОДА
      </button>
      <section className={'category-hero category-hero-' + category.accent}>
        <div>
          <SectionKicker>{category.eyebrow}</SectionKicker>
          <h1>{category.title}</h1>
          <p>{category.description}</p>
          <div className="category-hero-meta">
            <span>{projects.length} PROJECTS</span>
            <span>LOCAL DEMO DATA</span>
          </div>
        </div>
        <div className="category-hero-art">
          <div className="category-large-orbit" />
          <Icon size={74} strokeWidth={1} />
        </div>
      </section>
      <div className="section-heading section-heading-tight">
        <div>
          <SectionKicker color="lime">ACTIVE OPERATIONS</SectionKicker>
          <h2>ПРОЕКТЫ РАЙОНА</h2>
          <p>Открой проект, чтобы увидеть его команду, спринт и решения.</p>
        </div>
        <Button className="btn-ghost" leftSection={<Plus size={15} />} onClick={onNewProject}>
          ДОБАВИТЬ ИДЕЮ
        </Button>
      </div>
      {projects.length ? (
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              category={category}
              index={index}
              onClick={() => onProject(project.id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="РАЙОН ПОКА ПУСТ"
          text="Добавь короткий набросок идеи. Подробный бриф можно сформировать позже."
          action={
            <Button className="btn-primary" onClick={onNewProject}>
              СОЗДАТЬ ПЕРВЫЙ ПРОЕКТ
            </Button>
          }
        />
      )}
    </motion.div>
  );
}

function MilestoneList({ project, onToggle }) {
  return (
    <div className="milestone-list">
      {project.milestones.map((milestone, index) => (
        <button
          key={milestone.id}
          className={'milestone-item' + (milestone.done ? ' milestone-done' : '')}
          onClick={() => onToggle(milestone.id)}
        >
          <span className="milestone-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="milestone-check">{milestone.done ? <Check size={13} /> : null}</span>
          <span className="milestone-title">{milestone.title}</span>
          <span className="milestone-state">{milestone.done ? 'DONE' : 'OPEN'}</span>
        </button>
      ))}
    </div>
  );
}

function Funnel({ project }) {
  const max = Math.max(...project.funnel.map((item) => item.value), 1);
  return (
    <div className="funnel-list">
      {project.funnel.map((step, index) => (
        <div className="funnel-row" key={step.id}>
          <div className="funnel-step-number">{String(index + 1).padStart(2, '0')}</div>
          <div className="funnel-copy">
            <div>
              <strong>{step.label}</strong>
              <span>{step.detail}</span>
            </div>
            <div className="funnel-track">
              <i style={{ width: Math.max(step.value ? (step.value / max) * 100 : 0, 2) + '%' }} />
            </div>
          </div>
          <strong className="funnel-value">{step.value}</strong>
        </div>
      ))}
    </div>
  );
}

function TaskList({ project, onToggle }) {
  const taskLabels = {
    done: 'DONE',
    review: 'REVIEW',
    running: 'RUNNING',
    queued: 'QUEUED',
  };
  return (
    <div className="task-list">
      {project.tasks.map((task, index) => (
        <div className="task-row" key={task.id}>
          <button
            className={'task-check task-' + task.state}
            onClick={() => onToggle(task.id)}
            aria-label="Изменить статус задачи"
          >
            {task.state === 'done' ? (
              <Check size={13} />
            ) : task.state === 'running' ? (
              <Activity size={12} />
            ) : null}
          </button>
          <div className="task-copy">
            <strong>{task.title}</strong>
            <span>{task.owner}</span>
          </div>
          <span className={'task-status task-status-' + task.state}>{taskLabels[task.state]}</span>
          <span className="task-cost">{task.cost.toFixed(1)} CR</span>
        </div>
      ))}
    </div>
  );
}

function ProjectView({
  project,
  onBack,
  onAction,
  onToggleMilestone,
  onToggleTask,
  agentsList,
  approvals,
  onApprovalChange,
  onSendMessage,
  installedMods,
}) {
  const [message, setMessage] = useState('');
  const progress = projectProgress(project);
  const pendingApprovals = approvals.filter((item) => item.status === 'pending');
  const doneTasks = project.tasks.filter((task) => task.state === 'done').length;

  function sendMessage() {
    const text = message.trim();
    if (!text) return;
    onSendMessage(project.id, text);
    setMessage('');
  }

  return (
    <motion.div
      className="view-stack"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      <div className="workspace-breadcrumb">
        <button className="back-link" onClick={onBack}>
          <ArrowLeft size={15} /> ПОРТФЕЛЬ
        </button>
        <span>/</span>
        <span>{project.lane}</span>
        <span>/</span>
        <strong>{project.name}</strong>
      </div>

      <section className="project-hero">
        <div className="project-hero-main">
          <div className="project-hero-tags">
            <span className="project-code">{project.sprint}</span>
            <StatusLabel status={project.status} />
            <DataFlag />
          </div>
          <SectionKicker>PROJECT COMMAND / {project.lane} LANE</SectionKicker>
          <h1>{project.name}</h1>
          <p>{project.description}</p>
          <div className="project-hero-meta">
            <span>
              <Target size={14} /> {project.stage}
            </span>
            <span>
              <Clock3 size={14} /> UPDATED {project.updated.toUpperCase()}
            </span>
            <span>
              <Wallet size={14} /> PRIORITY {project.priority}
            </span>
          </div>
        </div>
        <div className="project-hero-progress">
          <ProjectRing project={project} size={128} />
          <div>
            <strong>{progress}%</strong>
            <span>ВЕХ ВЫПОЛНЕНО</span>
          </div>
          <div className="progress-caption">
            {project.milestones.filter((item) => item.done).length} / {project.milestones.length}{' '}
            milestones
          </div>
        </div>
        <div className="project-hero-corner">SF / 0{(project.id.length % 9) + 1}</div>
      </section>

      <section className="project-metrics">
        <MetricCard
          label="SPRINT BUDGET"
          value={project.budget + ' CR'}
          detail={project.spent + ' CR потрачено'}
          icon={Wallet}
          tone="cyan"
        />
        <MetricCard
          label="MODEL USAGE"
          value={(project.tokens / 1000).toFixed(1) + 'K'}
          detail="демо-токены"
          icon={Cpu}
          tone="magenta"
        />
        <MetricCard
          label="TASK ACCEPTANCE"
          value={doneTasks + '/' + project.tasks.length}
          detail="задач принято"
          icon={BadgeCheck}
          tone="lime"
        />
        <MetricCard
          label="SUCCESS ODDS"
          value="NO SIGNAL"
          detail="недостаточно данных"
          icon={Activity}
          tone="orange"
        />
      </section>

      <div className="project-workspace-grid">
        <div className="workspace-main">
          <section className="panel workspace-panel">
            <div className="panel-heading">
              <div>
                <SectionKicker>SPRINT OBJECTIVES</SectionKicker>
                <h3>КУРС НА РЕЗУЛЬТАТ</h3>
              </div>
              <span className="panel-count">
                {project.milestones.filter((item) => item.done).length}/{project.milestones.length}{' '}
                COMPLETE
              </span>
            </div>
            <p className="panel-intro">
              Прогресс считается по принятым вехам, а не генерируется моделью. Нажми на пункт, чтобы
              отметить его завершённым в этой демо-сессии.
            </p>
            <Progress
              value={progress}
              color="cyan"
              size="xs"
              radius="xl"
              className="main-progress"
            />
            <MilestoneList project={project} onToggle={onToggleMilestone} />
          </section>

          <section className="panel workspace-panel">
            <div className="panel-heading">
              <div>
                <SectionKicker color="lime">LEAD CONVERSION / 5 STEPS</SectionKicker>
                <h3>ЛЕСТНИЦА К ДЕНЬГАМ</h3>
              </div>
              <span className="panel-count">FUNNEL / DEMO</span>
            </div>
            <p className="panel-intro">
              Не строим MVP ради MVP. Сначала письмо, затем артефакт ценности, concierge и только
              после сильного сигнала — продукт.
            </p>
            <Funnel project={project} />
            <div className="funnel-principle">
              <ShieldCheck size={15} />
              <span>
                Сильный сигнал — время, данные или деньги, которые покупатель готов вложить. Интерес
                сам по себе не оплата.
              </span>
            </div>
          </section>

          <section className="panel workspace-panel">
            <div className="panel-heading">
              <div>
                <SectionKicker color="magenta">TASK EXECUTION</SectionKicker>
                <h3>РАБОЧАЯ ОЧЕРЕДЬ</h3>
              </div>
              <span className="panel-count">{project.tasks.length} TASKS</span>
            </div>
            <TaskList project={project} onToggle={onToggleTask} />
            <div className="panel-footnote">
              Нажми на статус задачи, чтобы поменять её состояние. Все изменения локальные.
            </div>
          </section>
        </div>

        <aside className="workspace-aside">
          <section className="panel team-panel">
            <div className="panel-heading">
              <div>
                <SectionKicker>AGENT COUNCIL</SectionKicker>
                <h3>КОМАНДА ПРОЕКТА</h3>
              </div>
              <span className="live-tag">
                <i /> 6 ONLINE
              </span>
            </div>
            <div className="agent-list">
              {agentsList.map((agent) => (
                <AgentRow key={agent.id} agent={agent} compact />
              ))}
            </div>
            <button className="panel-link" onClick={() => onAction('team')}>
              ОТКРЫТЬ СОСТАВ И РОЛИ <ArrowRight size={14} />
            </button>
          </section>

          <section className="panel debate-panel">
            <div className="panel-heading">
              <div>
                <SectionKicker color="magenta">THE WAR ROOM</SectionKicker>
                <h3>МНЕНИЕ КОМАНДЫ</h3>
              </div>
              <MessageSquare size={17} className="panel-heading-icon" />
            </div>
            <div className="debate-list">
              {project.conversation.slice(-4).map((item) => (
                <div className="debate-message" key={item.id}>
                  <span className={'debate-dot debate-' + item.tone} />
                  <div>
                    <div className="debate-author">
                      <strong>{item.author}</strong>
                      <span>{item.time}</span>
                    </div>
                    <div className="debate-role">{item.role}</div>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="founder-input">
              <Textarea
                value={message}
                onChange={(event) => setMessage(event.currentTarget.value)}
                placeholder="Оставь команде своё мнение..."
                autosize
                minRows={2}
                maxRows={4}
                className="founder-textarea"
              />
              <Button
                className="send-founder"
                onClick={sendMessage}
                disabled={!message.trim()}
                leftSection={<Send size={14} />}
              >
                ОТПРАВИТЬ
              </Button>
            </div>
            <div className="panel-footnote">
              В этой версии сообщения сохраняются только в браузере.
            </div>
          </section>

          <section className="panel approvals-panel">
            <div className="panel-heading">
              <div>
                <SectionKicker color="orange">FOUNDER GATE</SectionKicker>
                <h3>ЖДУТ ТВОЕГО РЕШЕНИЯ</h3>
              </div>
              <span className="approval-counter">{pendingApprovals.length}</span>
            </div>
            {pendingApprovals.length ? (
              <div className="approval-list">
                {pendingApprovals.slice(0, 2).map((item) => (
                  <ApprovalCard key={item.id} item={item} onChange={onApprovalChange} />
                ))}
              </div>
            ) : (
              <EmptyState title="ОЧЕРЕДЬ ЧИСТА" text="Новых решений для основателя пока нет." />
            )}
            <div className="panel-footnote">
              Одобрение меняет только демо-статус. Внешняя отправка отключена.
            </div>
          </section>
        </aside>
      </div>

      <section className="project-bottom-grid">
        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <SectionKicker>RESOURCE TELEMETRY</SectionKicker>
              <h3>РАСХОД СПРИНТА</h3>
            </div>
            <span className="panel-count">CREDITS / DEMO</span>
          </div>
          <MiniChart values={project.spendHistory} />
          <div className="resource-footer">
            <span>
              USED <b>{project.spent} CR</b>
            </span>
            <span>
              RESERVED <b>4 CR</b>
            </span>
            <span>
              LIMIT <b>{project.budget} CR</b>
            </span>
          </div>
        </div>
        <div className="panel project-verdict">
          <div className="panel-heading">
            <div>
              <SectionKicker color="orange">COORDINATOR SUMMARY</SectionKicker>
              <h3>ТЕКУЩИЙ ВЕРДИКТ</h3>
            </div>
            <MoreHorizontal size={19} />
          </div>
          <div className="verdict-evidence">
            <ShieldCheck size={17} />
            <strong>{project.evidenceLevel}</strong>
          </div>
          <p>{project.verdict}</p>
          <div className="verdict-next">
            <span>СЛЕДУЮЩЕЕ РЕШЕНИЕ</span>
            <strong>Проверить цену проблемы на реальном разговоре.</strong>
          </div>
        </div>
      </section>
      <Hotbar project={project} onAction={onAction} installedMods={installedMods} />
    </motion.div>
  );
}

function OrchestratorView({ data, onBudgetChange, projects }) {
  const available = data.budget.total - data.budget.used - data.budget.reserved;
  const allocations = data.budget.projects || {};
  return (
    <motion.div
      className="view-stack"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      <section className="page-intro">
        <SectionKicker color="magenta">GLOBAL CONTROL / RESOURCE ALLOCATION</SectionKicker>
        <h1>ОРКЕСТРАТОР</h1>
        <p>
          Один бюджет. Несколько команд. Оркестратор распределяет усилие по приоритету, стадии и
          цене следующего полезного знания.
        </p>
        <DataFlag />
      </section>
      <section className="orchestrator-overview">
        <div className="budget-main panel">
          <div className="panel-heading">
            <div>
              <SectionKicker>GLOBAL RESOURCE POOL</SectionKicker>
              <h3>ОБЩИЙ БЮДЖЕТ</h3>
            </div>
            <Wallet size={19} />
          </div>
          <div className="budget-number">
            {data.budget.total}
            <span> CR</span>
          </div>
          <div className="budget-breakdown">
            <span>
              <i className="budget-used" /> Потрачено <b>{data.budget.used} CR</b>
            </span>
            <span>
              <i className="budget-reserved" /> Резерв <b>{data.budget.reserved} CR</b>
            </span>
            <span>
              <i className="budget-free" /> Доступно <b>{available} CR</b>
            </span>
          </div>
          <div className="budget-stack">
            <i style={{ width: (data.budget.used / data.budget.total) * 100 + '%' }} />
            <i style={{ width: (data.budget.reserved / data.budget.total) * 100 + '%' }} />
          </div>
          <div className="budget-foot">
            <span>GLOBAL LIMIT</span>
            <strong>
              {Math.round(((data.budget.used + data.budget.reserved) / data.budget.total) * 100)}%
              COMMITTED
            </strong>
          </div>
        </div>
        <div className="panel routing-panel">
          <div className="panel-heading">
            <div>
              <SectionKicker color="lime">MODEL ROUTING / DEMO</SectionKicker>
              <h3>КОМУ ДОСТАЁТСЯ МОЩНОСТЬ</h3>
            </div>
            <Cpu size={18} />
          </div>
          <div className="routing-item">
            <span className="routing-tag tag-cheap">CHEAP</span>
            <div>
              <strong>Классификация и дедупликация</strong>
              <p>Код и недорогая модель. Сначала фильтруем без LLM.</p>
            </div>
            <b>70%</b>
          </div>
          <div className="routing-item">
            <span className="routing-tag tag-strong">STRONG</span>
            <div>
              <strong>Стратегические развилки</strong>
              <p>Сильная модель только для решений с высокой ценой ошибки.</p>
            </div>
            <b>20%</b>
          </div>
          <div className="routing-item">
            <span className="routing-tag tag-human">HUMAN</span>
            <div>
              <strong>Внешние обязательства</strong>
              <p>Письма, деньги, публикации — только через твои ворота.</p>
            </div>
            <b>10%</b>
          </div>
          <div className="routing-note">
            <ShieldCheck size={14} /> Это иллюстрация политики, а не реальные замеры использования.
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="section-heading">
          <div>
            <SectionKicker>PORTFOLIO ALLOCATION</SectionKicker>
            <h2>РАСПРЕДЕЛЕНИЕ ПО ПРОЕКТАМ</h2>
            <p>Меняй лимиты. Фактический расход не увеличивается от движения слайдера.</p>
          </div>
          <span className="panel-count">LOCAL CONTROLS</span>
        </div>
        <div className="allocation-grid">
          {projects.map((project) => {
            const amount = allocations[project.id] ?? project.budget;
            return (
              <div className="panel allocation-card" key={project.id}>
                <div className="allocation-top">
                  <div>
                    <span className="project-code">
                      {project.lane} / {project.sprint}
                    </span>
                    <h3>{project.name}</h3>
                  </div>
                  <strong>{amount} CR</strong>
                </div>
                <div className="allocation-usage">
                  <span>ИСПОЛЬЗОВАНО {project.spent} CR</span>
                  <span>ЛИМИТ {amount} CR</span>
                </div>
                <Progress
                  value={Math.min((project.spent / Math.max(amount, 1)) * 100, 100)}
                  color={project.categoryId === 'indie' ? 'grape' : 'cyan'}
                  size="xs"
                />
                <Slider
                  value={amount}
                  onChange={(value) => onBudgetChange(project.id, value)}
                  min={5}
                  max={80}
                  step={1}
                  label={(value) => value + ' CR'}
                  className="allocation-slider"
                />
                <div className="allocation-foot">
                  <span>ПРИОРИТЕТ: {project.priority}</span>
                  <span>{project.status === 'active' ? 'ACTIVE' : 'PARKED'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="orchestrator-bottom">
        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <SectionKicker color="orange">COST CONTROL</SectionKicker>
              <h3>ДИНАМИКА РАСХОДОВ</h3>
            </div>
            <span className="panel-count">DEMO CREDITS</span>
          </div>
          <MiniChart
            values={[4, 7, 5, 12, 9, 15, 14, 21, 18, data.budget.used]}
            color="lime"
            label="PORTFOLIO SPEND"
          />
        </div>
        <div className="panel controller-rules">
          <div className="panel-heading">
            <div>
              <SectionKicker>GUARDRAILS</SectionKicker>
              <h3>ПРАВИЛА КОНТРОЛЯ</h3>
            </div>
            <ShieldCheck size={18} />
          </div>
          <div className="guardrail">
            <Check size={15} />
            <span>Резервировать бюджет до вызова модели.</span>
          </div>
          <div className="guardrail">
            <Check size={15} />
            <span>Ограничивать стоимость задачи и спринта.</span>
          </div>
          <div className="guardrail">
            <Check size={15} />
            <span>Эскалировать к сильной модели только по триггеру.</span>
          </div>
          <div className="guardrail">
            <Check size={15} />
            <span>Останавливать проект при достижении лимита.</span>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function RadarView({ events }) {
  return (
    <motion.div
      className="view-stack"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      <section className="page-intro">
        <SectionKicker color="lime">SIGNAL INTELLIGENCE / SOURCE NETWORK</SectionKicker>
        <h1>РАДАР РЫНКА</h1>
        <p>
          Не бесконечная лента. Реестр источников, из которых команда собирает доказательства и
          находит повторяющиеся проблемы.
        </p>
        <DataFlag />
      </section>
      <section className="source-strip">
        {[
          { name: 'RSS / SITES', icon: Globe2, state: 'READY' },
          { name: 'HACKER NEWS', icon: Terminal, state: 'DEMO' },
          { name: 'GITHUB', icon: GitBranch, state: 'DEMO' },
          { name: 'REDDIT', icon: MessageSquare, state: 'PLANNED' },
          { name: 'TELEGRAM', icon: Send, state: 'PLANNED' },
        ].map((source) => {
          const Icon = source.icon;
          return (
            <div className="source-chip" key={source.name}>
              <Icon size={17} />
              <span>{source.name}</span>
              <b>{source.state}</b>
            </div>
          );
        })}
      </section>
      <section className="radar-layout">
        <div className="panel radar-feed">
          <div className="panel-heading">
            <div>
              <SectionKicker>INCOMING OBSERVATIONS</SectionKicker>
              <h3>СИГНАЛЫ ДЛЯ ПРОВЕРКИ</h3>
            </div>
            <DataFlag />
          </div>
          <div className="signal-list">
            {sampleSignals.map((signal) => (
              <article className="signal-row" key={signal.id}>
                <span className={'signal-accent signal-accent-' + signal.theme} />
                <div className="signal-row-main">
                  <div className="signal-row-top">
                    <span>{signal.source}</span>
                    <time>{signal.age}</time>
                  </div>
                  <h3>{signal.title}</h3>
                  <p>{signal.detail}</p>
                  <span className="signal-strength">{signal.strength}</span>
                </div>
                <button
                  className="signal-open"
                  onClick={() =>
                    window.alert('Это демонстрационный сигнал. Реальный источник ещё не подключён.')
                  }
                >
                  <ArrowUpRight size={18} />
                </button>
              </article>
            ))}
          </div>
        </div>
        <div className="panel radar-brief">
          <div className="panel-heading">
            <div>
              <SectionKicker color="magenta">SIGNAL QUALITY</SectionKicker>
              <h3>ВОРОНКА ШУМА</h3>
            </div>
            <Radar size={18} />
          </div>
          <div className="radar-stage">
            <span>RAW OBSERVATIONS</span>
            <b>128</b>
          </div>
          <div className="radar-stage">
            <span>DEDUPLICATED</span>
            <b>74</b>
          </div>
          <div className="radar-stage">
            <span>NEEDS VERIFICATION</span>
            <b>19</b>
          </div>
          <div className="radar-stage">
            <span>COMMERCIAL CLUES</span>
            <b>04</b>
          </div>
          <div className="radar-disclaimer">
            Числа демонстрационные. Реальный сбор, дедупликация и проверка ещё не подключены.
          </div>
        </div>
      </section>
      <section className="panel radar-activity">
        <div className="panel-heading">
          <div>
            <SectionKicker>COLLECTOR STATUS</SectionKicker>
            <h3>СОСТОЯНИЕ СБОРЩИКОВ</h3>
          </div>
          <span className="panel-count">MOCK CONNECTORS</span>
        </div>
        <div className="collector-grid">
          <div>
            <span className="collector-icon">
              <Database size={19} />
            </span>
            <strong>RSS / ATOM</strong>
            <small>готов к подключению</small>
            <StatusLabel status="active" />
          </div>
          <div>
            <span className="collector-icon">
              <GitBranch size={19} />
            </span>
            <strong>GITHUB EVENTS</strong>
            <small>адаптер не создан</small>
            <StatusLabel status="pending" />
          </div>
          <div>
            <span className="collector-icon">
              <Globe2 size={19} />
            </span>
            <strong>HACKER NEWS</strong>
            <small>адаптер не создан</small>
            <StatusLabel status="pending" />
          </div>
          <div>
            <span className="collector-icon">
              <Send size={19} />
            </span>
            <strong>PUBLIC TELEGRAM</strong>
            <small>нужен отдельный коннектор</small>
            <StatusLabel status="pending" />
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function ArsenalView({ installedMods, onModToggle }) {
  const mods = [
    {
      id: 'batch-approval',
      title: 'BATCH APPROVAL',
      subtitle: 'Одобрение пачки писем',
      description:
        'Позволяет просмотреть пять черновиков одной очередью и принять решение по каждому без переходов между экранами.',
      type: 'L1 / ACTION REGISTRY',
      benefit: 'Меньше ручных переходов',
      risk: 'Низкий · не отправляет письма',
      status: installedMods.includes('batch-approval') ? 'trial' : 'proposal',
    },
    {
      id: 'offer-preview',
      title: 'OFFER PACK PREVIEW',
      subtitle: 'Предпросмотр пакета ценности',
      description:
        'Собирает концепт-страницу, мини-аудит и план работ из проверяемых наблюдений. Публикация остаётся за основателем.',
      type: 'L1 / ACTION REGISTRY',
      benefit: 'Быстрее собирать предложения',
      risk: 'Средний · требует проверки фактов',
      status: installedMods.includes('offer-preview') ? 'trial' : 'proposal',
    },
  ];
  return (
    <motion.div
      className="view-stack"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      <section className="page-intro">
        <SectionKicker color="magenta">TOOLSMITH / SELF-EVOLVING INTERFACE</SectionKicker>
        <h1>АРСЕНАЛ</h1>
        <p>
          Команды могут замечать трение и предлагать новые кнопки. Кнопки — данные, а не исполняемый
          агентами код.
        </p>
        <DataFlag />
      </section>
      <section className="arsenal-banner panel">
        <div className="arsenal-emblem">
          <Settings2 size={36} />
        </div>
        <div>
          <SectionKicker>MOD WORKSHOP / L1 CONFIG</SectionKicker>
          <h2>ИНТЕРФЕЙС МОЖЕТ РАСТИ</h2>
          <p>
            Каждое улучшение сначала получает превью, стоимость, риск и пробный период. Защищённое
            ядро агенты не меняют.
          </p>
        </div>
        <div className="arsenal-counter">
          <strong>{installedMods.length}</strong>
          <span>ACTIVE MODS</span>
        </div>
      </section>
      <div className="section-heading">
        <div>
          <SectionKicker color="lime">PROPOSALS FROM THE TEAM</SectionKicker>
          <h2>ПРЕДЛОЖЕННЫЕ МОДИФИКАЦИИ</h2>
          <p>Демонстрационные предложения. Ни одно не меняет права доступа.</p>
        </div>
        <span className="panel-count">2 PROPOSALS</span>
      </div>
      <div className="mod-grid">
        {mods.map((mod, index) => {
          const installed = installedMods.includes(mod.id);
          return (
            <motion.article
              className="panel mod-card"
              key={mod.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="mod-card-head">
                <span className="mod-glyph">
                  <Settings2 size={20} />
                </span>
                <span className={'mod-state ' + (installed ? 'mod-installed' : '')}>
                  {installed ? 'TRIAL ACTIVE' : 'PROPOSAL'}
                </span>
              </div>
              <span className="project-code">{mod.type}</span>
              <h3>{mod.title}</h3>
              <h4>{mod.subtitle}</h4>
              <p>{mod.description}</p>
              <div className="mod-details">
                <div>
                  <span>VALUE</span>
                  <strong>{mod.benefit}</strong>
                </div>
                <div>
                  <span>RISK</span>
                  <strong>{mod.risk}</strong>
                </div>
              </div>
              <div className="mod-actions">
                <Button
                  className="btn-ghost"
                  onClick={() =>
                    window.alert(
                      'Превью: эта модификация добавляет конфигурационную кнопку. Она не исполняет произвольный код.',
                    )
                  }
                >
                  ПРЕВЬЮ
                </Button>
                <Button
                  className={installed ? 'btn-danger' : 'btn-primary'}
                  onClick={() => onModToggle(mod.id)}
                >
                  {installed ? 'ОТКАТИТЬ' : 'УСТАНОВИТЬ ПРОБУ'}
                </Button>
              </div>
              <div className="panel-footnote">
                Изменения сохраняются только в локальной демо-сессии.
              </div>
            </motion.article>
          );
        })}
      </div>
      <section className="panel protected-core">
        <div className="protected-core-icon">
          <ShieldCheck size={22} />
        </div>
        <div>
          <strong>PROTECTED CORE / АГЕНТАМ НЕЛЬЗЯ МЕНЯТЬ</strong>
          <p>
            Budget Controller · Policy Engine · Approval Gates · Sender · Suppression List · Secrets
            · Audit Log · Access Control
          </p>
        </div>
        <Badge color="red" variant="outline">
          FOUNDER ONLY
        </Badge>
      </section>
    </motion.div>
  );
}

export default function App() {
  const [data, setData] = useState(loadDemoData);
  const [view, setView] = useState('portfolio');
  const [selectedCategory, setSelectedCategory] = useState('b2b');
  const [selectedProjectId, setSelectedProjectId] = useState('small-business-outreach');
  const [newIdeaOpened, setNewIdeaOpened] = useState(false);
  const [newIdeaTitle, setNewIdeaTitle] = useState('');
  const [newIdeaNote, setNewIdeaNote] = useState('');
  const [toast, setToast] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const selectedProject = data.projects.find((project) => project.id === selectedProjectId);
  const currentCategory =
    categories.find((category) => category.id === selectedCategory) || categories[0];
  const activeCategory = categories.find((category) => category.id === selectedProject?.categoryId);
  const pendingCount = data.approvals.filter((item) => item.status === 'pending').length;
  const totalProgress = data.projects.reduce(
    (sum, project) => sum + project.milestones.filter((item) => item.done).length,
    0,
  );
  const totalMilestones = data.projects.reduce(
    (sum, project) => sum + project.milestones.length,
    0,
  );
  const categoryProjects = useMemo(
    () => data.projects.filter((project) => project.categoryId === selectedCategory),
    [data.projects, selectedCategory],
  );

  function notify(message) {
    setToast(message);
  }

  function addEvent(title, detail, type = 'neutral') {
    setData((current) => ({
      ...current,
      events: [
        { id: 'event-' + Date.now(), time: getTime(), type, title, detail },
        ...current.events,
      ].slice(0, 12),
    }));
  }

  function navigate(nextView) {
    setView(nextView);
    setMobileMenuOpen(false);
  }

  function openProject(projectId) {
    setSelectedProjectId(projectId);
    navigate('project');
  }

  function openCategory(categoryId) {
    setSelectedCategory(categoryId);
    navigate('category');
  }

  function updateProject(projectId, updater) {
    setData((current) => ({
      ...current,
      projects: current.projects.map((project) =>
        project.id === projectId ? updater(project) : project,
      ),
    }));
  }

  function toggleMilestone(projectId, milestoneId) {
    const project = data.projects.find((item) => item.id === projectId);
    const milestone = project?.milestones.find((item) => item.id === milestoneId);
    if (!project || !milestone) return;
    updateProject(projectId, (item) => ({
      ...item,
      milestones: item.milestones.map((entry) =>
        entry.id === milestoneId ? { ...entry, done: !entry.done } : entry,
      ),
    }));
    addEvent(
      milestone.done ? 'Веха возвращена в работу' : 'Веха отмечена выполненной',
      milestone.title + ' · изменение в локальной демо-сессии',
      milestone.done ? 'neutral' : 'success',
    );
  }

  function toggleTask(projectId, taskId) {
    const project = data.projects.find((item) => item.id === projectId);
    const task = project?.tasks.find((item) => item.id === taskId);
    if (!project || !task) return;
    const order = ['queued', 'running', 'review', 'done'];
    const next = order[(order.indexOf(task.state) + 1) % order.length];
    updateProject(projectId, (item) => ({
      ...item,
      tasks: item.tasks.map((entry) => (entry.id === taskId ? { ...entry, state: next } : entry)),
    }));
    addEvent(
      'Статус задачи обновлён',
      task.title + ' → ' + next.toUpperCase() + ' · DEMO',
      'neutral',
    );
  }

  function handleAction(action) {
    const project = selectedProject;
    if (!project) {
      notify('Сначала открой проект.');
      return;
    }
    if (action === 'run') {
      updateProject(project.id, (item) => ({
        ...item,
        status: 'active',
        sprint: 'SPRINT ' + String(data.sprintRuns + 1).padStart(2, '0'),
        tasks: item.tasks.map((task) =>
          task.state === 'queued' ? { ...task, state: 'running' } : task,
        ),
      }));
      setData((current) => ({ ...current, sprintRuns: current.sprintRuns + 1 }));
      addEvent('Спринт запущен', project.name + ' · бюджет и лимиты остаются тестовыми', 'success');
      notify('Демо-спринт запущен. Внешних вызовов нет.');
      return;
    }
    if (action === 'pause') {
      updateProject(project.id, (item) => ({
        ...item,
        status: item.status === 'parked' ? 'active' : 'parked',
      }));
      addEvent(
        project.status === 'parked' ? 'Спринт возобновлён' : 'Спринт поставлен на паузу',
        project.name + ' · DEMO',
        'critical',
      );
      notify(
        project.status === 'parked' ? 'Демо-спринт возобновлён.' : 'Демо-спринт приостановлен.',
      );
      return;
    }
    if (action === 'scout') {
      addEvent(
        'Market Scout подготовил выборку',
        'В демо создано 20 тестовых карточек компаний. Реальный поиск не запускался.',
        'success',
      );
      notify('20 тестовых карточек добавлены в сценарий.');
      return;
    }
    if (action === 'draft') {
      const names = [
        'Northstar Studio',
        'Forma Service',
        'Vector Works',
        'Brightline Care',
        'Orbit Repairs',
      ];
      const drafts = names.map((company, index) => ({
        id: 'draft-' + Date.now() + '-' + index,
        company,
        subject: [
          'Вопрос о скорости обработки входящих заявок',
          'Небольшой разбор процесса обращений',
          'Можно уточнить один момент про заявки?',
          'Как сейчас распределяются новые запросы?',
          'Идея небольшого аудита процесса',
        ][index],
        preview:
          'Демонстрационный персонализированный черновик. Перед любым реальным контактом потребуются проверка фактов и одобрение.',
        status: 'pending',
        confidence: index % 2 ? '1 проверяемое наблюдение' : '2 проверяемых наблюдения',
      }));
      setData((current) => ({ ...current, approvals: [...drafts, ...current.approvals] }));
      addEvent(
        'Подготовлены черновики писем',
        'Создано 5 тестовых писем. Отправка отключена.',
        'success',
      );
      notify('5 демо-черновиков добавлены в очередь одобрения.');
      return;
    }
    if (action === 'dry') {
      updateProject(project.id, (item) => ({
        ...item,
        funnel: item.funnel.map((step) =>
          step.id === 'replies' ? { ...step, value: step.value + 1 } : step,
        ),
        conversation: [
          ...item.conversation,
          {
            id: 'reply-' + Date.now(),
            author: 'Coordinator',
            role: 'DRY-RUN RESULT',
            tone: 'cyan',
            text: 'Тестовый ответ: «Интересно, можно прислать небольшой пример?» Команда предлагает подготовить Offer Pack, но сначала проверить контекст и ожидания.',
            time: getTime(),
          },
        ],
      }));
      addEvent(
        'Dry-run: получен тестовый ответ',
        'Ответ классифицирован как интерес с запросом примера. Никакого реального контакта не было.',
        'success',
      );
      notify('Симуляция ответа добавлена в штаб проекта.');
      return;
    }
    if (action === 'offer') {
      addEvent(
        'Offer Pack подготовлен как концепт',
        'Демо-пакет: мини-аудит, план решения и макет результата. Публикация отключена.',
        'success',
      );
      notify('Концепт Offer Pack готов. Публикация отключена.');
      return;
    }
    if (action === 'batch') {
      navigate('project');
      notify('Пачка одобрений доступна в очереди проекта.');
      return;
    }
    if (action === 'team') {
      notify('Совет проекта показан справа. Все роли пока работают на тестовых данных.');
    }
  }

  function changeApproval(id, status) {
    setData((current) => ({
      ...current,
      approvals: current.approvals.map((item) => (item.id === id ? { ...item, status } : item)),
    }));
    addEvent(
      status === 'approved' ? 'Черновик одобрен основателем' : 'Черновик отклонён',
      'Статус изменён в демо. Реальная отправка отключена.',
      status === 'approved' ? 'success' : 'critical',
    );
    notify(status === 'approved' ? 'Одобрено в демо. Письмо не отправлено.' : 'Черновик отклонён.');
  }

  function sendFounderMessage(projectId, text) {
    updateProject(projectId, (project) => ({
      ...project,
      conversation: [
        ...project.conversation,
        {
          id: 'founder-' + Date.now(),
          author: 'YOU / FOUNDER',
          role: 'FOUNDER INPUT',
          tone: 'orange',
          text,
          time: getTime(),
        },
      ],
    }));
    addEvent('Основатель оставил комментарий', 'Сообщение добавлено в историю проекта.', 'neutral');
    notify('Мнение добавлено в обсуждение.');
  }

  function updateAllocation(projectId, value) {
    setData((current) => ({
      ...current,
      budget: {
        ...current.budget,
        projects: { ...current.budget.projects, [projectId]: value },
      },
    }));
  }

  function toggleMod(modId) {
    const isInstalled = data.installedMods.includes(modId);
    setData((current) => ({
      ...current,
      installedMods: isInstalled
        ? current.installedMods.filter((id) => id !== modId)
        : [...current.installedMods, modId],
    }));
    addEvent(
      isInstalled ? 'Модификация откачена' : 'Модификация установлена в пробном режиме',
      modId + ' · локальная конфигурация интерфейса',
      isInstalled ? 'critical' : 'success',
    );
    notify(isInstalled ? 'Модификация отключена.' : 'Пробный мод установлен.');
  }

  function createProject() {
    const title = newIdeaTitle.trim();
    if (!title) {
      notify('Добавь короткое название идеи.');
      return;
    }
    const project = {
      id: 'idea-' + Date.now(),
      categoryId: selectedCategory || 'b2b',
      lane:
        selectedCategory === 'indie' ? 'B2C' : selectedCategory === 'agents' ? 'B2Agents' : 'B2B',
      name: title,
      subtitle: newIdeaNote.trim() || 'Новая гипотеза — команда изучит её первой.',
      description:
        newIdeaNote.trim() ||
        'Новая идея. Координатору предстоит сформировать гипотезу, проверить покупателя и предложить первый дешёвый эксперимент.',
      stage: 'IDEA INTAKE',
      status: 'parked',
      priority: 'NOT SET',
      budget: 10,
      spent: 0,
      tokens: 0,
      sprint: 'NOT STARTED',
      updated: 'только что',
      buyer: 'Пока неизвестен',
      offer: 'Ещё не сформирован',
      verdict: 'Данных пока недостаточно. Команда должна проверить проблему и покупателя.',
      evidenceLevel: 'NO SIGNAL',
      milestones: [
        { id: 'new-1', title: 'Сформулировать проблему и покупателя', done: false },
        { id: 'new-2', title: 'Найти первые доказательства', done: false },
        { id: 'new-3', title: 'Проверить готовность платить', done: false },
      ],
      funnel: [
        { id: 'prospects', label: 'КАНДИДАТЫ', value: 0, detail: 'не собирались' },
        { id: 'qualified', label: 'ПОДХОДЯТ', value: 0, detail: 'не проверяли' },
        { id: 'drafts', label: 'ЧЕРНОВИКИ', value: 0, detail: 'не создавали' },
        { id: 'replies', label: 'ОТВЕТЫ', value: 0, detail: 'не получали' },
        { id: 'offers', label: 'ПРЕДЛОЖЕНИЯ', value: 0, detail: 'не создавали' },
        { id: 'paid', label: 'ПЛАТНЫЕ', value: 0, detail: 'нет подтверждения' },
      ],
      conversation: [],
      tasks: [
        {
          id: 'new-task-1',
          title: 'Сформировать первый план проверки',
          owner: 'Coordinator',
          state: 'queued',
          cost: 0,
        },
      ],
      spendHistory: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    };
    setData((current) => ({ ...current, projects: [project, ...current.projects] }));
    setNewIdeaTitle('');
    setNewIdeaNote('');
    setNewIdeaOpened(false);
    setSelectedProjectId(project.id);
    navigate('project');
    addEvent('Создан новый проект', title + ' · тестовая идея добавлена в портфель', 'success');
    notify('Идея добавлена. Подробный бриф можно собрать позже.');
  }

  function resetDemo() {
    if (!window.confirm('Сбросить все локальные изменения и вернуть исходные тестовые данные?'))
      return;
    localStorage.removeItem(STORAGE_KEY);
    setData(clone(initialData));
    setView('portfolio');
    setSelectedProjectId('small-business-outreach');
    notify('Демо-данные восстановлены.');
  }

  const categoryForProject = selectedProject
    ? categories.find((item) => item.id === selectedProject.categoryId)
    : null;

  return (
    <div className="app-shell">
      <div className="ambient ambient-cyan" />
      <div className="ambient ambient-magenta" />
      <header className="topbar">
        <button
          className="brand-lockup"
          onClick={() => navigate('portfolio')}
          aria-label="Signal Foundry home"
        >
          <span className="brand-symbol">
            <span>SF</span>
            <i />
          </span>
          <span className="brand-text">
            <strong>SIGNAL FOUNDRY</strong>
            <small>FOUNDER OPERATING SYSTEM</small>
          </span>
        </button>
        <nav className={'top-navigation' + (mobileMenuOpen ? ' top-navigation-open' : '')}>
          {navigation.map((item) => {
            const Icon = item.icon;
            const active =
              view === item.id ||
              (view === 'category' && item.id === 'portfolio') ||
              (view === 'project' && item.id === 'portfolio');
            return (
              <button
                key={item.id}
                className={'top-nav-link' + (active ? ' top-nav-active' : '')}
                onClick={() => navigate(item.id)}
              >
                <Icon size={15} />
                <span>{item.label}</span>
                {item.id === 'portfolio' && <i className="nav-active-line" />}
              </button>
            );
          })}
        </nav>
        <div className="topbar-right">
          <div className="system-state">
            <span className="status-dot dot-live" /> SYSTEM NOMINAL
          </div>
          <button
            className="notification-button"
            onClick={() =>
              selectedProject
                ? notify(pendingCount + ' решений ждут проверки в проекте.')
                : navigate('project')
            }
            aria-label="Уведомления"
          >
            <Bell size={17} />
            {pendingCount > 0 && <i />}
          </button>
          <div className="founder-badge">
            <span>F</span>
            <div>
              <strong>FOUNDER</strong>
              <small>ROOT ACCESS</small>
            </div>
          </div>
          <button
            className="mobile-menu"
            onClick={() => setMobileMenuOpen((value) => !value)}
            aria-label="Переключить меню"
          >
            {mobileMenuOpen ? <X size={20} /> : <MoreHorizontal size={20} />}
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="global-statusbar">
          <div className="global-breadcrumb">
            <span>SF / NETWORK</span>
            <ChevronRight size={12} />
            <strong>
              {view === 'portfolio'
                ? 'PORTFOLIO'
                : view === 'category'
                  ? currentCategory.title
                  : view === 'project'
                    ? selectedProject?.name
                    : view.toUpperCase()}
            </strong>
          </div>
          <div className="global-status-items">
            <span>
              <i className="status-dot dot-live" /> ORCHESTRATOR IDLE
            </span>
            <span>
              <Database size={12} /> LOCAL STORAGE
            </span>
            <span>
              <DataFlag />
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'portfolio' && (
            <PortfolioView
              key="portfolio"
              projects={data.projects}
              events={data.events}
              onCategory={openCategory}
              onProject={openProject}
              onNewProject={() => setNewIdeaOpened(true)}
            />
          )}
          {view === 'category' && (
            <CategoryView
              key={'category-' + selectedCategory}
              category={currentCategory}
              projects={categoryProjects}
              onBack={() => navigate('portfolio')}
              onProject={openProject}
              onNewProject={() => setNewIdeaOpened(true)}
            />
          )}
          {view === 'project' && selectedProject && (
            <ProjectView
              key={'project-' + selectedProject.id}
              project={selectedProject}
              onBack={() => navigate('category')}
              onAction={handleAction}
              onToggleMilestone={(id) => toggleMilestone(selectedProject.id, id)}
              onToggleTask={(id) => toggleTask(selectedProject.id, id)}
              agentsList={agents}
              approvals={data.approvals}
              onApprovalChange={changeApproval}
              onSendMessage={sendFounderMessage}
              installedMods={data.installedMods}
            />
          )}
          {view === 'orchestrator' && (
            <OrchestratorView
              key="orchestrator"
              data={data}
              onBudgetChange={updateAllocation}
              projects={data.projects}
            />
          )}
          {view === 'radar' && <RadarView key="radar" events={data.events} />}
          {view === 'arsenal' && (
            <ArsenalView key="arsenal" installedMods={data.installedMods} onModToggle={toggleMod} />
          )}
        </AnimatePresence>

        <footer className="app-footer">
          <div>
            <span className="brand-symbol brand-symbol-small">
              <span>SF</span>
            </span>
            <span>
              SIGNAL FOUNDRY <small>BUILD YOUR OWN OPERATING SYSTEM</small>
            </span>
          </div>
          <span>PROTOTYPE 0.3.0 / ALL METRICS ARE SIMULATED</span>
          <button onClick={resetDemo}>
            <Settings2 size={13} /> RESET DEMO
          </button>
        </footer>
      </main>

      <Modal
        opened={newIdeaOpened}
        onClose={() => setNewIdeaOpened(false)}
        title={
          <div className="modal-title">
            <SectionKicker>NEW SIGNAL / QUICK INTAKE</SectionKicker>
            <h2>ДОБАВИТЬ ИДЕЮ</h2>
          </div>
        }
        centered
        overlayProps={{ backgroundOpacity: 0.78, blur: 7 }}
        classNames={{
          content: 'night-modal',
          header: 'night-modal-header',
          body: 'night-modal-body',
          title: 'night-modal-title',
          close: 'night-modal-close',
        }}
      >
        <div className="idea-form">
          <p>
            Не нужен подробный бриф. Просто зафиксируй мысль — команда разберёт её и задаст
            недостающие вопросы позже.
          </p>
          <TextInput
            label="КАК НАЗОВЁМ?"
            placeholder="Например, AI-помощник для маленьких клиник"
            value={newIdeaTitle}
            onChange={(event) => setNewIdeaTitle(event.currentTarget.value)}
            maxLength={70}
            className="night-input"
          />
          <Textarea
            label="СУТЬ ИДЕИ (НЕОБЯЗАТЕЛЬНО)"
            placeholder="Любой набросок, ссылка или проблема, которую заметил..."
            value={newIdeaNote}
            onChange={(event) => setNewIdeaNote(event.currentTarget.value)}
            autosize
            minRows={3}
            maxRows={6}
            maxLength={320}
            className="night-input"
          />
          <div className="idea-form-foot">
            <span>~ 10 СЕКУНД · БЕЗ АНКЕТ</span>
            <span>{newIdeaNote.length}/320</span>
          </div>
          <Button
            className="btn-primary btn-submit-idea"
            leftSection={<Plus size={16} />}
            onClick={createProject}
          >
            ДОБАВИТЬ В ПОРТФЕЛЬ
          </Button>
        </div>
      </Modal>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-message"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <span>
              <Check size={15} />
            </span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
