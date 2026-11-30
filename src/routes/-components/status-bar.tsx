import { useRouterState } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useVim } from './vim'

/** Where the clock is set. Change both together. */
const TIME_ZONE = 'Asia/Ulaanbaatar'
const TIME_ZONE_LABEL = 'UB'

function useClock() {
  // Rendered client-side only so server and client HTML match.
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: TIME_ZONE,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
    const tick = () => setTime(format.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

/**
 * Scroll position the way Vim's ruler shows it: `Top`, `Bot`, `All` when the
 * whole page fits on screen, otherwise a percentage.
 */
function useScrollPosition() {
  const [position, setPosition] = useState('Top')
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const y = window.scrollY
        if (max <= 1) setPosition('All')
        else if (y <= 0) setPosition('Top')
        else if (y >= max - 1) setPosition('Bot')
        else setPosition(`${Math.round((y / max) * 100)}%`)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    // Page height changes on navigation and when log entries fold open.
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])
  return position
}

/** Vim/tmux-style status line pinned to the bottom of the screen. */
export default function StatusBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const time = useClock()
  const position = useScrollPosition()
  const { pending, help } = useVim()
  const path = pathname === '/' ? '~' : `~${pathname.replace(/\/$/, '')}`

  return (
    <footer className="sticky bottom-0 z-40 flex h-7 items-stretch border-t border-border bg-background text-xs">
      <span className="flex items-center bg-primary px-3 font-semibold text-background">
        {help ? 'HELP' : 'NORMAL'}
      </span>
      <span className="flex min-w-0 items-center truncate px-3">{path}</span>
      {/* showcmd: keys typed so far in an unfinished command */}
      <span className="ml-auto flex items-center px-3 text-primary">{pending}</span>
      <span className="flex w-12 items-center justify-end px-3 tabular-nums text-muted-foreground">
        {position}
      </span>
      <span className="flex items-center border-l border-border px-3 tabular-nums text-muted-foreground">
        {TIME_ZONE_LABEL}
        {' '}
        <span className="ml-1 text-foreground">{time ?? '--:--:--'}</span>
      </span>
    </footer>
  )
}
