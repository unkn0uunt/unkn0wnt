import { exampleChallenges } from './data/challenges'

const navigation = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Challenges', href: '#challenges' },
  { label: 'Progress', href: '#progress' },
]

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="border-b border-line bg-paper/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-12">
          <a className="flex items-center gap-3 text-ink no-underline" href="#dashboard" aria-label="UNKN0WN T home">
            <span className="brand-mark" aria-hidden="true">T<span className="text-signal">.</span></span>
            <span className="text-[1.05rem] font-extrabold tracking-[-0.055em] sm:text-xl">UNKN0WN T</span>
          </a>

          <nav aria-label="Main navigation" className="w-full sm:w-auto">
            <ul className="flex items-center gap-1 overflow-x-auto text-sm font-semibold text-muted sm:gap-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a className="nav-link" href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12">
        <section id="dashboard" aria-labelledby="dashboard-title" className="scroll-mt-8 grid gap-8 py-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.65fr)] lg:items-end lg:gap-12 lg:py-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-bold text-muted">
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              Private alpha · Milestone 0
            </p>
            <h1 id="dashboard-title" className="max-w-3xl text-[clamp(2.7rem,6vw,5.75rem)] leading-[1.03] font-bold tracking-[-0.075em]">
              Build the engineer.<br />Then the platform.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              A focused space to practice engineering decisions, explain your reasoning, and see what you actually understand.
            </p>
            <a className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-cobalt px-5 text-sm font-bold text-white transition-colors hover:bg-cobalt-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cobalt" href="#challenges">
              Explore example challenges
              <span className="ml-3 text-lg leading-none" aria-hidden="true">↗</span>
            </a>
          </div>

          <aside className="focus-panel rounded-3xl p-6 sm:p-8" aria-label="Current focus">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-white/70">Current focus</span>
              <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/80">01 / Foundations</span>
            </div>
            <div className="mt-14 h-px w-full bg-white/25" aria-hidden="true" />
            <h2 className="mt-6 text-2xl leading-tight font-semibold tracking-[-0.04em] text-white">Understand the flow before writing the fix.</h2>
            <p className="mt-4 text-sm leading-6 text-white/70">The first guided exercise will cover challenge submission and the path data takes through the app.</p>
          </aside>
        </section>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.65fr)] lg:gap-12">
          <section id="challenges" aria-labelledby="challenges-title" className="scroll-mt-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5">
              <div>
                <h2 id="challenges-title" className="text-2xl font-bold tracking-[-0.045em] sm:text-3xl">Example challenges</h2>
                <p className="mt-2 text-sm leading-6 text-muted">A preview of the engineering topics ahead.</p>
              </div>
              <span className="text-sm font-semibold text-muted">{exampleChallenges.length} examples</span>
            </div>

            <div className="space-y-3">
              {exampleChallenges.map((challenge) => (
                <article key={challenge.id} className="challenge-card rounded-2xl border border-line bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-muted">
                    <span>{challenge.topic}</span>
                    <span className="rounded-full bg-paper px-2.5 py-1">Example only</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold tracking-[-0.04em] sm:text-[1.4rem]">{challenge.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{challenge.summary}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs font-semibold text-muted">
                    <span>Focus: {challenge.focus}</span>
                    <span>About {challenge.duration}</span>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">Challenge details and submissions are planned for the next learning exercise.</p>
          </section>

          <section id="progress" aria-labelledby="progress-title" className="scroll-mt-8 lg:border-l lg:border-line lg:pl-8">
            <div className="border-b border-line pb-5">
              <h2 id="progress-title" className="text-2xl font-bold tracking-[-0.045em] sm:text-3xl">Progress overview</h2>
              <p className="mt-2 text-sm leading-6 text-muted">Tracking starts when attempts are added.</p>
            </div>
            <div className="mt-6 rounded-2xl border border-line bg-white p-6">
              <p className="text-sm font-semibold text-muted">Recorded attempts</p>
              <p className="mt-3 text-5xl font-bold tracking-[-0.07em]">0</p>
              <p className="mt-4 border-t border-line pt-4 text-sm leading-6 text-muted">No attempt data is stored in this milestone.</p>
            </div>
            <div className="mt-4 rounded-2xl bg-sky p-6">
              <p className="text-sm font-bold text-cobalt">What counts as progress?</p>
              <p className="mt-3 text-sm leading-6 text-ink">Submitting an answer and demonstrating understanding are different steps. The learning loop will make that distinction clear.</p>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 py-6 text-xs font-medium text-muted sm:px-8 lg:px-12">
          <span>UNKN0WN T · Private alpha</span>
          <span>Learn deliberately. Build responsibly.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
