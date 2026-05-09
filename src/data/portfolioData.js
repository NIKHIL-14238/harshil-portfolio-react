// ═══════════════════════════════════════════════════
//  HARSHIL SRIVASTAV — PORTFOLIO DATA
//  Edit this file to update all content on the site
// ═══════════════════════════════════════════════════

export const personalInfo = {
  name: 'HARSHIL',
  surname: 'Srivastav.',
  tagline: 'Founder. Product Thinker. The kind of person who runs a 1,200-person hackathon on a Tuesday and still reads the room perfectly.',
  location: 'Delhi NCR · India',
  college: 'SRM-IST Delhi NCR',
  degree: 'B.Sc. Computer Science',
  years: '2023 – 2027',
  phone: '+91 70433 88006',
  phoneHref: 'tel:+917043388006',
  photoSrc: '/assets/images/harshil-photo.png',   // ← DROP YOUR PHOTO HERE
  logoSrc: '/assets/images/harshil-logo.png',     // ← DROP YOUR LOGO HERE
  audioSrc: '/assets/audio/intro-music.mp3',      // ← DROP INTRO MUSIC HERE
}

export const heroStats = [
  { number: '50', sup: 'K+', label: 'Registrations Led',   tip: 'And counting.' },
  { number: '45', sup: '+',  label: 'Events Organized',    tip: 'Real humans. Real chaos.' },
  { number: '3',  sup: '×',  label: 'Hackathon Judge',     tip: 'Each slightly less chaotic.' },
]

export const skills = [
  {
    category: 'Languages',
    tags: [
      { label: 'JavaScript' },
      { label: 'TypeScript' },
      { label: 'Python' },
      { label: 'SQL' },
      { label: 'Rust', tip: 'Yes, actual Rust.' },
    ],
  },
  {
    category: 'Frameworks & Tools',
    tags: [
      { label: 'React' },
      { label: 'Next.js' },
      { label: 'Supabase' },
      { label: 'Tailwind CSS' },
      { label: 'Git' },
      { label: 'Linux' },
    ],
  },
  {
    category: 'Cloud & Platforms',
    tags: [
      { label: 'Google Cloud' },
      { label: 'Vercel' },
      { label: 'GitHub' },
    ],
  },
  {
    category: 'Product & Strategy',
    tags: [
      { label: 'Product Management' },
      { label: 'Stakeholder Coordination' },
      { label: 'User Research' },
      { label: 'Growth Optimization' },
      { label: 'Chaos Management', tip: 'The actual job.' },
    ],
  },
]

export const experience = [
  {
    period: '2025 — Present',
    location: 'Delhi NCR',
    role: 'Founder & CEO',
    company: 'Genesis Delhi NCR',
    tag: 'Founder · Product · Community',
    bullets: [
      'Founded and scaled a tech ecosystem driving <strong>50,000+ registrations</strong> and 10,000+ participants across 45+ AI and Web3 events.',
      'Led a <strong>55-member core team</strong> across operations, sponsorship, product design, and developer engagement.',
      'Organized large-scale offline hackathons with up to <strong>1,200 participants</strong> — built structured systems for PR, registrations, mentorship, and judging.',
      'Secured partnerships with <strong>Google, Microsoft, Stellar, Duality, Wormhole, Daytona</strong> and AI-focused organizations.',
      'Iterated event formats based on participant feedback — improving retention and repeat participation.',
    ],
  },
  {
    period: 'Jun – Jul 2025',
    location: 'Mumbai',
    role: 'AI Intern',
    company: 'Akai Space — IIT Bombay AI Startup',
    tag: 'NLP · LLM · AI Pipelines',
    bullets: [
      'Worked on NLP and LLM-based pipelines — improved model response accuracy by <strong>12%</strong> through prompt optimization and structured evaluation.',
      'Reduced experimentation iteration time by <strong>20%</strong> by refining testing and validation workflows.',
      'Collaborated directly with founding and engineering teams on deployment feasibility and product integration.',
    ],
  },
]

export const projects = [
  {
    number: '01',
    title: 'Moderator Dashboard',
    description: 'A community management tool built for real-world use — real-time activity tracking, leaderboard systems, and role-based access. Deployed for 3 clients. Used by 1,700+ people. Manual moderation effort cut by 40%.',
    stack: ['React', 'TypeScript', 'Supabase'],
    metrics: [
      { value: '1,700+', label: 'Users' },
      { value: '40%',    label: 'Less Manual Work' },
      { value: '3',      label: 'Clients' },
    ],
    link: { url: 'https://github.com/zealous-ideal-monk', label: 'View on GitHub' },
  },
  {
    number: '02',
    title: 'Genesis Website',
    description: 'Designed and launched zkgenesis.in — the public face of a 50K+ registration ecosystem. Driving 4,000–5,000 monthly visitors during event cycles. Registration-to-attendance conversion improved by 15%.',
    stack: ['React', 'Next.js', 'Tailwind', 'Vercel'],
    metrics: [
      { value: '5K/mo', label: 'Visitors' },
      { value: '15%',   label: 'Conv. Lift' },
    ],
    link: { url: 'https://zkgenesis.in', label: 'Visit zkgenesis.in' },
  },
]

export const leadership = [
  {
    icon: '⬡',
    role: 'Vice President',
    org: 'CodeX · SRMIST Delhi NCR',
    period: 'Feb 2025 – Present',
    description: 'Led execution of technical events and coordinated cross-team operations. Managed student volunteers and streamlined event workflows.',
  },
  {
    icon: '◈',
    role: 'Management Lead',
    org: 'Aarzo Dramatic Society · SRMIST',
    period: 'Feb 2024 – Present',
    description: 'Oversaw logistics and team coordination for cultural events and productions. Turns out running a drama society is excellent training for tech events.',
  },
  {
    icon: '◇',
    role: 'Marketing Intern',
    org: 'GeeksforGeeks · Campus Body',
    period: 'Feb 2024 – Dec 2024',
    description: 'Led promotional campaigns and student outreach initiatives. Where the instinct for developer relations began.',
  },
  {
    icon: '◉',
    role: '3× Hackathon Judge',
    org: 'Various Events · Delhi NCR',
    period: '2024 – Present',
    description: 'Sat on judging panels for 3 major hackathons and mentored 10+ hackathon teams — the perspective of both sides of the table.',
    tip: 'Plus 10x as mentor.',
  },
]

export const achievements = [
  {
    icon: '✦',
    title: '50,000+ Registrations',
    description: 'Led the entire participant experience ecosystem — from landing pages to day-of operations.',
    dataNum: '01',
  },
  {
    icon: '✦',
    title: '45+ Events Organized',
    description: 'AI, Web3, hackathons, workshops — a structured event machine that runs with or without him.',
    dataNum: '02',
  },
  {
    icon: '✦',
    title: 'Big-Tech Partnerships',
    description: 'Secured sponsorships with Google, Microsoft, Stellar, Duality, Wormhole, and Daytona.',
    dataNum: '03',
  },
  {
    icon: '✦',
    title: '12% AI Accuracy Lift',
    description: 'At Akai Space, improved LLM pipeline accuracy by 12% and cut iteration time by 20%.',
    dataNum: '04',
  },
]

export const socials = [
  { platform: 'LinkedIn',  handle: 'harshil-srivastav',  url: 'https://linkedin.com/in/harshil-srivastav' },
  { platform: 'GitHub',    handle: 'zealous-ideal-monk',  url: 'https://github.com/zealous-ideal-monk' },
  { platform: 'Instagram', handle: 'harshil.3690',        url: 'https://instagram.com/harshil.3690' },
  { platform: 'Genesis',   handle: 'zkgenesis.in',        url: 'https://zkgenesis.in' },
]
