import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { sites } from './data/sites'
import { selectSites } from './lib/match'

/** Shapes of the bar's icons, on a 24x24 grid. */
const ICONS = {
  plus: 'M12 5v14M5 12h14',
  mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
  camera:
    'M4 9V7a2 2 0 0 1 2-2h2l1.5-2h5L16 5h2a2 2 0 0 1 2 2v2M4 15v3a2 2 0 0 0 2 2h7M18.5 18.5h.01M12 9.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  spark: 'M12.5 5.5a5.5 5.5 0 1 0 2.5 8M14.5 14.5L20 20M18 3c.4 2.4 1.1 3.1 3.5 3.5-2.4.4-3.1 1.1-3.5 3.5-.4-2.4-1.1-3.1-3.5-3.5 2.4-.4 3.1-1.1 3.5-3.5z',
  close: 'M6 6l12 12M18 6 6 18',
  enter: 'M20 4v7a4 4 0 0 1-4 4H4M9 10l-5 5 5 5',
}

function Icon({ name, className = 'h-5 w-5' }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} shrink-0`}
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

// How long typing must pause before the gold rings move to the new selection (ms). The Google ring waits
// longer, so it doesn't flash while the visitor is still typing the start of a question ("What is...").
const RING_DELAY_MS = 300
const GOOGLE_RING_DELAY_MS = 1200

// Added to every Google search, to point the results at Fabien.
const GOOGLE_SUFFIX = ' - Fabien Gautreault'

// The bar's other icons are a facade for now: greyed out, not clickable, hidden from screen readers.
const FACADE = 'pointer-events-none flex select-none items-center text-muted/40'

export default function App() {
  const [query, setQuery] = useState('')
  // The button being pressed (its title): it shows pressed for PRESS_MS, then its site opens.
  const [pressed, setPressed] = useState<string | null>(null)
  const text = query.trim()
  // What Enter opens when no site matches (no button of its own): a Google search for what's typed (plus
  // GOOGLE_SUFFIX), or for Fabien when nothing is.
  const google = {
    title: 'Google',
    url: `https://www.google.com/search?q=${encodeURIComponent(text ? text + GOOGLE_SUFFIX : 'Fabien Gautreault')}`,
    icon: '/icons/google.svg',
  }
  // What a query selects (a gold ring locks onto each): the sites it matches, or Google when it matches none.
  const select = (q: string) => {
    if (!q) return []
    const matches = selectSites(sites, q)
    return matches.length ? matches : [google]
  }
  const selected = select(text)

  // The rings follow the query only once typing pauses, not at each keystroke: for RING_DELAY_MS on the
  // sites, GOOGLE_RING_DELAY_MS on Google. Clearing the search resets at once.
  const [settled, setSettled] = useState('')
  const [settledLong, setSettledLong] = useState('')
  useEffect(() => {
    if (!text) {
      setSettled('')
      setSettledLong('')
      return
    }
    const timers = [
      window.setTimeout(() => setSettled(text), RING_DELAY_MS),
      window.setTimeout(() => setSettledLong(text), GOOGLE_RING_DELAY_MS),
    ]
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [text])
  const next = selectSites(sites, settled).map((b) => b.title)
  if (settledLong === text && selected[0] === google) next.push(google.title)

  // The rings stay where they are while the visitor types on, until a new selection replaces them. Only
  // clearing the search removes them.
  const [ringed, setRinged] = useState<string[]>([])
  const nextKey = next.join('|')
  useEffect(() => {
    if (!text) setRinged([])
    else if (nextKey) setRinged(nextKey.split('|'))
  }, [text, nextKey])

  // The line under the bar always says what Enter opens: the button being pressed, else the first selected
  // site, else Google. It follows the rings, so it changes only once typing pauses.
  const target = [...sites, google].find((b) => b.title === (pressed ?? ringed[0])) ?? google
  const targetLabel = target === google && !text ? 'Google: Fabien Gautreault' : target.title

  const press = (button: { title: string; url: string }) => {
    if (pressed) return
    setPressed(button.title)
    window.setTimeout(() => {
      window.open(button.url, '_blank', 'noopener')
      setPressed(null)
    }, PRESS_MS)
  }

  // A plain click presses the button. Middle, Ctrl or Shift clicks keep the browser's own behaviour.
  const onButtonClick = (e: MouseEvent, button: { title: string; url: string }) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    press(button)
  }

  // Enter presses the first selected button; with nothing typed, the Google one. From then on, an X in the
  // bar clears the search, until the search is empty again.
  const [submitted, setSubmitted] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const search = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    press(selected[0] ?? google)
  }
  const clear = () => {
    setQuery('')
    setSubmitted(false)
    input.current?.focus()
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
            ref={input}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              if (!e.target.value) setSubmitted(false)
            }}
            placeholder="What's on your mind?"
            aria-label="Search Fabien's sites"
            autoComplete="off"
            enterKeyHint="search"
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted/70"
          />
          {submitted && query && (
            <button
              type="button"
              onClick={clear}
              aria-label="Clear search"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-ink focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
            >
              <Icon name="close" />
            </button>
          )}
          <span className={`${FACADE} gap-2.5 sm:gap-4`} aria-hidden="true">
            <Icon name="mic" />
            <Icon name="camera" />
          </span>
          {/* The one working icon: it searches like Enter, so with nothing typed it searches Google for Fabien. */}
          <button
            type="submit"
            aria-label={`Search: ${targetLabel}`}
            className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-white/5 px-2.5 text-sm whitespace-nowrap text-ink ring-1 ring-gold/40 transition-colors hover:bg-gold/15 hover:ring-gold/70 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none sm:px-3"
          >
            <span className="text-gold">
              <Icon name="spark" />
            </span>
            <span className="hidden sm:inline">AI Mode</span>
          </button>
        </div>
        {/* Not a button: it only announces what Enter will open. Gold once the search has selected it. */}
        <p aria-live="polite" className="mt-1.5 mr-5 flex justify-end text-[11px] text-muted">
          <span
            key={`${targetLabel}|${pressed === target.title}`}
            className={`flex items-center gap-1 ${pressed === target.title ? 'press-bounce' : 'target-in'}`}
          >
            <span className="text-gold" aria-hidden="true">
              <Icon name="enter" className="h-3 w-3" />
            </span>
            Enter opens
            <img src={target.icon} alt="" className="h-3.5 w-3.5" />
            <span className={ringed.length || pressed ? 'text-gold' : 'text-ink'}>{targetLabel}</span>
          </span>
        </p>
      </form>

      {/* Every button stays usable while searching; the selected ones get a gold ring. */}
      <nav aria-label="Sites" className="mt-8 flex flex-wrap justify-center gap-4">
        {sites.map((b) => (
          <a
            key={b.title}
            href={b.url}
            target="_blank"
            rel="noopener"
            onClick={(e) => onButtonClick(e, b)}
            className={`group relative flex h-11 items-center gap-2.5 rounded-full px-5 text-sm font-medium transition duration-150 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none ${
              pressed === b.title
                ? 'press-bounce bg-gold/25 ring-1 ring-gold/60'
                : 'bg-card ring-1 ring-white/10 hover:bg-gold/15 hover:ring-gold/60'
            }`}
          >
            {(pressed === b.title || ringed.includes(b.title)) && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-1.5 rounded-full border-2 border-gold ${pressed === b.title ? 'ring-eject' : 'ring-lock'}`}
              />
            )}
            {/* In colour on the site Enter opens, and on the one under the mouse or keyboard focus, since a click
                opens it whatever the search. The others stay black and white. */}
            <img
              src={b.icon}
              alt=""
              className={`h-5 w-5 transition duration-200 ${target.title === b.title ? '' : 'opacity-80 grayscale group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0'}`}
            />
            {b.title}
          </a>
        ))}
      </nav>
    </main>
  )
}
