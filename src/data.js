// Language-independent data: links, tags, dates. Translated text lives in content.js.
// Dates are 'YYYY-MM' (or 'YYYY-MM-DD'); month names come from content.js.

export const links = {
  email: 'shixiibrahimov@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shikhiibrahimov/',
  github: 'https://github.com/1brah1m0f',
  instagram: 'https://www.instagram.com/sixi.ibrahimli/',
  cv: '/Shikhi_Ibrahimov_CV.pdf',
  recommendation: '/Shikhi_Ibrahimov_Recommendation_Orbit_Catapult.pdf',
}

export const experience = [
  {
    id: 'asc',
    start: '2026-07',
    end: null,
    tags: ['Project management', 'Demo Day', 'Event management', 'Team coordination'],
  },
  {
    id: 'aws',
    start: '2026-05',
    end: null,
    tags: ['AWS', 'Cloud', 'Community', 'Workshops'],
  },
  {
    id: 'neurotime',
    start: '2026-02',
    end: '2026-05',
    url: 'https://www.neurotime.ai',
    tags: ['Python', 'LLM', 'Embeddings', 'Vector DB', 'Playwright'],
  },
  {
    id: 'oyu',
    start: '2025-11',
    end: null,
    tags: ['Event management', 'Startups', 'Project management'],
  },
]

// featured: shown as a large card. icon: cover icon name (see Projects.jsx).
// image: optional screenshot path in /public (e.g. '/projects/openly.png') — replaces the icon cover.
export const projects = [
  {
    id: 'seasentry',
    image: '/projects/seasentry.jpg',
    featured: true,
    team: true,
    icon: 'satellite',
    start: '2026-07',
    end: null,
    tags: ['Next.js 16', 'FastAPI', 'PostgreSQL', 'Leaflet', 'Satellite SAR', 'AI'],
    live: 'https://seasentry.space',
    video: 'https://drive.google.com/file/d/1J9HH3rv2HppjuHZVmvWZBaTckl4_6wiX/view',
    code: 'https://github.com/Kanan-peoiks/Seasentry',
  },
  {
    id: 'openly',
    image: '/projects/openly.jpg',
    featured: true,
    icon: 'globe',
    start: '2026-09',
    end: '2026-11',
    tags: ['React', 'TypeScript', 'Supabase', 'Gemini AI', 'Resend', 'Tailwind'],
    live: 'https://www.openlyapply.com',
    video: 'https://www.instagram.com/reel/DeBmKUMqQhB/',
    code: 'https://github.com/1brah1m0f/Voluntering-platform',
  },
  {
    id: 'kiberedu',
    image: '/projects/kiberedu.jpg',
    icon: 'shield',
    start: '2026-08',
    end: '2026-10',
    tags: ['Next.js', 'React 19', 'NestJS', 'Prisma', 'Supabase', 'Tailwind'],
    live: 'https://kiber-edu-az-one.vercel.app/',
    video: 'https://youtu.be/XpwtyzCIKU8',
    code: 'https://github.com/1brah1m0f/KiberEduAz',
  },
  {
    id: 'farmorfx',
    image: '/projects/farmorfx.jpg',
    icon: 'leaf',
    start: '2026',
    tags: ['Next.js 16', 'React 19', 'Prisma', 'PostgreSQL', 'Google Maps', 'Gemini AI'],
    code: 'https://github.com/1brah1m0f/agro-turizm',
  },
  {
    id: 'nextevent',
    image: '/projects/nextevent.jpg',
    icon: 'calendar',
    start: '2026-04',
    end: '2026-05',
    tags: ['TypeScript', 'Full-stack', 'Maps', 'Vercel', 'Render'],
    live: 'https://event-hub-lilac-seven.vercel.app',
    video: 'https://youtube.com/shorts/oycqlxHBlPs',
    code: 'https://github.com/1brah1m0f/eventHub',
  },
  {
    id: 'asc',
    image: '/projects/asc.jpg',
    icon: 'rocket',
    start: '2026',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'i18n'],
    live: 'https://azerbaijan-startup-community.vercel.app',
    code: 'https://github.com/1brah1m0f/Azerbaijan-Startup-Community',
  },
]

// place: numeric podium position or 'secondPrize' for the RC Code award
// Optional news/posts shown under an award:
//   news: [{ source: 'LinkedIn', url: 'https://...' }, { source: 'Instagram', url: '...' }]
export const awards = [
  {
    id: 'netty',
    place: 1,
    date: '2026-12',
    news: [
      { source: 'InfoCity', url: 'https://infocity.tech/2026/12/netty-2026-az%C9%99rbaycanin-milli-internet-mukafatinin-qalibl%C9%99ri-elan-olundu/' },
      { source: 'Far.az', url: 'https://far.az/137068-netty-2026-azerbaycanin-milli-internet-mukafatinin-qalibleri-elan-olundu.html' },
    ],
  },
  { id: 'healthtech', place: 2, date: '2026-11' },
  { id: 'humancities', place: 3, date: '2026-11' },
  { id: 'replit', place: 3, date: '2026-10' },
  {
    id: 'gamejam',
    place: 3,
    date: '2026-05',
    news: [
      { source: 'Holberton School (Instagram)', url: 'https://www.instagram.com/p/DY86hW7DSwL/' },
      { source: 'Xsolla', url: 'https://xsolla.com/blog/xsolla-and-partners-empower-next-generation-game-developers' },
    ],
  },
  {
    id: 'farm2tour',
    place: 2,
    date: '2026-05',
    news: [{ source: 'Odlar Yurdu University', url: { en: 'https://oyu.edu.az/en/news/oyu-telebesi-farm2tour-hakatonunda-ugur-qazanib', az: 'https://oyu.edu.az/az/news/oyu-telebesi-farm2tour-hakatonunda-ugur-qazanib' } }],
  },
  { id: 'rccode', place: 'secondPrize', date: '2026-05' },
  {
    id: 'azcon',
    place: 3,
    date: '2026-04',
    news: [{ source: 'Odlar Yurdu University', url: { en: 'https://oyu.edu.az/en/news/odlar-yurdu-universitetinin-telebesi-beynelxalq-hakathonda-ugur-qazanib', az: 'https://oyu.edu.az/az/news/odlar-yurdu-universitetinin-telebesi-beynelxalq-hakathonda-ugur-qazanib' } }],
  },
  {
    id: 'gencvizyon',
    place: 3,
    date: '2026-02',
    news: [
      { source: 'Odlar Yurdu University', url: { en: 'https://oyu.edu.az/en/news/oyu-gencvizyon-ideathonunda-3-cu-yer-qazandi', az: 'https://oyu.edu.az/az/news/oyu-gencvizyon-ideathonunda-3-cu-yer-qazandi' } },
      { source: 'APA', url: 'https://apa.az/ikt/narin-terefdasligi-ile-gencvizyon-ideyatonu-ugurla-basa-catib-938588' },
      { source: 'Muallim.edu.az', url: 'https://muallim.edu.az/gencvizyon-ideyatonunun-final-merhelesi-kecirilib' },
    ],
  },
  {
    id: 'ai4cyber',
    place: 3,
    date: '2026-01',
    news: [{ source: 'Odlar Yurdu University', url: { en: 'https://oyu.edu.az/en/news/odlar-yurdu-universitetinin-telebesi-ai4cyber-hakatonunda-ugur-qazanib', az: 'https://oyu.edu.az/az/news/odlar-yurdu-universitetinin-telebesi-ai4cyber-hakatonunda-ugur-qazanib' } }],
  },
]

// Press. kind 'mention' = the article names Shikhi; 'event' = coverage of an event/program he took part in.
// title / url may be a string or { en, az } when the source has both language versions.
export const press = [
  {
    id: 'oyu-aws',
    kind: 'mention',
    source: 'Odlar Yurdu University',
    date: '2026-06-30',
    image: '/press/aws.webp',
    title: { en: 'OYU AWS Student Builder Group has officially started its activities', az: 'OYU AWS Student Builder Group rəsmi fəaliyyətə başlayıb' },
    url: {
      en: 'https://oyu.edu.az/en/news/oyu-aws-student-builder-group-resmi-fealiyyete-baslayib',
      az: 'https://oyu.edu.az/az/news/oyu-aws-student-builder-group-resmi-fealiyyete-baslayib',
    },
  },
  {
    id: 'holberton-gamejam',
    kind: 'mention',
    source: 'Holberton School Azerbaijan · Instagram',
    date: '2026-05-29',
    image: '/press/gamejam.jpg',
    title: { en: 'Another success from our Holbie — 3rd place', az: 'Holbie-mizdən növbəti uğur — 3-cü yer' },
    url: 'https://www.instagram.com/p/DY86hW7DSwL/',
  },
  {
    id: 'oyu-farm2tour',
    kind: 'mention',
    source: 'Odlar Yurdu University',
    date: '2026-05-12',
    image: '/press/farm2tour.webp',
    title: { en: 'OYU student achieves success at Farm2Tour Hackathon', az: 'OYU tələbəsi Farm2Tour Hakatonunda uğur qazanıb' },
    url: {
      en: 'https://oyu.edu.az/en/news/oyu-telebesi-farm2tour-hakatonunda-ugur-qazanib',
      az: 'https://oyu.edu.az/az/news/oyu-telebesi-farm2tour-hakatonunda-ugur-qazanib',
    },
  },
  {
    id: 'oyu-azcon',
    kind: 'mention',
    source: 'Odlar Yurdu University',
    date: '2026-04-30',
    image: '/press/azcon.jpg',
    title: {
      en: 'Odlar Yurdu University student wins international hackathon',
      az: 'Odlar Yurdu Universitetinin tələbəsi beynəlxalq hakathonda uğur qazanıb',
    },
    url: {
      en: 'https://oyu.edu.az/en/news/odlar-yurdu-universitetinin-telebesi-beynelxalq-hakathonda-ugur-qazanib',
      az: 'https://oyu.edu.az/az/news/odlar-yurdu-universitetinin-telebesi-beynelxalq-hakathonda-ugur-qazanib',
    },
  },
  {
    id: 'oyu-gencvizyon',
    kind: 'mention',
    source: 'Odlar Yurdu University',
    date: '2026-02-10',
    image: '/press/gencvizyon.jpg',
    title: { en: 'OYU won 3rd place in the “GəncVİZYON” Ideathon', az: 'OYU “GəncVİZYON” Ideathonunda 3-cü yer qazandı' },
    url: {
      en: 'https://oyu.edu.az/en/news/oyu-gencvizyon-ideathonunda-3-cu-yer-qazandi',
      az: 'https://oyu.edu.az/az/news/oyu-gencvizyon-ideathonunda-3-cu-yer-qazandi',
    },
  },
  {
    id: 'oyu-ai4cyber',
    kind: 'mention',
    source: 'Odlar Yurdu University',
    date: '2026-02-03',
    image: '/press/ai4cyber.jpg',
    title: {
      en: 'Odlar Yurdu University student achieves success at the “Ai4Cyber” hackathon',
      az: 'Odlar Yurdu Universitetinin tələbəsi “Ai4Cyber” hakatonunda uğur qazanıb',
    },
    url: {
      en: 'https://oyu.edu.az/en/news/odlar-yurdu-universitetinin-telebesi-ai4cyber-hakatonunda-ugur-qazanib',
      az: 'https://oyu.edu.az/az/news/odlar-yurdu-universitetinin-telebesi-ai4cyber-hakatonunda-ugur-qazanib',
    },
  },
  {
    id: 'netty',
    kind: 'event',
    source: 'InfoCity',
    date: '2026-12-17',
    title: 'NETTY 2026: Azərbaycanın Milli İnternet Mükafatının qalibləri elan olundu',
    url: 'https://infocity.tech/2026/12/netty-2026-az%C9%99rbaycanin-milli-internet-mukafatinin-qalibl%C9%99ri-elan-olundu/',
  },
  {
    id: 'pgconnects',
    kind: 'event',
    source: 'PocketGamer.biz',
    date: '2026-07-25',
    title: 'Thanks to the sponsors of PG Connects Summit Shanghai',
    url: 'https://www.pocketgamer.biz/thanks-to-the-sponsors-of-pg-connects-summit-shanghai/',
  },
  {
    id: 'xsolla-bootcamp',
    kind: 'event',
    source: 'Xsolla',
    date: '2026-06-17',
    title: 'Xsolla and partners empower the next generation of game developers at the Odlar Yurdu University GameDev Bootcamp',
    url: 'https://xsolla.com/blog/xsolla-and-partners-empower-next-generation-game-developers',
  },
  {
    id: 'apa-gencvizyon',
    kind: 'event',
    source: 'APA',
    date: '2026-02-09',
    title: '“Nar”ın tərəfdaşlığı ilə “GəncVİZYON” ideyatonu uğurla başa çatıb',
    url: 'https://apa.az/ikt/narin-terefdasligi-ile-gencvizyon-ideyatonu-ugurla-basa-catib-938588',
  },
  {
    id: 'gencvizyon',
    kind: 'event',
    source: 'Muallim.edu.az',
    date: '2026-02-06',
    title: '“GəncVizyon” ideyatonunun final mərhələsi keçirilib',
    url: 'https://muallim.edu.az/gencvizyon-ideyatonunun-final-merhelesi-kecirilib',
  },
  {
    id: 'vistar',
    kind: 'event',
    source: 'Ministry of Digital Development and Transport',
    date: '2025-12-17',
    title: '“Vistar” Center of Excellence Launched in Azerbaijan',
    url: 'https://mincom.gov.az/en/media-en/news/vistar-center-of-excellence-launched-in-azerbaijan',
  },
]

export const education = [
  { id: 'oyu', start: '2025-09', end: null, url: 'https://oyu.edu.az' },
  { id: 'holberton', start: '2025-11', end: '2026-11', url: 'https://holbertonschool.az/' },
  { id: 'hit', start: '2026-07', end: '2026-09', url: 'https://vistar.az/' },
]

export const skills = [
  { id: 'languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Kotlin', 'Dart'] },
  { id: 'frontend', items: ['React', 'Next.js (App Router)', 'Vite', 'Tailwind CSS'] },
  { id: 'backend', items: ['NestJS', 'FastAPI', 'Node.js', 'REST APIs', 'Prisma'] },
  { id: 'data', items: ['PostgreSQL', 'Supabase', 'ChromaDB', 'Vector databases', 'BeautifulSoup'] },
  { id: 'ai', items: ['OpenAI', 'Gemini', 'Embeddings', 'Semantic search', 'LLM integration'] },
  { id: 'mobile', items: ['Kotlin + Jetpack Compose', 'Flutter'] },
  { id: 'testing', items: ['Playwright', 'pytest', 'E2E UI & API testing'] },
  { id: 'cloud', items: ['AWS', 'Vercel', 'Render', 'Git / GitHub', 'PR-based CI/CD'] },
]
