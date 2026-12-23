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
  { id: 'asc', start: '2026-07', end: null },
  { id: 'aws', start: '2026-05', end: null },
  { id: 'oyu', start: '2025-11', end: null },
  { id: 'neurotime', start: '2026-02', end: '2026-05', url: 'https://www.neurotime.ai' },
]

// page: the whole page, shown on the laptop's screen (1152 px wide). image: one screen of it, for browsers without WebGL.
// glow: the light the screen throws on the keyboard.
export const projects = [
  {
    id: 'seasentry',
    page: '/projects/seasentry-page.webp',
    image: '/projects/seasentry.webp',
    size: [1394, 864],
    glow: '#3f7bff',
    start: '2026-07',
    end: null,
    live: 'https://seasentry.space',
    video: 'https://drive.google.com/file/d/1J9HH3rv2HppjuHZVmvWZBaTckl4_6wiX/view',
    code: 'https://github.com/Kanan-peoiks/Seasentry',
  },
  {
    id: 'openly',
    page: '/projects/openly-page.webp',
    image: '/projects/openly.webp',
    size: [1382, 864],
    glow: '#ffffff',
    start: '2026-09',
    end: '2026-11',
    live: 'https://www.openlyapply.com',
    video: 'https://www.instagram.com/reel/DeBmKUMqQhB/',
    code: 'https://github.com/1brah1m0f/Voluntering-platform',
  },
  {
    id: 'kiberedu',
    page: '/projects/kiberedu-page.webp',
    image: '/projects/kiberedu.webp',
    size: [1384, 748],
    glow: '#5a2bff',
    start: '2026-08',
    end: '2026-10',
    live: 'https://kiber-edu-az-one.vercel.app/',
    video: 'https://youtu.be/XpwtyzCIKU8',
    code: 'https://github.com/1brah1m0f/KiberEduAz',
  },
  {
    id: 'asc',
    page: '/projects/asc-page.webp',
    image: '/projects/asc.webp',
    size: [1378, 640],
    glow: '#ffffff',
    start: '2026',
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
    title: { en: 'Another success from our Holbie — 3rd place', az: 'Holbie-mizdən növbəti uğur — 3-cü yer' },
    url: 'https://www.instagram.com/p/DY86hW7DSwL/',
  },
  {
    id: 'oyu-farm2tour',
    kind: 'mention',
    source: 'Odlar Yurdu University',
    date: '2026-05-12',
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
