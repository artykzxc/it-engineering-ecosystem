import Reveal from 'reveal.js';
import RevealNotes from 'reveal.js/plugin/notes';
import 'reveal.js/reveal.css';
import '../css/style.css';

const roles = [
  {
    "id": "frontend",
    "name": "Frontend Developer",
    "domain": "development",
    "lead": "Интерфейс, состояние и доступность",
    "cards": [
      [
        "Задачи",
        "Компоненты, адаптивность, SPA и SSR"
      ],
      [
        "Стек",
        "HTML, CSS, JavaScript, TypeScript, React, Vue"
      ],
      [
        "Результат",
        "Удобный интерфейс с измеримой производительностью"
      ]
    ]
  },
  {
    "id": "backend",
    "name": "Backend Developer",
    "domain": "development",
    "lead": "Серверные правила и данные",
    "cards": [
      [
        "Задачи",
        "API, транзакции, очереди и кэш"
      ],
      [
        "Стек",
        "Python, Go, Java, Node.js, PostgreSQL, Redis"
      ],
      [
        "Результат",
        "Предсказуемые ответы и целостность данных"
      ]
    ]
  },
  {
    "id": "fullstack",
    "name": "Fullstack Developer",
    "domain": "development",
    "lead": "Сквозная реализация функций",
    "cards": [
      [
        "Клиент",
        "Формы и отображение состояния"
      ],
      [
        "Сервер",
        "API и бизнес-логика"
      ],
      [
        "Интеграция",
        "Контракты, тесты и выпуск функции"
      ]
    ]
  },
  {
    "id": "mobile",
    "name": "Mobile Developer",
    "domain": "development",
    "lead": "Приложения для мобильных устройств",
    "cards": [
      [
        "Нативно",
        "Swift для iOS, Kotlin для Android"
      ],
      [
        "Кроссплатформенно",
        "Flutter, React Native"
      ],
      [
        "Ограничения",
        "Батарея, сеть, офлайн-синхронизация"
      ]
    ]
  },
  {
    "id": "desktop",
    "name": "Desktop & Embedded",
    "domain": "development",
    "lead": "Две разные области разработки",
    "cards": [
      [
        "Desktop",
        "Qt, Electron, Tauri и интеграция с ОС"
      ],
      [
        "Embedded",
        "C, C++, Rust, RTOS и периферия"
      ],
      [
        "Ограничения",
        "Память, ресурсы и требования устройства"
      ]
    ]
  },
  {
    "id": "game",
    "name": "Game Developer",
    "domain": "development",
    "lead": "Игровая логика и производительность",
    "cards": [
      [
        "Механики",
        "Правила, физика, взаимодействие"
      ],
      [
        "Стек",
        "Unity, Unreal Engine, C#, C++"
      ],
      [
        "Метрики",
        "Стабильность кадров и задержка"
      ]
    ]
  },
  {
    "id": "architecture",
    "name": "Software & Solution Architect",
    "domain": "architecture",
    "lead": "Проектирование технического решения",
    "cards": [
      [
        "Границы",
        "Компоненты и их ответственность"
      ],
      [
        "Контракты",
        "Интеграции и форматы данных"
      ],
      [
        "Компромиссы",
        "Стоимость, масштабирование, надёжность"
      ]
    ]
  },
  {
    "id": "enterprise",
    "name": "Enterprise Architect",
    "domain": "architecture",
    "lead": "Согласование технологий организации",
    "cards": [
      [
        "Стандарты",
        "Общие платформы и совместимость"
      ],
      [
        "Стратегия",
        "Связь IT с бизнес-целями"
      ],
      [
        "TCO",
        "Полная стоимость владения"
      ]
    ]
  },
  {
    "id": "leadership",
    "name": "Tech Lead & Team Lead",
    "domain": "architecture",
    "lead": "Техническое лидерство и управление людьми",
    "cards": [
      [
        "Tech Lead",
        "Ревью, инженерные стандарты и решения"
      ],
      [
        "Team Lead",
        "Развитие людей и координация"
      ],
      [
        "Граница",
        "Названия и обязанности зависят от компании"
      ]
    ]
  },
  {
    "id": "devops",
    "name": "DevOps Engineer",
    "domain": "infrastructure",
    "lead": "Воспроизводимая поставка ПО",
    "cards": [
      [
        "CI/CD",
        "Проверка, сборка, выпуск"
      ],
      [
        "IaC",
        "Terraform, Ansible"
      ],
      [
        "Среды",
        "Docker, облачные платформы, GitHub Actions"
      ]
    ]
  },
  {
    "id": "sre",
    "name": "Site Reliability Engineering",
    "domain": "infrastructure",
    "lead": "Управление надёжностью через измерения",
    "cards": [
      [
        "SLI",
        "Измеренный показатель сервиса"
      ],
      [
        "SLO",
        "Целевой уровень показателя"
      ],
      [
        "Error budget",
        "Допустимая доля неуспешных событий"
      ]
    ]
  },
  {
    "id": "platform",
    "name": "Platform Engineer",
    "domain": "infrastructure",
    "lead": "Внутренние платформы самообслуживания",
    "cards": [
      [
        "Шаблоны",
        "Стандартизированные проекты"
      ],
      [
        "IDP",
        "Самостоятельное получение ресурсов"
      ],
      [
        "Цель",
        "Меньше ручной работы у команд"
      ]
    ]
  },
  {
    "id": "network",
    "name": "System & Network Engineer",
    "domain": "infrastructure",
    "lead": "Операционные системы и сети",
    "cards": [
      [
        "Системы",
        "Linux, Windows, виртуальные серверы"
      ],
      [
        "Сети",
        "DNS, маршрутизация, VPN"
      ],
      [
        "Эксплуатация",
        "Мониторинг и доступность"
      ]
    ]
  },
  {
    "id": "dba",
    "name": "Database Administrator",
    "domain": "infrastructure",
    "lead": "Целостность и производительность данных",
    "cards": [
      [
        "Запросы",
        "Профилирование и индексы"
      ],
      [
        "Хранение",
        "Репликация и партиционирование"
      ],
      [
        "Восстановление",
        "Проверяемые резервные копии"
      ]
    ]
  },
  {
    "id": "qa",
    "name": "Quality Engineering",
    "domain": "quality",
    "lead": "Качество как процесс",
    "cards": [
      [
        "План",
        "Критерии приёмки и риски"
      ],
      [
        "Проверка",
        "Функциональные и интеграционные сценарии"
      ],
      [
        "Регрессия",
        "Повторная проверка после изменений"
      ]
    ]
  },
  {
    "id": "manual",
    "name": "QA Manual Engineer",
    "domain": "quality",
    "lead": "Исследовательское и ручное тестирование",
    "cards": [
      [
        "Сценарии",
        "Обычный путь и граничные случаи"
      ],
      [
        "Дефект",
        "Шаги воспроизведения и ожидаемый результат"
      ],
      [
        "Приёмка",
        "Проверка требований"
      ]
    ]
  },
  {
    "id": "automation",
    "name": "QA Automation & SDET",
    "domain": "quality",
    "lead": "Автоматизированные проверки",
    "cards": [
      [
        "Unit",
        "Проверка отдельных функций"
      ],
      [
        "Integration",
        "Проверка взаимодействия компонентов"
      ],
      [
        "E2E",
        "Playwright, Cypress; критические пользовательские пути"
      ]
    ]
  },
  {
    "id": "security",
    "name": "Information Security",
    "domain": "security",
    "lead": "Защита активов и управление рисками",
    "cards": [
      [
        "Доступ",
        "IAM и минимальные привилегии"
      ],
      [
        "Контроль",
        "WAF, IDS/IPS и мониторинг"
      ],
      [
        "Процессы",
        "Политики, обучение и реагирование"
      ]
    ]
  },
  {
    "id": "appsec",
    "name": "Application Security",
    "domain": "security",
    "lead": "Безопасность в жизненном цикле ПО",
    "cards": [
      [
        "SAST",
        "Анализ исходного кода"
      ],
      [
        "DAST",
        "Проверка работающего приложения"
      ],
      [
        "SCA",
        "Проверка зависимостей"
      ]
    ]
  },
  {
    "id": "redteam",
    "name": "Pentester & Red Team",
    "domain": "security",
    "lead": "Санкционированная оценка защищённости",
    "cards": [
      [
        "Границы",
        "Письменное разрешение и согласованный объём"
      ],
      [
        "Результат",
        "Отчёт о рисках и рекомендации"
      ],
      [
        "Повторная проверка",
        "Подтверждение устранения проблем"
      ]
    ]
  },
  {
    "id": "blueteam",
    "name": "SOC & Blue Team",
    "domain": "security",
    "lead": "Обнаружение и реагирование",
    "cards": [
      [
        "Наблюдение",
        "События и журналы"
      ],
      [
        "Анализ",
        "Приоритизация подозрительных событий"
      ],
      [
        "Реакция",
        "Локализация и восстановление"
      ]
    ]
  },
  {
    "id": "devsecops",
    "name": "DevSecOps",
    "domain": "security",
    "lead": "Контроль безопасности при поставке",
    "cards": [
      [
        "Секреты",
        "Не хранить ключи в репозитории"
      ],
      [
        "Зависимости",
        "Проверять известные уязвимости"
      ],
      [
        "Политики",
        "Останавливать выпуск при нарушении критериев"
      ]
    ]
  },
  {
    "id": "data",
    "name": "Data Engineer",
    "domain": "data",
    "lead": "Потоки и хранилища данных",
    "cards": [
      [
        "Сбор",
        "Пакетные и потоковые источники"
      ],
      [
        "Обработка",
        "ETL/ELT, Spark, Airflow"
      ],
      [
        "Хранение",
        "DWH, Data Lake, ClickHouse"
      ]
    ]
  },
  {
    "id": "science",
    "name": "Data Scientist",
    "domain": "data",
    "lead": "Исследования и прогнозирование",
    "cards": [
      [
        "Исследование",
        "Статистика и качество данных"
      ],
      [
        "Модель",
        "Обучение и проверка на отложенных данных"
      ],
      [
        "Стек",
        "Python, Pandas, scikit-learn, PyTorch"
      ]
    ]
  },
  {
    "id": "ml",
    "name": "ML Engineer & MLOps",
    "domain": "data",
    "lead": "Модели в эксплуатации",
    "cards": [
      [
        "Версии",
        "MLflow, DVC"
      ],
      [
        "Инференс",
        "ONNX, TensorRT"
      ],
      [
        "Мониторинг",
        "Изменение данных и качества модели"
      ]
    ]
  },
  {
    "id": "ai",
    "name": "AI Engineer",
    "domain": "data",
    "lead": "Интеграция генеративного ИИ",
    "cards": [
      [
        "RAG",
        "Поиск контекста для модели"
      ],
      [
        "Интеграция",
        "LLM, инструменты и векторный поиск"
      ],
      [
        "Оценка",
        "Проверка фактов, качества и ограничений"
      ]
    ]
  },
  {
    "id": "product",
    "name": "Product Manager",
    "domain": "product",
    "lead": "Ценность и стратегия продукта",
    "cards": [
      [
        "Аудитория",
        "Проблемы и гипотезы"
      ],
      [
        "Приоритеты",
        "Ценность и стоимость реализации"
      ],
      [
        "Метрики",
        "Retention, Revenue, LTV, CAC"
      ]
    ]
  },
  {
    "id": "owner",
    "name": "Product Owner",
    "domain": "product",
    "lead": "Управление ценностью и Product Backlog",
    "cards": [
      [
        "Backlog",
        "Упорядоченный список работы"
      ],
      [
        "Критерии",
        "Проверяемые условия приёмки"
      ],
      [
        "Команда",
        "Уточнение целей и требований"
      ]
    ]
  },
  {
    "id": "project",
    "name": "Project & Delivery Management",
    "domain": "product",
    "lead": "Координация поставки",
    "cards": [
      [
        "Project",
        "Сроки, бюджет, объём, риски"
      ],
      [
        "Program",
        "Связанные проекты и зависимости"
      ],
      [
        "Delivery",
        "Lead time, cycle time и поток работы"
      ]
    ]
  },
  {
    "id": "agile",
    "name": "Scrum Master & Agile Coach",
    "domain": "product",
    "lead": "Улучшение командных процессов",
    "cards": [
      [
        "Фасилитация",
        "Помощь в организации встреч"
      ],
      [
        "Блокеры",
        "Устранение препятствий"
      ],
      [
        "Ретроспектива",
        "Проверка улучшений процесса"
      ]
    ]
  },
  {
    "id": "analysis",
    "name": "Business & System Analysis",
    "domain": "design",
    "lead": "От бизнес-проблемы к техническим требованиям",
    "cards": [
      [
        "BA",
        "Процессы, цели и требования"
      ],
      [
        "SA",
        "API, структуры данных, интеграции"
      ],
      [
        "Артефакты",
        "BPMN, UML, спецификации"
      ]
    ]
  },
  {
    "id": "design",
    "name": "UX Research & Product Design",
    "domain": "design",
    "lead": "Исследование и проектирование опыта",
    "cards": [
      [
        "Research",
        "Интервью и проверка прототипов"
      ],
      [
        "UX/UI",
        "Сценарии, макеты, доступность"
      ],
      [
        "Product Design",
        "Связь решений с ценностью продукта"
      ]
    ]
  }
];
const $ = id => document.getElementById(id);
const on = (id,event,fn) => $(id).addEventListener(event,fn);
const node = (tag,text) => {const e=document.createElement(tag);e.textContent=text;return e;};
const show = (id,...lines) => $(id).replaceChildren(...lines.map(t=>node('p',t)));
const store = (key,value) => {try {localStorage.setItem('engineering:'+key,String(value));} catch {}};
const read = key => {try{return localStorage.getItem('engineering:'+key);}catch{return null;}};
const describe = r => [r.name+' — '+r.lead,...r.cards.map(([k,v])=>k+': '+v)];
const byId = id => roles.find(r=>r.id===id);
function selectButton(buttons,active){buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===active)));}
// Role explorer and ecosystem
function search(){const q=$('role-search').value.toLowerCase().trim().split(/\s+/).filter(Boolean);const d=$('role-filter').value;const found=roles.filter(r=>(d==='all'||r.domain===d)&&q.every(t=>JSON.stringify(r).toLowerCase().includes(t)));const out=$('role-results');out.replaceChildren(node('p',`Найдено: ${found.length}`));for(const r of found){const a=node('article','');const link=node('a',r.name);link.href='#/'+r.id;a.append(link,node('p',r.lead));out.append(a);}}
on('role-search','input',search);on('role-filter','change',search);search();
const domains=[...document.querySelectorAll('[data-domain]')];
domains.forEach(b=>b.addEventListener('click',()=>{selectButton(domains,b);show('ecosystem-output',b.textContent,...roles.filter(r=>r.domain===b.dataset.domain).map(r=>r.name+' — '+r.lead));}));domains[0].click();
function compare(){const a=byId($('compare-a').value),b=byId($('compare-b').value);show('compare-output',...describe(a), '────────',...describe(b),a===b?'Выбрана одна и та же роль.':a.domain===b.domain?'Общее направление: '+a.domain:'Разные направления: '+a.domain+' / '+b.domain);}
$('compare-b').value='backend';on('compare-a','change',compare);on('compare-b','change',compare);compare();
// Architecture
function architecture(){const mono=$('architecture-mode').value==='monolith';show('architecture-output',...(mono?['Клиент → единое приложение → БД','Модули разделены логически, релиз общий.','Плюсы: простой деплой и отладка.','Риски: связность модулей и общий масштаб.']:['Клиент → API gateway → независимые сервисы','Сервисы могут иметь собственные хранилища.','Плюсы: независимые релизы и масштабирование.','Риски: сетевые сбои, согласованность данных, сложность эксплуатации.']));}on('architecture-mode','change',architecture);architecture();
// CI/CD: cancellable educational simulation
let timer=null;const stages=[...$('pipeline-stages').children];
function resetPipeline(){clearTimeout(timer);timer=null;stages.forEach(s=>s.classList.remove('running','done'));$('pipeline-start').disabled=false;show('pipeline-output','Готово к запуску учебной симуляции.');}
function pipeline(){resetPipeline();$('pipeline-start').disabled=true;let i=0;function step(){if(i>0){stages[i-1].classList.remove('running');stages[i-1].classList.add('done');}if(i===stages.length){timer=null;$('pipeline-start').disabled=false;show('pipeline-output','Симуляция завершена: все этапы успешны. Реальный деплой не выполнялся.');return;}stages[i].classList.add('running');show('pipeline-output',`${i+1}/${stages.length}: ${stages[i].textContent}`);i++;timer=setTimeout(step,650);}step();}
on('pipeline-start','click',pipeline);on('pipeline-reset','click',resetPipeline);resetPipeline();
// Request-based SLO
function sre(){const n=$('sre-total').valueAsNumber,e=$('sre-errors').valueAsNumber,t=Number($('sre-target').value);if(!Number.isInteger(n)||!Number.isInteger(e)||n<1||n>1000000||e<0||e>n){show('sre-output','Введите целые значения: 1–1 000 000 запросов, ошибки от 0 до числа запросов.');return;}const rate=100*(n-e)/n,budget=Math.floor(n*(100-t)/100+1e-8);show('sre-output',`Успешные запросы: ${rate.toFixed(4)}%`, `Допустимые ошибки: ${budget}; остаток бюджета: ${budget-e}`,e<=budget?'SLO выполнен':'SLO нарушен',`Расход бюджета: ${budget? (100*e/budget).toFixed(1)+'%':e?'бюджет превышен':'0 ошибок при нулевом бюджете'}`,'Учебная модель по доле успешных запросов, не измерение uptime.');}['sre-total','sre-errors','sre-target'].forEach(id=>on(id,'input',sre));sre();
// AI: local illustration, no API calls
function ai(){const q=$('ai-query').value.trim();if(!q){show('ai-output','Введите учебный запрос.');return;}const words=q.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];const ranked=roles.map(r=>({r,score:words.filter(w=>w.length>2&&JSON.stringify(r).toLowerCase().includes(w)).length})).sort((a,b)=>b.score-a.score);const best=ranked[0];show('ai-output','1. Запрос: '+q,'2. Поиск по локальному справочнику (ключевые слова).','3. Контекст: '+(best.score?best.r.name:'совпадений нет'),'4. '+(best.score?best.r.lead:'Уточните название профессии.'),'5. Проверка ответа по источнику. Это имитация RAG, не вызов LLM.');}on('ai-start','click',ai);on('ai-reset','click',()=>{$('ai-query').value='';show('ai-output','Введите запрос для демонстрации.');});
// Team builder
const teams={1:['Fullstack / Product / QA / Ops'],2:['Product / UI / QA','Backend / Architecture / Ops'],3:['Frontend','Backend / Ops','Product / Design / QA'],4:['Product / BA / Design','Frontend','Backend','QA / Ops'],5:['Product / BA','Design','Frontend','Backend','QA / Ops']};
function team(){const n=Number($('team-size').value),p=$('team-project').value;const members=teams[n].map(s=>p==='mobile'?s.replace(/Frontend|UI/g,'Mobile'):p==='data'?s.replace(/Frontend|UI/g,'Data visualization').replace(/Backend/g,'Data / ML engineering'):s);show('team-output',...members.map((m,i)=>`${i+1}. ${m}`),'Пример распределения обязанностей; безопасность и проверка качества остаются общей ответственностью.');}on('team-size','change',team);on('team-project','change',team);team();
const stacks={frontend:['HTML / CSS / JavaScript','TypeScript / React / Vue','Vite / Playwright'],backend:['Python / Go / Java','REST / PostgreSQL / Redis','PyTest / Docker'],mobile:['Kotlin / Swift','Flutter / React Native','SQLite'],data:['Python / SQL','Pandas / Spark / Airflow','PyTorch / MLflow'],operations:['Linux / Git','Docker / GitHub Actions','Terraform / Prometheus / Grafana']};
function stack(){show('stack-output',...stacks[$('stack-domain').value],'Примеры инструментов, не обязательный набор.');}on('stack-domain','change',stack);stack();
const solo=[['Product Manager / BA / UX Research','Проверить проблему, определить аудиторию и MVP.'],['System Analyst / Designer / Architect','Выбрать простой стек, описать данные и интерфейс.'],['Fullstack / AppSec','Реализовать основной сценарий, проверить ввод и доступ.'],['QA / DevOps / SRE / Support','Проверить сценарии, выпустить продукт, собирать обратную связь.']];const soloButtons=[...document.querySelectorAll('[data-solo-stage]')];soloButtons.forEach(b=>b.addEventListener('click',()=>{selectButton(soloButtons,b);show('solo-output',...solo[Number(b.dataset.soloStage)]);}));soloButtons[0].click();
const career={Frontend:['HTML и CSS','JavaScript и Git','API и компоненты','Тесты и публикация'],Backend:['Python или другой язык','HTTP и SQL','API и тесты','Деплой и мониторинг'],DevOps:['Linux и сети','Git и CI/CD','Docker и IaC','Наблюдаемость'],QA:['Тест-кейсы','HTTP и API','Автотесты','CI и отчёты'],'Data & AI':['Python и SQL','Статистика и обработка данных','ML и оценка моделей','Развёртывание и мониторинг'],Product:['Исследование пользователей','Требования и MVP','Метрики и эксперименты','Приоритизация и обратная связь']};function roadmap(){show('career-output',...career[$('career-track').value].map((v,i)=>`${i+1}. ${v}`),'Учебный маршрут, не гарантия трудоустройства.');}on('career-track','change',roadmap);roadmap();
// Quiz
const questions=[['Кто отвечает за клиентский интерфейс?','Frontend','DBA','SRE'],['Кто проектирует API и серверную логику?','Backend','UX Researcher','DevRel'],['Что автоматизирует CI/CD?','Сборку, тестирование и поставку','Только дизайн','Только интервью'],['Что измеряет SLO?','Целевой уровень сервиса','Количество разработчиков','Размер репозитория'],['Кто отвечает за сохранность данных в СУБД?','DBA','Product Owner','UI Designer'],['Кто интегрирует безопасность в поставку ПО?','DevSecOps','Game Developer','UX Researcher'],['Кто строит пайплайны данных?','Data Engineer','Scrum Master','Frontend'],['Кто определяет ценность продукта?','Product Manager','Network Engineer','DBA'],['Кто исследует пользовательский опыт?','UX Researcher','SRE','Backend'],['Какой подход полезен соло-разработчику?','Простой стек и одна главная функция','Микросервисы всегда','Все функции сразу']];
// Additional applied questions. Keep the original answer-first format.
questions.push(
  ['Какой результат работы Platform Engineer?', 'Платформа самообслуживания для разработчиков', 'Макет интерфейса', 'Маркетинговый отчёт'],
  ['Что помогает DBA ускорить запросы?', 'Анализ планов выполнения и индексов', 'Изменение цвета интерфейса', 'Увеличение числа встреч'],
  ['Что такое Error Budget?', 'Допустимый объём ошибок относительно SLO', 'Бюджет закупки компьютеров', 'Количество задач в спринте'],
  ['Кто уточняет критерии приёмки в backlog?', 'Product Owner', 'Network Engineer', 'DBA'],
  ['Что отличает модульный монолит?', 'Единое развёртывание с логическими модулями', 'Обязательный отдельный сервер на каждый модуль', 'Отсутствие модулей'],
  ['Для чего нужны design tokens?', 'Единые значения цветов, размеров и других свойств', 'Хранение паролей', 'Резервное копирование БД'],
  ['Что проверяет QA Automation?', 'Повторяемые сценарии с помощью автотестов', 'Только стоимость продукта', 'Только дизайн логотипа'],
  ['Какова задача Technical Writer?', 'Понятная техническая документация', 'Настройка маршрутизатора', 'Обучение нейросети'],
  ['Что делает ML Engineer?', 'Развёртывает и сопровождает ML-модели', 'Ведёт только интервью', 'Создаёт только макеты'],
  ['Что полезно проверить перед выпуском MVP?', 'Основной пользовательский сценарий', 'Все возможные будущие функции', 'Только название проекта']
);
// Separate record because the question pool changed.
function shuffle(a){const result=[...a];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
let quiz=[],index=0,score=0,answered=false;function resetQuiz(){quiz=[];index=score=0;answered=false;$('quiz-question').textContent='Нажмите «Начать»';$('quiz-options').replaceChildren();$('quiz-next').disabled=true;$('quiz-start').disabled=false;show('quiz-result','Лучший результат: '+(read('best-v2')||0)+' / '+questions.length);}
function question(){answered=false;$('quiz-next').disabled=true;const [q,correct,...wrong]=quiz[index];$('quiz-question').textContent=`${index+1}/${quiz.length} · ${q}`;const out=$('quiz-options');out.replaceChildren();for(const answer of shuffle([correct,...wrong])){const b=node('button',answer);b.type='button';b.addEventListener('click',()=>{if(answered)return;answered=true;if(answer===correct)score++;for(const btn of out.children){btn.disabled=true;if(btn.textContent===correct)btn.classList.add('correct');else if(btn===b)btn.classList.add('incorrect');}show('quiz-result',(answer===correct?'Верно!':'Правильный ответ: '+correct),`Баллы: ${score} · отвечено ${index+1}/${quiz.length}`);$('quiz-next').disabled=false;});out.append(b);}}
on('quiz-start','click',()=>{quiz=shuffle(questions);index=score=0;$('quiz-start').disabled=true;question();});on('quiz-next','click',()=>{if(!answered)return;if(++index<quiz.length){question();return;}store('best-v2',Math.max(Number(read('best-v2'))||0,score));$('quiz-question').textContent='Тест завершён';$('quiz-options').replaceChildren();show('quiz-result',`Результат: ${score}/${quiz.length} (${Math.round(100*score/quiz.length)}%)`,`Рекорд: ${read('best-v2')||score}`);$('quiz-next').disabled=true;$('quiz-start').disabled=false;});on('quiz-reset','click',resetQuiz);resetQuiz();
// Reveal and navigation
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const deck=new Reveal(document.querySelector('.reveal'),{plugins:[RevealNotes],hash:true,width:1280,height:720,margin:.06,controls:true,progress:true,center:false,transition:reduced?'none':'slide',keyboardCondition:e=>!e.target?.closest?.('input,select,textarea,button,[contenteditable]')});
let sound=false, audio=null;function beep(){if(!sound)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state!=='running')return;const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=440;g.gain.setValueAtTime(.035,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.09);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.1);}catch{}}
on('sound-toggle','click',async()=>{sound=!sound;$('sound-toggle').setAttribute('aria-pressed',String(sound));if(sound){try{audio??=new (window.AudioContext||window.webkitAudioContext)();await audio.resume();beep();}catch{sound=false;$('sound-toggle').setAttribute('aria-pressed','false');}}});
on('fullscreen-toggle','click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{ $('fullscreen-toggle').textContent='Полный экран недоступен';}});document.addEventListener('fullscreenchange',()=>{$('fullscreen-toggle').textContent=document.fullscreenElement?'Выйти из полного экрана':'Полный экран';});
function update(){const i=deck.getIndices().h,total=deck.getTotalSlides();$('slide-counter').textContent=`${String(i+1).padStart(2,'0')} / ${total}`;$('nav-prev').disabled=i===0;$('nav-next').disabled=i===total-1;store('lastSlide',i);}
on('nav-prev','click',()=>deck.prev());on('nav-next','click',()=>deck.next());deck.on('slidechanged',()=>{update();beep();if(deck.getCurrentSlide()?.id!=='pipeline'&&timer!==null)resetPipeline();});
const saved=Number(read('lastSlide'));const hasHash=Boolean(location.hash);deck.initialize().then(()=>{document.querySelector('.reveal').classList.add('ready');if(!hasHash&&Number.isInteger(saved)&&saved>0&&saved<deck.getTotalSlides())deck.slide(saved);update();}).catch(error=>console.error('Reveal initialization failed',error));


// Premium enhancements: reuse existing controls and avoid changing HTML IDs.
const roleFilter = $('role-filter');
const roleSearch = $('role-search');
const clearSearch = node('button', 'Очистить поиск');
clearSearch.type = 'button';
roleSearch.insertAdjacentElement('afterend', clearSearch);
clearSearch.addEventListener('click', () => {
  roleSearch.value = '';
  roleFilter.value = 'all';
  search();
  roleSearch.focus();
});
const swapRoles = node('button', 'Поменять роли местами');
swapRoles.type = 'button';
$('compare-b').insertAdjacentElement('afterend', swapRoles);
swapRoles.addEventListener('click', () => {
  const a = $('compare-a'), b = $('compare-b');
  [a.value,b.value] = [b.value,a.value];
  compare();
});
// Keep numeric limits in sync with the request count.
$('sre-total').addEventListener('input', () => {
  const n = $('sre-total').valueAsNumber;
  if (Number.isInteger(n) && n > 0) $('sre-errors').max = String(n);
});
$('sre-errors').max = $('sre-total').value;
$('ai-query').addEventListener('keydown', event => {
  if (event.key === 'Enter') {event.preventDefault();ai();}
});
// Cancel pending work when the document is being discarded.
window.addEventListener('pagehide', () => {
  if (timer !== null) resetPipeline();
  if (audio?.state === 'running') audio.suspend().catch(() => {});
});
// Refresh Reveal layout when returning from a hidden tab.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && deck.isReady()) deck.layout();
});
