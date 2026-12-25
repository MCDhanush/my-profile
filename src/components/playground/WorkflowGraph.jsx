import { motion } from 'framer-motion'

const nodes = [
  { id: 'trigger', label: 'Trigger', x: 40, y: 100 },
  { id: 'agent', label: 'AI Agent', x: 260, y: 40 },
  { id: 'memory', label: 'Memory', x: 260, y: 160 },
  { id: 'tool', label: 'MCP Tool', x: 480, y: 100 },
]

const edges = [
  ['trigger', 'agent'],
  ['trigger', 'memory'],
  ['agent', 'tool'],
  ['memory', 'agent'],
]

function nodeById(id) {
  return nodes.find((n) => n.id === id)
}

export default function WorkflowGraph() {
  return (
    <div className="rounded-lg bg-navy-light p-6 overflow-x-auto">
      <svg viewBox="0 0 560 220" className="w-full min-w-[480px] h-56">
        {edges.map(([from, to], i) => {
          const a = nodeById(from)
          const b = nodeById(to)
          return (
            <motion.line
              key={i}
              x1={a.x + 50}
              y1={a.y + 20}
              x2={b.x}
              y2={b.y + 20}
              stroke="#64ffda"
              strokeWidth="1.5"
              strokeDasharray="6 5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 1, delay: i * 0.2, repeat: Infinity, repeatType: 'reverse', repeatDelay: 1 }}
            />
          )
        })}
        {nodes.map((n, i) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <rect
              x={n.x}
              y={n.y}
              width="100"
              height="40"
              rx="8"
              fill="#0a192f"
              stroke="#64ffda"
              strokeWidth="1.5"
            />
            <text
              x={n.x + 50}
              y={n.y + 25}
              textAnchor="middle"
              fontSize="12"
              fontFamily="monospace"
              fill="#ccd6f6"
            >
              {n.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  )
}
