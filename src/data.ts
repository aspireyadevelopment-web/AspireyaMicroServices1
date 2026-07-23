/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Category, Roadmap, CodingProblem } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'ai', name: 'Artificial Intelligence', icon: 'Cpu', gradient: 'from-purple-600 to-indigo-600', coursesCount: 15 },
  { id: 'ml', name: 'Machine Learning', icon: 'Database', gradient: 'from-blue-600 to-cyan-500', coursesCount: 12 },
  { id: 'webdev', name: 'Web Development', icon: 'Code', gradient: 'from-teal-500 to-emerald-600', coursesCount: 22 },
  { id: 'appdev', name: 'App Development', icon: 'Smartphone', gradient: 'from-pink-500 to-rose-500', coursesCount: 8 },
  { id: 'sysdesign', name: 'System Design', icon: 'GitMerge', gradient: 'from-amber-500 to-orange-600', coursesCount: 10 },
  { id: 'devops', name: 'DevOps & Cloud', icon: 'Cloud', gradient: 'from-sky-500 to-blue-700', coursesCount: 14 },
  { id: 'prompt', name: 'Prompt Engineering', icon: 'Zap', gradient: 'from-indigo-500 to-purple-500', coursesCount: 6 },
  { id: 'dsa', name: 'Data Structures', icon: 'Network', gradient: 'from-violet-600 to-indigo-700', coursesCount: 18 },
  { id: 'cyber', name: 'Cyber Security', icon: 'Shield', gradient: 'from-red-600 to-crimson-600', coursesCount: 9 },
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'prompt-eng',
    title: 'Mastering Prompt Engineering for Developers',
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
        id: 'pe-m1',
        title: 'Foundations of Generative Models',
        lessons: [
          {
            id: 'pe-l1',
            title: 'Welcome to Generative AI & LLMs',
            duration: '15 mins',
            videoUrl: 'https://www.youtube.com/embed/_ZvnD73m40o',
            content: `
# Introduction to Large Language Models (LLMs)

Welcome to the **Prompt Engineering** course! In this lesson, we will cover how autoregressive language models generate text by predicting the next token.

### Key Concepts
1. **Tokens**: The basic units of text processed by models.
2. **Context Window**: The maximum amount of text the model can process at once.
3. **Probability Distributions**: How models select the next token based on training weights.

### Code Integration Example
Here is a sample using the modern \`@google/genai\` SDK on the server-side:
\`\`\`typescript
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const response = await ai.models.generateContent({
  model: 'gemini-3.5-flash',
  contents: 'Hello Gemini!'
});
console.log(response.text);
\`\`\`
            `,
            quiz: [
              {
                id: 'pe-q1',
                question: 'What is a token in the context of LLMs?',
                options: [
                  'A secure API credential',
                  'A semantic chunk of text representing words or subwords',
                  'An encrypted database primary key',
                  'A hardware processor thread'
                ],
                correctAnswer: 1
              }
            ]
          },
          {
            id: 'pe-l2',
            title: 'Structuring Instructions with Delimiters',
            duration: '20 mins',
            videoUrl: 'https://www.youtube.com/embed/mH_SjS6E_lY',
            content: `
# Lesson 2: Delimiters and Context Segmentation

To prevent prompt injection and ensure structural parsing, always separate instructions from payload data using structured delimiters (XML tags, triple backticks, etc.).

### Example Pattern:
\`\`\`xml
<system_instruction>
Summarize the user content inside the payload tags.
</system_instruction>
<payload>
[Raw user comments go here...]
</payload>
\`\`\`
            `,
            quiz: [
              {
                id: 'pe-q2',
                question: 'Why do we use explicit XML/HTML tags as delimiters in complex prompting?',
                options: [
                  'To compile the prompt to HTML structure',
                  'To separate user-generated variables from system instructions and prevent prompt injection',
                  'To format the markdown in browser',
                  'To speed up model processing times'
                ],
                correctAnswer: 1
              }
            ]
          }
        ]
      },
      {
        id: 'pe-m2',
        title: 'Advanced Reasoning Frameworks',
        lessons: [
          {
            id: 'pe-l3',
            title: 'Chain of Thought (CoT) Prompting',
            duration: '25 mins',
            videoUrl: 'https://www.youtube.com/embed/g6SgInH_Z_M',
            content: `
# Chain of Thought Reasoning

Chain of Thought (CoT) prompting encourages models to generate intermediate reasoning steps before arriving at a final answer. This is highly effective for mathematics, logic, and code generation.

### Prompt Formulation:
* "Solve this problem. Step 1: Let's think step by step..."
            `,
            quiz: [
              {
                id: 'pe-q3',
                question: 'What is the primary benefit of Chain of Thought prompting?',
                options: [
                  'It reduces the cost per token',
                  'It forces the model to layout thinking tokens, improving complex reasoning performance',
                  'It guarantees 100% factual accuracy',
                  'It bypasses safety content filters'
                ],
                correctAnswer: 1
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'sys-design',
    title: 'Advanced System Design & Scalability',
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
        id: 'sd-m1',
        title: 'Distributed Systems Foundations',
        lessons: [
          {
            id: 'sd-l1',
            title: 'The CAP Theorem & Tradeoffs',
            duration: '30 mins',
            videoUrl: 'https://www.youtube.com/embed/TXJP0gzCXFQ',
            content: `
# The CAP Theorem

In distributed systems, the **CAP Theorem** states that a distributed data store can simultaneously provide at most two out of the three guarantees:
- **C**onsistency (Every read receives the most recent write)
- **A**vailability (Every non-failing node returns a response)
- **P**artition Tolerance (The system continues to operate despite node disconnects)

Because networking hardware is prone to packet loss, **Partition Tolerance (P)** is a hard requirement. Therefore, systems must choose between Consistency (CP) and Availability (AP).
            `,
            quiz: [
              {
                id: 'sd-q1',
                question: 'In a distributed network partition event, if you choose Availability (AP), what happens to the consistency of reads?',
                options: [
                  'Reads are blocked until the network partition resolves',
                  'Nodes might return stale or inconsistent data from previous states',
                  'Data is permanently corrupted',
                  'The CAP theorem is violated'
                ],
                correctAnswer: 1
              }
            ]
          }
        ]
      },
      {
        id: 'sd-m2',
        title: 'Scalable Databases & Cache Layers',
        lessons: [
          {
            id: 'sd-l2',
            title: 'Database Sharding vs Replication',
            duration: '35 mins',
            videoUrl: 'https://www.youtube.com/embed/TXJP0gzCXFQ',
            content: `
# Scaling Databases

### Database Replication
Replication copies database nodes to distribute read loads (Read Replicas). It does not increase write capacity.

### Database Sharding
Sharding partitions rows across multiple physical databases using a **Sharding Key**.
            `
          }
        ]
      }
    ]
  },
  {
    id: 'react-node',
    title: 'Full-Stack Development with React & Node',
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
        id: 'rn-m1',
        title: 'Vite & React Architecture',
        lessons: [
          {
            id: 'rn-l1',
            title: 'React 19 State Management & Hook Patterns',
            duration: '25 mins',
            videoUrl: 'https://www.youtube.com/embed/zG3hNL08Dro',
            content: `
# React State Management

In modern React applications, we manage local UI states using standard functional hooks.

### Performance Tip: Avoid Stale Closures
Never update React state directly in component render pipelines. Always use dependency arrays or functional state callbacks:
\`\`\`typescript
setCount(prev => prev + 1);
\`\`\`
            `,
            quiz: [
              {
                id: 'rn-q1',
                question: 'What is a core state management principle in React?',
                options: [
                  'Directly mutate state variables to avoid overhead',
                  'Always treat state as immutable and use the official state setter function',
                  'Only use global states for everything',
                  'Re-render the app manually via window.reload()'
                ],
                correctAnswer: 1
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'ai-networks',
    title: 'Neural Networks & Deep Learning',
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
        id: 'nn-m1',
        title: 'Neural Network Basics',
        lessons: [
          {
            id: 'nn-l1',
            title: 'Activation Functions and Forward Propagation',
            duration: '35 mins',
            videoUrl: 'https://www.youtube.com/embed/G1P2IaBcXx8',
            content: `
# Activation Functions

Activation functions inject non-linearity into neural networks, enabling them to learn complex non-linear boundaries.

### Popular Activations
1. **Sigmoid**: Range (0, 1)
2. **ReLU (Rectified Linear Unit)**: f(x) = max(0, x)
3. **Softmax**: Normalizes logits into probabilities summing to 1.
            `
          }
        ]
      }
    ]
  },
  {
    id: 'ml-fundamentals',
    title: 'Machine Learning Algorithms & Frameworks',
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
        id: 'ml-m1',
        title: 'Supervised Learning Algorithms',
        lessons: [
          {
            id: 'ml-l1',
            title: 'Linear and Logistic Regression Models',
            duration: '25 mins',
            videoUrl: 'https://www.youtube.com/embed/ie4oGI85SAE',
            content: `
# Supervised Learning Foundations

Supervised learning algorithms find mappings between features (X) and labeled target variables (y).

### Regression vs Classification
- **Regression**: Continuous predictions (e.g. house price estimation)
- **Classification**: Categorical predictions (e.g. spam detection)
            `,
            quiz: [
              {
                id: 'ml-q1',
                question: 'Which metric is best suited for evaluating regression algorithms?',
                options: [
                  'F1-Score',
                  'Mean Squared Error (MSE)',
                  'Accuracy Score',
                  'Precision'
                ],
                correctAnswer: 1
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'devops-infra',
    title: 'DevOps Cloud Native Kubernetes & Terraform',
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
        id: 'do-m1',
        title: 'Infrastructure as Code',
        lessons: [
          {
            id: 'do-l1',
            title: 'Terraform State Management & Declarative Synaxes',
            duration: '30 mins',
            videoUrl: 'https://www.youtube.com/embed/Uf6PXnagtsg',
            content: `
# Cloud DevOps: Terraform

Declarative infrastructure allows you to version-control physical and virtual cloud assets safely.

### The Lifecycle States
1. **init**: Download provider binaries
2. **plan**: Generate dry-run changes
3. **apply**: Propagate real API cloud creations
            `
          }
        ]
      }
    ]
  },
  {
    id: 'appdev-flutter',
    title: 'Hybrid Mobile Development with Flutter',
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
        id: 'fl-m1',
        title: 'Stateful Widgets & Rendering',
        lessons: [
          {
            id: 'fl-l1',
            title: 'Welcome to Dart & Flutter Widget Trees',
            duration: '20 mins',
            videoUrl: 'https://www.youtube.com/embed/1bQwDO88Gyw',
            content: `
# Introduction to Flutter

Flutter compiles Dart directly to native ARM and x86 instructions for high fidelity and flawless 60fps animations.

### Widget Architecture
Everything in Flutter is a Widget. Standard widgets are categorized into:
- **StatelessWidget**: Immutable values
- **StatefulWidget**: Holds dynamic state loops
            `
          }
        ]
      }
    ]
  },
  {
    id: 'cyber-security',
    title: 'Penetration Testing & Network Security',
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
        id: 'cs-m1',
        title: 'Ethical Hacking Fundamentals',
        lessons: [
          {
            id: 'cs-l1',
            title: 'Port Scanning Protocols & Firewalls',
            duration: '35 mins',
            videoUrl: 'https://www.youtube.com/embed/LxPZmkyT9fc',
            content: `
# Cyber Security & Port Auditing

Learn standard reconnaissance paradigms using Nmap. Scanning is critical to identifying vulnerable system exposures.

### Standard Scans
- **TCP SYN Scan (-sS)**: Stealthy half-open connection
- **TCP Connect Scan (-sT)**: Completes the 3-way handshake
            `
          }
        ]
      }
    ]
  },
  {
    id: 'data-structures',
    title: 'Mastering Algorithms & Data Structures',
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
        id: 'ds-m1',
        title: 'Asymptotic Analysis & Trees',
        lessons: [
          {
            id: 'ds-l1',
            title: 'Big-O Notation and Time-Space Complexities',
            duration: '30 mins',
            videoUrl: 'https://www.youtube.com/embed/8hly31xKli0',
            content: `
# Algorithmic Complexity

Understand the structural performance of algorithms using standard Big-O notation.

### Essential Growth Orders
- **O(1)**: Constant Time
- **O(log N)**: Logarithmic Time (Binary Search)
- **O(N)**: Linear Time
- **O(N log N)**: Log-Linear (Merge Sort)
- **O(N²)**: Quadratic Time (Bubble Sort)
            `
          }
        ]
      }
    ]
  },
  {
    id: 'genai-agents',
    title: 'Autonomous Multi-Agent Workflows',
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
        id: 'ag-m1',
        title: 'Tool Use and Action Loops',
        lessons: [
          {
            id: 'ag-l1',
            title: 'Function Calling and Declarative Schemas',
            duration: '25 mins',
            videoUrl: 'https://www.youtube.com/embed/bTMPwUgLZf0',
            content: `
# AI Agent Tool Use

Agents operate by receiving structured schemas, invoking local execution callbacks, and routing results back inside model loops.

### Flow diagram
1. User prompt -> LLM (decides Tool Call)
2. Backend (runs real code / SQL)
3. LLM (reads returned payload and answers)
            `
          }
        ]
      }
    ]
  }
];

export const INITIAL_ROADMAPS: Roadmap[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineer Roadmap',
    description: 'Learn the modern stack of a creative web designer and modular UI architect.',
    category: 'Web Development',
    gradient: 'from-cyan-500 to-blue-600',
    steps: [
      { id: 'fe-s1', title: 'HTML5 & Semantic Structure', description: 'Master page structure, accessibility standards, and SEO tags.', topics: ['Semantic tags', 'ARIA roles', 'SEO basics'], resources: ['MDN Semantic HTML', 'web.dev Accessibility'], status: 'completed' },
      { id: 'fe-s2', title: 'Modern CSS & Tailwind', description: 'Understand Flexbox, Grid, CSS custom properties, and Tailwind utility framework.', topics: ['Flexbox', 'CSS Grid', 'Tailwind CSS', 'Responsive UI'], resources: ['Tailwind Play', 'CSS Tricks Guide'], status: 'unlocked' },
      { id: 'fe-s3', title: 'JavaScript & DOM Manipulation', description: 'Scope, closures, fetch, ES6 syntax, and asynchronous events.', topics: ['Event Loop', 'Promises & Async/Await', 'ES6 Modules'], resources: ['Eloquent JavaScript', 'You Don\'t Know JS'], status: 'locked' },
      { id: 'fe-s4', title: 'React 19 & State Architectures', description: 'Learn hooks, custom hooks, context state, and rendering optimizations.', topics: ['useState & useEffect', 'React Context', 'Virtual DOM', 'Reconciliation'], resources: ['React Dev Docs'], status: 'locked' }
    ]
  },
  {
    id: 'ai-eng',
    title: 'AI & Prompt Engineer Roadmap',
    description: 'Transform into an AI Integration Developer using LLMs and advanced model architectures.',
    category: 'Artificial Intelligence',
    gradient: 'from-purple-600 to-pink-500',
    steps: [
      { id: 'ai-s1', title: 'LLM Foundations & SDKs', description: 'Learn how generative models operate, and connect using @google/genai.', topics: ['Tokenization', 'Temperature & topK', 'SDK initialization'], resources: ['Google GenAI Quickstart'], status: 'completed' },
      { id: 'ai-s2', title: 'Advanced Prompt Architectures', description: 'Few-shot prompting, delimiters, and structured system instructions.', topics: ['Few-shot learning', 'XML Delimiters', 'JSON Schemas'], resources: ['PromptingGuide.ai'], status: 'unlocked' },
      { id: 'ai-s3', title: 'Chain of Thought & Agents', description: 'Enable autonomous task reasoning via ReAct loop and system constraints.', topics: ['Chain of Thought', 'Agentic Workflows', 'ReAct Pattern'], resources: ['LangChain Concepts'], status: 'locked' },
      { id: 'ai-s4', title: 'Retrieval Augmented Generation (RAG)', description: 'Connect LLMs to enterprise documentation using vector embeddings databases.', topics: ['Embeddings', 'Cosine Similarity', 'Vector Search'], resources: ['Pinecone RAG Tutorial'], status: 'locked' }
    ]
  },
  {
    id: 'backend',
    title: 'Backend Systems Developer',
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
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    description: 'Master the mathematical foundations, core algorithms, and deep learning pipelines to deploy production-grade models.',
    category: 'Machine Learning',
    gradient: 'from-blue-600 to-cyan-500',
    steps: [
      { id: 'ml-s1', title: 'Mathematics & Statistics Foundations', description: 'Understand linear algebra, multivariable calculus, probability, and hypothesis testing.', topics: ['Eigenvalues', 'Gradient Descent', 'Probability Distributions'], resources: ['3Blue1Brown Linear Algebra', 'Khan Academy Stats'], status: 'completed' },
      { id: 'ml-s2', title: 'Supervised & Unsupervised Learning', description: 'Explore classical algorithms with Scikit-Learn: classification, regression, and clustering.', topics: ['Random Forests', 'K-Means Clustering', 'Support Vector Machines'], resources: ['Scikit-Learn Tutorials', 'StatQuest ML Course'], status: 'unlocked' },
      { id: 'ml-s3', title: 'Deep Learning & Neural Networks', description: 'Design multi-layer perceptrons, CNNs, RNNs, and implement them in PyTorch or TensorFlow.', topics: ['Backpropagation', 'Convolutional Layers', 'Optimizers (Adam, SGD)'], resources: ['Deep Learning Specialization Coursera', 'PyTorch Official Guides'], status: 'locked' },
      { id: 'ml-s4', title: 'MLOps & Model Deployment', description: 'Package and deploy models as scalable APIs, monitor prediction drift, and version datasets.', topics: ['Dockerizing Models', 'FastAPI Model Wrappers', 'DVC (Data Version Control)'], resources: ['Made With ML (Goku Mohandas)'], status: 'locked' }
    ]
  },
  {
    id: 'cybersec-roadmap',
    title: 'Cyber Security Specialist',
    description: 'Transform into a security analyst, penetration tester, or defensive architect securing enterprise systems.',
    category: 'Cyber Security',
    gradient: 'from-red-600 to-amber-600',
    steps: [
      { id: 'cs-s1', title: 'Networking Protocols & Linux Essentials', description: 'Master TCP/IP subnetting, firewalls, and absolute command-line power.', topics: ['TCP/IP Stack', 'DNS Records', 'SSH & Bash Scripting'], resources: ['OverTheWire (Wargames)', 'Network+ Syllabus'], status: 'completed' },
      { id: 'cs-s2', title: 'Ethical Hacking & Web App Sec', description: 'Identify and mitigate key security flaws like OWASP Top 10 vulnerabilities.', topics: ['SQL Injection', 'Cross-Site Scripting (XSS)', 'Broken Auth'], resources: ['PortSwigger Web Security Academy'], status: 'unlocked' },
      { id: 'cs-s3', title: 'Cryptography & Hardening', description: 'Apply public key infrastructures, symmetric/asymmetric encryptions, and server security standards.', topics: ['RSA & AES', 'TLS/SSL Handshakes', 'IAM & RBAC'], resources: ['Cryptopals Challenges'], status: 'locked' }
    ]
  },
  {
    id: 'cloud-devops',
    title: 'Cloud DevOps Engineer',
    description: 'Build scalable architectures, automate deployments, and manage infrastructure as code across cloud platforms.',
    category: 'Cloud Computing',
    gradient: 'from-blue-500 to-emerald-500',
    steps: [
      { id: 'cde-s1', title: 'Linux & Networking Basics', description: 'Master the command line, scripting, and understand how the internet works.', topics: ['Bash Scripting', 'SSH', 'TCP/IP'], resources: ['Linux Journey', 'Networking Basics'], status: 'completed' },
      { id: 'cde-s2', title: 'Containers & Orchestration', description: 'Package applications using Docker and manage them at scale with Kubernetes.', topics: ['Dockerfiles', 'Kubernetes Pods', 'Helm Charts'], resources: ['Docker Documentation', 'Kubernetes in Action'], status: 'unlocked' },
      { id: 'cde-s3', title: 'CI/CD & Infrastructure as Code', description: 'Automate build pipelines and provision resources using Terraform.', topics: ['GitHub Actions', 'Jenkins', 'Terraform'], resources: ['HashiCorp Learn', 'CI/CD Best Practices'], status: 'locked' }
    ]
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Developer',
    description: 'Create beautiful, native, and cross-platform mobile applications for iOS and Android devices.',
    category: 'Mobile Development',
    gradient: 'from-orange-500 to-pink-500',
    steps: [
      { id: 'md-s1', title: 'Programming Fundamentals', description: 'Learn object-oriented programming with Swift or Kotlin/Dart.', topics: ['Variables & Loops', 'Classes & Objects', 'Functions'], resources: ['Swift.org', 'Dart Tour'], status: 'completed' },
      { id: 'md-s2', title: 'UI Layouts & Navigation', description: 'Build responsive screens and fluid navigation flows.', topics: ['Flexbox / ConstraintLayout', 'State Management', 'Routing'], resources: ['React Native Docs', 'Flutter UI Guide'], status: 'unlocked' },
      { id: 'md-s3', title: 'APIs & Local Storage', description: 'Connect your app to internet services and persist data locally.', topics: ['REST APIs', 'SQLite / CoreData', 'Async Storage'], resources: ['Networking in iOS/Android'], status: 'locked' }
    ]
  }
];

export const INITIAL_PROBLEMS: CodingProblem[] = [
  {
    id: 'prob-fizzbuzz',
    title: 'FizzBuzz Classic',
    difficulty: 'Easy',
    category: 'Basic Logic',
    description: 'Write a function that returns an array of strings representing numbers from 1 to n. For multiples of three, add "Fizz" instead of the number, and for the multiples of five, add "Buzz". For numbers which are multiples of both three and five, add "FizzBuzz".',
    examples: [
      { input: 'n = 5', output: '["1", "2", "Fizz", "4", "Buzz"]', explanation: '3 is divisible by 3 (Fizz), 5 is divisible by 5 (Buzz).' }
    ],
    hints: ['Use the remainder (%) operator to check divisibility.', 'Check for 15 (both 3 and 5) first, or combine the conditions.'],
    defaultCode: {
      javascript: `function fizzBuzz(n) {\n  // Write your code here\n  const result = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) result.push("FizzBuzz");\n    else if (i % 3 === 0) result.push("Fizz");\n    else if (i % 5 === 0) result.push("Buzz");\n    else result.push(i.toString());\n  }\n  return result;\n}`,
      python: `def fizzBuzz(n):\n    # Write your code here\n    result = []\n    for i in range(1, n + 1):\n        if i % 15 == 0:\n            result.append("FizzBuzz")\n        elif i % 3 == 0:\n            result.append("Fizz")\n        elif i % 5 == 0:\n            result.append("Buzz")\n        else:\n            result.append(str(i))\n    return result`
    },
    solution: `function fizzBuzz(n) {\n  const result = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) result.push("FizzBuzz");\n    else if (i % 3 === 0) result.push("Fizz");\n    else if (i % 5 === 0) result.push("Buzz");\n    else result.push(i.toString());\n  }\n  return result;\n}`,
    discussion: [
      { id: 'dfb-1', user: 'Dev Guru', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100', content: 'The absolute classic entry point for coding interviews! Simple yet elegant.', date: 'Just now', likes: 5 }
    ]
  },
  {
    id: 'prob-palindrome',
    title: 'Palindrome Check',
    difficulty: 'Easy',
    category: 'Strings',
    description: 'Given a string s, return true if it is a palindrome (reads the same forward and backward, ignoring case and non-alphanumeric characters), and false otherwise.',
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' }
    ],
    hints: ['Clean the string first using regular expressions to keep only lowercase letters/digits.', 'Use two pointers starting at the beginning and end, moving inward.'],
    defaultCode: {
      javascript: `function isPalindrome(s) {\n  // Write your code here\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");\n  return clean === clean.split("").reverse().join("");\n}`,
      python: `def isPalindrome(s):\n    # Write your code here\n    clean = "".join(c.lower() for c in s if c.isalnum())\n    return clean == clean[::-1]`
    },
    solution: `function isPalindrome(s) {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");\n  let left = 0, right = clean.length - 1;\n  while (left < right) {\n    if (clean[left] !== clean[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}`,
    discussion: []
  },
  {
    id: 'prob-findmax',
    title: 'Find Maximum in Array',
    difficulty: 'Easy',
    category: 'Arrays',
    description: 'Given an array of numbers, write a function that returns the largest number in the array. If the array is empty, return null.',
    examples: [
      { input: 'nums = [3, 9, 1, 14, 5]', output: '14' }
    ],
    hints: ['Initialize a tracking variable with the first element or negative infinity.', 'Loop through each number, updating the tracking variable if the current number is larger.'],
    defaultCode: {
      javascript: `function findMax(nums) {\n  // Write your code here\n  if (!nums.length) return null;\n  let max = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    if (nums[i] > max) max = nums[i];\n  }\n  return max;\n}`
    },
    solution: `function findMax(nums) {\n  if (!nums || nums.length === 0) return null;\n  return Math.max(...nums);\n}`,
    discussion: []
  },
  {
    id: 'prob-1',
    title: 'Reverse a Linked List',
    difficulty: 'Easy',
    category: 'Arrays',
    description: 'Given the head of a singly linked list, reverse the list, and return its new head pointer.',
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]', explanation: 'The pointers are redirected in the opposite direction.' }
    ],
    hints: ['Use an iterative approach with three pointers: prev, curr, and next.', 'Save curr.next before modifying curr.next pointer.'],
    defaultCode: {
      javascript: `function reverseList(head) {\n  // Write your code here\n  let prev = null;\n  let curr = head;\n  while (curr) {\n    let nextTemp = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = nextTemp;\n  }\n  return prev;\n}`,
      python: `def reverseList(head):\n    # Write your code here\n    prev = None\n    curr = head\n    while curr:\n        next_node = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_node\n    return prev`
    },
    solution: `// Elegant iterative O(N) Time and O(1) Space solution:\nfunction reverseList(head) {\n  let prev = null;\n  let curr = head;\n  while (curr) {\n    let nextTemp = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = nextTemp;\n  }\n  return prev;\n}`,
    discussion: [
      { id: 'd1', user: 'Alex C.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100', content: 'Very clean solution! It runs in linear time. Essential interview question.', date: '3 hours ago', likes: 12 }
    ]
  },
  {
    id: 'prob-2',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' }
    ],
    hints: ['Try using a Hash Map to store the numbers you have visited and their indices.'],
    defaultCode: {
      javascript: `function twoSum(nums, target) {\n  // Write your code here\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}`
    },
    solution: `function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
    discussion: [
      { id: 'd2', user: 'Julia R.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', content: 'HashMap solution achieves O(N) complexity. Love it.', date: 'Yesterday', likes: 24 }
    ]
  },
  {
    id: 'prob-3',
    title: 'Longest Palindromic Substring',
    difficulty: 'Medium',
    category: 'Strings',
    description: 'Given a string s, return the longest palindromic substring in s. A palindrome is a string that reads the same backward as forward.',
    examples: [
      { input: 's = "babad"', output: '"bab"', explanation: '"aba" is also a valid answer.' }
    ],
    hints: ['You can expand around each character as a potential center.', 'Be sure to check both odd-length and even-length palindromes.'],
    defaultCode: {
      javascript: `function longestPalindrome(s) {\n  // Write your code here\n}`
    },
    solution: `function longestPalindrome(s) {\n  if (!s || s.length < 1) return "";\n  let start = 0, end = 0;\n  function expandAroundCenter(left, right) {\n    while (left >= 0 && right < s.length && s[left] === s[right]) {\n      left--;\n      right++;\n    }\n    return right - left - 1;\n  }\n  for (let i = 0; i < s.length; i++) {\n    let len1 = expandAroundCenter(i, i);\n    let len2 = expandAroundCenter(i, i + 1);\n    let len = Math.max(len1, len2);\n    if (len > end - start) {\n      start = i - Math.floor((len - 1) / 2);\n      end = i + Math.floor(len / 2);\n    }\n  }\n  return s.substring(start, end + 1);\n}`,
    discussion: []
  },
  {
    id: 'prob-anagram',
    title: 'Valid Anagram',
    difficulty: 'Easy',
    category: 'Strings',
    description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.',
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' },
      { input: 's = "rat", t = "car"', output: 'false' }
    ],
    hints: ['If lengths are different, they cannot be anagrams.', 'You can sort both strings and compare them, or count characters using a frequency map.'],
    defaultCode: {
      javascript: `function isAnagram(s, t) {\n  // Write your code here\n  if (s.length !== t.length) return false;\n  const count = {};\n  for (let char of s) {\n    count[char] = (count[char] || 0) + 1;\n  }\n  for (let char of t) {\n    if (!count[char]) return false;\n    count[char]--;\n  }\n  return true;\n}`,
      python: `def isAnagram(s, t):\n    # Write your code here\n    if len(s) != len(t):\n        return False\n    return sorted(s) == sorted(t)`
    },
    solution: `function isAnagram(s, t) {\n  if (s.length !== t.length) return false;\n  const count = {};\n  for (let char of s) {\n    count[char] = (count[char] || 0) + 1;\n  }\n  for (let char of t) {\n    if (!count[char]) return false;\n    count[char]--;\n  }\n  return true;\n}`,
    discussion: []
  },
  {
    id: 'prob-fibonacci',
    title: 'Fibonacci Number',
    difficulty: 'Easy',
    category: 'Basic Logic',
    description: 'The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1. Given n, calculate F(n).',
    examples: [
      { input: 'n = 4', output: '3', explanation: 'F(4) = F(3) + F(2) = 2 + 1 = 3.' }
    ],
    hints: ['Solve recursively (though slow without memoization), or iteratively using two tracking variables.', 'With the iterative approach, build from bottom up starting with F(0)=0 and F(1)=1.'],
    defaultCode: {
      javascript: `function fib(n) {\n  // Write your code here\n  if (n <= 1) return n;\n  let a = 0, b = 1;\n  for (let i = 2; i <= n; i++) {\n    let temp = a + b;\n    a = b;\n    b = temp;\n  }\n  return b;\n}`,
      python: `def fib(n):\n    # Write your code here\n    if n <= 1: return n\n    a, b = 0, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b`
    },
    solution: `function fib(n) {\n  if (n <= 1) return n;\n  let prev2 = 0, prev1 = 1;\n  for (let i = 2; i <= n; i++) {\n    let current = prev1 + prev2;\n    prev2 = prev1;\n    prev1 = current;\n  }\n  return prev1;\n}`,
    discussion: []
  },
  {
    id: 'prob-factorial',
    title: 'Factorial Calculator',
    difficulty: 'Easy',
    category: 'Basic Logic',
    description: 'Write a function that calculates the factorial of a non-negative integer n. The factorial of n (denoted as n!) is the product of all positive integers less than or equal to n.',
    examples: [
      { input: 'n = 5', output: '120', explanation: '5! = 5 * 4 * 3 * 2 * 1 = 120.' }
    ],
    hints: ['The factorial of 0 is 1.', 'You can compute this using a simple for loop from 1 to n, or recursively.'],
    defaultCode: {
      javascript: `function factorial(n) {\n  // Write your code here\n  if (n === 0 || n === 1) return 1;\n  let result = 1;\n  for (let i = 2; i <= n; i++) {\n    result *= i;\n  }\n  return result;\n}`,
      python: `def factorial(n):\n    # Write your code here\n    if n <= 1: return 1\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result`
    },
    solution: `function factorial(n) {\n  if (n === 0 || n === 1) return 1;\n  let result = 1;\n  for (let i = 2; i <= n; i++) {\n    result *= i;\n  }\n  return result;\n}`,
    discussion: []
  },
  {
    id: 'prob-chunkarray',
    title: 'Chunk Array',
    difficulty: 'Easy',
    category: 'Arrays',
    description: 'Given an array and a chunk size, divide the array into subarrays where each subarray is of length size. The last subarray may contain fewer than size elements.',
    examples: [
      { input: 'arr = [1, 2, 3, 4, 5], size = 2', output: '[[1, 2], [3, 4], [5]]' }
    ],
    hints: ['You can use the Array.prototype.slice() method inside a loop.', 'Increment your loop counter by the chunk size on each iteration.'],
    defaultCode: {
      javascript: `function chunk(arr, size) {\n  // Write your code here\n  const chunked = [];\n  for (let i = 0; i < arr.length; i += size) {\n    chunked.push(arr.slice(i, i + size));\n  }\n  return chunked;\n}`,
      python: `def chunk(arr, size):\n    # Write your code here\n    return [arr[i:i + size] for i in range(0, len(arr), size)]`
    },
    solution: `function chunk(arr, size) {\n  const chunked = [];\n  for (let i = 0; i < arr.length; i += size) {\n    chunked.push(arr.slice(i, i + size));\n  }\n  return chunked;\n}`,
    discussion: []
  },
  {
    id: 'prob-removeduplicates',
    title: 'Remove Duplicates from Array',
    difficulty: 'Easy',
    category: 'Arrays',
    description: 'Given an array of values, return a new array with all duplicate values removed, keeping only the first occurrence of each element.',
    examples: [
      { input: 'arr = [1, 2, 2, 3, 4, 4, 1]', output: '[1, 2, 3, 4]' }
    ],
    hints: ['JavaScript Set is a collection of unique values.', 'You can convert an array to a Set and then back to an array using the spread operator.'],
    defaultCode: {
      javascript: `function removeDuplicates(arr) {\n  // Write your code here\n  return [...new Set(arr)];\n}`,
      python: `def removeDuplicates(arr):\n    # Write your code here\n    # Note: in Python 3.7+ standard dictionaries preserve insertion order\n    return list(dict.fromkeys(arr))`
    },
    solution: `function removeDuplicates(arr) {\n  return Array.from(new Set(arr));\n}`,
    discussion: []
  },
  {
    id: 'prob-countvowels',
    title: 'Count Vowels',
    difficulty: 'Easy',
    category: 'Strings',
    description: 'Given a string str, return the count of vowels (a, e, i, o, u) present in the string. Case should be ignored.',
    examples: [
      { input: 'str = "Aspireya Network"', output: '6', explanation: 'Vowels: A, i, e, a, e, o (6 in total)' }
    ],
    hints: ['Convert the string to lowercase first.', 'Check each character against a string or set of vowels, or use a regular expression.'],
    defaultCode: {
      javascript: `function countVowels(str) {\n  // Write your code here\n  const matches = str.match(/[aeiou]/gi);\n  return matches ? matches.length : 0;\n}`,
      python: `def countVowels(s):\n    # Write your code here\n    vowels = set("aeiouAEIOU")\n    return sum(1 for char in s if char in vowels)`
    },
    solution: `function countVowels(str) {\n  const matches = str.match(/[aeiou]/gi);\n  return matches ? matches.length : 0;\n}`,
    discussion: []
  }
];
