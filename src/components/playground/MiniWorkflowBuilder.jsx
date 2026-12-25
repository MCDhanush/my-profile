import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const initialNodes = [
  { id: 'trigger', label: 'Trigger', x: 20, y: 90 },
  { id: 'agent', label: 'AI Agent', x: 220, y: 20 },
  { id: 'tool', label: 'MCP Tool', x: 420, y: 90 },
]

const edges = [
  ['trigger', 'agent'],
  ['agent', 'tool'],
]

export default function MiniWorkflowBuilder() {
  const [nodes, setNodes] = useState(initialNodes)
  const containerRef = useRef(null)

  function nodeById(id) {
    return nodes.find((n) => n.id === id)
  }

  function handleDragEnd(id, _, info) {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, x: n.x + info.offset.x, y: n.y + info.offset.y } : n
      )
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative rounded-lg bg-navy-light p-4 h-64 overflow-hidden select-none"
    >
      <p className="absolute top-3 left-4 font-mono text-[10px] text-slate uppercase tracking-widest">
        Drag the nodes
      </p>
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {edges.map(([from, to], i) => {
          const a = nodeById(from)
          const b = nodeById(to)
          return (
            <line
              key={i}
              x1={a.x + 60}
              y1={a.y + 20}
              x2={b.x}
              y2={b.y + 20}
              stroke="#64ffda"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              opacity="0.6"
            />
          )
        })}
      </svg>
      {nodes.map((n) => (
        <motion.div
          key={n.id}
          drag
          dragConstraints={containerRef}
          dragMomentum={false}
          onDragEnd={(e, info) => handleDragEnd(n.id, e, info)}
          whileDrag={{ scale: 1.05, cursor: 'grabbing', zIndex: 10 }}
          initial={{ x: n.x, y: n.y }}
          className="absolute top-0 left-0 w-[120px] rounded-md bg-navy border border-teal px-3 py-2.5 text-center cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'none' }}
        >
          <span className="font-mono text-xs text-slate-lightest">{n.label}</span>
        </motion.div>
      ))}
    </div>
  )
}
