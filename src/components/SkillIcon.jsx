import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiGo,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiGit,
  SiDocker,
  SiApachekafka,
  SiNatsdotio,
  SiLangchain,
  SiN8N,
} from 'react-icons/si'
import { TbBrain, TbPlug, TbDatabaseSearch, TbRobot } from 'react-icons/tb'
import { PiSparkleFill } from 'react-icons/pi'

const ICONS = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  nestjs: SiNestjs,
  hono: PiSparkleFill,
  go: SiGo,
  python: SiPython,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  redis: SiRedis,
  git: SiGit,
  docker: SiDocker,
  kafka: SiApachekafka,
  nats: SiNatsdotio,
  langchain: SiLangchain,
  n8n: SiN8N,
  openai: TbRobot,
  ai: TbBrain,
  mcp: TbPlug,
  rag: TbDatabaseSearch,
  claude: PiSparkleFill,
}

export default function SkillIcon({ icon, className = 'h-6 w-6' }) {
  const Icon = ICONS[icon] || PiSparkleFill
  return <Icon className={className} aria-hidden="true" />
}
