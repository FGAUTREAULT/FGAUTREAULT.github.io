import { useState, type FormEvent, type MouseEvent } from 'react'
import { sites } from './data/sites'

/** Shapes of the bar's icons, on a 24x24 grid. */
const ICONS = {
  plus: 'M12 5v14M5 12h14',
  mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
  camera:
    'M4 9V7a2 2 0 0 1 2-2h2l1.5-2h5L16 5h2a2 2 0 0 1 2 2v2M4 15v3a2 2 0 0 0 2 2h7M18.5 18.5h.01M12 9.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  spark: 'M12.5 5.5a5.5 5.5 0 1 0 2.5 8M14.5 14.5L20 20M18 3c.4 2.4 1.1 3.1 3.5 3.5-2.4.4-3.1 1.1-3.5 3.5-.4-2.4-1.1-3.1-3.5-3.5 2.4-.4 3.1-1.1 3.5-3.5z',
}

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={ICONS[name]} />
    </svg>
  )
}

// How long a pressed button animates before its site opens (ms): the press-bounce and ring-eject animations
// in globals.css. Browsers still treat the opening as the visitor's click, so it isn't blocked as a
// pop-up, as long as this stays well under a second.
const PRESS_MS = 450

// The bar's icons are a facade for now: greyed out, not clickable, hidden from screen readers.
const FACADE = 'pointer-events-none flex select-none items-center text-muted/40'

export default function App() {
  const [query, setQuery] = useState('')
  // The button being pressed: it shows pressed for PRESS_MS, then its site opens.
  const [pressed, setPressed] = useState<string | null>(null)
  const text = query.trim()
  const matches = sites.filter((s) => s.title.toLowerCase().includes(text.toLowerCase()))
  // The only button left by the search: the gold ring locks onto it.
  const single = text && matches.length === 1 ? matches[0] : null

  const press = (url: string) => {
    if (pressed) return
    setPressed(url)
    window.setTimeout(() => {
      window.open(url, '_blank', 'noopener')
      setPressed(null)
    }, PRESS_MS)
  }

  // A plain click presses the button. Middle, Ctrl or Shift clicks keep the browser's own behaviour.
  const onButtonClick = (e: MouseEvent, url: string) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    press(url)
  }

  // Enter presses the first matching button; with nothing typed or no match, it's a Google search.
  const search = (e: FormEvent) => {
    e.preventDefault()
    if (text && matches.length) press(matches[0].url)
    else window.open(`https://www.google.com/search?q=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center px-4 pt-[24vh] pb-12">
      {/* Sized in em of the heading, so everything scales with the screen together. The photo, gold ring
          included, is as tall as the F: Montserrat's capitals are 0.7em high. */}
      <header className="flex items-baseline gap-[0.12em] text-[clamp(3.5rem,18vw,7rem)]">
        <img
          src="/images/fabien-gautreault.jpg"
          alt=""
          className="h-[0.7em] w-[0.7em] rounded-full border-[0.025em] border-gold/80 object-cover p-[0.025em]"
        />
        <div>
          <h1 className="font-display leading-none font-bold">Fabien</h1>
          {/* At 0.18em, the mantra in Inter italic is as wide as "Fabien" in Montserrat bold once its letters are
              spaced by 0.054em. The negative margin cancels the spacing after the last letter. */}
          <p className="mt-[0.15em] -mr-[0.054em] text-right text-[0.18em] leading-none tracking-[0.054em] whitespace-nowrap text-gold italic">
            Learn, Share, Evolve, and do it again!
          </p>
        </div>
      </header>

      <form onSubmit={search} role="search" className="mt-10 w-full">
        <div className="flex h-14 items-center gap-2 rounded-full bg-card pr-1.5 pl-4 sm:gap-3 sm:pr-2 sm:pl-5 ring-1 ring-white/15 transition-shadow focus-within:ring-2 focus-within:ring-gold/70">
          <span className={FACADE} aria-hidden="true">
            <Icon name="plus" />
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What's on your mind?"
            aria-label="Search Fabien's sites"
            autoComplete="off"
            enterKeyHint="search"
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted/70"
          />
          <span className={`${FACADE} gap-2.5 sm:gap-4`} aria-hidden="true">
            <Icon name="mic" />
            <Icon name="camera" />
            <span className="flex h-10 items-center gap-2 rounded-full bg-white/5 px-2.5 text-sm sm:px-3 whitespace-nowrap">
              <Icon name="spark" />
              <span className="hidden sm:inline">AI Mode</span>
            </span>
          </span>
        </div>
      </form>

      {/* Buttons that don't match stay in place, disabled. They keep their address, so crawlers still follow them. */}
      <nav aria-label="Sites" className="mt-8 flex flex-wrap justify-center gap-3">
        {sites.map((s) => {
          const off = !matches.includes(s)
          return (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener"
              aria-disabled={off || undefined}
              tabIndex={off ? -1 : undefined}
              onClick={(e) => (off ? e.preventDefault() : onButtonClick(e, s.url))}
              className={`relative flex h-11 items-center gap-2.5 rounded-full px-5 text-sm font-medium transition duration-150 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none ${
                pressed === s.url
                  ? 'press-bounce bg-gold/25 ring-1 ring-gold/60'
                  : `bg-card ring-1 ring-white/10 ${off ? 'pointer-events-none opacity-35 grayscale' : 'hover:bg-gold/15 hover:ring-gold/60'}`
              }`}
            >
              {(pressed === s.url || single === s) && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-1.5 rounded-full border-2 border-gold ${pressed === s.url ? 'ring-eject' : 'ring-lock'}`}
                />
              )}
              <img src={s.icon} alt="" className="h-5 w-5" />
              {s.title}
            </a>
          )
        })}
      </nav>
    </main>
  )
}
