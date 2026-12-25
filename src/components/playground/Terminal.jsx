import { useEffect, useRef, useState } from 'react'

const COMMANDS = {
  help: () => 'Available commands: whoami, skills, projects, contact, clear',
  whoami: () =>
    'Dhanush M C — Software Engineer @ Uniphore. Building agentic workflow UI and backend features.',
  skills: () => 'React, TypeScript, Node.js, Go, MongoDB, AI Agents, MCP, RAG.',
  projects: () => 'PAE · Syncora · Chennai-events · LMS — see the Projects section on the home page.',
  contact: () => 'dhanushmc93@gmail.com',
}

export default function Terminal() {
  const [history, setHistory] = useState([
    { type: 'system', text: 'Type "help" to see available commands.' },
  ])
  const [input, setInput] = useState('')
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [history])

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([])
      return
    }

    const handler = COMMANDS[cmd]
    const output = handler ? handler() : `command not found: ${cmd}`
    setHistory((h) => [...h, { type: 'cmd', text: raw }, { type: 'out', text: output }])
  }

  function handleSubmit(e) {
    e.preventDefault()
    runCommand(input)
    setInput('')
  }

  return (
    <div
      className="rounded-lg bg-navy-light p-5 font-mono text-xs sm:text-sm h-64 overflow-y-auto cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex gap-1.5 mb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
      </div>
      {history.map((line, i) => (
        <div key={i} className="mb-1">
          {line.type === 'cmd' && (
            <p className="text-slate-lightest">
              <span className="text-teal">dhanush@portfolio</span>:~$ {line.text}
            </p>
          )}
          {line.type === 'out' && <p className="text-slate-light whitespace-pre-wrap">{line.text}</p>}
          {line.type === 'system' && <p className="text-slate">{line.text}</p>}
        </div>
      ))}
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <span className="text-teal shrink-0">dhanush@portfolio</span>
        <span className="text-slate-light">:~$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoComplete="off"
          spellCheck="false"
          className="flex-1 bg-transparent outline-none text-slate-lightest"
          aria-label="Terminal input"
        />
      </form>
      <div ref={endRef} />
    </div>
  )
}
