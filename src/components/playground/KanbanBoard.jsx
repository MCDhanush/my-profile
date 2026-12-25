import { useState } from 'react'
import { motion } from 'framer-motion'

const initialColumns = {
  todo: { label: 'To Do', cards: ['Design agent memory schema', 'Wire up MCP auth'] },
  inProgress: { label: 'In Progress', cards: ['Build workflow node versioning'] },
  done: { label: 'Done', cards: ['Ship AI code review to prod'] },
}

export default function KanbanBoard() {
  const [columns, setColumns] = useState(initialColumns)
  const [dragging, setDragging] = useState(null)
  const [overColumn, setOverColumn] = useState(null)

  function handleDrop(targetColId) {
    if (!dragging) return
    const { colId, card } = dragging
    if (colId === targetColId) {
      setDragging(null)
      setOverColumn(null)
      return
    }
    setColumns((prev) => ({
      ...prev,
      [colId]: { ...prev[colId], cards: prev[colId].cards.filter((c) => c !== card) },
      [targetColId]: { ...prev[targetColId], cards: [...prev[targetColId].cards, card] },
    }))
    setDragging(null)
    setOverColumn(null)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {Object.entries(columns).map(([colId, col]) => (
        <div
          key={colId}
          onDragOver={(e) => {
            e.preventDefault()
            setOverColumn(colId)
          }}
          onDragLeave={() => setOverColumn((c) => (c === colId ? null : c))}
          onDrop={() => handleDrop(colId)}
          className={`rounded-lg bg-navy-light p-3 min-h-[220px] transition-colors ${
            overColumn === colId ? 'ring-1 ring-teal' : ''
          }`}
        >
          <p className="font-mono text-[10px] text-slate uppercase tracking-widest mb-3 px-1">
            {col.label} · {col.cards.length}
          </p>
          <div className="space-y-2">
            {col.cards.map((card) => (
              <motion.div
                key={card}
                layout
                draggable
                onDragStart={() => setDragging({ colId, card })}
                onDragEnd={() => setDragging(null)}
                whileHover={{ y: -2 }}
                className="rounded-md bg-navy border border-navy-lightest px-3 py-2.5 text-xs text-slate-light cursor-grab active:cursor-grabbing"
              >
                {card}
              </motion.div>
            ))}
            {col.cards.length === 0 && (
              <p className="text-slate text-xs italic px-1">Drop here</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
