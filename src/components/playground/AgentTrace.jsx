import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STEPS = [
  { type: 'user', text: 'Find today\'s top 3 open PRs and summarize review status.' },
  { type: 'thinking', text: 'Planning: need PR list, then diff + review state per PR.' },
  { type: 'tool', text: 'call_tool("github.listPullRequests", { state: "open", limit: 3 })' },
  { type: 'result', text: '→ 3 PRs returned (#482, #479, #477)' },
  { type: 'tool', text: 'call_tool("github.getReviews", { pr: 482 })' },
  { type: 'result', text: '→ 2 approvals, 1 change requested' },
  { type: 'thinking', text: 'Have enough signal to summarize without checking every diff.' },
  { type: 'response', text: '#482 needs one more fix before merge; #479 and #477 are ready to merge.' },
]

const STYLES = {
  user: { label: 'User', color: 'text-slate-lightest', dot: 'bg-slate-lightest' },
  thinking: { label: 'Thinking', color: 'text-slate', dot: 'bg-slate' },
  tool: { label: 'Tool Call', color: 'text-teal', dot: 'bg-teal' },
  result: { label: 'Tool Result', color: 'text-slate-light', dot: 'bg-slate-light' },
  response: { label: 'Response', color: 'text-teal', dot: 'bg-teal' },
}

export default function AgentTrace() {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (visible >= STEPS.length) {
      const reset = setTimeout(() => setVisible(0), 2200)
      return () => clearTimeout(reset)
    }
    const t = setTimeout(() => setVisible((v) => v + 1), 900)
    return () => clearTimeout(t)
  }, [visible])

  return (
    <div className="rounded-lg bg-navy-light p-6 font-mono text-xs sm:text-sm min-h-[320px]">
      <AnimatePresence initial={false}>
        {STEPS.slice(0, visible).map((step, i) => {
          const s = STYLES[step.type]
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-start gap-3 py-1.5"
            >
              <span className={`mt-1 h-1.5 w-1.5 rounded-full shrink-0 ${s.dot}`} />
              <span>
                <span className={`${s.color} uppercase tracking-wide text-[10px] mr-2`}>
                  {s.label}
                </span>
                <span className="text-slate-light break-words">{step.text}</span>
              </span>
            </motion.div>
          )
        })}
      </AnimatePresence>
      {visible < STEPS.length && (
        <motion.span
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="inline-block mt-1 h-3 w-1.5 bg-teal"
        />
      )}
    </div>
  )
}
