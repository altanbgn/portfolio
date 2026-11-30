import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { useRef } from 'react'

gsap.registerPlugin(useGSAP, ScrambleTextPlugin)

const SCRAMBLE_CHARS = '01<>/\\[]{}=+*#_-'

/**
 * Terminal-style entrance for everything inside the returned ref:
 * - `[data-reveal]` lines print in one after another, in DOM order.
 * - `[data-scramble]` elements decode from random characters into their text.
 * Skipped entirely for users who prefer reduced motion.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  dependencies: unknown[] = [],
) {
  const scope = useRef<T>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-reveal]', {
          autoAlpha: 0,
          duration: 0.24,
          ease: 'steps(3)',
          stagger: 0.07,
        })

        for (const el of gsap.utils.toArray<HTMLElement>('[data-scramble]')) {
          const text = el.textContent ?? ''
          gsap.to(el, {
            duration: Math.min(1.4, 0.4 + text.length * 0.03),
            delay: Number(el.dataset.scramble) || 0,
            scrambleText: { text, chars: SCRAMBLE_CHARS, speed: 0.6, revealDelay: 0.1 },
          })
        }
      })
    },
    { scope, dependencies, revertOnUpdate: true },
  )

  return scope
}
