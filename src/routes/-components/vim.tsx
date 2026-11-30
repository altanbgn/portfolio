import { useNavigate } from '@tanstack/react-router'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { NAV_ITEMS } from '@/lib/constants'

/* ---------- tiny store shared by the key handler, nav and status bar ---------- */

type VimState = {
  /** Keys typed so far in an unfinished command (e.g. the first `g` of `gg`). */
  pending: string
  /** Whether the `:help` panel is open. */
  help: boolean
}

const INITIAL: VimState = { pending: '', help: false }
let state = INITIAL
const listeners = new Set<() => void>()

function setState(patch: Partial<VimState>) {
  state = { ...state, ...patch }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useVim() {
  return useSyncExternalStore(subscribe, () => state, () => INITIAL)
}

export const openHelp = () => setState({ help: true })
const closeHelp = () => setState({ help: false, pending: '' })

/* ---------- keymap ---------- */

const LINE = 64

const KEYMAP: [keys: string, action: string][] = [
  ['j / k', 'scroll down / up'],
  ['d / u', 'half page down / up'],
  ['gg / G', 'top / bottom'],
  ['H / L', 'back / forward'],
  ...NAV_ITEMS.map(({ key, label }): [string, string] => [key, label]),
  ['?', 'toggle this help'],
  ['esc / q', 'close'],
]

function smooth(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    target.closest('input, textarea, select, [contenteditable="true"]') !== null
  )
}

/**
 * Vim-style keyboard navigation for the whole site, plus the `?` help panel.
 * Mounted once in the root layout.
 */
export default function VimKeys() {
  const navigate = useNavigate()
  const { help } = useVim()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    let pendingTimer = 0
    const clearPending = () => {
      window.clearTimeout(pendingTimer)
      if (state.pending) setState({ pending: '' })
    }

    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
      if (isTyping(e.target)) return
      const { key } = e

      if (state.help) {
        if (key === 'Escape' || key === 'q' || key === '?') {
          e.preventDefault()
          closeHelp()
        }
        return
      }

      // Second key of a two-key command.
      if (state.pending === 'g') {
        clearPending()
        if (key === 'g') {
          e.preventDefault()
          window.scrollTo({ top: 0, behavior: smooth() })
          return
        }
      }

      const half = window.innerHeight / 2
      const nav = NAV_ITEMS.find((item) => item.key === key)

      if (nav) navigate({ to: nav.to })
      else if (key === 'j') window.scrollBy({ top: LINE, behavior: 'instant' })
      else if (key === 'k') window.scrollBy({ top: -LINE, behavior: 'instant' })
      else if (key === 'd') window.scrollBy({ top: half, behavior: smooth() })
      else if (key === 'u') window.scrollBy({ top: -half, behavior: smooth() })
      else if (key === 'G')
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: smooth() })
      else if (key === 'H') window.history.back()
      else if (key === 'L') window.history.forward()
      else if (key === '?') openHelp()
      else if (key === 'g') {
        setState({ pending: 'g' })
        pendingTimer = window.setTimeout(clearPending, 1000)
      } else {
        if (key === 'Escape') clearPending()
        return
      }
      e.preventDefault()
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(pendingTimer)
    }
  }, [navigate])

  // Keep the native <dialog> in sync with the store.
  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (help && !el.open) el.showModal()
    if (!help && el.open) el.close()
  }, [help])

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: backdrop click only; Esc and q close it from the keyboard
    <dialog
      ref={dialog}
      aria-label="Keyboard shortcuts"
      onClose={closeHelp}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeHelp()
      }}
      className="m-auto w-[min(26rem,calc(100%-2rem))] border border-primary bg-background p-0 text-sm text-foreground backdrop:bg-black/70"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2 text-xs">
        <span>
          <span className="text-primary">{':'}</span>
          {'help keys'}
        </span>
        <span className="text-muted-foreground">{'q to close'}</span>
      </div>
      <dl className="grid grid-cols-[6rem_1fr] gap-x-4 gap-y-2 px-4 py-4">
        {KEYMAP.map(([keys, action]) => (
          <div key={keys} className="contents">
            <dt className="text-primary">{keys}</dt>
            <dd className="text-foreground/80">{action}</dd>
          </div>
        ))}
      </dl>
    </dialog>
  )
}
