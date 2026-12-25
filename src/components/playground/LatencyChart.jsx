import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const POINTS = 12

function seededData(load) {
  return Array.from({ length: POINTS }, (_, i) => {
    const base = 30 + Math.sin(i * 0.8) * 20
    const noise = Math.sin(i * 12.9) * 10
    return Math.max(8, base + noise * (load / 50))
  })
}

export default function LatencyChart() {
  const [load, setLoad] = useState(50)
  const data = useMemo(() => seededData(load), [load])
  const max = Math.max(...data)

  return (
    <div className="rounded-lg bg-navy-light p-6">
      <div className="flex items-center justify-between mb-5">
        <p className="font-mono text-xs text-slate uppercase tracking-widest">
          Simulated agent latency (ms)
        </p>
        <p className="font-mono text-xs text-teal">Load: {load}%</p>
      </div>

      <div className="flex items-end gap-2 h-36">
        {data.map((v, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t bg-teal/70"
            animate={{ height: `${(v / max) * 100}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          />
        ))}
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={load}
        onChange={(e) => setLoad(Number(e.target.value))}
        className="w-full mt-5 accent-teal"
        aria-label="Simulated load"
      />
    </div>
  )
}
