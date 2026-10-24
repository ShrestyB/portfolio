// All text on the site lives in this file. Edit here; the components only lay it out.
// House rules: no em dashes, no phone number, no internal product or client names.

export type Role = {
  title: string;
  company: string;
  location: string;
  dates: string;
  points: string[];
};

export type CaseStudy = {
  title: string;
  language: string;
  summary: string;
  patterns: string[];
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
  role: "Software Development Engineer II · Backend",
  tagline:
    "I build Node.js and TypeScript microservices and REST APIs on PostgreSQL and AWS, from design to production.",
  resumeUrl: "/resume.pdf",

  links: {
    email: "shresty73@gmail.com",
    github: "https://github.com/ShrestyB",
    githubLabel: "github.com/ShrestyB",
    linkedin: "https://linkedin.com/in/shresty-bohra",
    linkedinLabel: "linkedin.com/in/shresty-bohra",
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ],

  about: [
    "I am a backend-focused Software Development Engineer II with nearly 2 years of experience building Node.js and TypeScript microservices and REST APIs on PostgreSQL and AWS.",
    "I founded 3 production microservices from their first commit, and I own modules on an internal platform end to end: schema, APIs, BFF orchestration, API gateway routes and the Angular UI.",
    "I have also shipped speech-to-text transcription and LLM summarisation into a production field-operations platform.",
    "Alongside work, I write low-level design case studies in Java and check each one with a change test: add a feature, then count which existing classes had to change.",
  ],

  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Java", "Python", "SQL"] },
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
      title: "Software Development Engineer II, Backend Platform",
      company: "Educational Initiatives",
      location: "Ahmedabad, India",
      dates: "09/2026 – Present",
      points: [
        "De-duplicated production user identities (110+ people holding 250+ separate logins), consolidating each onto one surviving account and remapping their content, orders, leads and school associations.",
      ],
    },
    {
      title: "Software Development Engineer",
      company: "Educational Initiatives",
      location: "Ahmedabad, India",
      dates: "09/2025 – 09/2026",
      points: [
        "Owned a field-operations module from first commit to production: visit lifecycle APIs, GPS-verified check-in and check-out, and notes, photos and attachments on S3 behind a single atomic media API, through to the Angular UI and an installable progressive web app.",
        "Integrated speech-to-text transcription and LLM summarisation so meeting minutes are drafted from captured voice notes, after a build-versus-buy cost comparison of audio-to-text vendors.",
        "Owned a sales and client-relationship module end to end (PostgreSQL schema, Node.js and TypeScript APIs, BFF orchestration, API gateway routes and Angular UI) through pilot, UAT and 4 production releases.",
        "Built a document upload, approval and contract workflow across 4 microservices, with S3-backed file versioning and an audit trail that attaches new evidence rather than replacing the original.",
        "Migrated a live production service of roughly 92,000 lines onto a clean-architecture layout across domain, application, infrastructure and presentation layers.",
      ],
    },
    {
      title: "Software Development Engineer Intern",
      company: "Educational Initiatives",
      location: "Ahmedabad, India",
      dates: "01/2025 – 09/2025",
      points: [
        "Founded 3 production microservices from their first commit, 2 now core platform infrastructure: client and organisation master data, a BFF layer resolving one interface call across client, user, order and payment services, and payments.",
        "Designed PostgreSQL trigram and phonetic fuzzy search tolerant of abbreviations, typos and partial names, surfaced as live duplicate detection when a client is created.",
        "Built an Excel bulk-upload pipeline over S3 with a scheduler and validation stage, and a bi-directional CRM integration using SHA256 authentication and idempotent upserts.",
        "Replaced student-by-student manual activation across 300 schools with bulk activation: confirm once, a scheduled job processes batches, and failures are emailed back rather than silently dropped.",
      ],
    },
    {
      title: "Data Science Intern",
      company: "LTIMindtree",
      location: "Mumbai, India",
      dates: "05/2024 – 07/2024",
      points: [
        "Built a recommender system (wide-and-deep networks, matrix factorisation and collaborative filtering) and a chatbot on Gemini.",
      ],
    },
  ] satisfies Role[],

  caseStudiesIntro:
    "Low-level design exercises in Java. Each one ends with a change test: add a new feature and record which existing classes had to be edited.",
  caseStudiesRepo: "https://github.com/ShrestyB/lld-case-studies",

  caseStudies: [
    {
      title: "Vending machine",
      language: "Java",
      summary: "Machine behaviour modelled with the State pattern, with payment kept behind an interface.",
      patterns: ["State pattern", "Payment interface"],
      changeTest: "Adding card payments edited 0 existing classes.",
      link: "https://github.com/ShrestyB/lld-case-studies/tree/main/vending-machine",
    },
    {
      title: "Parking lot",
      language: "Java",
      summary: "Pricing and spot allocation are each a Strategy, so either can be swapped without touching the lot.",
      patterns: ["Strategy: pricing", "Strategy: spot allocation"],
      changeTest: "Adding EV charging spots edited 3 data classes and 0 logic classes.",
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
      description: "A job search app for finding, applying to and saving jobs, with a profile and résumé upload.",
      tech: ["Python"],
      link: "https://github.com/ShrestyB/Jobify",
    },
  ] satisfies EarlierProject[],

  achievements: [
    { text: "All India Rank 46, NCAT 2022" },
    { text: "Selected for Amazon ML Summer School 2024" },
    {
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

  contactIntro: "I am open to new backend engineering roles. Email is the quickest way to reach me, and I am also on LinkedIn and GitHub.",

  footer: "© 2026 Shresty Bohra",
};
