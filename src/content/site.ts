// All text on the site lives in this file. Edit here; the components only lay it out.
// House rules: no em dashes, no phone number, no internal product or client names.

export type Role = {
  title: string;
  company: string;
  location: string;
  dates: string;
  points: string[];
  tech: string[];
  current?: boolean;
};

export type CaseStudy = {
  title: string;
  language: string;
  problem: string;
  ownership: string;
  design: string;
  tradeoff: string;
  changeAction: string;
  changeTest: string;
  link: string;
};

export type EarlierProject = {
  title: string;
  description: string;
  tech: string[];
  link: string;
};

export const site = {
  name: "Shresty Bohra",
  role: "Software Development Engineer II",
  roleShort: "SDE II",
  tagline:
    "Software engineer building products and platforms end to end with Node.js, TypeScript, PostgreSQL, Angular and AWS.",
  resumeUrl: "/resume.pdf",
  location: "India",

  // Hero: what she does and why it matters first, the stack second.
  headline: "I build products and platforms end to end: the database, the APIs and the interface people use.",
  heroLine:
    "At Educational Initiatives I own modules from first commit to production: PostgreSQL data models, Node.js and TypeScript APIs, and Angular interfaces, on AWS.",
  // Proof points under the headline. Each one is a verified fact from her work record.
  proof: [
    "Platform used by 200–300 operations staff",
    "Shipped a field-operations module end to end: visit APIs, GPS-verified check-ins, S3 media",
    "Its voice notes turn into meeting minutes through speech-to-text and LLM summaries",
  ],

  // The API console in the hero: a client-side demo, labelled as illustrative. Each endpoint is a tab.
  endpoints: [
    {
      path: "/me",
      body: `{
  "role": "SDE II",
  "focus": ["APIs and services",
            "data modelling",
            "web interfaces"],
  "experience": {
    "full_time": "Sep 2025 to now",
    "internship": "Jan to Sep 2025"
  },
  "status": "open to opportunities"
}`,
    },
    {
      path: "/stack",
      body: `{
  "languages": ["TypeScript", "Java"],
  "backend": ["Node.js", "Express"],
  "frontend": ["Angular", "RxJS"],
  "data": ["PostgreSQL"],
  "cloud": ["AWS S3", "AWS SES"]
}`,
    },
    {
      path: "/now",
      body: `{
  "building": "Mindspark 4.0",
  "open_to": "opportunities"
}`,
    },
  ],

  // Result -> what changed -> why it mattered. Facts from her resume and work record; nothing estimated.
  // `featured` metrics are outcomes and get more visual weight than the ownership counts.
  stats: [
    {
      value: 250,
      suffix: "+",
      label: "duplicate staff logins merged",
      context: "An access audit found 110+ people with several logins each. Every person now has one account, with their data remapped and the audit trail kept.",
      featured: true,
    },
    {
      value: 300,
      suffix: "",
      label: "schools switched to bulk activation",
      context: "Operations confirm once instead of activating students one by one; a scheduled job does the rest and emails back any failures.",
      featured: true,
    },
    {
      value: 4,
      suffix: " of 6",
      label: "platform modules owned end to end",
      context: "Field operations, sales and client relationships, reporting and academic planning: schema, APIs, gateway routes and UI.",
      featured: false,
    },
    {
      value: 3,
      suffix: "",
      label: "production microservices built from scratch",
      context: "Built during my internship; 2 are now core platform infrastructure.",
      featured: false,
    },
  ],

  links: {
    email: "shresty73@gmail.com",
    github: "https://github.com/ShrestyB",
    githubLabel: "github.com/ShrestyB",
    linkedin: "https://linkedin.com/in/shresty-bohra",
    linkedinLabel: "linkedin.com/in/shresty-bohra",
  },

  // One full-screen scene each, in this order. `id` is also the #link for that scene.
  scenes: [
    { id: "top", label: "Hello" },
    { id: "impact", label: "Impact" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "background", label: "Background" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ],

  // Shown under the employer when several roles are grouped.
  progression: { "Educational Initiatives": "Intern to SDE II in 21 months" } as Record<string, string>,


  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Java", "C++", "Python", "SQL"] },
    {
      group: "Backend",
      items: ["Node.js", "Express", "Hono", "REST APIs", "Microservices", "BFF", "API gateway routing"],
    },
    { group: "Databases", items: ["PostgreSQL"] },
    { group: "Frontend", items: ["Angular", "RxJS", "PWAs"] },
    { group: "Cloud", items: ["AWS (S3, SES)"] },
    { group: "AI", items: ["LLM summarisation", "Speech-to-text"] },
    { group: "Practices", items: ["CI/CD", "Git", "Agile"] },
  ],

  experience: [
    {
      title: "Software Development Engineer II",
      company: "Educational Initiatives",
      location: "Ahmedabad, India",
      dates: "Sep 2026 – Present",
      points: [
        "Building the teacher interface of Mindspark 4.0, the company’s flagship adaptive-learning product, end to end; currently developing its backend APIs.",
        "De-duplicated production user identities (110+ people holding 250+ separate logins), consolidating each onto one surviving account and remapping their content, orders, leads and school associations.",
      ],
      tech: ["PostgreSQL", "Data migration"],
      current: true,
    },
    {
      title: "Software Development Engineer",
      company: "Educational Initiatives",
      location: "Ahmedabad, India",
      dates: "Sep 2025 – Sep 2026",
      points: [
        "Owned a field-operations module from first commit to production: visit lifecycle APIs, GPS-verified check-in and check-out, and notes, photos and attachments on S3 behind a single atomic media API, through to the Angular UI and an installable progressive web app.",
        "Integrated speech-to-text transcription and LLM summarisation so meeting minutes are drafted from captured voice notes, after a build-versus-buy cost comparison of audio-to-text vendors.",
        "Owned a sales and client-relationship module end to end (PostgreSQL schema, Node.js and TypeScript APIs, BFF orchestration, API gateway routes and Angular UI) through pilot, UAT and 4 production releases.",
        "Built a document upload, approval and contract workflow across 4 microservices, with S3-backed file versioning and an audit trail that attaches new evidence rather than replacing the original.",
        "Migrated a live production service of roughly 92,000 lines onto a clean-architecture layout across domain, application, infrastructure and presentation layers.",
      ],
      tech: ["Node.js", "TypeScript", "PostgreSQL", "Angular", "AWS S3", "PWA", "LLM"],
    },
    {
      title: "Software Development Engineer Intern",
      company: "Educational Initiatives",
      location: "Ahmedabad, India",
      dates: "Jan 2025 – Sep 2025",
      points: [
        "Built 3 production microservices from their first commit, 2 now core platform infrastructure: client and organisation master data, a BFF layer resolving one interface call across client, user, order and payment services, and payments.",
        "Designed PostgreSQL trigram and phonetic fuzzy search tolerant of abbreviations, typos and partial names, surfaced as live duplicate detection when a client is created.",
        "Built an Excel bulk-upload pipeline over S3 with a scheduler and validation stage, and a bi-directional CRM integration using SHA256 authentication and idempotent upserts.",
        "Replaced student-by-student manual activation across 300 schools with bulk activation: confirm once, a scheduled job processes batches, and failures are emailed back rather than silently dropped.",
      ],
      tech: ["Node.js", "TypeScript", "PostgreSQL", "AWS S3", "Microservices", "BFF"],
    },
    {
      title: "Data Science Intern",
      company: "LTIMindtree",
      location: "Mumbai, India",
      dates: "May 2024 – Jul 2024",
      points: [
        "Built a recommender system (wide-and-deep networks, matrix factorisation and collaborative filtering) and a chatbot on Gemini.",
      ],
      tech: ["Python", "Recommender systems", "Gemini"],
    },
  ] satisfies Role[],

  caseStudiesIntro:
    "Low-level design exercises in Java. Each one ends with a change test: add a new feature and record which existing classes had to be edited.",
  caseStudiesRepo: "https://github.com/ShrestyB/lld-case-studies",

  // Problem -> ownership -> technical depth -> outcome. Source: each folder's README in lld-case-studies.
  caseStudies: [
    {
      title: "Vending machine",
      language: "Java",
      problem:
        "Behaviour depends on whether money is in, customers and operators have different rights, and money can arrive in more than one way. Done naively, every method becomes an if-chain over the current mode.",
      ownership: "Requirements, class design and implementation, in plain Java with no framework.",
      design:
        "State pattern for idle and has-money; payment behind an injected interface; separate customer and operator interfaces, so misuse fails to compile. Singleton considered and rejected to keep the machine testable.",
      tradeoff: "Money is held as integer paise: no floating-point error, at the cost of converting at the edges.",
      changeAction: "add card payments",
      changeTest: "Adding card payments edited 0 existing classes.",
      link: "https://github.com/ShrestyB/lld-case-studies/tree/main/vending-machine",
    },
    {
      title: "Parking lot",
      language: "Java",
      problem:
        "Prices change a few times a year and management may want a different spot rule. Neither change should mean editing the lot itself.",
      ownership: "Design and code are mine, from requirements to the change test.",
      design:
        "Pricing and spot allocation are injected strategies; payment is a parameter of exit, not a field. Nothing is released until payment succeeds. State pattern and a spot factory deliberately not used.",
      tradeoff: "Exact size match: a bike never takes a large spot, which keeps chargers free for EVs.",
      changeAction: "add EV charging spots",
      changeTest: "Adding EV charging spots edited 3 data classes and 0 logic classes (predicted 3 before coding).",
      link: "https://github.com/ShrestyB/lld-case-studies/tree/main/parking-lot",
    },
  ] satisfies CaseStudy[],

  // College projects. Descriptions follow the earlier portfolio, kept to one neutral line each.
  earlierProjects: [
    {
      title: "Police Station Dashboard",
      description: "A dashboard of citizen feedback received by police stations, with sentiment analysis.",
      tech: ["React", "Flask", "Python"],
      link: "https://github.com/ShrestyB/Police-Station-Dashboard",
    },
    {
      title: "Event Hub",
      description: "A full-stack event management platform with user authentication and registration.",
      tech: ["JavaScript"],
      link: "https://github.com/ShrestyB/Event-Hub",
    },
    {
      title: "Notify",
      description: "A web note-taking app with a custom rich text editor for creating and organising notes.",
      tech: ["JavaScript"],
      link: "https://github.com/ShrestyB/notes",
    },
    {
      title: "Job Finder",
      description: "A job search app for finding, applying to and saving jobs, with a profile and resume upload.",
      tech: ["Python"],
      link: "https://github.com/ShrestyB/Jobify",
    },
  ] satisfies EarlierProject[],

  achievements: [
    { label: "Rank", text: "All India Rank 46, NCAT 2022" },
    { label: "Selected", text: "Selected for Amazon ML Summer School 2024" },
    {
      label: "Published",
      text: "IEEE Xplore 2024: \"Advancements in Modern Steganography Techniques for Enhanced Data Security\"",
      link: "https://ieeexplore.ieee.org/abstract/document/10498587",
    },
  ],

  education: {
    degree: "B.Tech., Computer Science & Engineering",
    school: "Pandit Deendayal Energy University, Gandhinagar",
    dates: "2021 – 2025",
    grade: "CGPA 9.49/10",
  },

  contactIntro: "I am open to new opportunities in software engineering. Email is the quickest way to reach me, and I am also on LinkedIn and GitHub.",

  footer: "© 2026 Shresty Bohra",
};
