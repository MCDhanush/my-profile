import PageNav from '../components/PageNav.jsx'
import Footer from '../components/Footer.jsx'
import WorkflowGraph from '../components/playground/WorkflowGraph.jsx'
import TiltCard from '../components/playground/TiltCard.jsx'
import GradientToy from '../components/playground/GradientToy.jsx'
import AgentTrace from '../components/playground/AgentTrace.jsx'
import TypingCode from '../components/playground/TypingCode.jsx'
import MiniWorkflowBuilder from '../components/playground/MiniWorkflowBuilder.jsx'
import ParticleCanvas from '../components/playground/ParticleCanvas.jsx'
import Terminal from '../components/playground/Terminal.jsx'
import KanbanBoard from '../components/playground/KanbanBoard.jsx'
import LatencyChart from '../components/playground/LatencyChart.jsx'
import SwipeDeck from '../components/playground/SwipeDeck.jsx'
import StreamingChat from '../components/playground/StreamingChat.jsx'
import StateMachine from '../components/playground/StateMachine.jsx'
import { useEffect, useState } from 'react'

export default function Playground() {
  const [isMac, setIsMac] = useState(true)

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent))
  }, [])

  return (
    <div className="relative z-10 min-h-screen">
      <PageNav />
      <main className="max-w-5xl mx-auto px-6 sm:px-12 py-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-lightest">Playground</h1>
        <p className="mt-3 text-slate max-w-2xl">
          A few small interactive experiments — mostly riffs on the agentic workflow UI I
          build day-to-day, plus some general frontend craft.
        </p>
        <p className="mt-2 font-mono text-xs text-slate">
          Tip: press{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-navy-light border border-navy-lightest">
            {isMac ? '⌘K' : 'Ctrl+K'}
          </kbd>{' '}
          anywhere on this site to search.
        </p>

        <section className="mt-12">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Streaming Chat
          </h2>
          <StreamingChat />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Terminal
          </h2>
          <Terminal />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Agent Trace Simulator
          </h2>
          <AgentTrace />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Draggable Mini Workflow
          </h2>
          <MiniWorkflowBuilder />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Typing Code Snippet
          </h2>
          <TypingCode />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Workflow Graph
          </h2>
          <WorkflowGraph />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Kanban Board
          </h2>
          <KanbanBoard />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Particle Canvas
          </h2>
          <ParticleCanvas />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Latency Chart
          </h2>
          <LatencyChart />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Swipeable Card Deck
          </h2>
          <SwipeDeck />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            State Machine
          </h2>
          <StateMachine />
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Tilt Cards
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <TiltCard title="Agent Node" subtitle="LLM + tools" />
            <TiltCard title="Memory Store" subtitle="persisted context" />
            <TiltCard title="MCP Tool" subtitle="external action" />
          </div>
        </section>

        <section className="mt-16 mb-10">
          <h2 className="font-mono text-sm text-teal uppercase tracking-widest mb-4">
            Gradient Toy
          </h2>
          <GradientToy />
        </section>
      </main>
      <Footer />
    </div>
  )
}
