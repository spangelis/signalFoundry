export const signals = [
 {id:"s1",title:"AI cost observability становится отдельной инженерной задачей",summary:"Команды используют несколько моделей и агентных workflow; стоимость, качество и трассировка начинают требовать единого контроля. Это сигнал для исследования buyer pain, а не доказанный рынок.",category:"AI / DevTools",region:"Global",type:"Market signal",date:"09 DEC 2026",source:"GitHub / engineering discussions",url:"https://github.com/trending"},
 {id:"s2",title:"Малый бизнес ищет быстрый эффект от автоматизации",summary:"Гипотеза: небольшие компании охотнее платят за устранение конкретной ручной операции, чем за очередную универсальную AI-платформу.",category:"B2B / SMB",region:"Россия",type:"Hypothesis",date:"09 DEC 2026",source:"Bank of Russia",url:"https://www.cbr.ru/"},
 {id:"s3",title:"Vertical AI вместо generic copilots",summary:"Узкие помощники, встроенные в конкретный workflow и отраслевой контекст, могут иметь более понятный ROI и дистрибуцию.",category:"AI / DevTools",region:"Global",type:"Trend hypothesis",date:"09 DEC 2026",source:"McKinsey",url:"https://www.mckinsey.com/capabilities/quantumblack/our-insights"},
 {id:"s4",title:"Инди-играм недостаточно просто попасть в Steam",summary:"Растущее число релизов усиливает конкуренцию за внимание. Важны creator outreach, демо, wishlist conversion и понятный hook.",category:"Games",region:"Global",type:"Market signal",date:"09 DEC 2026",source:"Steamworks",url:"https://partner.steamgames.com/doc/marketing"},
 {id:"s5",title:"Открытые модели дают пространство для private workflows",summary:"Локальный inference и self-hosted runtimes интересны для прототипов, чувствительных данных и контроля затрат. Необходимо считать стоимость поддержки.",category:"AI / DevTools",region:"Global",type:"Technology signal",date:"09 DEC 2026",source:"Ollama",url:"https://ollama.com/"},
 {id:"s6",title:"B2B-продукты конкурируют с внутренней разработкой",summary:"Когда coding agents снижают стоимость создания простой функции, moat смещается к дистрибуции, данным, интеграциям и надёжности.",category:"B2B / SMB",region:"США",type:"Competitive signal",date:"09 DEC 2026",source:"McKinsey",url:"https://www.mckinsey.com/"},
 {id:"s7",title:"Тендерная аналитика остаётся workflow, а не просто поиском",summary:"Проверяемая гипотеза: уведомления, разбор требований и подготовка пакета документов могут быть ценнее ещё одного агрегатора тендеров.",category:"B2B / SMB",region:"Россия",type:"Opportunity clue",date:"09 DEC 2026",source:"ЕИС Закупки",url:"https://zakupki.gov.ru/"},
 {id:"s8",title:"Creator tools выигрывают через distribution-first",summary:"Узкая утилита с клипами, аналитикой и подготовкой материалов может распространяться через самих создателей контента.",category:"Games",region:"Global",type:"Opportunity clue",date:"09 DEC 2026",source:"YouTube Creators",url:"https://www.youtube.com/creators/"},
 {id:"s9",title:"Privacy и локализация как фактор выбора ПО",summary:"Для некоторых европейских и российских сегментов важны место хранения данных, доступность интеграций и предсказуемость поставщика.",category:"B2B / SMB",region:"Европа",type:"Market hypothesis",date:"09 DEC 2026",source:"European Commission",url:"https://digital-strategy.ec.europa.eu/"},
 {id:"s10",title:"Маленькие сервисы могут начинаться как оплачиваемая услуга",summary:"Productized service позволяет подтвердить готовность платить и увидеть реальные edge cases до разработки полноценного SaaS.",category:"B2B / SMB",region:"Россия",type:"Go-to-market thesis",date:"09 DEC 2026",source:"Founder's research",url:"https://github.com/"},
 {id:"s11",title:"Open-source velocity как индикатор, но не спрос",summary:"Stars, contributors и релизы помогают находить технический импульс, но не заменяют интервью, pricing test и анализ покупателей.",category:"AI / DevTools",region:"Global",type:"Method note",date:"09 DEC 2026",source:"GitHub",url:"https://github.com/trending"},
 {id:"s12",title:"Game prototypes compete for a memorable hook",summary:"Вирусное короткое видео, необычная механика и creator-friendly session могут дать более дешёвый первый охват, чем классический paid acquisition.",category:"Games",region:"Global",type:"Creative hypothesis",date:"09 DEC 2026",source:"Steamworks",url:"https://partner.steamgames.com/doc/marketing"}
];
export const initialOpportunities = [
 {id:"o1",title:"LLM Spend & Quality Radar для AI-агентств",problem:"Агентства теряют прозрачность расходов и качества между провайдерами, моделями и клиентскими проектами.",region:"Global",category:"AI / DevTools",score:82,status:"validation",buyer:"AI agencies"},
 {id:"o2",title:"Монитор исключений для нишевого SMB-процесса",problem:"Регулярные ручные сверки и пропущенные исключения приводят к потерям времени, денег и клиентского доверия.",region:"Россия",category:"B2B / SMB",score:78,status:"discovery",buyer:"SMB operators"},
 {id:"o3",title:"Тендерный copilot для одной отрасли",problem:"Команды тратят часы на разбор требований и проверку комплектности заявки; нужен точный workflow, а не универсальный чат.",region:"Россия",category:"B2B / SMB",score:71,status:"discovery",buyer:"Tender specialists"},
 {id:"o4",title:"Creator kit для инди-игр",problem:"Маленьким студиям трудно системно находить стримеров, готовить персонализированные outreach и отслеживать результаты.",region:"Global",category:"Games",score:66,status:"parked",buyer:"Indie studios"}
];
export const initialExperiments = [
 {id:"e1",title:"Провести 5 интервью с AI-агентствами",hypothesis:"Команды не могут быстро объяснить, сколько стоит один клиентский AI-workflow и где падает качество.",success:"3 из 5 подтвердили боль и готовы к пилоту",opportunity:"o1",stage:"running"},
 {id:"e2",title:"Ручной аудит одного SMB-процесса",hypothesis:"Есть одна регулярная операция, где ошибки и ручные проверки стоят дороже €100 в месяц.",success:"Найти денежную потерю и согласовать платный аудит",opportunity:"o2",stage:"planned"},
 {id:"e3",title:"Тест тендерного concierge",hypothesis:"Специалисты заплатят за сокращение времени первичной проверки тендерной документации.",success:"Получить 2 платных concierge-заказа",opportunity:"o3",stage:"planned"}
];
export const agents = [
 {icon:"⌖",name:"Market Scout",role:"BELBIN · RESOURCE INVESTIGATOR",description:"Ищет ранние сигналы, новые категории, растущие проекты и emerging communities."},
 {icon:"⌁",name:"Signal Analyst",role:"BELBIN · MONITOR EVALUATOR",description:"Сверяет источники, динамику, контекст, период и надёжность доказательств."},
 {icon:"✳",name:"Opportunity Designer",role:"BELBIN · PLANT",description:"Преобразует паттерны рынка в продуктовые гипотезы, wedge и альтернативы."},
 {icon:"◎",name:"Customer Researcher",role:"BELBIN · TEAMWORKER",description:"Ищет реальные Jobs-to-be-Done, формулирует вопросы и анализирует интервью."},
 {icon:"↗",name:"Growth Operator",role:"BELBIN · RESOURCE INVESTIGATOR",description:"Проектирует дешёвые каналы, distribution loops и первые коммерческие тесты."},
 {icon:"⌘",name:"Product Engineer",role:"BELBIN · IMPLEMENTER",description:"Разбивает MVP на вертикальные срезы, интерфейсы, тесты и критерии готовности."},
 {icon:"⚑",name:"Red Team",role:"BELBIN · COMPLETER FINISHER",description:"Ищет контраргументы, регуляторные ограничения, риски и причины закрыть идею."},
 {icon:"◈",name:"Delivery Lead",role:"BELBIN · CO-ORDINATOR",description:"Управляет очередью, контекстом, бюджетом токенов и передачей результатов."},
 {icon:"₽",name:"Unit Economics",role:"BELBIN · SPECIALIST",description:"Считает себестоимость, цену, маржу, CAC, срок окупаемости и сценарии."}
];
export const sources = [
 {name:"Hacker News",description:"Технические тренды и обсуждения ранних adopters",data:"Stories, comments, velocity",status:"ADAPTER READY"},
 {name:"GitHub",description:"Новые проекты, releases, issues и activity",data:"Stars delta, contributors, releases",status:"PLANNED"},
 {name:"RSS / Atom",description:"Отраслевые публикации и первоисточники",data:"Articles, dates, links",status:"PLANNED"},
 {name:"Steam / SteamDB",description:"Игры, релизы, отзывы и рыночные сигналы",data:"Reviews, tags, release windows",status:"RESEARCH"},
 {name:"Google Trends",description:"Динамика поискового интереса",data:"Normalized interest index",status:"RESEARCH"},
 {name:"ЕИС Закупки",description:"Российские тендеры и закупочная активность",data:"Lots, classifications, docs",status:"RESEARCH"},
 {name:"OpenAI-compatible",description:"Провайдер-агностичный слой для анализа",data:"Chat completions, JSON outputs",status:"ADAPTER READY"}
];
