import { motion } from 'framer-motion'

export default function GradientToy() {
  return (
    <div className="relative h-48 rounded-lg overflow-hidden bg-navy-light">
      <motion.div
        className="absolute h-40 w-40 rounded-full blur-3xl"
        style={{ background: '#64ffda', opacity: 0.35 }}
        animate={{ x: [0, 260, 40, 0], y: [0, 40, 100, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute h-32 w-32 rounded-full blur-3xl"
        style={{ background: '#8892b0', opacity: 0.3 }}
        animate={{ x: [200, 20, 180, 200], y: [60, 10, 90, 60] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative h-full flex items-center justify-center font-mono text-xs text-slate-lightest/60">
        hover-free, just vibes
      </div>
    </div>
  )
}
