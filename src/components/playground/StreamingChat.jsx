import { useEffect, useRef, useState } from 'react'

const SCRIPTED = {
  hi: "Hey! I'm a scripted demo agent — ask me about Dhanush's stack, experience, or projects.",
  hello: "Hey! I'm a scripted demo agent — ask me about Dhanush's stack, experience, or projects.",
  stack: 'React, TypeScript, Node.js, Go, MongoDB on the engineering side — plus AI agents, MCP, and RAG for the agentic work.',
  skills: 'React, TypeScript, Node.js, Go, MongoDB on the engineering side — plus AI agents, MCP, and RAG for the agentic work.',
  experience: 'Software Engineer II at Uniphore (agentic workflow platform), previously Software Developer at Autonom8 for 2 years.',
  projects: 'PAE, Syncora, Chennai-events, and LMS — check the Projects section on the home page for links.',
  default: "That's outside this little demo's script — but feel free to reach out via the Contact section for a real conversation.",
}

function reply(input) {
  const key = Object.keys(SCRIPTED).find((k) => k !== 'default' && input.toLowerCase().includes(k))
  return SCRIPTED[key] || SCRIPTED.default
}

export default function StreamingChat() {
  const [messages, setMessages] = useState([
    { role: 'agent', text: "Hi! Try asking about Dhanush's stack, experience, or projects." },
  ])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  function streamText(fullText) {
    setStreaming(true)
    setMessages((m) => [...m, { role: 'agent', text: '' }])
    let i = 0
    const interval = setInterval(() => {
      i += 1
      setMessages((m) => {
        const copy = [...m]
        copy[copy.length - 1] = { role: 'agent', text: fullText.slice(0, i) }
        return copy
      })
      if (i >= fullText.length) {
        clearInterval(interval)
        setStreaming(false)
      }
    }, 16)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text || streaming) return
    setMessages((m) => [...m, { role: 'user', text }])
    setInput('')
    setTimeout(() => streamText(reply(text)), 300)
  }

  return (
    <div className="rounded-lg bg-navy-light p-5 flex flex-col h-72">
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <p
              className={`max-w-[80%] rounded-lg px-3 py-2 text-xs sm:text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-teal/15 text-slate-lightest'
                  : 'bg-navy text-slate-light border border-navy-lightest'
              }`}
            >
              {m.text}
              {m.role === 'agent' && streaming && i === messages.length - 1 && (
                <span className="inline-block w-1.5 h-3 bg-teal ml-0.5 align-middle animate-pulse" />
              )}
            </p>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about stack, experience, projects..."
          className="flex-1 rounded-md bg-navy border border-navy-lightest px-3 py-2 text-xs sm:text-sm text-slate-lightest placeholder:text-slate focus:outline-none focus:border-teal transition"
        />
        <button
          type="submit"
          disabled={streaming}
          className="rounded-md border border-teal px-3 py-2 font-mono text-xs text-teal hover:bg-teal/10 transition disabled:opacity-40"
        >
          Send
        </button>
      </form>
    </div>
  )
}
