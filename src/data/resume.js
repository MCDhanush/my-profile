export const profile = {
  name: 'Dhanush M C',
  role: 'Software Engineer',
  tagline: 'I build agentic AI systems and scalable web apps.',
  location: 'Chennai, India',
  email: 'dhanushmc93@gmail.com',
  phone: '+91 8754513497',
  summary:
    'Software Engineer with 3 years of full-stack experience, including 2 years in a high-growth startup and exposure within an MNC. Specializes in React.js, TypeScript, Node.js, Go, and MongoDB, building scalable web applications and REST APIs. Builds agentic AI systems in production (AI agents, agent memory, MCP, RAG, LLM workflows) and works alongside AI coding assistants daily to ship new features faster.',
  resumeUrl: '/resume.pdf',
}

export const socials = [
  { name: 'GitHub', url: 'https://github.com/', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/', icon: 'linkedin' },
  { name: 'Email', url: 'mailto:dhanushmc93@gmail.com', icon: 'email' },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const experience = [
  {
    company: 'Uniphore',
    title: 'Software Engineer II',
    range: 'Nov 2025 — Present',
    points: [
      'Sole frontend engineer on the agentic workflow platform: owned and maintained the entire React.js frontend while simultaneously building features in the backend project, delivering end-to-end functionality across both.',
      'Developed a visual workflow automation engine in React.js with triggers, chat triggers, AI agent nodes, code nodes, and custom nodes for configurable workflow creation and execution.',
      'Built reusable React.js workflow and chat packages with custom node versioning, publishing, and Semantic Release for automated package management.',
      'Developed backend integrations using NATS messaging between workflow services; contributed to agent memory and task management for AI-driven workflows.',
      'Supported Autonom8 (A8) and Uniphore products as a shared engineering resource after the acquisition, handling production issues, critical bug fixes, and feature development.',
      'Partnered with AI coding assistants (Claude, OpenAI) to take new workflow and agent features from prototype to production faster.',
    ],
  },
  {
    company: 'Autonom8',
    title: 'Software Developer',
    range: 'Nov 2023 — Nov 2025',
    points: [
      'Developed features for Autonom8, a low-code workflow platform, using React.js, Node.js, PostgreSQL, Docker, Tailwind CSS, and BPMN/Camunda to build dynamic forms and business process journeys.',
      'Built microservices and reusable platform packages, including a database/data storage package, improving platform modularity.',
      'Collaborated within a 5-member team, mentoring junior developers on implementation, architecture, and troubleshooting; worked directly with customers to resolve production issues.',
      'Built Playwright automated tests for critical workflows; performed security and dependency checks, including upgrading applications from Node.js 12 to Node.js 18.',
      'Optimized React.js performance by reducing unnecessary re-renders, improving API request handling, and preventing repeated microservice requests for static resources.',
    ],
  },
]

export const projects = [
  {
    name: 'PAE',
    description:
      'Interactive quiz platform for creating quizzes, publishing to a marketplace, and hosting real-time multiplayer games.',
    tags: ['React', 'TypeScript', 'Go', 'MongoDB', 'Redis', 'MQTT'],
    liveUrl: 'https://pae-xi-five.vercel.app/',
    githubUrl: 'https://github.com/MCDhanush/pae',
  },
  {
    name: 'Syncora',
    description:
      'A private "watch room" for synchronized screen sharing, voice, and real-time chat — built with WebRTC (LiveKit) and MQTT.',
    tags: ['React', 'TypeScript', 'Go', 'LiveKit/WebRTC', 'MongoDB', 'MQTT'],
    liveUrl: 'https://funwith-v-id.vercel.app/',
    githubUrl: 'https://github.com/MCDhanush/syncora',
  },
  {
    name: 'Chennai-events',
    description: 'Event management platform for customer discovery and bookings.',
    tags: ['React', 'Node.js', 'Docker'],
    liveUrl: 'https://chennai-events.vercel.app/',
    githubUrl: 'https://github.com/MCDhanush/chennai_events',
  },
  {
    name: 'LMS',
    description: 'Udemy-style learning platform for hosting and consuming online courses.',
    tags: ['Next.js', 'TypeScript', 'Redux'],
    liveUrl: 'https://server-lms.vercel.app/',
    githubClientUrl: 'https://github.com/MCDhanush/lms-client',
    githubServerUrl: 'https://github.com/MCDhanush/lms-server',
  },
]

export const skillGroups = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Hono', icon: 'hono' },
      { name: 'Go', icon: 'go' },
      { name: 'Python', icon: 'python' },
    ],
  },
  {
    label: 'Databases & Tools',
    skills: [
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Redis', icon: 'redis' },
      { name: 'Git', icon: 'git' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Kafka', icon: 'kafka' },
      { name: 'NATS', icon: 'nats' },
    ],
  },
  {
    label: 'Agentic AI / LLM',
    skills: [
      { name: 'AI Agents', icon: 'ai' },
      { name: 'MCP', icon: 'mcp' },
      { name: 'RAG', icon: 'rag' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'n8n', icon: 'n8n' },
      { name: 'OpenAI', icon: 'openai' },
      { name: 'Claude', icon: 'claude' },
    ],
  },
]

export const education = [
  { degree: 'MCA', school: 'Bharathiar University', range: '2024 — Present' },
  { degree: 'MBA', school: 'Pondicherry University', range: '2022 — 2024' },
  { degree: 'B.Com', school: 'Guru Nanak College', range: '2019 — 2022' },
]
