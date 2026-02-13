import './App.css'

const tickerItems = [
  'Claude Code', 'OpenHands', 'MCP Servers', 'Multi-Agent Systems',
  'Computer Use', 'Workflow Automation', 'Deep Research Agents', 'Content Pipelines',
]

const problems = [
  {
    icon: '\u{1F6E0}',
    title: 'Tool Paralysis',
    desc: 'Claude, GPT, LangChain, CrewAI, n8n, Make — hundreds of tools, zero clarity on what actually works for YOUR use case.',
  },
  {
    icon: '\u{1F4B8}',
    title: 'Agencies Want \u20B925L+',
    desc: 'Traditional AI dev shops quote massive budgets and 3-month timelines to build what can be composed from existing tools in days.',
  },
  {
    icon: '\u26A1',
    title: 'Demos \u2260 Production',
    desc: "Your team tried ChatGPT. Cool. But getting agents to reliably handle real business processes is a completely different game.",
  },
]

const services = [
  {
    num: '01', title: 'Coding Agents',
    desc: 'Ship 3x faster without hiring. Agents that write, test, review, and deploy code across your codebase.',
    tools: ['Claude Code', 'OpenHands', 'GitHub'],
  },
  {
    num: '02', title: 'Content Pipelines',
    desc: 'Automated video, blog, and social content creation. From script to published — with minimal human input.',
    tools: ['Remotion', 'Voice AI', 'Claude'],
  },
  {
    num: '03', title: 'Research & Analysis',
    desc: 'Market research, competitor analysis, and data synthesis that used to take weeks — done in hours.',
    tools: ['Deep Research', 'Web Scraping', 'MCP'],
  },
  {
    num: '04', title: 'Business Automation',
    desc: 'Customer support, document processing, email triage, data entry — agents handling the repetitive work.',
    tools: ['Computer Use', 'CRM', 'Slack MCP'],
  },
  {
    num: '05', title: 'Internal Knowledge Base',
    desc: "Ask your company's docs any question. RAG-powered agents that know your SOPs, wikis, and processes.",
    tools: ['RAG', 'Embeddings', 'Vector DB'],
  },
  {
    num: '06', title: 'Agent Team Design',
    desc: 'Multi-agent orchestration — sub-agents with different skills working together on complex tasks.',
    tools: ['Sub-Agents', 'MCP Servers', 'Workflows'],
  },
]

const stats = [
  { num: '3-5x', label: 'Faster delivery than AI agencies' },
  { num: '80%', label: 'Lower cost than custom builds' },
  { num: 'Days', label: 'Not months to go live' },
  { num: '24/7', label: 'Agents work while you sleep' },
]

const steps = [
  { num: '01', title: 'Free Agent Audit', desc: '30-min call. I map your workflows and identify the 3 highest-impact automation opportunities.' },
  { num: '02', title: 'Architecture Design', desc: 'I design the agent system — which tools, how they connect, what guardrails are needed.' },
  { num: '03', title: 'Deploy & Test', desc: "I build and deploy the agents, run them against real data, and iterate until they're solid." },
  { num: '04', title: 'Handoff or Manage', desc: 'Your team runs it, or I manage it monthly. Either way, you get full documentation and training.' },
]

const compareRows = [
  { label: 'Approach', them: 'Build from scratch with LangChain/Rasa', me: 'Compose frontier tools (Claude Code, OpenHands, MCPs)' },
  { label: 'Timeline', them: '6-12 weeks minimum', me: 'Days to 2 weeks' },
  { label: 'Cost', them: '\u20B920L - \u20B91Cr+', me: '\u20B91.5L - \u20B910L' },
  { label: 'Who does the work', them: 'Junior devs following scripts', me: 'Me + the AI agents themselves' },
  { label: 'After delivery', them: '"Call support if it breaks"', me: 'Optional managed retainer — I optimize monthly' },
  { label: 'Proof it works', them: 'Case studies from other companies', me: 'I literally run my own business this way' },
]

function App() {
  return (
    <>
      {/* NAV */}
      <nav>
        <div className="container">
          <div className="logo">VED<span>.agent</span></div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#compare">Why Me</a>
            <a href="https://cal.com/akari-speed/book-a-call?duration=30" target="_blank" rel="noopener noreferrer" className="nav-cta">Book Free Audit</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-tag fade-in">AI Agent Orchestrator</div>
            <h1 className="fade-in delay-1">
              I wire up AI agents<br />
              that <span className="highlight">run your business</span>
            </h1>
            <p className="hero-sub fade-in delay-2">
              You don't need to hire an AI team or learn prompt engineering.
              I design, deploy, and manage intelligent agent systems that automate
              your workflows — using the same tools I use to run my own.
            </p>
            <div className="hero-actions fade-in delay-3">
              <a href="https://cal.com/akari-speed/book-a-call?duration=30" target="_blank" rel="noopener noreferrer" className="btn-primary">Get a Free Agent Audit &rarr;</a>
              <a href="#services" className="btn-ghost">See What I Build</a>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="ticker-item">
              <span className="dot">&#x25CF;</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* PROBLEM */}
      <section id="problem">
        <div className="container">
          <div className="section-tag">The Problem</div>
          <h2 className="section-title">AI is powerful.<br />Setting it up is painful.</h2>
          <p className="section-desc">
            You know AI agents can transform your business. But between choosing tools,
            wiring integrations, and managing prompts — most teams get stuck at "demo".
          </p>
          <div className="problem-grid">
            {problems.map((p) => (
              <div key={p.title} className="problem-card">
                <div className="problem-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <div className="container">
          <div className="section-tag">What I Deploy</div>
          <h2 className="section-title">Agent systems that<br />actually ship.</h2>
          <p className="section-desc">
            I don't build from scratch — I orchestrate frontier AI tools into
            production workflows. Faster setup. Lower cost. Better results.
          </p>
          <div className="services-grid">
            {services.map((s) => (
              <div key={s.num} className="service-card">
                <div className="service-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-tools">
                  {s.tools.map((t) => (
                    <span key={t} className="tool-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="container">
        <div className="stats-bar">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* PROCESS */}
      <section id="process">
        <div className="container">
          <div className="section-tag">How It Works</div>
          <h2 className="section-title">From pain point to<br />production in 4 steps.</h2>
          <p className="section-desc">No fluff. No 6-month roadmaps. Just a focused sprint to get agents working for your business.</p>
          <div className="steps">
            {steps.map((s) => (
              <div key={s.num} className="step">
                <div className="step-number">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section id="compare">
        <div className="container">
          <div className="section-tag">Why Me</div>
          <h2 className="section-title">Not another AI agency.</h2>
          <p className="section-desc">
            I'm a practitioner who runs his own business on AI agents — not a team of consultants who learned about AI from a slide deck.
          </p>
          <table className="compare-table">
            <thead>
              <tr>
                <th></th>
                <th>Traditional AI Agencies</th>
                <th>Ved &rarr;</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td>{r.them}</td>
                  <td>{r.me}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ABOUT */}
      <section>
        <div className="container">
          <div className="section-tag">About</div>
          <h2 className="section-title">Built by an engineer<br />who stopped coding.</h2>
          <p className="about-desc">
            I'm Vedanth — SDE with experience at Flipkart and currently at Grazimo
            (early-stage startup, joined as employee #4). I stopped writing code manually
            and started orchestrating AI agents to do it instead. Now I build my own products,
            create content, run research, and manage development — all through agent teams.
            I want to help your business do the same.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="cta">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-tag">Let's Talk</div>
          <h2 className="section-title">Ready to put AI agents<br />to work?</h2>
          <p className="section-desc">
            Book a free 30-minute agent audit. I'll identify your top 3 automation
            opportunities and show you exactly how agents would handle them.
          </p>
          <a
            href="https://cal.com/akari-speed/book-a-call?duration=30"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}
          >
            Book Your Free Audit &rarr;
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <p style={{ marginBottom: '0.5rem' }}>
            <span style={{ fontFamily: 'var(--mono)', color: 'var(--accent)', fontWeight: 700 }}>VED</span>
            <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>.agent</span>
          </p>
          <p>
            Bangalore, India &middot;{' '}
            <a href="https://linkedin.com/in/vedanth-bora" target="_blank" rel="noopener noreferrer">LinkedIn</a> &middot;{' '}
            <a href="https://github.com/VedanthB" target="_blank" rel="noopener noreferrer">GitHub</a> &middot;{' '}
            <a href="https://twitter.com/thevedanthbora" target="_blank" rel="noopener noreferrer">Twitter/X</a>
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
