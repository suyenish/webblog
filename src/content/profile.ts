import type { Locale } from "@/lib/i18n";

type L = Record<Locale, string>;

export interface SocialLink {
  label: string;
  url: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  type: "work" | "education";
  org: string;
  title: L;
  period: string;
  description: Record<"en" | "ko" | "ru", string[]>;
}

export interface Project {
  slug: string;
  title: string;
  tagline: L;
  description: L;
  role: L;
  tech: string[];
  year: string;
  featured: boolean;
  links: { repo?: string; demo?: string };
  // Resume-page bullets; projects without them are left off the resume.
  highlights?: Record<Locale, string[]>;
}

export const profile = {
  name: "Daulet Suienish",
  location: "Seoul, South Korea",
  email: "dauletsuyenish2308@gmail.com",
  role: {
    en: "Back-End Developer",
    ko: "백엔드 개발자",
    ru: "Back-End разработчик",
  } as L,
  visa: {
    en: "Visa: D-10 (valid until 2027.10)",
    ko: "비자: D-10 (2027.10까지 유효)",
    ru: "Виза: D-10 (действует до 2027.10)",
  } as L,
  summary: {
    en: "Back-end developer with 4+ years of experience building and running server-side systems in Node.js/NestJS, TypeScript and Go. Designed REST and gRPC APIs, event-driven microservices with Kafka and Redis, and PostgreSQL/MongoDB data models, and deployed them with Docker and Kubernetes. Delivered production systems for banking, fintech and government clients, including payment, trading and document-management platforms, in both remote and on-site teams.",
    ko: "4년 이상 Node.js/NestJS, TypeScript, Go로 서버 사이드 시스템을 구축하고 운영해 온 백엔드 개발자입니다. REST 및 gRPC API, Kafka와 Redis 기반 이벤트 드리븐 마이크로서비스, PostgreSQL/MongoDB 데이터 모델을 설계하고 Docker와 Kubernetes로 배포했습니다. 결제, 거래, 문서 관리 플랫폼 등 은행·핀테크·정부 고객을 위한 프로덕션 시스템을 원격 팀과 상주 팀 모두에서 납품했습니다.",
    ru: "Back-end разработчик с опытом более 4 лет в создании и эксплуатации серверных систем на Node.js/NestJS, TypeScript и Go. Проектировал REST- и gRPC-API, событийно-ориентированные микросервисы на Kafka и Redis и модели данных в PostgreSQL/MongoDB, разворачивал их с помощью Docker и Kubernetes. Создавал продакшн-системы для банков, финтеха и государственных заказчиков, включая платёжные и торговые платформы и системы документооборота, работая как в удалённых, так и в офисных командах.",
  } as L,
  bio: {
    en: "4+ years building server-side systems for banking, fintech and government clients — payment, trading and document-management platforms.",
    ko: "은행, 핀테크, 정부 고객을 위해 결제·거래·문서 관리 플랫폼 등 서버 사이드 시스템을 4년 이상 구축해 왔습니다.",
    ru: "Более 4 лет создаю серверные системы для банков, финтеха и государственных заказчиков — платёжные и торговые платформы и системы документооборота.",
  } as L,
  socials: [
    { label: "GitHub", url: "https://github.com/suyenish" },
    { label: "LinkedIn", url: "https://linkedin.com/in/suienish" },
    { label: "Instagram", url: "https://www.instagram.com/suyenish" },
    { label: "TikTok", url: "https://www.tiktok.com/@dauletsuyenish" },
  ] as SocialLink[],
  skills: [
    { category: "Languages", items: ["TypeScript", "JavaScript", "Go", "Python", "Java", "SQL"] },
    { category: "Back-end", items: ["Node.js", "NestJS", "Flask", "REST", "gRPC/Protobuf", "WebSocket"] },
    { category: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "MariaDB", "Redis (Sentinel)", "Prisma", "MinIO/S3"] },
    { category: "Messaging", items: ["Kafka", "Bull/BullMQ"] },
    { category: "Infrastructure", items: ["Docker", "Kubernetes", "OpenShift", "AWS (EC2, S3)", "Nginx", "Apache", "Keycloak", "Git"] },
    { category: "Testing", items: ["Vitest", "Testcontainers", "Playwright"] },
    { category: "Front-end", items: ["React", "Next.js", "Tailwind"] },
  ] as SkillGroup[],
  languages: [
    { lang: "Korean", level: "TOPIK 4" },
    { lang: "English", level: "native-like" },
    { lang: "Russian", level: "native" },
    { lang: "Kazakh", level: "native" },
  ],
};

export const experience: ExperienceItem[] = [
  {
    type: "work",
    org: "General Consulate of the Republic of Kazakhstan, Busan",
    title: { en: "Software Engineer", ko: "소프트웨어 엔지니어", ru: "Инженер-программист" },
    period: "2025.01 – 2026.08",
    description: {
      en: [
        "Built a centralized document management system on Node.js, NestJS, TypeScript and PostgreSQL that digitized 12,000+ official documents issued by the General Consulate and the Embassy of Kazakhstan.",
        "Automated document generation with dynamic PDF templates, cutting average time per document from 10–15 minutes to ~2 minutes.",
        "Built a database shared by the Consulate and Embassy with role-based access control, so authorized staff can search and update citizen and document records.",
        "Launched a QR-code-based document verification system for family relationship certificates and driving licenses, so Korean authorities can check authenticity on a public web page without contacting the Consulate or Embassy.",
      ],
      ko: [
        "Node.js, NestJS, TypeScript, PostgreSQL 기반의 중앙 문서 관리 시스템을 구축하여 카자흐스탄 총영사관과 대사관이 발급한 12,000건 이상의 공문서를 디지털화했습니다.",
        "동적 PDF 템플릿으로 문서 생성을 자동화하여 문서당 평균 작성 시간을 10–15분에서 약 2분으로 단축했습니다.",
        "역할 기반 접근 제어(RBAC)를 갖춘 총영사관·대사관 공용 데이터베이스를 구축하여, 권한 있는 직원이 국민 및 문서 기록을 검색하고 수정할 수 있도록 했습니다.",
        "가족관계증명서와 운전면허증을 위한 QR 코드 기반 문서 검증 시스템을 출시하여, 한국 기관이 총영사관이나 대사관에 연락하지 않고도 공개 웹페이지에서 진위를 확인할 수 있게 했습니다.",
      ],
      ru: [
        "Разработал централизованную систему документооборота на Node.js, NestJS, TypeScript и PostgreSQL, которая оцифровала более 12 000 официальных документов, выданных Генеральным консульством и Посольством Казахстана.",
        "Автоматизировал генерацию документов с помощью динамических PDF-шаблонов, сократив среднее время подготовки одного документа с 10–15 минут до ~2 минут.",
        "Создал общую базу данных Консульства и Посольства с ролевым разграничением доступа, чтобы уполномоченные сотрудники могли искать и обновлять записи о гражданах и документах.",
        "Запустил систему проверки документов по QR-коду для справок о семейных отношениях и водительских удостоверений — корейские органы могут проверить подлинность на публичной веб-странице, не обращаясь в Консульство или Посольство.",
      ],
    },
  },
  {
    type: "work",
    org: "TinkerTech, Almaty, Kazakhstan",
    title: { en: "Back-End Developer (Remote)", ko: "백엔드 개발자 (원격)", ru: "Back-End разработчик (удалённо)" },
    period: "2023.01 – 2024.12",
    description: {
      en: [
        "DMAS: First Credit Bureau's electronic trading platform where banks, collectors and investors buy and sell distressed loan and collateral portfolios. Built Go and Python microservices on PostgreSQL, Redis and Kafka, with real-time bidding over WebSocket.",
        "Added bulk lot import from Excel and an external API, integrated NCALayer for legally binding digital signatures (Kazakhstan EDS), and delivered a full frontend redesign in Next.js, React and TypeScript.",
        "Halyk Lifestyle: restaurant and payments platform for a major bank. Built 18+ Go microservices on Kubernetes/OpenShift using gRPC/Protobuf, Kafka, Redis Sentinel, PostgreSQL, Keycloak, MinIO and S3.",
        "Live in ~100 restaurants, handling 200–1,000 transactions/day (~3M KZT/day at peak); designed a reusable core so the platform can expand into new verticals.",
      ],
      ko: [
        "DMAS: 은행, 추심업체, 투자자가 부실채권 및 담보 포트폴리오를 사고파는 First Credit Bureau의 전자 거래 플랫폼. PostgreSQL, Redis, Kafka 기반의 Go 및 Python 마이크로서비스를 구축하고 WebSocket으로 실시간 입찰을 구현했습니다.",
        "Excel 및 외부 API를 통한 대량 로트 가져오기 기능을 추가하고, 법적 효력이 있는 전자서명(카자흐스탄 EDS)을 위해 NCALayer를 연동했으며, Next.js, React, TypeScript로 프론트엔드 전면 리디자인을 완료했습니다.",
        "Halyk Lifestyle: 대형 은행의 레스토랑 및 결제 플랫폼. gRPC/Protobuf, Kafka, Redis Sentinel, PostgreSQL, Keycloak, MinIO, S3를 사용해 Kubernetes/OpenShift 위에서 18개 이상의 Go 마이크로서비스를 구축했습니다.",
        "약 100개 레스토랑에서 운영 중이며 하루 200–1,000건의 거래(최대 일 약 300만 텡게)를 처리합니다. 플랫폼이 새로운 분야로 확장할 수 있도록 재사용 가능한 코어를 설계했습니다.",
      ],
      ru: [
        "DMAS: электронная торговая площадка Первого кредитного бюро, где банки, коллекторы и инвесторы покупают и продают портфели проблемных займов и залогов. Разрабатывал микросервисы на Go и Python с PostgreSQL, Redis и Kafka и торги в реальном времени через WebSocket.",
        "Добавил массовый импорт лотов из Excel и через внешний API, интегрировал NCALayer для юридически значимой электронной подписи (ЭЦП РК) и выполнил полный редизайн фронтенда на Next.js, React и TypeScript.",
        "Halyk Lifestyle: ресторанная и платёжная платформа крупного банка. Разработал 18+ микросервисов на Go в Kubernetes/OpenShift с использованием gRPC/Protobuf, Kafka, Redis Sentinel, PostgreSQL, Keycloak, MinIO и S3.",
        "Платформа работает примерно в 100 ресторанах и обрабатывает 200–1 000 транзакций в день (до ~3 млн тенге в день на пике); спроектировал переиспользуемое ядро для расширения платформы на новые направления.",
      ],
    },
  },
  {
    type: "work",
    org: "KazMicroFinance, Almaty, Kazakhstan",
    title: { en: "Full Stack Developer", ko: "풀스택 개발자", ru: "Full-Stack разработчик" },
    period: "2020.06 – 2020.12",
    description: {
      en: [
        "Developed KMF's first online credit calculator using Node.js, React, and MySQL, enabling customers to calculate loan eligibility, amounts, and interest rates.",
        "Integrated banking databases to retrieve customer credit histories, outstanding debts, and credit scores, implementing backend logic for personalized loan assessments.",
        "Reduced customer service call durations and in-person branch visits by 20% within the first month after launch through automated online self-service.",
      ],
      ko: [
        "Node.js, React, MySQL로 KMF 최초의 온라인 대출 계산기를 개발하여 고객이 대출 가능 여부, 금액, 이자율을 직접 계산할 수 있게 했습니다.",
        "은행 데이터베이스를 연동해 고객의 신용 이력, 미상환 부채, 신용 점수를 조회하고 개인 맞춤형 대출 심사를 위한 백엔드 로직을 구현했습니다.",
        "자동화된 온라인 셀프서비스를 통해 출시 첫 달 만에 고객센터 통화 시간과 지점 방문을 20% 줄였습니다.",
      ],
      ru: [
        "Разработал первый онлайн-кредитный калькулятор KMF на Node.js, React и MySQL, позволяющий клиентам рассчитать доступность займа, сумму и процентную ставку.",
        "Интегрировал банковские базы данных для получения кредитной истории, текущей задолженности и кредитного рейтинга клиентов и реализовал серверную логику персонализированной оценки займа.",
        "Благодаря автоматизированному онлайн-самообслуживанию сократил длительность звонков в службу поддержки и количество визитов в отделения на 20% в первый месяц после запуска.",
      ],
    },
  },
  {
    type: "education",
    org: "Pusan National University",
    title: { en: "Computer Science and Engineering", ko: "정보컴퓨터공학", ru: "Компьютерные науки и инженерия" },
    period: "2021.03 – 2026.08",
    description: { en: [], ko: [], ru: [] },
  },
  {
    type: "education",
    org: "International Information Technology University",
    title: {
      en: "Business Analytics & Big Data Analytics · Almaty, Kazakhstan",
      ko: "비즈니스 애널리틱스 & 빅데이터 분석 · 카자흐스탄 알마티",
      ru: "Бизнес-аналитика и анализ больших данных · Алматы, Казахстан",
    },
    period: "2019.09 – 2020.12",
    description: { en: [], ko: [], ru: [] },
  },
];

export const projects: Project[] = [
  {
    slug: "chekmark",
    title: "Chekmark",
    tagline: {
      en: "Photograph a pencil-marked page of a Korean book — get explanations and spaced-repetition flashcards.",
      ko: "연필로 표시한 한국어 책 페이지를 찍으면 — 설명과 간격 반복 플래시카드가 만들어집니다.",
      ru: "Сфотографируйте страницу корейской книги с пометками карандашом — получите объяснения и карточки для интервального повторения.",
    },
    description: {
      en: "Chekmark is a phone-first web app (currently in beta) for learning Korean from real paper books. You read with a pencil, mark the words and grammar you don't understand, photograph the page, and Claude Haiku turns the marks into explanations and SM-2 flashcards. Under the hood it's a NestJS/TypeScript API and a separate background worker sharing one codebase, with PostgreSQL (Prisma), BullMQ on Redis for the job queue, S3-compatible storage for page photos, and a Docker/nginx deployment. The interesting problems were all about reliability around the AI step: preventing duplicate jobs, making saves idempotent, handling race conditions between the API and the worker, and validating the model's output against a schema before anything reaches the database. In practice it cuts study time per page from 30–40 minutes to 5–10.",
      ko: "Chekmark는 실제 종이책으로 한국어를 공부하기 위한 모바일 중심 웹 앱입니다(현재 베타). 연필로 모르는 단어와 문법에 표시하고 페이지를 촬영하면, Claude Haiku가 표시된 부분을 설명과 SM-2 플래시카드로 바꿔 줍니다. 내부적으로는 하나의 코드베이스를 공유하는 NestJS/TypeScript API와 별도의 백그라운드 워커로 구성되며, PostgreSQL(Prisma), 작업 큐로 Redis 기반 BullMQ, 페이지 사진을 위한 S3 호환 스토리지, Docker/nginx 배포를 사용합니다. 흥미로운 문제는 모두 AI 단계의 안정성에 관한 것이었습니다 — 중복 작업 방지, 멱등성 있는 저장, API와 워커 간 경쟁 상태 처리, 그리고 데이터베이스에 저장하기 전 모델 출력의 스키마 검증. 실제로 페이지당 공부 시간을 30–40분에서 5–10분으로 줄였습니다.",
      ru: "Chekmark — мобильное веб-приложение (сейчас в бете) для изучения корейского по настоящим бумажным книгам. Вы читаете с карандашом, отмечаете непонятные слова и грамматику, фотографируете страницу — и Claude Haiku превращает пометки в объяснения и карточки SM-2. Внутри — API на NestJS/TypeScript и отдельный фоновый воркер с общей кодовой базой, PostgreSQL (Prisma), BullMQ на Redis для очереди задач, S3-совместимое хранилище для фотографий страниц и деплой через Docker/nginx. Самые интересные задачи касались надёжности вокруг шага с AI: предотвращение дублирующихся задач, идемпотентные сохранения, гонки между API и воркером и валидация ответа модели по схеме до записи в базу. На практике время изучения одной страницы сократилось с 30–40 до 5–10 минут.",
    },
    role: { en: "Full-Stack Developer", ko: "풀스택 개발자", ru: "Full-Stack разработчик" },
    tech: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "BullMQ", "Redis", "React", "Claude API", "Docker"],
    year: "2026",
    featured: true,
    links: { repo: "https://github.com/suyenish/chekmark", demo: "https://chekmark.app" },
    highlights: {
      en: [
        "Phone-first web app (beta) for learning Korean from paper books: users photograph pencil-marked pages, and Claude Haiku turns the marks into explanations and SM-2 flashcards.",
        "Built a NestJS/TypeScript API and a separate worker sharing one codebase, with PostgreSQL (Prisma), BullMQ on Redis, S3-compatible storage, and Docker/nginx deployment.",
        "Solved duplicate-job prevention, idempotent saves, race conditions and schema validation of AI output; cut study time per page from 30–40 to 5–10 minutes.",
      ],
      ko: [
        "종이책으로 한국어를 공부하기 위한 모바일 중심 웹 앱(베타): 사용자가 연필로 표시한 페이지를 촬영하면 Claude Haiku가 표시를 설명과 SM-2 플래시카드로 변환합니다.",
        "하나의 코드베이스를 공유하는 NestJS/TypeScript API와 별도 워커를 구축했으며, PostgreSQL(Prisma), Redis 기반 BullMQ, S3 호환 스토리지, Docker/nginx 배포를 사용했습니다.",
        "중복 작업 방지, 멱등성 있는 저장, 경쟁 상태, AI 출력의 스키마 검증 문제를 해결했으며, 페이지당 학습 시간을 30–40분에서 5–10분으로 줄였습니다.",
      ],
      ru: [
        "Мобильное веб-приложение (бета) для изучения корейского по бумажным книгам: пользователи фотографируют страницы с пометками карандашом, а Claude Haiku превращает пометки в объяснения и карточки SM-2.",
        "Разработал API на NestJS/TypeScript и отдельный воркер с общей кодовой базой, PostgreSQL (Prisma), BullMQ на Redis, S3-совместимым хранилищем и деплоем через Docker/nginx.",
        "Решил задачи предотвращения дублирующихся задач, идемпотентных сохранений, гонок и валидации ответа AI по схеме; сократил время изучения страницы с 30–40 до 5–10 минут.",
      ],
    },
  },
  {
    slug: "parkinsons-mri-detection",
    title: "Parkinson's Disease Medical Imaging Platform",
    tagline: {
      en: "Detecting Parkinson's disease from DaTSCAN SPECT brain scans, with a 3D scan viewer in the browser.",
      ko: "DaTSCAN SPECT 뇌 영상으로 파킨슨병을 탐지하고, 브라우저에서 영상을 3D로 볼 수 있는 플랫폼.",
      ru: "Выявление болезни Паркинсона по снимкам мозга DaTSCAN SPECT с 3D-просмотром снимков прямо в браузере.",
    },
    description: {
      en: "A capstone project at Pusan National University, built by a 3-person team. We evaluated a 3D ResNet-10 classifier that detects Parkinson's disease from DaTSCAN SPECT scans of 1,387 patients in the PPMI dataset; with 5-fold cross-validation it reached 95–99% accuracy and precision above 0.92 for Parkinson's cases. I built the 3D DaTSCAN viewer with Niivue — multiplanar and 3D views of NIfTI scans plus brain-mesh rendering — inside a Next.js app served by a Flask API on AWS EC2 and S3. I also designed the UI/UX and organized the SPECT datasets and results in MariaDB.",
      ko: "부산대학교에서 3인 팀으로 진행한 캡스톤 프로젝트입니다. PPMI 데이터셋 환자 1,387명의 DaTSCAN SPECT 영상으로 파킨슨병을 탐지하는 3D ResNet-10 분류기를 평가했으며, 5-겹 교차 검증에서 정확도 95–99%, 파킨슨병 사례 정밀도 0.92 이상을 기록했습니다. 저는 Niivue로 3D DaTSCAN 뷰어(NIfTI 영상의 다중 평면 및 3D 보기, 뇌 메시 렌더링)를 구축해 AWS EC2와 S3 위의 Flask API가 제공하는 Next.js 앱에 통합했습니다. 또한 UI/UX를 설계하고 SPECT 데이터셋과 결과를 MariaDB로 정리했습니다.",
      ru: "Дипломный проект в Пусанском национальном университете, выполненный командой из 3 человек. Мы оценили классификатор 3D ResNet-10, который выявляет болезнь Паркинсона по снимкам DaTSCAN SPECT 1 387 пациентов из датасета PPMI; при 5-кратной кросс-валидации он показал точность 95–99% и precision выше 0,92 для случаев Паркинсона. Я создал 3D-вьюер DaTSCAN на Niivue — мультипланарный и 3D-просмотр снимков NIfTI и рендеринг сетки мозга — в приложении на Next.js с Flask API на AWS EC2 и S3. Также спроектировал UI/UX и организовал датасеты SPECT и результаты в MariaDB.",
    },
    role: { en: "Full-Stack & ML Developer", ko: "풀스택 & ML 개발자", ru: "Full-Stack & ML разработчик" },
    tech: ["Python", "3D ResNet", "Niivue", "Next.js", "Flask", "MariaDB", "AWS"],
    year: "2024",
    featured: true,
    links: { repo: "", demo: "" },
    highlights: {
      en: [
        "Evaluated a 3D ResNet-10 classifier that detects Parkinson's disease from DaTSCAN SPECT scans of 1,387 PPMI patients, using 5-fold cross-validation: 95–99% accuracy, precision above 0.92 for Parkinson's cases.",
        "Built the 3D DaTSCAN viewer with Niivue (multiplanar and 3D views of NIfTI scans, brain-mesh rendering) in a Next.js app served by a Flask API on AWS EC2 and S3.",
        "Designed the UI/UX and organized the SPECT image datasets and results in MariaDB for a 3-person capstone team at Pusan National University.",
      ],
      ko: [
        "PPMI 환자 1,387명의 DaTSCAN SPECT 영상으로 파킨슨병을 탐지하는 3D ResNet-10 분류기를 5-겹 교차 검증으로 평가했습니다: 정확도 95–99%, 파킨슨병 사례 정밀도 0.92 이상.",
        "Niivue로 3D DaTSCAN 뷰어(NIfTI 영상의 다중 평면 및 3D 보기, 뇌 메시 렌더링)를 구축하여 AWS EC2와 S3 위의 Flask API가 제공하는 Next.js 앱에 통합했습니다.",
        "부산대학교 3인 캡스톤 팀에서 UI/UX를 설계하고 SPECT 영상 데이터셋과 결과를 MariaDB로 정리했습니다.",
      ],
      ru: [
        "Оценил классификатор 3D ResNet-10, выявляющий болезнь Паркинсона по снимкам DaTSCAN SPECT 1 387 пациентов PPMI, с 5-кратной кросс-валидацией: точность 95–99%, precision выше 0,92 для случаев Паркинсона.",
        "Создал 3D-вьюер DaTSCAN на Niivue (мультипланарный и 3D-просмотр снимков NIfTI, рендеринг сетки мозга) в приложении на Next.js с Flask API на AWS EC2 и S3.",
        "Спроектировал UI/UX и организовал датасеты SPECT-снимков и результаты в MariaDB в команде из 3 человек (дипломный проект в Пусанском национальном университете).",
      ],
    },
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
