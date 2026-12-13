/**
 * Single Source of Truth for Portfolio Content
 * ------------------------------------------------------------
 * Edit text, links, metrics, skills, and project entries here
 * without touching any UI component files.
 *
 * Every fact below is extracted directly from verified sources:
 * - Ofentse_Batlang_CV.docx
 * - Local workspace projects/* implementations & images/*
 * - Public GitHub profile (https://github.com/ofentsebatlat)
 *
 * Items marked with `[TODO]` indicate missing case-study details
 * or screenshots you can fill in anytime.
 */

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface CaseStudyStep {
  stepNumber: string;
  heading: string;
  context: string;
  solution: string;
}

export interface SelectedProject {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  scope: string;
  timeline: string;
  summary: string;
  tags: string[];
  metrics: ProjectMetric[];
  coverImage: string;
  coverAlt: string;
  githubUrl: string;
  liveUrl?: string;
  caseStudy: {
    overview: string;
    problem: string;
    challenge: string;
    steps: CaseStudyStep[];
    techStack: string[];
    outcome: string;
    takeaway: string;
  };
}

export interface WebsiteWork {
  id: string;
  title: string;
  type: string;
  displayUrl: string;
  liveUrl: string;
  image: string | null; // null renders a clean labeled placeholder until screenshot is added
  imageAlt: string;
  summary: string;
  tags: string[];
}

export interface JourneyItem {
  id: string;
  organization: string;
  location: string;
  role: string;
  period: string;
  type: 'Education' | 'Certification' | 'Independent';
  summary: string;
  highlights: string[];
}

export interface SkillChip {
  code: string;
  name: string;
}

export interface SkillGroup {
  category: string;
  items: SkillChip[];
}

export const siteConfig = {
  firstName: 'Ofentse',
  lastName: 'Batlang',
  fullName: 'Ofentse Batlang',
  monogram: 'OB',
  roleLine: 'Advanced Diploma in ICT Student · Full-Stack Web & Applications Developer',
  heroIntro:
    'I am a dedicated Advanced ICT student at Sol Plaatje University (expected graduation 2027) with strong problem-solving and team collaboration skills — building responsive web interfaces, mobile apps, and database-backed systems with Python, Java, JavaScript, Django, and React.',
  location: 'Taung, North West, South Africa',
  educationBadge: "Advanced Diploma in ICT · Sol Plaatje University ’27",
  email: 'ofentsebatlang@gmail.com',
  phone: '+27 78 697 6181',
  whatsappUrl:
    'https://wa.me/27786976181?text=Hi%20Ofentse%2C%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect.',
  githubUrl: 'https://github.com/ofentsebatlat',
  linkedinUrl: 'https://www.linkedin.com/in/ofentse-batlang-1a8330277',
  xUrl: 'https://x.com/BatlangOfe26346',
  // Tip: Replace with '/Ofentse_Batlang_CV.pdf' once you export a PDF copy for instant browser preview
  resumeUrl: '/Ofentse_Batlang_CV.docx',
  resumeFilename: 'Ofentse_Batlang_CV.docx',
  avatar: '/profile.jpg',
  languages: ['English (Fluent)', 'Setswana (Fluent)'],
  availabilityNote: 'Advanced ICT Student · Open to internships & developer roles',
  copyrightHandle: '@OFENTSEBATLANG',
} as const;

/**
 * Stack & Institutional Credibility Rail
 * Strictly reflects the technical skills, languages, databases, and software tools stated on Ofentse_Batlang_CV.docx.
 */
export const credibilityRail = {
  heading: 'Technologies & platforms I build with',
  bannerHighlight:
    'Building responsive web apps, mobile projects, and database-backed solutions across academic coursework and FNB App Academy full-stack training',
  bannerCtaLabel: 'View GitHub Profile',
  bannerCtaUrl: 'https://github.com/ofentsebatlat',
  items: [
    'Python',
    'Java',
    'JavaScript',
    'HTML',
    'CSS',
    'Django',
    'React',
    'Visual Basic',
    'Android',
    'MySQL',
    'SQL',
    'Responsive Design',
    'Visual Studio Code',
    'Android Studio',
    'NetBeans',
    'Cisco Packet Tracer',
  ],
};

/**
 * Selected Works — Headline Case Studies (each generates a /work/[slug] page)
 */
export const selectedWorks: SelectedProject[] = [
  {
    slug: 'network-automation-tool',
    title: 'Network Automation Tool',
    subtitle: 'Multi-Device Cisco IOS Configuration & HTML Reporting Utility',
    category: 'Network Automation',
    year: '2026',
    role: 'Developer & Network Engineer',
    scope: 'Python CLI Automation · Multi-Device SSH · Interactive Web Simulator',
    timeline: 'Academic / Personal Build (2026)',
    summary:
      'A Python automation utility that reads Cisco IOS device inventories from YAML, connects concurrently over SSH via Netmiko, executes verification commands, and exports clean timestamped HTML status reports.',
    tags: ['Python', 'Netmiko', 'Cisco IOS', 'Automation'],
    metrics: [
      { value: '5 Threads', label: 'Concurrent SSH device workers' },
      { value: 'YAML → HTML', label: 'Automated inventory & reporting' },
    ],
    coverImage: '/projects/network-automation-tool/cover.png',
    coverAlt: 'Network Automation Tool interface preview',
    githubUrl: 'https://github.com/ofentsebatlat',
    liveUrl: '/demos/network-automation-tool/index.html',
    caseStudy: {
      overview:
        'Manually logging into routers and switches one by one over SSH to inspect interfaces or apply configuration templates is slow and error-prone. This tool automates multi-device Cisco IOS operations from a structured YAML inventory and pairs the Python CLI with an interactive browser demo.',
      problem:
        'Network administrators repeating the same verification and configuration commands across multiple routers risk syntax inconsistencies, missed devices, and lack of centralized audit logs.',
      challenge:
        'How can a lightweight Python utility safely authenticate, run commands concurrently across Cisco IOS devices without blocking sequentially, and produce readable operational reports?',
      steps: [
        {
          stepNumber: '01',
          heading: 'Structured YAML Device Inventory',
          context:
            'Hardcoding host IP addresses and device types directly in scripts makes scaling and sharing brittle.',
          solution:
            'Implemented a YAML inventory loader (`load_inventory`) with automatic sample generation (`cisco_ios` device records) so targets can be updated without editing code.',
        },
        {
          stepNumber: '02',
          heading: 'Parallel Netmiko SSH Execution',
          context:
            'Sequential SSH connections multiply total execution time as fleet size grows.',
          solution:
            'Wrapped Netmiko `ConnectHandler` sessions inside Python `ThreadPoolExecutor(max_workers=5)` with secure runtime password prompting (`getpass`) and per-device exception isolation.',
        },
        {
          stepNumber: '03',
          heading: 'Automated HTML Audit Reporting & Web Demo',
          context:
            'Raw terminal output disappears quickly and is hard to share with teams or stakeholders.',
          solution:
            'Built an automatic timestamped HTML report generator showing per-host Success/Failed status cards and command outputs, complemented by an interactive web UI demo.',
        },
      ],
      techStack: ['Python', 'Netmiko', 'PyYAML', 'ThreadPoolExecutor', 'Cisco IOS', 'HTML5', 'CSS3'],
      outcome:
        'Delivered a reusable multi-threaded Cisco IOS automation script and interactive web simulator that centralizes device verification and status reporting. [TODO: Add real lab device count or measured time-savings benchmark when available.]',
      takeaway:
        'Isolating failures per device and pairing CLI automation with clear structured reports makes network tooling dramatically safer and easier to adopt.',
    },
  },
  {
    slug: 'network-security-scanner',
    title: 'Network Security Scanner',
    subtitle: 'Nmap Service Discovery & Insecure Port Vulnerability Analyzer',
    category: 'Network Security',
    year: '2026',
    role: 'Security Tooling Developer',
    scope: 'Python Nmap Scanner · Vulnerability Rules DB · Interactive Demo',
    timeline: 'Academic / Personal Build (2026)',
    summary:
      'A Python vulnerability scanner powered by Nmap service version detection (`-sV`) that audits core network ports, flags exposed insecure protocols like Telnet and FTP against a JSON rules database, and logs scan history.',
    tags: ['Python', 'Nmap', 'Network Security', 'JSON'],
    metrics: [
      { value: '7 Ports', label: 'Core service audit profile' },
      { value: '-sV Audit', label: 'Version detection & JSON rules' },
    ],
    coverImage: '/projects/network-security-scanner/cover.png',
    coverAlt: 'Network Security Scanner dashboard preview',
    githubUrl: 'https://github.com/ofentsebatlat',
    liveUrl: '/demos/network-security-scanner/index.html',
    caseStudy: {
      overview:
        'Unmonitored open ports and legacy unencrypted services remain among the easiest attack surfaces in local networks. This project combines `python-nmap` scanning with a decoupled JSON vulnerability knowledge base and persistent logging.',
      problem:
        'Raw Nmap output requires manual interpretation to distinguish routine open ports from high-risk exposures like unencrypted Telnet (port 23) or FTP (port 21).',
      challenge:
        'Design a clean, extensible Python scanner that automates service fingerprinting across critical ports, maps findings to clear remediation advice, and stores historical scan logs.',
      steps: [
        {
          stepNumber: '01',
          heading: 'Targeted Port & Service Fingerprinting',
          context:
            'Broad unfocused scans generate noisy output and slow down routine checks.',
          solution:
            'Configured `nmap.PortScanner()` with `-sV` targeting high-impact service ports (`21, 22, 23, 25, 80, 443, 3389`) to identify active services and versions quickly.',
        },
        {
          stepNumber: '02',
          heading: 'Decoupled JSON Vulnerability Database',
          context:
            'Embedding security advisories inside Python conditionals makes updating remediation guidance tedious.',
          solution:
            'Externalized known insecure port rules and remediation guidance into `vulnerabilities.json`, matching discovered open ports dynamically during each scan.',
        },
        {
          stepNumber: '03',
          heading: 'Audit Trail Logging & Interactive UI',
          context:
            'Security reviews require comparing posture over time.',
          solution:
            'Appended timestamped JSON scan summaries to `scan_history.log` and built a browser-based interactive demo to visualize detected hosts and risks.',
        },
      ],
      techStack: ['Python', 'python-nmap', 'Nmap', 'JSON', 'HTML5', 'CSS3', 'JavaScript'],
      outcome:
        'Produced a modular network discovery and insecure-service auditing tool with repeatable JSON history logs and an accessible browser demo. [TODO: Add real lab test results or target environment metrics if applicable.]',
      takeaway:
        'Separating detection rules (`vulnerabilities.json`) from scanning logic keeps security utilities maintainable and transparent.',
    },
  },
  {
    slug: 'data-visualisation',
    title: 'Universal Data Visualisation',
    subtitle: 'Instant Client-Side CSV Explorer & Multi-Chart Generator',
    category: 'Data Visualization',
    year: '2026',
    role: 'Front-End Developer',
    scope: 'CSV Parsing · Dynamic Axis Mapping · Interactive Plotly Charts',
    timeline: 'ICT Data Analysis Project (2026)',
    summary:
      'A browser-based data visualization dashboard that lets users drop any CSV dataset, map X/Y columns dynamically, and instantly render interactive Bar, Pie, Scatter, and Box & Whisker charts with zero backend upload.',
    tags: ['JavaScript', 'Plotly.js', 'PapaParse', 'Data Viz'],
    metrics: [
      { value: '4 Charts', label: 'Bar, Pie, Scatter & Box plots' },
      { value: '100%', label: 'Client-side browser parsing' },
    ],
    coverImage: '/projects/data-visualisation/cover.png',
    coverAlt: 'Universal Data Visualisation dashboard preview',
    githubUrl: 'https://github.com/ofentsebatlat',
    liveUrl: '/demos/data-visualisation/index.html',
    caseStudy: {
      overview:
        'Quickly inspecting unfamiliar CSV datasets often requires spinning up notebooks or uploading files to third-party spreadsheet tools. Universal Data Visualisation turns any browser into an immediate visual exploration workspace.',
      problem:
        'Students and analysts frequently need a fast sanity check across multiple chart types for a CSV file without writing boilerplate plotting scripts every time.',
      challenge:
        'Build a zero-setup web interface that reliably parses arbitrary CSV files client-side, validates numeric value columns, and updates four synchronized interactive charts cleanly.',
      steps: [
        {
          stepNumber: '01',
          heading: 'Drag-and-Drop CSV Ingestion',
          context:
            'Users need frictionless file loading without exposing raw data to an external server.',
          solution:
            'Integrated PapaParse 5.4.1 to parse uploaded `.csv` files directly in browser memory and populate column selectors automatically.',
        },
        {
          stepNumber: '02',
          heading: 'Dynamic X/Y Axis Controls',
          context:
            'Every dataset has different categorical labels and numeric measures.',
          solution:
            'Created a clean mapping bar letting users reassign X-axis labels and numeric Y-axis columns on the fly and re-render all views with one click.',
        },
        {
          stepNumber: '03',
          heading: 'Synchronized Multi-Chart Grid',
          context:
            'A single chart rarely reveals distribution, proportions, and outliers simultaneously.',
          solution:
            'Wired Plotly.js 2.27.0 into a responsive 2-column grid rendering Bar Graph, Pie Chart, Scatter Plot, and Box & Whisker Plot with interactive hover tooltips and zoom.',
        },
      ],
      techStack: ['JavaScript', 'Plotly.js', 'PapaParse', 'HTML5', 'CSS3'],
      outcome:
        'Built a fast, privacy-friendly universal CSV charting tool running completely in the browser with live interactive demo access. [TODO: Add real user feedback or dataset benchmark notes if available.]',
      takeaway:
        'Designing forgiving column-mapping controls and immediate visual feedback turns raw tabular files into insights in seconds.',
    },
  },
  {
    slug: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    subtitle: 'React Networking Hardware Storefront, Cart & Admin Inventory UI',
    category: 'Web Development',
    year: '2026',
    role: 'Full-Stack Developer',
    scope: 'React Storefront · Role-Based Views · Express JSON API',
    timeline: 'Web Development Project (2026)',
    summary:
      'A full-stack e-commerce web application built with React Hooks and an Express.js backend, featuring a networking hardware product catalog, shopping cart management, login flow, and admin inventory dashboard.',
    tags: ['React', 'Node.js', 'Express', 'Full Stack'],
    metrics: [
      { value: '4 Views', label: 'Shop, Cart, Login & Admin UI' },
      { value: 'REST API', label: 'Express.js JSON product backend' },
    ],
    coverImage: '/projects/ecommerce-platform/cover.png',
    coverAlt: 'E-Commerce Platform storefront preview',
    githubUrl: 'https://github.com/ofentsebatlat',
    liveUrl: '/demos/ecommerce-platform/index.html',
    caseStudy: {
      overview:
        'Built to practice end-to-end storefront architecture, this application connects a modular React frontend to a Node.js/Express JSON API for browsing networking equipment, managing a cart, and administering product stock.',
      problem:
        'Small technical hardware vendors need clear separation between customer shopping flows and internal inventory management without bloated checkout friction.',
      challenge:
        'Structure clean React state management across storefront browsing, cart updates, authentication gating, and an admin stock table while keeping the interface responsive.',
      steps: [
        {
          stepNumber: '01',
          heading: 'Responsive Hardware Catalog & Cart State',
          context:
            'Shoppers need instant feedback when browsing items and adding products to their basket.',
          solution:
            'Built a responsive CSS Grid product catalog using React `useState` hooks with live cart count badges and streamlined add-to-cart interactions.',
        },
        {
          stepNumber: '02',
          heading: 'Role-Gated Admin Inventory Dashboard',
          context:
            'Inventory controls should remain hidden from unauthenticated shoppers.',
          solution:
            'Added a login view that unlocks an Admin navigation route displaying a structured product price and stock management table.',
        },
        {
          stepNumber: '03',
          heading: 'Express.js Product API & Live Demo',
          context:
            'Decoupling product data prepares the frontend for database persistence.',
          solution:
            'Implemented a Node.js/Express JSON API server alongside a self-contained browser demo so visitors can test every view immediately.',
        },
      ],
      techStack: ['React', 'JavaScript', 'Node.js', 'Express.js', 'HTML5', 'CSS3'],
      outcome:
        'Delivered a working multi-view e-commerce storefront and Express backend prototype with an accessible interactive demo. [TODO: Confirm whether database/payment integrations exist in a separate deployment to link here.]',
      takeaway:
        'Keeping view states modular and API contracts simple makes scaling from prototype to production database straightforward.',
    },
  },
];

/**
 * Live Websites & Recent GitHub Builds — macOS Browser Window Showcase
 * Mirrors the "Website Works" section of gobisiva21.framer.website.
 */
export const websiteWorks: WebsiteWork[] = [
  {
    id: 'task-management-app',
    title: 'Task Management App',
    type: 'Interactive Kanban Demo',
    displayUrl: 'demos/task-management-app',
    liveUrl: '/demos/task-management-app/index.html',
    image: '/projects/task-management-app/cover.png',
    imageAlt: 'Task Management App Kanban board preview',
    summary:
      'Responsive React Kanban board with HTML5 drag-and-drop columns (To Do, In Progress, Done), priority badges, and LocalStorage persistence.',
    tags: ['React', 'Drag & Drop', 'LocalStorage'],
  },
  {
    id: 'portfolio-v1',
    title: 'Portfolio Website (v1)',
    type: 'Live Netlify Site',
    displayUrl: 'ofentsebatlang.netlify.app',
    liveUrl: 'https://ofentsebatlang.netlify.app',
    image: '/projects/portfolio-website/cover.png',
    imageAlt: 'Previous Ofentse Batlang portfolio website preview',
    summary:
      'Previous live personal portfolio deployed on Netlify showcasing early web development and networking projects.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'wealthiq-financial-platform',
    title: 'WealthIQ Financial Platform',
    type: 'AI FinTech Platform',
    displayUrl: 'github.com/ofentsebatlat/wealthiq-financial-platform',
    liveUrl: 'https://github.com/ofentsebatlat/wealthiq-financial-platform',
    image: null, // [TODO] Drop screenshot into /public/projects/wealthiq/cover.png
    imageAlt: 'WealthIQ Financial Platform placeholder preview',
    summary:
      'AI-powered financial intelligence platform combining a Django backend with a React + Vite smart banking browser extension.',
    tags: ['TypeScript', 'Django', 'React Vite'],
  },
  {
    id: 'cuttime-booking-buddy',
    title: 'CutTime Booking Buddy',
    type: 'Appointment Platform',
    displayUrl: 'github.com/ofentsebatlat/cuttime-booking-buddy',
    liveUrl: 'https://github.com/ofentsebatlat/cuttime-booking-buddy',
    image: null, // [TODO] Drop screenshot into /public/projects/cuttime/cover.png
    imageAlt: 'CutTime Booking Buddy placeholder preview',
    summary:
      'Modern customer appointment booking web application built in TypeScript for barber and salon businesses.',
    tags: ['TypeScript', 'React', 'Booking UX'],
  },
  {
    id: 'nextjs-banking-app',
    title: 'Next.js Banking App',
    type: 'Digital Banking UI',
    displayUrl: 'github.com/ofentsebatlat/nextjs-banking-app',
    liveUrl: 'https://github.com/ofentsebatlat/nextjs-banking-app',
    image: null, // [TODO] Drop screenshot into /public/projects/nextjs-banking/cover.png
    imageAlt: 'Next.js Banking App placeholder preview',
    summary:
      'Modern digital banking platform with financial transaction tracking and responsive dashboards built in Next.js and TypeScript.',
    tags: ['Next.js', 'TypeScript', 'Dashboard'],
  },
  {
    id: 'takealot-clone',
    title: 'Takealot Clone',
    type: 'E-Commerce Frontend',
    displayUrl: 'github.com/ofentsebatlat/takealot-clone',
    liveUrl: 'https://github.com/ofentsebatlat/takealot-clone',
    image: null, // [TODO] Drop screenshot into /public/projects/takealot-clone/cover.png
    imageAlt: 'Takealot Clone placeholder preview',
    summary:
      'South African e-commerce storefront clone built with Next.js, React, and Tailwind CSS.',
    tags: ['Next.js', 'React', 'Tailwind CSS'],
  },
  {
    id: 'student-wellness-app',
    title: 'Student Wellness App',
    type: 'Academic Web App',
    displayUrl: 'github.com/ofentsebatlat/student-wellness',
    liveUrl: 'https://github.com/ofentsebatlat/student-wellness',
    image: null, // [TODO] Drop screenshot into /public/projects/student-wellness/cover.png
    imageAlt: 'Student Wellness App placeholder preview',
    summary:
      'Student-focused wellness application listed on my CV, built to support student wellbeing and resource access.',
    tags: ['HTML', 'CSS', 'Responsive Design'],
  },
  {
    id: 'spunav-campus',
    title: 'SPU Nav & Campus Portal',
    type: 'University Web App',
    displayUrl: 'github.com/ofentsebatlat/spunav-campus-navigation',
    liveUrl: 'https://github.com/ofentsebatlat/spunav-campus-navigation',
    image: null, // [TODO] Drop screenshot into /public/projects/spunav/cover.png
    imageAlt: 'SPU Nav Campus Navigation placeholder preview',
    summary:
      'Interactive Sol Plaatje University campus navigation directory paired with a student/staff venue booking portal.',
    tags: ['HTML', 'CSS', 'Campus Utility'],
  },
];

/**
 * About Section & Verified Education / Credentials / Journey
 * Strictly aligned with Ofentse_Batlang_CV.docx and updated Advanced Diploma in ICT status (Expected 2027).
 */
export const aboutContent = {
  headingPrefix: 'about',
  headingParen: '(Ofentse)',
  headingSuffix: 'me',
  summary:
    'I am a dedicated Advanced Diploma in ICT student at Sol Plaatje University (expected graduation 2027). Strong team player with proven problem-solving abilities developed through academic projects — adaptable, quick learner, and committed to contributing positively to team goals while developing professional skills.',
  subtitle: 'Education & Certification',
  softSkills: [
    'Problem-solving & analytical thinking',
    'Team collaboration & communication',
    'Self-motivated learner',
    'Attention to detail',
  ],
};

export const journeyItems: JourneyItem[] = [
  {
    id: 'spu-advanced-diploma',
    organization: 'Sol Plaatje University',
    location: 'South Africa',
    role: 'Advanced Diploma in Information & Communication Technology',
    period: 'Expected Graduation: 2027',
    type: 'Education',
    summary:
      'Currently pursuing an Advanced Diploma in ICT, building on my foundational ICT diploma with deeper focus on software engineering, application development, data analysis, and systems design.',
    highlights: [
      'Advanced Diploma in ICT',
      'Expected Graduation: 2027',
      'Software Engineering',
      'Web & Mobile Development',
    ],
  },
  {
    id: 'spu-diploma',
    organization: 'Sol Plaatje University',
    location: 'South Africa',
    role: 'Diploma in Information & Communication Technology',
    period: 'Completed',
    type: 'Education',
    summary:
      'Completed foundational ICT diploma studies and academic projects including an E-Commerce Product Page, Student Wellness App, Portfolio Website, and Barbershop Booking Platform.',
    highlights: [
      'Web Development',
      'Programming (Java, Python)',
      'Data Analysis & Visualization',
      'Database Management Systems',
      'Project Management',
    ],
  },
  {
    id: 'fnb-app-academy',
    organization: 'FNB App Academy',
    location: 'South Africa',
    role: 'Certificate in Full-Stack Development',
    period: 'July 2025',
    type: 'Certification',
    summary:
      'Completed full-stack development certification covering applications development foundations, ICT fundamentals, web & mobile development, communications networks, information systems, HCI, big data, and server management.',
    highlights: [
      'Applications Development Foundations',
      'Web & Mobile Applications Development',
      'Communications Networks Foundations',
      'Software Engineering',
      'Human Computer Interaction',
      'Big Data & Data Visualization',
      'Operating Systems & Server Management',
    ],
  },
];

/**
 * Categorized Skills & Tools Matrix — Directly from Ofentse_Batlang_CV.docx
 * Rendered with the reference site's signature black pills & circular monogram badges.
 */
export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: [
      { code: 'Py', name: 'Python' },
      { code: 'Ja', name: 'Java' },
      { code: 'JS', name: 'JavaScript' },
      { code: 'H5', name: 'HTML' },
      { code: 'C3', name: 'CSS' },
      { code: 'Dj', name: 'Django' },
      { code: 'Re', name: 'React' },
      { code: 'VB', name: 'Visual Basic' },
      { code: 'An', name: 'Android' },
    ],
  },
  {
    category: 'Web Technologies',
    items: [
      { code: 'H5', name: 'HTML / CSS' },
      { code: 'RD', name: 'Responsive Design' },
      { code: 'Re', name: 'React' },
      { code: 'Dj', name: 'Django' },
    ],
  },
  {
    category: 'Databases',
    items: [
      { code: 'MS', name: 'MySQL' },
      { code: 'SQ', name: 'SQL Queries' },
    ],
  },
  {
    category: 'Tools & Software',
    items: [
      { code: 'VS', name: 'Visual Studio Code' },
      { code: 'NB', name: 'NetBeans' },
      { code: 'AS', name: 'Android Studio' },
      { code: 'CP', name: 'Cisco Packet Tracer' },
    ],
  },
];

export function getProjectBySlug(slug: string): SelectedProject | undefined {
  return selectedWorks.find((project) => project.slug === slug);
}
