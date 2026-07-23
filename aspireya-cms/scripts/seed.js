/**
 * Strapi Seed Script for Aspireya
 * 
 * This script populates Strapi with all existing hardcoded data from the
 * Aspireya React frontend (courses, categories, scholarships, roadmaps).
 * 
 * Usage:
 *   1. Start Strapi first: cd aspireya-cms && npm run develop
 *   2. Create an admin account in the Strapi Admin panel
 *   3. Go to Settings > API Tokens > Create new API Token (Full access)
 *   4. Copy the token and set it below or pass as env variable
 *   5. Run: node scripts/seed.js
 * 
 * NOTE: Before running this script, you MUST configure Strapi permissions:
 *   Settings > Users & Permissions plugin > Roles > Public
 *   Enable "find" and "findOne" for ALL content types
 */

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const API_TOKEN = process.env.STRAPI_API_TOKEN || 'YOUR_API_TOKEN_HERE';

async function strapiPost(endpoint, data) {
  const url = `${STRAPI_URL}/api/${endpoint}`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_TOKEN}`,
      },
      body: JSON.stringify({ data }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`  ✗ Failed POST ${endpoint}: ${response.status} - ${errorBody}`);
      return null;
    }

    const result = await response.json();
    console.log(`  ✓ Created: ${endpoint} (ID: ${result.data?.id || 'unknown'})`);
    return result;
  } catch (err) {
    console.error(`  ✗ Error posting to ${endpoint}:`, err.message);
    return null;
  }
}

// ==========================================
// COURSES DATA (from src/data.ts)
// ==========================================
const COURSES = [
  {
    title: 'Mastering Prompt Engineering for Developers',
    courseId: 'prompt-eng',
    description: 'Learn the advanced paradigms of prompting Gemini, Claude, and GPT-4. Master Chain-of-Thought, ReAct framing, and few-shot inference inside standard Node.js & React integrations.',
    category: 'Prompt Engineering',
    instructor: 'Dr. Evelyn Carter (AI Research Lead)',
    duration: '6 Hours',
    difficulty: 'Easy',
    rating: 4.9,
    studentsCount: 1240,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-indigo-600 via-purple-600 to-pink-600',
    projects: ['Automated Ticket Classifier', 'Creative Story Generator App'],
    modules: [
      {
        id: 'pe-m1', title: 'Foundations of Generative Models',
        lessons: [
          { id: 'pe-l1', title: 'Welcome to Generative AI & LLMs', duration: '15 mins', videoUrl: 'https://www.youtube.com/embed/_ZvnD73m40o', content: '# Introduction to Large Language Models (LLMs)\n\nWelcome to the **Prompt Engineering** course!' },
          { id: 'pe-l2', title: 'Structuring Instructions with Delimiters', duration: '20 mins', videoUrl: 'https://www.youtube.com/embed/mH_SjS6E_lY', content: '# Lesson 2: Delimiters and Context Segmentation' }
        ]
      },
      {
        id: 'pe-m2', title: 'Advanced Reasoning Frameworks',
        lessons: [
          { id: 'pe-l3', title: 'Chain of Thought (CoT) Prompting', duration: '25 mins', videoUrl: 'https://www.youtube.com/embed/g6SgInH_Z_M', content: '# Chain of Thought Reasoning' }
        ]
      }
    ]
  },
  {
    title: 'Advanced System Design & Scalability',
    courseId: 'sys-design',
    description: 'Master large-scale system architectures. Dive deep into load balancing, database sharding, microservices orchestration, Redis caching strategies, and distributed consensus.',
    category: 'System Design',
    instructor: 'Marcus Vance (Principal Architect)',
    duration: '12 Hours',
    difficulty: 'Hard',
    rating: 4.85,
    studentsCount: 2310,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-blue-600 via-indigo-700 to-cyan-500',
    projects: ['Design a Distributed Chat App', 'Global Content Delivery Network'],
    modules: [
      {
        id: 'sd-m1', title: 'Distributed Systems Foundations',
        lessons: [
          { id: 'sd-l1', title: 'The CAP Theorem & Tradeoffs', duration: '30 mins', videoUrl: 'https://www.youtube.com/embed/TXJP0gzCXFQ', content: '# The CAP Theorem\n\nIn distributed systems, the **CAP Theorem** states...' }
        ]
      },
      {
        id: 'sd-m2', title: 'Scalable Databases & Cache Layers',
        lessons: [
          { id: 'sd-l2', title: 'Database Sharding vs Replication', duration: '35 mins', videoUrl: 'https://www.youtube.com/embed/TXJP0gzCXFQ', content: '# Scaling Databases' }
        ]
      }
    ]
  },
  {
    title: 'Full-Stack Development with React & Node',
    courseId: 'react-node',
    description: 'Learn modern full-stack engineering. Build high-performance applications using Express, React hooks, Tailwind CSS, local state, server-side APIs, and real-time WebSockets.',
    category: 'Web Development',
    instructor: 'Sarah Jenkins (Full-Stack Engineer)',
    duration: '18 Hours',
    difficulty: 'Medium',
    rating: 4.95,
    studentsCount: 4200,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-teal-400 via-indigo-600 to-emerald-500',
    projects: ['Aspireya LMS Platform', 'Real-time Canvas Whiteboard'],
    modules: [
      {
        id: 'rn-m1', title: 'Vite & React Architecture',
        lessons: [
          { id: 'rn-l1', title: 'React 19 State Management & Hook Patterns', duration: '25 mins', videoUrl: 'https://www.youtube.com/embed/zG3hNL08Dro', content: '# React State Management' }
        ]
      }
    ]
  },
  {
    title: 'Neural Networks & Deep Learning',
    courseId: 'ai-networks',
    description: 'Dive deep into feedforward networks, backpropagation, convolutional networks, and Transformers. Build and train models in Python from scratch.',
    category: 'Artificial Intelligence',
    instructor: 'Prof. Alan Turing (Stanford Alumni)',
    duration: '10 Hours',
    difficulty: 'Hard',
    rating: 4.78,
    studentsCount: 1840,
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-purple-700 via-pink-600 to-indigo-800',
    projects: ['Digit Recognition CNN', 'Mini Transformer Model'],
    modules: [
      {
        id: 'nn-m1', title: 'Neural Network Basics',
        lessons: [
          { id: 'nn-l1', title: 'Activation Functions and Forward Propagation', duration: '35 mins', videoUrl: 'https://www.youtube.com/embed/G1P2IaBcXx8', content: '# Activation Functions' }
        ]
      }
    ]
  },
  {
    title: 'Machine Learning Algorithms & Frameworks',
    courseId: 'ml-fundamentals',
    description: 'An exhaustive roadmap to classification, regression, clustering, and gradient boosted trees. Master Scikit-Learn, XGBoost, and model evaluation metrics.',
    category: 'Machine Learning',
    instructor: 'Dr. Lucas Ribeiro (ML Researcher)',
    duration: '8 Hours',
    difficulty: 'Medium',
    rating: 4.81,
    studentsCount: 1540,
    image: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-blue-600 to-cyan-500',
    projects: ['Predictive Price Regressor', 'User Churn Classifier'],
    modules: [
      {
        id: 'ml-m1', title: 'Supervised Learning Algorithms',
        lessons: [
          { id: 'ml-l1', title: 'Linear and Logistic Regression Models', duration: '25 mins', videoUrl: 'https://www.youtube.com/embed/ie4oGI85SAE', content: '# Supervised Learning Foundations' }
        ]
      }
    ]
  },
  {
    title: 'DevOps Cloud Native Kubernetes & Terraform',
    courseId: 'devops-infra',
    description: 'Master Infrastructure as Code (IaC) and container orchestration. Deploy automated CI/CD pipelines and configure AWS, GCP, and Kubernetes clusters securely.',
    category: 'DevOps & Cloud',
    instructor: 'Emily Howard (Lead DevOps Engineer)',
    duration: '14 Hours',
    difficulty: 'Hard',
    rating: 4.92,
    studentsCount: 2980,
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-sky-500 to-blue-700',
    projects: ['Terraform AWS VPC Deployer', 'Multi-Node K8s Web App Cluster'],
    modules: [
      {
        id: 'do-m1', title: 'Infrastructure as Code',
        lessons: [
          { id: 'do-l1', title: 'Terraform State Management & Declarative Synaxes', duration: '30 mins', videoUrl: 'https://www.youtube.com/embed/Uf6PXnagtsg', content: '# Cloud DevOps: Terraform' }
        ]
      }
    ]
  },
  {
    title: 'Hybrid Mobile Development with Flutter',
    courseId: 'appdev-flutter',
    description: 'Create high-performance, beautiful mobile apps for iOS and Android from a single Dart codebase. Master reactive state management, custom paints, and native plugins.',
    category: 'App Development',
    instructor: 'Alex Rivera (Mobile Solutions Lead)',
    duration: '10 Hours',
    difficulty: 'Medium',
    rating: 4.88,
    studentsCount: 1950,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-pink-500 to-rose-500',
    projects: ['Dynamic Gym Tracker', 'Cosmic Audio Streaming App'],
    modules: [
      {
        id: 'fl-m1', title: 'Stateful Widgets & Rendering',
        lessons: [
          { id: 'fl-l1', title: 'Welcome to Dart & Flutter Widget Trees', duration: '20 mins', videoUrl: 'https://www.youtube.com/embed/1bQwDO88Gyw', content: '# Introduction to Flutter' }
        ]
      }
    ]
  },
  {
    title: 'Penetration Testing & Network Security',
    courseId: 'cyber-security',
    description: 'Learn ethical hacking, protocol vulnerabilities, port scanning, cryptographic handshake verification, and secure software development against OWASP top 10 vectors.',
    category: 'Cyber Security',
    instructor: 'Jonathan Hunt (Certified Ethical Hacker)',
    duration: '11 Hours',
    difficulty: 'Hard',
    rating: 4.89,
    studentsCount: 2210,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-red-600 to-amber-600',
    projects: ['Vulnerability Network Scanner', 'Secure JWT Encryption Proxy'],
    modules: [
      {
        id: 'cs-m1', title: 'Ethical Hacking Fundamentals',
        lessons: [
          { id: 'cs-l1', title: 'Port Scanning Protocols & Firewalls', duration: '35 mins', videoUrl: 'https://www.youtube.com/embed/LxPZmkyT9fc', content: '# Cyber Security & Port Auditing' }
        ]
      }
    ]
  },
  {
    title: 'Mastering Algorithms & Data Structures',
    courseId: 'data-structures',
    description: 'Master binary search trees, hash maps, graphs, sorting algorithms, dynamic programming, and big-O analysis. Perfect for premium tech company interviews.',
    category: 'Data Structures',
    instructor: 'Prof. Chloe Higgins (Algorithm Theorist)',
    duration: '15 Hours',
    difficulty: 'Medium',
    rating: 4.97,
    studentsCount: 5120,
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-violet-600 to-indigo-700',
    projects: ['Pathfinding Visualizer', 'LRU Cache Design'],
    modules: [
      {
        id: 'ds-m1', title: 'Asymptotic Analysis & Trees',
        lessons: [
          { id: 'ds-l1', title: 'Big-O Notation and Time-Space Complexities', duration: '30 mins', videoUrl: 'https://www.youtube.com/embed/8hly31xKli0', content: '# Algorithmic Complexity' }
        ]
      }
    ]
  },
  {
    title: 'Autonomous Multi-Agent Workflows',
    courseId: 'genai-agents',
    description: 'Design robust collaborative teams of AI agents using tool calling, vector state, and planning loops. Build real production-ready agent environments.',
    category: 'Artificial Intelligence',
    instructor: 'Sanjay Nair (Staff AI Architect)',
    duration: '7 Hours',
    difficulty: 'Hard',
    rating: 4.94,
    studentsCount: 1670,
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=500&auto=format&fit=crop&q=60',
    gradient: 'from-indigo-500 to-purple-500',
    projects: ['Autonomous Research Agent Team', 'Self-Healing Bug Fixer Bot'],
    modules: [
      {
        id: 'ag-m1', title: 'Tool Use and Action Loops',
        lessons: [
          { id: 'ag-l1', title: 'Function Calling and Declarative Schemas', duration: '25 mins', videoUrl: 'https://www.youtube.com/embed/bTMPwUgLZf0', content: '# AI Agent Tool Use' }
        ]
      }
    ]
  }
];

// ==========================================
// CATEGORIES DATA
// ==========================================
const CATEGORIES = [
  { name: 'Artificial Intelligence', categoryId: 'ai', icon: 'Cpu', gradient: 'from-purple-600 to-indigo-600', coursesCount: 15 },
  { name: 'Machine Learning', categoryId: 'ml', icon: 'Database', gradient: 'from-blue-600 to-cyan-500', coursesCount: 12 },
  { name: 'Web Development', categoryId: 'webdev', icon: 'Code', gradient: 'from-teal-500 to-emerald-600', coursesCount: 22 },
  { name: 'App Development', categoryId: 'appdev', icon: 'Smartphone', gradient: 'from-pink-500 to-rose-500', coursesCount: 8 },
  { name: 'System Design', categoryId: 'sysdesign', icon: 'GitMerge', gradient: 'from-amber-500 to-orange-600', coursesCount: 10 },
  { name: 'DevOps & Cloud', categoryId: 'devops', icon: 'Cloud', gradient: 'from-sky-500 to-blue-700', coursesCount: 14 },
  { name: 'Prompt Engineering', categoryId: 'prompt', icon: 'Zap', gradient: 'from-indigo-500 to-purple-500', coursesCount: 6 },
  { name: 'Data Structures', categoryId: 'dsa', icon: 'Network', gradient: 'from-violet-600 to-indigo-700', coursesCount: 18 },
  { name: 'Cyber Security', categoryId: 'cyber', icon: 'Shield', gradient: 'from-red-600 to-crimson-600', coursesCount: 9 },
];

// ==========================================
// SCHOLARSHIPS DATA (from src/scholarshipsData.ts)
// ==========================================
const SCHOLARSHIPS = [
  {
    title: 'Post Matric Scholarship to OBC Students',
    scholarshipId: 'mahadbt-obc',
    department: 'VJNT, OBC and SBC Welfare Department',
    category: 'OBC',
    platform: 'MahaDBT',
    eligibility: 'Applicant must be of OBC category. Min 75% attendance. Admitted through CAP round (for professional courses).',
    incomeLimit: 'Family income must be ≤ ₹1,00,000 per annum.',
    benefits: '50% tuition and exam fee reimbursement, plus a monthly maintenance allowance of up to ₹190.',
    requiredDocuments: ['Caste Certificate', 'Income Certificate from Tahsildar', 'Domicile Certificate of Maharashtra', 'Previous Year Marksheet', 'CAP Allotment Letter', 'College Fee Receipt & Admission Confirmation Letter', 'Aadhaar Card & Bank Passbook'],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    title: 'Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Yojna (EBC)',
    scholarshipId: 'mahadbt-ebc',
    department: 'Directorate of Higher Education (DHE) / DTE',
    category: 'EBC',
    platform: 'MahaDBT',
    eligibility: 'General / Open / SEBC category students admitted to professional or non-professional courses.',
    incomeLimit: 'Family income must be ≤ ₹8,00,000 per annum.',
    benefits: '50% reimbursement of tuition fees & exam fees for professional courses. 100% reimbursement for non-professional courses.',
    requiredDocuments: ['Income Certificate', 'Domicile Certificate of Maharashtra', 'Previous Year Marksheet', 'Parents Declaration Certificate', 'CAP Round Allotment Letter', 'Fee Receipt & College Bonafide Certificate'],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    title: 'Post-Matric Scholarship Scheme for SC Students',
    scholarshipId: 'mahadbt-sc',
    department: 'Social Justice and Special Assistance Department',
    category: 'SC',
    platform: 'MahaDBT',
    eligibility: 'Scheduled Caste student studying in a recognized government or private college.',
    incomeLimit: 'Family income must be ≤ ₹2,50,000 per annum.',
    benefits: '100% Tuition & Exam Fees concession + Monthly Maintenance Allowance of up to ₹1,200.',
    requiredDocuments: ['Caste Certificate & Caste Validity Certificate', 'Income Certificate from Tahsildar', 'Domicile Certificate', 'Previous Year Marksheet', 'College Bonafide Certificate & Fee Receipt', 'Aadhaar card linked with Bank Account'],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    title: 'Post-Matric Scholarship Scheme for ST Students',
    scholarshipId: 'mahadbt-st',
    department: 'Tribal Development Department',
    category: 'ST',
    platform: 'MahaDBT',
    eligibility: 'Scheduled Tribe student pursuing post-matriculation courses.',
    incomeLimit: 'Family income must be ≤ ₹2,50,000 per annum.',
    benefits: '100% tuition fee reimbursement + dynamic hostel maintenance allowance and book bank supports.',
    requiredDocuments: ['Caste Certificate & Tribe Validity Certificate', 'Family Income Certificate', 'Domicile Certificate', 'Previous Marksheets', 'Fee Receipt and Bonafide Certificate', 'Hostel Accommodation Certificate'],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    title: 'State Government Minority Scholarship Part II',
    scholarshipId: 'mahadbt-minority',
    department: 'Minority Development Department',
    category: 'Minority',
    platform: 'MahaDBT',
    eligibility: 'Belong to Muslim, Buddhist, Christian, Sikh, Parsi, Jain, or Jewish communities.',
    incomeLimit: 'Family annual income must be ≤ ₹8,00,000.',
    benefits: 'Up to ₹25,000 annual scholarship allowance towards course tuition fees.',
    requiredDocuments: ['Minority Community Self-Declaration Form', 'Domicile Certificate of Maharashtra', 'Income Certificate', 'Previous Year Academic Marksheet', 'Aadhaar & Bank Account detail', 'College Admission Fee Receipt'],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    title: 'Central Sector Scheme of Scholarships for College & University Students',
    scholarshipId: 'nsp-central-sector',
    department: 'Department of Higher Education (Ministry of Education)',
    category: 'EBC',
    platform: 'National Scholarship Portal (NSP)',
    eligibility: 'Students scoring above 80th percentile in Class XII board exams.',
    incomeLimit: 'Family annual income must be ≤ ₹4,50,000.',
    benefits: '₹12,000 per annum for graduation and ₹20,000 per annum for post-graduation.',
    requiredDocuments: ['Class XII Scorecard', 'Family Income Certificate', 'Aadhaar Card', 'Bonafide Student Certificate', 'Bank Passbook photocopy'],
    portalUrl: 'https://scholarships.gov.in/'
  },
  {
    title: 'AICTE Pragati Scholarship Scheme for Girl Students',
    scholarshipId: 'nsp-pragati',
    department: 'All India Council for Technical Education',
    category: 'Girls',
    platform: 'AICTE Portal',
    eligibility: 'Girl students admitted to 1st year of technical Degree/Diploma in AICTE-approved institutions.',
    incomeLimit: 'Family annual income must be ≤ ₹8,00,000.',
    benefits: '₹50,000 per annum flat for college tuition fees, computer purchase, books, or hostel equipment.',
    requiredDocuments: ['Admission CAP Confirmation Letter', 'Class X & XII Marksheets', 'Family Income Certificate', 'Aadhaar Card & Bank account seeding form', 'Bonafide Certificate', 'Self-Declaration for single/two-girl child status'],
    portalUrl: 'https://scholarships.gov.in/'
  },
  {
    title: 'Dr. Punjabrao Deshmukh Vasatigruh Nirvah Bhatta Yojna',
    scholarshipId: 'mahadbt-punjabrao',
    department: 'Directorate of Technical Education (DTE)',
    category: 'EBC',
    platform: 'MahaDBT',
    eligibility: 'Children of registered alpabhudharak pursuing professional courses and staying in hostels.',
    incomeLimit: 'Family annual income must be ≤ ₹8,00,000.',
    benefits: 'Hostel maintenance allowance up to ₹30,000 per annum.',
    requiredDocuments: ['Income Certificate', 'Alpabhudharak Certificate', 'Hostel Agreement / Warden Certificate', 'Domicile Certificate of Maharashtra', 'Previous academic marksheet'],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  }
];

// ==========================================
// ROADMAPS DATA (from src/data.ts)
// ==========================================
const ROADMAPS = [
  {
    title: 'Frontend Engineer Roadmap',
    roadmapId: 'frontend',
    description: 'Learn the modern stack of a creative web designer and modular UI architect.',
    category: 'Web Development',
    gradient: 'from-cyan-500 to-blue-600',
    steps: [
      { id: 'fe-s1', title: 'HTML5 & Semantic Structure', description: 'Master page structure, accessibility standards, and SEO tags.', topics: ['Semantic tags', 'ARIA roles', 'SEO basics'], resources: ['MDN Semantic HTML', 'web.dev Accessibility'], status: 'completed' },
      { id: 'fe-s2', title: 'Modern CSS & Tailwind', description: 'Understand Flexbox, Grid, CSS custom properties, and Tailwind utility framework.', topics: ['Flexbox', 'CSS Grid', 'Tailwind CSS', 'Responsive UI'], resources: ['Tailwind Play', 'CSS Tricks Guide'], status: 'unlocked' },
      { id: 'fe-s3', title: 'JavaScript & DOM Manipulation', description: 'Scope, closures, fetch, ES6 syntax, and asynchronous events.', topics: ['Event Loop', 'Promises & Async/Await', 'ES6 Modules'], resources: ['Eloquent JavaScript'], status: 'locked' },
      { id: 'fe-s4', title: 'React 19 & State Architectures', description: 'Learn hooks, custom hooks, context state, and rendering optimizations.', topics: ['useState & useEffect', 'React Context', 'Virtual DOM'], resources: ['React Dev Docs'], status: 'locked' }
    ]
  },
  {
    title: 'AI & Prompt Engineer Roadmap',
    roadmapId: 'ai-eng',
    description: 'Transform into an AI Integration Developer using LLMs and advanced model architectures.',
    category: 'Artificial Intelligence',
    gradient: 'from-purple-600 to-pink-500',
    steps: [
      { id: 'ai-s1', title: 'LLM Foundations & SDKs', description: 'Learn how generative models operate.', topics: ['Tokenization', 'Temperature & topK', 'SDK initialization'], resources: ['Google GenAI Quickstart'], status: 'completed' },
      { id: 'ai-s2', title: 'Advanced Prompt Architectures', description: 'Few-shot prompting, delimiters, and structured system instructions.', topics: ['Few-shot learning', 'XML Delimiters', 'JSON Schemas'], resources: ['PromptingGuide.ai'], status: 'unlocked' },
      { id: 'ai-s3', title: 'Chain of Thought & Agents', description: 'Enable autonomous task reasoning.', topics: ['Chain of Thought', 'Agentic Workflows', 'ReAct Pattern'], resources: ['LangChain Concepts'], status: 'locked' },
      { id: 'ai-s4', title: 'Retrieval Augmented Generation (RAG)', description: 'Connect LLMs to enterprise documentation.', topics: ['Embeddings', 'Cosine Similarity', 'Vector Search'], resources: ['Pinecone RAG Tutorial'], status: 'locked' }
    ]
  },
  {
    title: 'Backend Systems Developer',
    roadmapId: 'backend',
    description: 'Master API design, SQL database schemas, persistent caching, and distributed servers.',
    category: 'Web Development',
    gradient: 'from-teal-500 to-indigo-700',
    steps: [
      { id: 'be-s1', title: 'Node.js & Express Fundamentals', description: 'Asynchronous event loops, routing, and Express middleware structures.', topics: ['HTTP Methods', 'Middlewares', 'Event Loop'], resources: ['Node.js Docs'], status: 'completed' },
      { id: 'be-s2', title: 'RESTful API & JWT Security', description: 'Designing clean endpoints and implementing robust authentication.', topics: ['JWT Authentication', 'Stateless sessions', 'CORS & Headers'], resources: ['JWT.io', 'MDN CORS'], status: 'unlocked' },
      { id: 'be-s3', title: 'SQL & Database Architecture', description: 'Designing tables, database indexes, and relational mappings.', topics: ['Relational schemas', 'SQL Queries', 'Join performance'], resources: ['Postgres Guide'], status: 'locked' }
    ]
  },
  {
    title: 'Machine Learning Engineer',
    roadmapId: 'ml-engineer',
    description: 'Master the mathematical foundations, core algorithms, and deep learning pipelines.',
    category: 'Machine Learning',
    gradient: 'from-blue-600 to-cyan-500',
    steps: [
      { id: 'ml-s1', title: 'Mathematics & Statistics Foundations', description: 'Understand linear algebra, multivariable calculus, probability.', topics: ['Eigenvalues', 'Gradient Descent', 'Probability Distributions'], resources: ['3Blue1Brown Linear Algebra'], status: 'completed' },
      { id: 'ml-s2', title: 'Supervised & Unsupervised Learning', description: 'Explore classical algorithms with Scikit-Learn.', topics: ['Random Forests', 'K-Means Clustering', 'Support Vector Machines'], resources: ['Scikit-Learn Tutorials'], status: 'unlocked' },
      { id: 'ml-s3', title: 'Deep Learning & Neural Networks', description: 'Design multi-layer perceptrons, CNNs, RNNs.', topics: ['Backpropagation', 'Convolutional Layers', 'Optimizers'], resources: ['Deep Learning Specialization Coursera'], status: 'locked' },
      { id: 'ml-s4', title: 'MLOps & Model Deployment', description: 'Package and deploy models as scalable APIs.', topics: ['Dockerizing Models', 'FastAPI Model Wrappers', 'DVC'], resources: ['Made With ML'], status: 'locked' }
    ]
  },
  {
    title: 'Cyber Security Specialist',
    roadmapId: 'cybersec-roadmap',
    description: 'Transform into a security analyst, penetration tester, or defensive architect.',
    category: 'Cyber Security',
    gradient: 'from-red-600 to-amber-600',
    steps: [
      { id: 'cs-s1', title: 'Networking Protocols & Linux Essentials', description: 'Master TCP/IP subnetting, firewalls, and command-line.', topics: ['TCP/IP Stack', 'DNS Records', 'SSH & Bash'], resources: ['OverTheWire'], status: 'completed' },
      { id: 'cs-s2', title: 'Ethical Hacking & Web App Sec', description: 'Identify and mitigate OWASP Top 10 vulnerabilities.', topics: ['SQL Injection', 'XSS', 'Broken Auth'], resources: ['PortSwigger Academy'], status: 'unlocked' },
      { id: 'cs-s3', title: 'Cryptography & Hardening', description: 'Apply public key infrastructures and encryption.', topics: ['RSA & AES', 'TLS/SSL Handshakes', 'IAM & RBAC'], resources: ['Cryptopals Challenges'], status: 'locked' }
    ]
  }
];

// ==========================================
// BANNER DATA
// ==========================================
const BANNER = {
  heroTitle: 'Master AI, Code & Design — All in One Place',
  heroSubtitle: 'Learn Artificial Intelligence, Prompt Engineering, System Design, and Full Stack architecture completely free. Powered by real-time neural mentoring and verified project portfolios.',
  heroCtaText: 'Start Learning',
  heroCtaUrl: '/courses',
  announcementText: 'Discover 2026 AI Architectures & Complete Guided 3D Learning Paths',
  badgeText: '100% Free Open Learning'
};

// ==========================================
// MAIN SEED FUNCTION
// ==========================================
async function seed() {
  console.log('');
  console.log('╔══════════════════════════════════════════╗');
  console.log('║   ASPIREYA STRAPI CMS — DATA SEEDER     ║');
  console.log('╠══════════════════════════════════════════╣');
  console.log(`║  Target: ${STRAPI_URL.padEnd(31)}║`);
  console.log('╚══════════════════════════════════════════╝');
  console.log('');

  if (API_TOKEN === 'YOUR_API_TOKEN_HERE') {
    console.error('⚠  ERROR: You must set your Strapi API Token!');
    console.error('   1. Go to Strapi Admin > Settings > API Tokens');
    console.error('   2. Create a new Full Access token');
    console.error('   3. Set STRAPI_API_TOKEN environment variable or edit this script');
    console.error('');
    process.exit(1);
  }

  // Test connection
  console.log('🔌 Testing Strapi connection...');
  try {
    const res = await fetch(`${STRAPI_URL}/api/courses?pagination[limit]=1`, {
      headers: { 'Authorization': `Bearer ${API_TOKEN}` }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    console.log('✓ Connected to Strapi successfully!\n');
  } catch (err) {
    console.error(`✗ Cannot connect to Strapi at ${STRAPI_URL}`);
    console.error(`  Error: ${err.message}`);
    console.error('  Make sure Strapi is running: cd aspireya-cms && npm run develop\n');
    process.exit(1);
  }

  // 1. Seed Courses
  console.log('━━━ SEEDING COURSES ━━━');
  for (const course of COURSES) {
    await strapiPost('courses', course);
  }
  console.log(`  → ${COURSES.length} courses queued\n`);

  // 2. Seed Categories
  console.log('━━━ SEEDING CATEGORIES ━━━');
  for (const category of CATEGORIES) {
    await strapiPost('categories', category);
  }
  console.log(`  → ${CATEGORIES.length} categories queued\n`);

  // 3. Seed Scholarships
  console.log('━━━ SEEDING SCHOLARSHIPS ━━━');
  for (const scholarship of SCHOLARSHIPS) {
    await strapiPost('scholarships', scholarship);
  }
  console.log(`  → ${SCHOLARSHIPS.length} scholarships queued\n`);

  // 4. Seed Roadmaps
  console.log('━━━ SEEDING ROADMAPS ━━━');
  for (const roadmap of ROADMAPS) {
    await strapiPost('roadmaps', roadmap);
  }
  console.log(`  → ${ROADMAPS.length} roadmaps queued\n`);

  // 5. Seed Banner (Single Type — uses PUT)
  console.log('━━━ SEEDING BANNER ━━━');
  try {
    const bannerRes = await fetch(`${STRAPI_URL}/api/banner`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_TOKEN}`,
      },
      body: JSON.stringify({ data: BANNER }),
    });
    if (bannerRes.ok) {
      console.log('  ✓ Banner settings saved');
    } else {
      const errText = await bannerRes.text();
      console.error(`  ✗ Banner failed: ${bannerRes.status} - ${errText}`);
    }
  } catch (err) {
    console.error('  ✗ Banner error:', err.message);
  }

  console.log('\n════════════════════════════════════════════');
  console.log('  🎉 SEEDING COMPLETE!');
  console.log('');
  console.log('  IMPORTANT NEXT STEPS:');
  console.log('  1. Go to Strapi Admin > Settings > Users & Permissions');
  console.log('  2. Click on "Public" role');
  console.log('  3. Enable "find" and "findOne" for ALL content types:');
  console.log('     ✓ Course, Category, Blog, Job, Scholarship');
  console.log('     ✓ Event, Testimonial, FAQ, Banner, Roadmap');
  console.log('  4. Click Save');
  console.log('  5. All seeded content is in DRAFT mode by default.');
  console.log('     Go to Content Manager and PUBLISH each entry.');
  console.log('════════════════════════════════════════════\n');
}

if (require.main === module) {
  seed().catch(console.error);
}

module.exports = { COURSES, CATEGORIES, ROADMAPS, SCHOLARSHIPS };
