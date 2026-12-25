import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const KONAMI = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
]

export default function EasterEgg() {
  const [active, setActive] = useState(false)
  const [buffer, setBuffer] = useState([])

  useEffect(() => {
    function handleKey(e) {
      setBuffer((prev) => {
        const next = [...prev, e.key].slice(-KONAMI.length)
        if (next.length === KONAMI.length && next.every((k, i) => k === KONAMI[i])) {
          setActive(true)
          setTimeout(() => setActive(false), 3200)
          return []
        }
        return next
      })
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/95 pointer-events-none overflow-hidden"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-teal font-mono text-xs"
              initial={{ y: -40, x: Math.random() * window.innerWidth, opacity: 0 }}
              animate={{ y: window.innerHeight + 40, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2 + Math.random() * 1.5, delay: Math.random() * 0.6 }}
            >
              {'<AgentNode/>'}
            </motion.span>
          ))}
          <motion.p
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-teal text-lg sm:text-2xl text-center px-6"
          >
            🎉 You found the easter egg. Hire this engineer.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
