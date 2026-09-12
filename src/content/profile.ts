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
}

export interface Profile {
  name: string;
  location: string;
  email: string;
  summary: string;
  role: L;
  bio: L;
  socials: SocialLink[];
  skills: SkillGroup[];
}

export const profile = {
  name: "Daulet Suienish",
  location: "Busan, South Korea",
  email: "dauletsuyenish2308@gmail.com",
  summary:
    "Full-stack software engineer with professional experience developing internal business systems, backend services, and cloud-based applications. Experienced in Java/Spring Boot, React/Next.js, TypeScript, Python, REST APIs, relational databases, and AWS. Strong background in product development, system integration, database design, and deploying applications across cloud and server environments.",
  role: {
    en: "Full-Stack Developer",
    ko: "풀스택(웹) 개발자",
    ru: "Full-Stack разработчик",
  } as L,
  bio: {
    en: "I build fast, reliable products end to end — from database schema to pixel-perfect interface.",
    ko: "데이터베이스 설계부터 픽셀 단위의 인터페이스까지, 빠르고 안정적인 제품을 처음부터 끝까지 만듭니다.",
    ru: "Я создаю быстрые и надёжные продукты полностью — от схемы базы данных до выверенного интерфейса.",
  } as L,
  socials: [
    { label: "GitHub", url: "https://github.com/suyenish" },
    { label: "LinkedIn", url: "https://linkedin.com/in/suienish" },
    { label: "Instagram", url: "https://www.instagram.com/suyenish" },
    { label: "TikTok", url: "https://www.tiktok.com/@dauletsuyenish" },
  ] as SocialLink[],
  skills: [
    { category: "Languages", items: ["Java", "TypeScript", "JavaScript", "Python", "SQL", "C"] },
    { category: "Frontend", items: ["React", "Next.js", "HTML", "CSS", "TanStack Query", "Tailwind CSS"] },
    { category: "Backend", items: ["Spring Boot", "JPA/Hibernate", "Node.js", "NestJS", "Flask", "REST APIs"] },
    { category: "Databases", items: ["PostgreSQL", "MariaDB", "MySQL", "Redis", "Neon Postgres"] },
    { category: "Cloud & Infrastructure", items: ["AWS EC2", "AWS S3", "Vercel", "Docker", "Kubernetes", "GitHub Actions", "CI/CD"] },
    { category: "Messaging & APIs", items: ["Apache Kafka", "RabbitMQ", "third-party API integration"] },
    { category: "Other", items: ["Git", "GitHub", "serverless applications", "distributed rate limiting", "data analysis"] },
  ] as SkillGroup[],
};

export const experience: ExperienceItem[] = [
  {
    type: "work",
    org: "Consulate General of the Republic of Kazakhstan",
    title: {
      en: "Full-Stack Developer & Technical Project Lead (Contract)",
      ko: "풀스택 개발자 & 기술 프로젝트 리드 (계약직)",
      ru: "Full-Stack разработчик и руководитель технических проектов (контракт)",
    },
    period: "Jan 2025 — Jun 2026",
    description: {
      en: [
        "Designed and developed an internal web-based system that automated the generation of multiple consular certificates and official documents.",
        "Reduced the time required to prepare one certificate from approximately 15 minutes to 1–2 minutes, depending on the document type.",
        "Built application functionality for document generation, database management, document history, and automated PDF output.",
        "Created a searchable database of issued documents, allowing consulate employees to verify document data, issuance dates, and related information from their own computers.",
        "Developed an automated monthly reporting workflow that compiled document records according to Ministry of Foreign Affairs reporting requirements.",
        "Delivered a secure local-network application because the system handled sensitive citizen information and was not intended for public internet access.",
        "Improved administrative efficiency across the consulate and significantly reduced the monthly reporting workload of the Vice-Consul.",
        "Conducted business systems analysis, identified workflow bottlenecks, and translated operational requirements into practical software solutions.",
      ],
      ko: [
        "처음에는 공식 지역 gov.kz 웹 포털 유지보수를 담당했으나, 운영 비효율을 주도적으로 발견하고 맞춤형 내부 소프트웨어 솔루션을 독자적으로 제안 — 리더십의 승인을 받았습니다.",
        "레거시 종이 기반 데이터베이스를 디지털화하고 증명서 발급을 자동화하는 풀스택 시스템 구축. 수작업 데이터 입력을 없애고 영사 직원의 문서 처리 시간을 대폭 단축했습니다.",
        "분석력과 실행력을 인정받아 총영사로부터 표창. 영사관 전반의 디지털 전환(DX) 이니셔티브를 총괄하는 역할로 업무 범위가 확대되었습니다.",
        "기술과 외교 사이의 가교 역할 수행: 외부 벤더 협상 주도, 비즈니스 시스템 분석, DX 프로젝트 기술 로드맵 정의 — B2G 환경에서의 대외 커뮤니케이션.",
        "데이터 분석을 통해 운영 병목을 파악하고 리더십에 데이터 기반 개선안을 제시하여 전반적인 영사관 업무 흐름 효율을 향상시켰습니다.",
      ],
      ru: [
        "Изначально привлечён для поддержки официального регионального портала gov.kz — проявил инициативу, выявил более глубокие операционные неэффективности и самостоятельно предложил кастомное внутреннее программное решение. Руководство одобрило.",
        "Разработал full-stack систему автоматизации, которая оцифровала устаревшие бумажные базы данных и автоматизировала выдачу справок — исключил ручной ввод данных и значительно сократил время обработки документов для консульских сотрудников.",
        "Признан Генеральным консулом за аналитические способности и качество исполнения; зона ответственности расширена до руководства всеми инициативами цифровой трансформации (DX) консульства.",
        "Выступал мостом между технической и дипломатической стороной: вёл переговоры с внешними вендорами, проводил анализ бизнес-систем, формировал технические дорожные карты DX-проектов — в B2G-среде.",
        "Применял анализ данных для выявления операционных узких мест и предоставлял руководству обоснованные рекомендации, которые повысили общую эффективность рабочих процессов консульства.",
      ],
    },
  },
  {
    type: "work",
    org: "Tinker Tech",
    title: { en: "Full-Stack / Back-End Developer", ko: "풀스택 / 백엔드 개발자", ru: "Full-Stack / Back-End разработчик" },
    period: "Jul 2024 — Jul 2026",
    description: {
      en: [
        "Joined initially as a paid software-development intern and transitioned to full-time employment after two months based on technical performance and fit with the company's engineering work.",
        "Contributed to approximately three projects in depth and supported an additional four to five projects across different client and outsourcing engagements.",
        "Developed backend services for fintech and business applications using Java, Spring Boot, JPA, and Hibernate.",
        "Built frontend applications with React, TypeScript, and Next.js using reusable components and TanStack Query for server-state management.",
        "Designed and integrated REST APIs and service-to-service communication for application features and third-party platforms.",
        "Improved average API response times by more than 30% through Redis caching, PostgreSQL query optimization, and backend performance improvements.",
        "Worked with event-driven architectures and messaging systems, including Apache Kafka and RabbitMQ, to support asynchronous processing and communication between services.",
        "Used Docker, AWS, Kubernetes, and GitHub Actions to support application deployment, environment management, and CI/CD workflows.",
        "Collaborated remotely with developers across multiple projects, contributing to implementation, debugging, code reviews, and delivery of production features.",
      ],
      ko: [
        "Java Spring Boot + JPA를 사용해 핀테크 플랫폼을 위한 고동시성 마이크로서비스 설계 — 장애 허용성과 트랜잭션 무결성은 선택이 아닌 필수 요건이었습니다.",
        "React, TypeScript, Next.js로 데이터 집약적 반응형 프론트엔드 구축. 클린 컴포넌트 아키텍처와 TanStack Query를 활용해 서버 상태를 효율적으로 관리했습니다.",
        "Apache Kafka와 RabbitMQ를 활용한 이벤트 기반 파이프라인 설계로 서비스 간 결합도를 낮추고 서드파티 API(KYC 인증, 텔레매틱스)를 통합했습니다.",
        "Redis 캐싱 전략과 PostgreSQL 쿼리 최적화로 평균 API 응답 시간 30% 이상 단축.",
        "Docker + Kubernetes로 AWS에서 컨테이너 오케스트레이션 관리. GitHub Actions 기반 무중단 CI/CD 파이프라인 유지.",
        "전일제 대학 수업을 병행하며 완전 원격으로 납기, 코드 리뷰, 시차 간 협업을 독립적으로 주도했습니다.",
      ],
      ru: [
        "Проектировал высоконагруженные микросервисы для финтех-платформ на Java Spring Boot + JPA — отказоустойчивость и целостность транзакций были обязательными требованиями.",
        "Разрабатывал адаптивные, насыщенные данными фронтенды на React, TypeScript и Next.js с чистой компонентной архитектурой и TanStack Query для управления серверным состоянием.",
        "Реализовал событийные пайплайны через Apache Kafka и RabbitMQ для развязки сервисов и интеграции сторонних API (KYC-верификация, телематика).",
        "Сократил среднее время ответа API на 30%+ через стратегическое кэширование Redis и оптимизацию запросов PostgreSQL.",
        "Контейнеризировал и оркестрировал сервисы на AWS с Docker + Kubernetes; поддерживал CI/CD без простоев через GitHub Actions.",
        "Полностью удалённый формат работы: самостоятельно управлял дедлайнами, код-ревью и кросс-таймзонным взаимодействием — параллельно с очным обучением в университете.",
      ],
    },
  },
  {
    type: "work",
    org: "KazMicroFinance (KMF)",
    title: { en: "Data Analytics Intern", ko: "데이터 분석 인턴", ru: "Стажёр-аналитик данных" },
    period: "Jun 2020 — Dec 2020",
    description: {
      en: [
        "Wrote SQL queries to extract, transform, and aggregate transactional and credit-portfolio data.",
        "Automated data cleaning and weekly reporting using Python, Pandas, and NumPy, reducing manual processing time by approximately 40%.",
        "Built Power BI dashboards for branch-level KPIs and loan-portfolio performance.",
        "Performed exploratory data analysis to support credit-scoring evaluation and business reporting.",
      ],
      ko: [
        "엔터프라이즈 관계형 데이터베이스에서 대용량 거래 및 신용 포트폴리오 데이터를 추출·변환·집계하는 복잡한 SQL 쿼리 작성 및 최적화.",
        "Python(Pandas / NumPy)으로 정기 데이터 정제 및 주간 보고 워크플로우 자동화 — 수작업 처리 시간 40% 단축, 휴먼 에러 제거.",
        "지점별 KPI, 대출 포트폴리오 성과, 고객 상환 트렌드를 시각화한 Power BI 대시보드 구축 — 경영진이 직접 활용.",
        "마이크로론 성과 지표에 대한 탐색적 데이터 분석(EDA)을 수행해 시니어 리스크 애널리스트의 신용 평가 및 차주 행동 분석을 지원.",
        "IITU의 비즈니스 애널리틱스 전공 지식을 실제 금융 데이터에 적용 — 복잡한 비즈니스 로직을 구조화된 분석 보고서로 변환.",
      ],
      ru: [
        "Писал и оптимизировал сложные SQL-запросы для извлечения, трансформации и агрегации больших объёмов транзакционных данных и данных кредитного портфеля из корпоративных реляционных баз данных.",
        "Автоматизировал очистку данных и еженедельные отчёты на Python (Pandas / NumPy) — сократил ручную обработку на 40% и устранил человеческий фактор.",
        "Разработал интерактивные дашборды Power BI с визуализацией KPI по филиалам, эффективности кредитного портфеля и динамики погашений — использовались непосредственно руководством.",
        "Проводил разведочный анализ данных (EDA) по микрозаймам для поддержки старших риск-аналитиков в оценке кредитного скоринга и поведения заёмщиков.",
        "Применил знания по бизнес-аналитике из IITU к реальным финансовым данным — переводил сложную бизнес-логику в структурированные аналитические отчёты.",
      ],
    },
  },
  {
    type: "education",
    org: "Pusan National University",
    title: { en: "B.S. in Computer Science & Engineering", ko: "컴퓨터공학부 학사", ru: "Бакалавр по направлению «Компьютерные науки и инженерия»" },
    period: "2021 — 2026",
    description: {
      en: [
        "Graduated August 21, 2026.",
        "Relevant coursework: Algorithms, Data Structures, Operating Systems, Web Programming, Computer Networks.",
        "Korean: TOPIK Level 4 | English: Fluent | Russian: Fluent | Kazakh: Native.",
      ],
      ko: [
        "부산대학교 컴퓨터공학부 졸업.",
        "알고리즘, 자료구조, 운영체제, 데이터베이스 시스템, 컴퓨터 네트워크 등 CS 핵심 과목 이수.",
        "소프트웨어공학, 객체지향 설계, 시스템 프로그래밍 과목을 제4외국어(한국어)로 수강 및 이수.",
      ],
      ru: [
        "Окончил один из ведущих национальных университетов Южной Кореи (Пусанский национальный университет), специальность «Компьютерные науки и инженерия».",
        "Изучал ключевые дисциплины CS: алгоритмы, структуры данных, операционные системы, базы данных и компьютерные сети.",
        "Прошёл курсы по разработке ПО, объектно-ориентированному проектированию и системному программированию — на четвертом языке (корейский).",
      ],
    },
  },
  {
    type: "education",
    org: "IITU — International IT University",
    title: { en: "Business Analytics (Discontinued)", ko: "비즈니스 애널리틱스 (중퇴)", ru: "Бизнес-аналитика (не окончено)" },
    period: "2019 — 2020",
    description: {
      en: [
        "Enrolled in Business Analytics at one of Kazakhstan's leading IT-focused universities in Almaty.",
        "Left after one year — realized the curriculum wasn't where I wanted to go, and pivoted toward a more technical, engineering-focused path abroad.",
      ],
      ko: [
        "알마티 소재 카자흐스탄 주요 IT 특화 대학교에서 비즈니스 애널리틱스 전공으로 입학.",
        "1년 후 자퇴 — 커리큘럼이 제가 원하는 방향과 맞지 않음을 깨달았고, 더 기술적이고 공학 중심의 길을 찾아 해외로 방향을 전환했습니다.",
      ],
      ru: [
        "Поступил на программу Business Analytics в один из ведущих IT-университетов Казахстана в Алматы.",
        "Ушёл после первого курса — понял, что учебная программа не соответствует моим целям, и переориентировался на более технический, инженерный путь за рубежом.",
      ],
    },
  },
  {
    type: "education",
    org: "NIS — Nazarbayev Intellectual School",
    title: { en: "Secondary Education", ko: "중등 교육", ru: "Среднее образование" },
    period: "2013 — 2019",
    description: {
      en: [
        "Graduated from NIS Taldykorgan, an elite state school network founded under the Nazarbayev initiative — admission is highly competitive.",
        "Trilingual curriculum: Kazakh, Russian, and English across all core subjects.",
        "Built strong analytical and problem-solving foundations that carried directly into university and professional work.",
      ],
      ko: [
        "나자르바예프 이니셔티브 하에 설립된 엘리트 국립학교 네트워크인 NIS 탈디코르간 졸업 — 입학 경쟁이 매우 치열합니다.",
        "카자흐어, 러시아어, 영어 3개 언어로 진행되는 전 교과 커리큘럼.",
        "대학 및 실무에서 직접 활용된 강력한 분석적·문제해결 역량의 기반을 형성했습니다.",
      ],
      ru: [
        "Окончил НИШ Талдыкорган — элитную государственную сеть школ, созданную по инициативе Назарбаева; поступление строго конкурсное.",
        "Трёхъязычная программа: казахский, русский и английский по всем основным предметам.",
        "Сформировал сильную аналитическую базу и навыки решения задач, которые напрямую пригодились в университете и профессиональной работе.",
      ],
    },
  },
];

export const projects: Project[] = [
  {
    slug: "allergy-watch",
    title: "AllergyWatch",
    tagline: {
      en: "Real-time pollen & weather dashboard with live-streamed AI allergy recommendations.",
      ko: "실시간 꽃가루 및 날씨 대시보드 — AI 알레르기 추천을 스트리밍으로 제공.",
      ru: "Дашборд пыльцы и погоды в реальном времени с AI-рекомендациями через стриминг.",
    },
    description: {
      en: "Search any city or use your GPS location to get live pollen levels (alder, birch, grass, ragweed, and more), weather conditions, UV index, and European Air Quality Index — all from the Open-Meteo API. Once data loads, a Google Gemini-powered analysis streams in via SSE, giving a structured allergy risk assessment, the main triggers for that day, the best time to go outside, and specific recommendations. The interesting engineering challenge here was the SSE streaming pipeline: the backend reads the Gemini stream chunk-by-chunk and forwards it to the client in real time, so the AI response feels instant rather than waiting for a full generation.",
      ko: "도시를 검색하거나 GPS 위치를 사용해 실시간 꽃가루 수치(오리나무, 자작나무, 풀, 쑥, 두드러기쑥 등), 날씨 상태, UV 지수, 유럽 대기질 지수를 확인할 수 있습니다. Open-Meteo API 기반입니다. 데이터가 로드되면 Google Gemini가 SSE를 통해 구조화된 알레르기 위험 평가, 당일 주요 유발 요인, 외출 최적 시간대, 구체적인 권장 사항을 실시간으로 스트리밍합니다. 핵심 엔지니어링 과제는 SSE 스트리밍 파이프라인이었습니다 — 백엔드가 Gemini 스트림을 청크 단위로 읽어 클라이언트에 실시간으로 전달해 전체 생성을 기다리지 않고 즉각적인 응답을 구현했습니다.",
      ru: "Поиск по городу или GPS-определение местоположения — и вы получаете актуальные данные об уровне пыльцы (ольха, берёза, трава, полынь, амброзия и др.), погоде, UV-индексе и европейском AQI через Open-Meteo API. После загрузки данных Google Gemini через SSE стримит структурированную оценку аллергического риска, главные триггеры дня, оптимальное время для прогулки и конкретные рекомендации. Основной инженерный вызов — SSE-стриминг-пайплайн: бэкенд читает поток Gemini по чанкам и пересылает клиенту в реальном времени, так что ответ AI ощущается мгновенным.",
    },
    role: { en: "Full-Stack Developer", ko: "풀스택 개발자", ru: "Full-Stack разработчик" },
    tech: ["React", "TypeScript", "Node.js", "Express", "Google Gemini API", "SSE", "Open-Meteo API", "Tailwind CSS"],
    year: "2025",
    featured: true,
    links: { repo: "https://github.com/suyenish/allergy-watch", demo: "" },
  },
  {
    slug: "parkinsons-mri-detection",
    title: "Parkinson's Early Detection — Graduation Project",
    tagline: {
      en: "AI-powered early Parkinson's detection from MRI brain scans, with a full 3D web viewer.",
      ko: "MRI 뇌 스캔 기반 AI 파킨슨 조기 진단 시스템 — 풀 3D 웹 뷰어 포함.",
      ru: "ИИ-диагностика раннего Паркинсона по МРТ-снимкам мозга с полноценным 3D-вьюером.",
    },
    description: {
      en: "Parkinson's disease is notoriously hard to catch early — by the time symptoms appear, significant neurological damage has already occurred. This graduation project tackled that gap by training a deep learning model on NIfTI-format MRI brain scans to detect early-stage biomarkers before clinical symptoms emerge. The hardest part wasn't the model — it was working with NIfTI, a volumetric medical imaging format that has almost no web tooling. I built an interactive 3D brain scan viewer in React using the Niivue library, letting clinicians navigate the full MRI volume in-browser rather than relying on desktop radiology software. The model inference runs via a REST API, and the entire application is deployed on Vercel.",
      ko: "파킨슨병은 증상이 나타날 때쯤이면 이미 상당한 신경학적 손상이 진행된 경우가 많아 조기 발견이 매우 어렵습니다. 이 졸업 프로젝트는 임상 증상이 나타나기 전 초기 바이오마커를 감지하기 위해 NIfTI 형식의 MRI 뇌 스캔에 딥러닝 모델을 학습시켜 그 공백을 해결했습니다. 가장 어려운 부분은 모델이 아닌 NIfTI였습니다 — 웹 툴링이 거의 없는 체적 의료 영상 포맷입니다. Niivue 라이브러리를 활용해 React에서 인터랙티브 3D 뇌 스캔 뷰어를 직접 구축해 임상의가 데스크탑 방사선 소프트웨어 없이 브라우저에서 전체 MRI 볼륨을 탐색할 수 있게 했습니다. 모델 추론은 REST API로 제공되며, 전체 애플리케이션은 Vercel에 배포되어 있습니다.",
      ru: "Болезнь Паркинсона крайне сложно выявить на ранней стадии — к моменту появления симптомов значительный неврологический ущерб уже нанесён. Этот дипломный проект был направлен на устранение этого пробела: модель глубокого обучения обучалась на МРТ-снимках мозга в формате NIfTI для обнаружения ранних биомаркеров до появления клинических симптомов. Самым сложным оказался не сам алгоритм, а работа с NIfTI — объёмным форматом медицинской визуализации с почти нулевой веб-поддержкой. Я разработал интерактивный 3D-просмотрщик МРТ-снимков в React с использованием библиотеки Niivue — клиницисты могут исследовать полный объём снимка прямо в браузере без радиологического ПО. Инференс модели доступен через REST API, приложение развёрнуто на Vercel.",
    },
    role: { en: "Full-Stack & ML Developer", ko: "풀스택 & ML 개발자", ru: "Full-Stack & ML разработчик" },
    tech: ["Python", "Deep Learning", "React", "TypeScript", "Niivue", "NIfTI", "REST API", "Vercel"],
    year: "2026",
    featured: true,
    links: { repo: "", demo: "" },
  },
  {
    slug: "smart-climate-controller",
    title: "Smart Room Climate Controller",
    tagline: {
      en: "A microcontroller-based device that autonomously regulates room humidity and temperature.",
      ko: "실내 습도와 온도를 자율적으로 제어하는 마이크로컨트롤러 기반 장치.",
      ru: "Устройство на микроконтроллере для автономного управления влажностью и температурой в комнате.",
    },
    description: {
      en: "A hardware-software project built from scratch — no off-the-shelf automation board. The device continuously monitors room temperature and humidity via integrated sensors. When humidity drops below threshold, it activates a humidifier; when temperature exceeds the safe limit, it triggers the ventilation system. The firmware was written in C, coordinating multiple sensors and actuators on a custom-designed circuit. The real challenge was writing reliable real-time logic in C without an OS — every edge case in sensor drift and actuator timing had to be handled explicitly.",
      ko: "기성품 자동화 보드 없이 처음부터 직접 설계한 하드웨어-소프트웨어 프로젝트입니다. 장치는 통합 센서를 통해 실내 온도와 습도를 지속적으로 모니터링합니다. 습도가 임계값 이하로 떨어지면 가습기를 작동시키고, 온도가 안전 한계를 초과하면 환기 시스템을 구동합니다. 펌웨어는 C로 작성되었으며, 맞춤 설계된 회로에서 여러 센서와 액추에이터를 통합 제어합니다. 가장 어려웠던 점은 OS 없이 C로 신뢰할 수 있는 실시간 로직을 작성하는 것이었습니다 — 센서 드리프트와 액추에이터 타이밍의 모든 엣지 케이스를 명시적으로 처리해야 했습니다.",
      ru: "Аппаратно-программный проект, собранный с нуля — без готовых плат автоматизации. Устройство непрерывно отслеживает температуру и влажность в комнате через встроенные датчики. При падении влажности ниже порога активируется увлажнитель; при превышении безопасной температуры — включается вентиляция. Прошивка написана на C и управляет несколькими датчиками и исполнительными устройствами на самостоятельно разработанной схеме. Главной сложностью было написание надёжной логики реального времени на C без ОС — каждый крайний случай дрейфа датчиков и таймингов актуаторов требовал явной обработки.",
    },
    role: { en: "Embedded Systems Developer", ko: "임베디드 시스템 개발자", ru: "Разработчик встраиваемых систем" },
    tech: ["C", "Microcontroller", "Embedded Systems", "Sensors", "Circuit Design"],
    year: "2024",
    featured: true,
    links: { repo: "", demo: "" },
  },
  {
    slug: "assistive-obstacle-navigator",
    title: "Assistive Obstacle Navigation Device",
    tagline: {
      en: "A wearable device that gives real-time haptic and audio feedback to help users navigate around obstacles.",
      ko: "장애물 감지 시 실시간 햅틱·음향 피드백을 제공하는 보조 웨어러블 탐색 장치.",
      ru: "Носимое устройство с тактильной и звуковой обратной связью для навигации вокруг препятствий в реальном времени.",
    },
    description: {
      en: "An embedded systems project with a real user at the center. The device detects obstacles within a 180° arc using ultrasonic sensors and measures the distance to each object in real time. When something is in range, it delivers haptic (vibration) and audio feedback calibrated to distance — the closer the obstacle, the stronger and faster the signal. The challenge was designing for single-hand operation while keeping latency low enough that feedback felt immediate, not delayed. Iterated on the physical design based on actual end-user testing, which changed the form factor significantly from the initial prototype.",
      ko: "실제 사용자를 중심에 둔 임베디드 시스템 프로젝트입니다. 초음파 센서를 사용해 180° 범위 내 장애물을 감지하고 각 물체까지의 거리를 실시간으로 측정합니다. 감지 범위 내 물체가 있을 때 거리에 맞게 보정된 햅틱(진동)과 음향 피드백을 제공합니다 — 장애물이 가까울수록 신호가 강하고 빨라집니다. 가장 어려운 점은 피드백이 즉각적으로 느껴질 만큼 지연을 낮게 유지하면서 한 손 조작이 가능하도록 설계하는 것이었습니다. 실제 최종 사용자 테스트를 기반으로 물리적 설계를 반복 개선했으며, 초기 프로토타입에서 폼팩터가 크게 변경되었습니다.",
      ru: "Проект встраиваемых систем с реальным пользователем в центре. Устройство обнаруживает препятствия в 180° дуге с помощью ультразвуковых датчиков и в реальном времени измеряет расстояние до каждого объекта. При обнаружении объекта в зоне действия устройство подаёт тактильную (вибрация) и звуковую обратную связь, откалиброванную по расстоянию — чем ближе препятствие, тем сильнее и чаще сигнал. Задача состояла в том, чтобы обеспечить управление одной рукой при минимальной задержке — обратная связь должна ощущаться мгновенной. Физический дизайн многократно дорабатывался по результатам реального пользовательского тестирования, что существенно изменило форм-фактор по сравнению с первым прототипом.",
    },
    role: { en: "Embedded Systems Developer", ko: "임베디드 시스템 개발자", ru: "Разработчик встраиваемых систем" },
    tech: ["C", "Microcontroller", "Ultrasonic Sensors", "Haptic Feedback", "Embedded Systems"],
    year: "2023",
    featured: false,
    links: { repo: "", demo: "" },
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
