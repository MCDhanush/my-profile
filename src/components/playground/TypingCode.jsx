import { useEffect, useState } from 'react'

const CODE = `function createAgentNode(config) {
  const { model, tools, memory } = config

  // agent nodes stay stateless; memory lives outside
  return async (input) => {
    const context = await memory.read(input.sessionId)
    const response = await model.call({ input, tools, context })
    await memory.write(input.sessionId, response)
    return response
  }
}`

function highlight(line) {
  const escaped = line
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  return escaped
    .replace(/(\/\/.*)/g, '<span class="text-slate">$1</span>')
    .replace(/(`[^`]*`|'[^']*'|"[^"]*")/g, '<span class="text-teal">$1</span>')
    .replace(
      /\b(function|const|async|await|return|let)\b/g,
      '<span class="text-[#c792ea]">$1</span>'
    )
}

export default function TypingCode() {
  const [chars, setChars] = useState(0)

  useEffect(() => {
    if (chars >= CODE.length) {
      const reset = setTimeout(() => setChars(0), 2500)
      return () => clearTimeout(reset)
    }
    const t = setTimeout(() => setChars((c) => c + 1), 18)
    return () => clearTimeout(t)
  }, [chars])

  const shown = CODE.slice(0, chars)
  const lines = shown.split('\n')

  return (
    <div className="rounded-lg bg-navy-light p-6 font-mono text-xs sm:text-sm overflow-x-auto">
      <div className="flex gap-1.5 mb-4">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
      </div>
      <pre className="whitespace-pre-wrap leading-relaxed text-slate-light min-h-[220px]">
        {lines.map((line, i) => (
          <div key={i} dangerouslySetInnerHTML={{ __html: highlight(line) || '&nbsp;' }} />
        ))}
        <span className="inline-block w-1.5 h-4 bg-teal align-middle animate-pulse" />
      </pre>
    </div>
  )
}
