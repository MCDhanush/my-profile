import { useState } from 'react'
import { motion } from 'framer-motion'

const STATES = {
  idle: { label: 'Idle', x: 20, y: 90, transitions: { run: 'running' } },
  running: { label: 'Running', x: 220, y: 20, transitions: { succeed: 'success', fail: 'error', reset: 'idle' } },
  success: { label: 'Success', x: 420, y: 20, transitions: { reset: 'idle' } },
  error: { label: 'Error', x: 420, y: 160, transitions: { retry: 'running', reset: 'idle' } },
}

const COLORS = {
  idle: '#8892b0',
  running: '#64ffda',
  success: '#4ade80',
  error: '#f87171',
}

export default function StateMachine() {
  const [current, setCurrent] = useState('idle')
  const node = STATES[current]

  return (
    <div className="rounded-lg bg-navy-light p-6">
      <svg viewBox="0 0 520 220" className="w-full h-48">
        {Object.entries(STATES).map(([id, s]) => (
          <g key={id}>
            <motion.rect
              x={s.x}
              y={s.y}
              width="100"
              height="40"
              rx="8"
              fill="#0a192f"
              stroke={COLORS[id]}
              strokeWidth={current === id ? 2.5 : 1.2}
              animate={{ opacity: current === id ? 1 : 0.5 }}
            />
            <text
              x={s.x + 50}
              y={s.y + 25}
              textAnchor="middle"
              fontSize="12"
              fontFamily="monospace"
              fill="#ccd6f6"
            >
              {s.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-4 flex flex-wrap gap-2">
        {Object.entries(node.transitions).map(([action, target]) => (
          <button
            key={action}
            onClick={() => setCurrent(target)}
            className="rounded-md border border-teal/50 px-3 py-1.5 font-mono text-xs text-teal hover:bg-teal/10 transition"
          >
            {action}()
          </button>
        ))}
      </div>
      <p className="mt-3 font-mono text-[10px] text-slate uppercase tracking-widest">
        Current state: <span className="text-slate-light">{current}</span>
      </p>
    </div>
  )
}
