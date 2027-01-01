export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://professorauggie.com";

export const CONTACT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzseeH7s2aH-M-KKBV1nnVddqG8jJnnDSXctjWq5gjYmNN24cnEqBde9-4-DaN_N8NV0g/exec";

export const CODOLIO_GITHUB_API =
  "https://api.codolio.com/github/profile?userKey=ProfessorAuggie";

export interface SkillCategory {
  id: string;
  label: string;
  code: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  kind: "internship" | "leadership";
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  subRoles?: {
    title: string;
    period: string;
    bullets: string[];
  }[];
  tags: string[];
  hasClubModal?: boolean;
}

export interface ProjectItem {
  id: string;
  caseId: string;
  title: string;
  shortTitle: string;
  category: string;
  bullets: string[];
  tech: string[];
  demoUrl?: string;
  sourceUrl?: string;
  image?: string;
  logo?: string;
  problem: string;
  solution: string;
  challenges: string;
  outcome: string;
  keyFeatures: string[];
}

export interface CodingProfile {
  name: string;
  handle: string;
  url: string;
  featured?: boolean;
  note?: string;
}

export interface ClubOfficer {
  name: string;
  role: string;
}

export const HERO = {
  name: "Vaibhav Kushwaha",
  shortName: "Vaibhav",
  monogram: "VK",
  handle: "ProfessorAuggie",
  headline: "Hi, I’m Vaibhav. I turn caffeine into unexpected features.",
  intro:
    "A CSE Grad who survived 2179+ Data Structures & Algorithms problems, and all I got was this lousy impostor syndrome. Fluent in Java, C++, and frantic 3 AM StackOverflow searches.",
  status: "Open for 2026 Opportunities",
  rotatingRoles: [
    "Java Developer | Spring Boot Expert",
    "DSA Problem Solver (2179+)",
    "System Design Architect",
    "Technical Content Writer",
    "Community Builder (4000+ members)",
    "Competitive Programmer",
    "Distributed Systems Enthusiast",
    "Building code that scales and lasts",
  ],
  rotatingTaglines: [
    "<sudo make me a sandwich />",
    "<git blame someone_else />",
    "<undefined is not a function />",
    "<it works on my machine />",
    "<404: sleep not found />",
    "<rm -rf node_modules && pray />",
    "<have you tried turning it off? />",
    "<console.log('why???') />",
  ],
  highlights: [
    { value: "2,179+", label: "DSA Problems Solved" },
    { value: "4,000+", label: "Community Members" },
    { value: "50+", label: "Technical Articles" },
  ],
};

export const ABOUT = {
  title: "Origin File",
  subtitle: "Field dossier — unedited story from Chandigarh University to systems engineering.",
  paragraphs: [
    "Hi! I am Vaibhav Kushwaha. I speak code and my blood group is C++. I fell in love with computers when I first pressed a key on the keyboard in 2008. Since then, I have been on a mission to turn caffeine into software. I have worked on multiple Computer Science projects and applications involving C++, C# and Java. I am deeply interested in Artificial Intelligence, Quantum Computing, and one day building my own version of JARVIS—hopefully with fewer bugs than Tony Stark had.",
    "I had completed my college and now want to apply my knowledge to real-world projects and innovations. I have a dream where one day disabled or illiterate people in my neighborhood will be able to use computers using only their voice and simple random commands. Why my neighborhood first? Because changing the world sounds great, but every big revolution starts with fixing a small problem close to home.",
    "I am looking forward to exploring the world of Computer Science and creating miracles through technology. Whether it's AI, Quantum Computing, scalable systems, or futuristic assistants, I love solving problems that make people say, \"Wait, that's actually possible?\"",
    "I know many people share an interest in Artificial Intelligence and emerging technologies, and I can’t wait to collaborate, learn, build, and occasionally argue about tabs versus spaces.",
    "Thank you for giving your precious time to read this. Have a nice day!",
  ],
  idCard: {
    fullName: "Vaibhav Kushwaha",
    clearance: "CSE GRAD · 2026",
    callsign: "ProfessorAuggie",
    base: "Mohali, Punjab, India",
    specialization: "Java / Spring Boot / DSA",
    email: "professorauggie@gmail.com",
    firstKeypress: "2008",
  },
  education: [
    {
      degree: "B.E. Computer Science & Engineering",
      school: "Chandigarh University, Mohali",
      period: "Aug 2022 — June 2026",
    },
    {
      degree: "High School (CISCE)",
      school: "B.P.S. Public School, Etah",
      period: "Apr 2017 — Jul 2020",
      details: [
        "Class XII: Apr 2019 — Jul 2020",
        "Class X: Apr 2017 — May 2018",
      ],
    },
  ],
  credentials: [
    {
      title: "Letter of Recommendation",
      issuer: "C Square Club Director",
      date: "Jun 2026",
    },
    {
      title: "Appreciation Letter: Squid Game Coding Geeks Hack",
      issuer: "Chandigarh University",
      date: "Oct 2025",
    },
    {
      title: "Event Organizing Appreciation Certificate",
      issuer: "C Square Club",
      date: "Mar 2025",
    },
    {
      title: "CUNIFz Tech Conference Organizer Appreciation",
      issuer: "Agnirva Space Community",
      date: "Feb 2025",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    code: "MOD-01",
    items: ["Java", "C++", "C#", "Python", "JavaScript", "TypeScript", "SQL", "Solidity"],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    code: "MOD-02",
    items: ["Spring Boot", "Spring Data JPA", "Node.js", "Express.js", "React.js", "Next.js", "FastAPI"],
  },
  {
    id: "databases",
    label: "Databases",
    code: "MOD-03",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    code: "MOD-04",
    items: ["Git", "Docker", "AWS", "Linux", "IntelliJ IDEA", "Postman", "Vercel"],
  },
  {
    id: "expertise",
    label: "Expertise",
    code: "MOD-05",
    items: [
      "System Design",
      "DSA & Algorithms",
      "OOP Design Patterns",
      "RESTful APIs",
      "Distributed Systems",
      "Blockchain (Web3)",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "hackerrank-campus-lead",
    kind: "leadership",
    role: "Campus Lead",
    organization: "HackerRank",
    period: "Feb 2026 – Present",
    location: "Remote",
    summary: "Leading campus competitive programming initiatives and live contest outreach.",
    bullets: [
      "Elected as the supreme campus representative to recruit innocent minds into the cult of competitive programming.",
      "Organized coding contests where the prize was bragging rights and a sudden realization that edge cases exist to ruin your day.",
      "Served as a liaison between HackerRank and the student community, translating between platform metrics and human panic during live rounds.",
    ],
    tags: ["Competitive Programming", "Campus Outreach", "Event Coordination"],
  },
  {
    id: "gfg-technical-writer",
    kind: "internship",
    role: "Technical Content Writer",
    organization: "GeeksforGeeks",
    period: "Oct 2024 – Feb 2026",
    location: "Remote",
    summary: "Authored 50+ technical articles reaching 100K+ monthly readers.",
    bullets: [
      "Authored 50+ in-depth technical articles on DSA, OOP, DBMS, OS, and programming concepts, reaching 100K+ readers monthly.",
      "Simplifying complex algorithms into beginner-friendly explanations.",
      "Creating structured, SEO-optimized technical content and ensuring accuracy through code testing.",
      "Collaborating with editorial teams for content refinement.",
    ],
    tags: ["Technical Writing", "Algorithms", "Content Strategy"],
  },
  {
    id: "c-square-club",
    kind: "leadership",
    role: "Secretary & President",
    organization: "C Square Club",
    period: "Aug 2023 – June 2026",
    location: "Punjab, India (On-site)",
    summary: "Directed technical operations, workshops, and competitions for 4,000+ student coders.",
    bullets: [],
    subRoles: [
      {
        title: "Secretary",
        period: "Jul 2024 – June 2026",
        bullets: [
          "Maintained order in a chaotic universe of 4,000+ coders, ensuring event loops ran smoother than O(1) operations.",
          "Choreographed technical workshops and programming competitions for the massive student body.",
          "Coordinated cross-functional teams to execute learning programs, translating 'I don't know what I'm doing' into actual code delivery.",
        ],
      },
      {
        title: "President",
        period: "Aug 2023 – Jun 2024",
        bullets: [
          "Commanded the strategic mothership of the club, directing our trajectory toward ultimate coding domination.",
          "Supervised high-stakes coding wars and community-driven learning programs, making Data Structures sound less like a threat.",
          "Mentored peers in complex DSA topics, proving that binary trees are not as scary as actual gardening.",
        ],
      },
    ],
    tags: ["Leadership", "Event Management", "Community Building"],
    hasClubModal: true,
  },
  {
    id: "agnirva-ambassador",
    kind: "leadership",
    role: "Campus Ambassador",
    organization: "Agnirva Space Community",
    period: "Jul 2024 – June 2026",
    location: "Remote",
    summary: "Promoted space-tech programs and technical community learning on campus.",
    bullets: [
      "Represented Agnirva Space Community on campus while somehow also promoting Coding Ninjas (multitasking level: Ninja Astronaut).",
      "Created awareness about space-tech, convincing students that rocket science is just C++ with extra gravity.",
      "Acted as a liaison between students and the organization, launching technical learning programs into orbit.",
    ],
    tags: ["Campus Outreach", "Technical Promotion", "Space-Tech"],
  },
  {
    id: "metacrafters-intern",
    kind: "internship",
    role: "Blockchain Intern",
    organization: "Metacrafters",
    period: "May 2024 – Aug 2024",
    location: "Remote (US)",
    summary: "Built and deployed Solidity smart contracts on Ethereum and Polygon.",
    bullets: [
      "Worked on Ethereum and Polygon-based blockchain development projects.",
      "Developed and deployed smart contracts using Solidity, reducing transaction gas costs by 15%.",
      "Implemented blockchain logic, decentralized workflows, and gained Web3 tooling experience.",
    ],
    tags: ["Solidity", "Ethereum", "Smart Contracts", "Web3"],
  },
  {
    id: "coding-ninjas-lead",
    kind: "leadership",
    role: "Campus Lead",
    organization: "Coding Ninjas",
    period: "Dec 2023 – Sep 2024",
    location: "Remote",
    summary: "Organized DSA bootcamps and workshops driving 30% higher participation.",
    bullets: [
      "Built a local army of coding ninjas, converting rookie coders into stealthy problem solvers.",
      "Organized bootcamps and workshops, resulting in a 30% increase in students choosing arrays over video games.",
      "Advocated for DSA-focused learning, reminding everyone that nested loops are sometimes okay (but not really).",
    ],
    tags: ["Student Engagement", "Technical Mentorship", "Community Growth"],
  },
];

export const C_SQUARE_CLUB = {
  name: "C Square Club",
  location: "Chandigarh University, Mohali",
  overview:
    "As Secretary (and Former President), I managed operations for a student community scaling to 4,000+ members. Below are the key events and the team who made them happen.",
  events: [
    {
      title: "Coding Geeks Hack",
      badge: "Squid Game themed",
      description:
        "Algorithmic competition modeled after survival rounds; 1,000+ live registrations.",
    },
    {
      title: "CUNIFz Tech Conference",
      badge: "Web3 and AI",
      description:
        "Covered smart contracts, distributed ledgers and Generative AI deployment.",
    },
  ],
  teamGroups: [
    { role: "Joint Secretary", members: ["Aditya Khurana", "Sujal Kumar", "Rajeshwari Pradhan", "Nabeel Akhter"] },
    { role: "Anchor", members: ["Aishwarya", "Avleen Kaur"] },
    { role: "Community Head", members: ["Rahul Sharma", "Shagun Rana"] },
    { role: "Content Creator", members: ["Paras Aggarwal"] },
    { role: "Department Student Representative", members: ["Udhav Mittal"] },
    { role: "Discipline Head", members: ["Ujjwal Kumar"] },
    {
      role: "Discipline Coordinator",
      members: [
        "Anmol Singh",
        "Priyanka",
        "Shiv Kumar Verma",
        "Gautam Das",
        "Parit Rajput",
        "Abhishek Sharma",
        "Ashish Pathak",
        "Kushal",
        "Shubham Thakur",
        "Uday Thakur",
      ],
    },
    { role: "Designing Head", members: ["Tamanna"] },
    { role: "Designer", members: ["Manyata", "Ragini Sharma", "Yash Dhiman"] },
    { role: "Head Developer", members: ["Siddharth Gautam"] },
    {
      role: "DSA/CP Resource Person",
      members: ["Harsha", "Krish Sangwan", "Pulkit", "Shashi Kumar", "Yogit Malethia"],
    },
    { role: "Event Planner", members: ["Diksha"] },
    { role: "Event Manager", members: ["Priyanshu", "Raja Siddhartha AR"] },
    { role: "Finance Coordinator & Outreach", members: ["Natasha Pandey"] },
    { role: "Head of Management", members: ["Shivam Singh"] },
    { role: "Head of Operations", members: ["Vansh Sharma"] },
    { role: "Club Operations Coordinator", members: ["Ravleen Kaur"] },
    { role: "Media Head", members: ["Lovish"] },
    { role: "Media & Discipline Coordinator", members: ["Vaibhav Sheoran"] },
    { role: "Media Coordinator", members: ["Abhishek Mishra"] },
    { role: "Outreach Coordinator", members: ["Anukul", "Ashisraj Nayak", "Devishi Agarwal"] },
    { role: "Promotion Head", members: ["Shruti Kashyap"] },
    { role: "Registration Head", members: ["Abhishek Kumar Pandey"] },
    { role: "Registration Coordinator", members: ["Ratnesh"] },
    { role: "Student Mentor", members: ["Ms. Shruti"] },
    { role: "Student Coordinator Head", members: ["Ayush Mishra"] },
    { role: "Student Coordinator", members: ["Aashna Goyal", "Karan Juneja"] },
    { role: "Technical Head", members: ["Agam Sharma"] },
    { role: "Treasurer", members: ["Panchraj Singh Parihar"] },
    { role: "Web Development Resource Person", members: ["Kamalpreet Singh"] },
    {
      role: "Delegate",
      members: [
        "Lakshay Gupta",
        "Manjot",
        "Pratik Kumar",
        "Abhishek Yadav",
        "Krishna",
        "Roshan",
        "Mehak",
        "Sumatra",
        "Tanesha",
        "Himanshu Gupta",
      ],
    },
  ],
};

export const CURRENTLY_BUILDING = [
  {
    id: "api-architecture",
    labCode: "LAB-01",
    title: "API Architecture",
    description:
      "Designing robust application flows and clean service boundaries for real-world products.",
    tags: ["Java", "Spring Boot"],
  },
  {
    id: "system-design",
    labCode: "LAB-02",
    title: "System Design",
    description:
      "Obsessing over load balancing, caching strategies, and scaling patterns to build resilient software.",
    tags: ["Distributed Systems"],
  },
  {
    id: "competitive-programming",
    labCode: "LAB-03",
    title: "Competitive Prog.",
    description:
      "Wrestling with Time Limit Exceeded (TLE) errors and optimizing code to run efficiently.",
    tags: ["LeetCode", "DSA"],
  },
  {
    id: "technical-writing",
    labCode: "LAB-04",
    title: "Technical Writing",
    description:
      "Translating complex engineering and algorithmic concepts into plain English.",
    tags: ["GeeksforGeeks", "Articles"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "algonerve",
    caseId: "CASE-01",
    title: "AlgoNerve: Interactive Algorithm Visualizer",
    shortTitle: "AlgoNerve",
    category: "Frontend / Visualization",
    bullets: [
      "Interactive visualizer for graphs, trees, sorting, recursion, and dynamic programming with step-by-step algorithm execution.",
      "Built a reusable execution engine supporting playback, pause, rewind, and code synchronization.",
      "Lightweight, accessible UI with keyboard navigation, narration controls, and responsive visualizations.",
    ],
    tech: ["React", "TypeScript", "D3.js", "Accessibility"],
    demoUrl: "https://algonerve.vercel.app/",
    sourceUrl: "https://github.com/ProfessorAuggie/AlgoNerve",
    image: "/images/algonerve.webp",
    logo: "/images/algonerve-logo.svg",
    problem:
      "Traditional text explanations fail to clearly explain recursive stack traces, dynamic programming transitions, and graph traversal states.",
    solution:
      "Created an interactive graphical visualizer rendering step-by-step transitions of stack frames, state changes, and graph node visits.",
    challenges:
      "Designing a reusable execution engine that synchronizes code execution state backward and forward dynamically without rendering lag.",
    outcome:
      "Empowers students and developers to understand complex algorithms through visual execution and interactive learning.",
    keyFeatures: [
      "Playback, pause & rewind engine",
      "Synchronized code execution",
      "Narration & keyboard controls",
      "Responsive D3.js visuals",
    ],
  },
  {
    id: "personal-portfolio",
    caseId: "CASE-02",
    title: "Personal Portfolio Website",
    shortTitle: "Portfolio",
    category: "Full-Stack / Web",
    bullets: [
      "Built a responsive portfolio with dynamic content rendering and optimized hero imagery.",
      "Added dark and light themes, smooth motion, and modal-based project details for a cleaner browsing experience.",
      "Organized the site around GitHub, LeetCode, Codeforces, and GeeksforGeeks profiles without extra clutter.",
    ],
    tech: ["React", "Next.js 15", "Tailwind CSS", "TypeScript"],
    demoUrl: "https://professor-auggie.vercel.app/",
    sourceUrl: "https://github.com/ProfessorAuggie/MyPortfolio",
    problem:
      "Static portfolio sites often look generic, lack interactive features to engage recruiters, and require manually rebuilding code for stats updates.",
    solution:
      "Built a responsive Next.js App Router portfolio with saved dark and light themes, Recruiter Mode, modal-based project case studies, and cached live GitHub stats.",
    challenges:
      "Mitigating GitHub rate-limiting for unauthenticated visitor traffic and providing smooth page transitions.",
    outcome:
      "A responsive developer portfolio organized around GitHub, LeetCode, Codeforces, and GeeksforGeeks with dynamic caching of live coding statistics.",
    keyFeatures: [
      "Dark & light theme toggle",
      "Recruiter Mode plain view",
      "Modal-based project case files",
      "Cached live GitHub statistics",
    ],
  },
  {
    id: "scalecache",
    caseId: "CASE-03",
    title: "ScaleCache: Distributed Cache Service",
    shortTitle: "ScaleCache",
    category: "Distributed Systems",
    bullets: [
      "Designed a consistent-hashed distributed cache with pluggable eviction policies and replication for high availability.",
      "Benchmarked throughput with a 4-node cluster achieving 120k ops/sec with <10ms P95 latency.",
      "Implemented role-based metrics and monitoring hooks (Prometheus) for production observability.",
    ],
    tech: ["Java", "Spring Boot", "Redis", "Prometheus"],
    sourceUrl: "https://github.com/ProfessorAuggie/ScaleCache",
    problem:
      "Standard monolithic caches do not scale horizontally, introducing a single point of failure and bottlenecking high-throughput microservices.",
    solution:
      "Engineered a peer-to-peer distributed cache utilizing consistent hashing to partition keys across dynamic nodes with minimal redistribution overhead.",
    challenges:
      "Ensuring cache consistency and replication state across nodes during network partitions or node failures.",
    outcome:
      "Achieved seamless horizontal scaling and high availability. Eviction policies (LRU, LFU) are pluggable, maintaining <10ms P95 latency under high-load benchmarks.",
    keyFeatures: [
      "Consistent hashing ring",
      "Active node-to-node replication",
      "LRU/LFU pluggable caching strategies",
      "Prometheus exporter integrations",
    ],
  },
  {
    id: "eventstream",
    caseId: "CASE-04",
    title: "EventStream: Real-time Event Processor",
    shortTitle: "EventStream",
    category: "Streaming / Backend",
    bullets: [
      "Built an at-least-once event processing pipeline using Kafka and idempotent consumers to handle spikes gracefully.",
      "Created a modular pipeline with pluggable sinks (Postgres, ES) and exactly-once semantics for critical flows.",
      "Reduced end-to-end processing time by 40% through batching and async IO improvements.",
    ],
    tech: ["Kafka", "Java", "Postgres", "Elasticsearch"],
    sourceUrl: "https://github.com/ProfessorAuggie/EventStream",
    problem:
      "Unstructured data ingestion pipelines experience high latency and message duplication under burst network traffic, leading to data loss.",
    solution:
      "Developed an asynchronous pipeline backed by Apache Kafka, deploying consumer groups executing partition-aligned batch ingestion.",
    challenges:
      "Ensuring exactly-once message processing semantics without sacrificing pipeline ingestion throughput.",
    outcome:
      "Processed millions of event records smoothly, cutting latency by 40% using async IO operations, batch commits, and deduplication tables.",
    keyFeatures: [
      "At-least-once consumer design",
      "Multi-sink streaming adapters",
      "Batched async IO writers",
      "Backpressure handling mechanisms",
    ],
  },
];

export const STATS = {
  totalQuestionsSolved: 2482,
  dsaProblems: 2179,
  dsaBreakdown: [
    { label: "Easy", count: 732, percent: 34 },
    { label: "Medium", count: 1141, percent: 52 },
    { label: "Hard", count: 306, percent: 14 },
  ],
  competitiveProblems: 210,
  activeDays: 1025,
  contests: 11,
  awardsAndBadges: 78,
  leetCode: {
    handle: "@professorauggie",
    rating: 1510,
    peakRating: 1663,
    globalRankLabel: "Top 4.5%",
    contests: 6,
  },
  code360Rating: 1924,
  githubFallback: {
    commits: 1323,
    contributions: 1471,
    activeDays: 304,
    pushEvents: 13,
  },
  topDsaTopics: [
    { name: "Arrays", count: 779 },
    { name: "Algorithms", count: 351 },
    { name: "HashMap & Set", count: 278 },
    { name: "Dynamic Prog.", count: 263 },
    { name: "Strings", count: 237 },
    { name: "Sorting", count: 201 },
    { name: "Math", count: 161 },
    { name: "Greedy", count: 145 },
    { name: "Matrix", count: 141 },
    { name: "Trees", count: 132 },
  ],
};

export const CODING_PROFILES: CodingProfile[] = [
  {
    name: "LeetCode",
    handle: "@professorauggie",
    url: "https://leetcode.com/professorauggie/",
    featured: true,
    note: "2179+ DSA solved",
  },
  {
    name: "GeeksforGeeks",
    handle: "@professorauggie",
    url: "https://auth.geeksforgeeks.org/user/professorauggie/",
    featured: true,
    note: "100K+ monthly readers",
  },
  {
    name: "CodeChef",
    handle: "@profauggie",
    url: "https://www.codechef.com/users/profauggie",
    featured: true,
    note: "3★ (1650)",
  },
  {
    name: "GitHub",
    handle: "@ProfessorAuggie",
    url: "https://github.com/ProfessorAuggie",
    featured: true,
  },
  {
    name: "Codeforces",
    handle: "@profauggie",
    url: "https://codeforces.com/profile/profauggie",
  },
  {
    name: "HackerRank",
    handle: "@professorauggie",
    url: "https://www.hackerrank.com/profile/professorauggie",
  },
  {
    name: "HackerEarth",
    handle: "@professorauggie",
    url: "https://www.hackerearth.com/@professorauggie",
  },
  {
    name: "Code360",
    handle: "@ProfessorAuggie",
    url: "https://www.codingninjas.com/studio/profile/ProfessorAuggie",
    note: "Rating 1924 (Specialist)",
  },
  {
    name: "Codolio",
    handle: "@ProfessorAuggie",
    url: "https://codolio.com/profile/ProfessorAuggie",
    note: "2482 questions",
  },
];

export const CONTACT = {
  email: "professorauggie@gmail.com",
  linkedin: "https://www.linkedin.com/in/professorauggie/",
  linkedinHandle: "@professorauggie",
  github: "https://github.com/ProfessorAuggie",
  githubHandle: "@ProfessorAuggie",
};

export const LANGUAGES_SPOKEN = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Native" },
];
