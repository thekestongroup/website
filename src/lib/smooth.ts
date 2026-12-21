// Smooth scrolling with a mouse wheel or trackpad (Lenis; touch scrolling
// stays the phone's own), and the story chapters as slides. As soon as
// scrolling would carry the page into the story, the story takes over: it
// knows which chapter you're on, and scrolling builds up a little then
// glides to the next (or last) chapter in one fluid move. Keep scrolling and
// it carries on chapter by chapter; it never rests between two. Past the last
// or before the first, scrolling is normal again. On phones the chapters are
// snap points instead (style.css). Nothing for people who've asked their
// device for less motion.
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { reducedMotion } from './motion'

const HEADER = 48 // the sticky header, which a pinned chapter sits under
const MOVE = 1 // seconds per chapter move
const PUSH = 60 // px of scrolling that moves on from a chapter
const PUSH_AGAIN = 160 // px of scrolling, after a move, that moves on again (more, so a trackpad's coasting doesn't)
const ease = (t: number) => 1 - Math.pow(1 - t, 4)

export function smoothScroll() {
  if (reducedMotion()) return

  // Where each chapter is pinned: its track's top, under the header.
  let pins: number[] = []
  const place = () => {
    pins = [...document.querySelectorAll<HTMLElement>('.chapter')].map((c) => Math.round(c.getBoundingClientRect().top + window.scrollY - HEADER))
  }

  // Which chapter we're on: -1 before the story, pins.length after it,
  // undefined while scrolling freely outside it.
  let at: number | undefined
  let busyUntil = 0
  let pushed = 0
  let need = PUSH

  const go = (index: number) => {
    const vh = window.innerHeight
    at = index
    const target = index < 0 ? pins[0]! - vh : index >= pins.length ? pins[pins.length - 1]! + vh : pins[index]!
    busyUntil = performance.now() + MOVE * 1000
    pushed = 0
    need = PUSH_AGAIN
    lenis.scrollTo(target, { duration: MOVE, easing: ease, lock: true, force: true })
  }
  const nearest = (y: number) => pins.reduce((best, p, i) => (Math.abs(p - y) < Math.abs(pins[best]! - y) ? i : best), 0)

  const lenis = new Lenis({
    autoRaf: true,
    anchors: true,
    lerp: 0.09,
    virtualScroll: ({ deltaY, event }) => {
      if (!pins.length || event.type !== 'wheel') return true
      const vh = window.innerHeight
      const first = pins[0]!
      const end = pins[pins.length - 1]!
      const y = lenis.targetScroll
      const down = deltaY > 0
      const inside = y > first - vh * 0.75 && y < end + vh * 0.75
      const next = y + deltaY * 1.5

      if (!inside) {
        at = undefined
        // About to run into the story: go straight to its first or last chapter.
        if (down && y < first && next > first - vh * 0.75) return go(0), false
        if (!down && y > end && next < end + vh * 0.75) return go(pins.length - 1), false
        return true
      }
      // Leaving: past the last chapter, or back above the first.
      if (at === pins.length && down) return true
      if (at === -1 && !down) return true
      if (at === undefined) at = y < first ? -1 : y > end ? pins.length : nearest(y)
      if (performance.now() < busyUntil) return false
      // Build up a little scrolling, then move one chapter.
      pushed += deltaY
      if (Math.abs(pushed) < need) return false
      const to = at + (pushed > 0 ? 1 : -1)
      if (to < -1 || to > pins.length) return false
      go(to)
      return false
    },
  })
  // After a pause, the next scroll needs only a little push again.
  let quiet: ReturnType<typeof setTimeout> | undefined
  window.addEventListener('wheel', () => {
    clearTimeout(quiet)
    quiet = setTimeout(() => ((need = PUSH), (pushed = 0)), 180)
  }, { passive: true })

  place()
  new ResizeObserver(place).observe(document.body)

  // Never left between chapters: if scrolling settles inside the story off a
  // chapter (the scroll bar, keys), glide to the nearest one.
  let settle: ReturnType<typeof setTimeout> | undefined
  lenis.on('scroll', () => {
    clearTimeout(settle)
    settle = setTimeout(() => {
      if (!pins.length || performance.now() < busyUntil) return
      const y = window.scrollY
      if (y < pins[0]! - 2 || y > pins[pins.length - 1]! + 2 || pins.some((p) => Math.abs(p - y) <= 2)) return
      go(nearest(y))
    }, 160)
  })
}
