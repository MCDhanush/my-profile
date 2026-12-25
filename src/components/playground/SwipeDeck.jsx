import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SkillIcon from '../SkillIcon.jsx'

const CARDS = [
  { name: 'React', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Go', icon: 'go' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'AI Agents', icon: 'ai' },
]

export default function SwipeDeck() {
  const [deck, setDeck] = useState(CARDS)

  function swipe(dir) {
    setDeck((prev) => {
      const [first, ...rest] = prev
      return [...rest, first]
    })
  }

  return (
    <div className="rounded-lg bg-navy-light p-6 flex flex-col items-center">
      <div className="relative h-48 w-56">
        <AnimatePresence initial={false}>
          {deck.slice(0, 3).map((card, i) => (
            <motion.div
              key={card.name}
              drag={i === 0 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 80) swipe(info.offset.x > 0 ? 'right' : 'left')
              }}
              initial={{ scale: 0.9, y: 10, opacity: 0 }}
              animate={{
                scale: 1 - i * 0.05,
                y: i * 10,
                opacity: 1,
                zIndex: 3 - i,
              }}
              exit={{ x: 300, opacity: 0, rotate: 15 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="absolute inset-0 rounded-xl bg-navy border border-navy-lightest flex flex-col items-center justify-center gap-3 shadow-xl cursor-grab active:cursor-grabbing"
              style={{ touchAction: 'pan-y' }}
            >
              <SkillIcon icon={card.icon} className="h-10 w-10 text-teal" />
              <span className="font-mono text-sm text-slate-lightest">{card.name}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className="mt-4 font-mono text-[10px] text-slate uppercase tracking-widest">
        Drag to swipe
      </p>
    </div>
  )
}
