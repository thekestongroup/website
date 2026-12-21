// Smooth scrolling with a mouse wheel or trackpad (Lenis; touch scrolling
// stays the phone's own), and the story chapters as slides: once you reach
// a chapter, each scroll moves to the next (or back to the last) and stops
// there, so nobody lands halfway through a chapter's animation. Before the
// first and after the last, scrolling is normal again. On phones the
// chapters are snap points instead (style.css). Nothing for people who've
// asked their device for less motion.
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { reducedMotion } from './motion'

const HEADER = 48 // the sticky header, which a pinned chapter sits under
const GAP = 150 // ms without scrolling that makes the next scroll a new move

export function smoothScroll() {
  if (reducedMotion()) return

  // Where each chapter is pinned: its track's top, under the header.
  let pins: number[] = []
  const place = () => {
    pins = [...document.querySelectorAll<HTMLElement>('.chapter')].map((c) => Math.round(c.getBoundingClientRect().top + window.scrollY - HEADER))
  }

  const MOVE = 1.1 // seconds per chapter move
  let busyUntil = 0
  let last = 0
  const lenis = new Lenis({
    autoRaf: true,
    anchors: true,
    lerp: 0.09,
    virtualScroll: ({ deltaY, event }) => {
      if (!pins.length || event.type !== 'wheel') return true
      const now = performance.now()
      const fresh = now - last > GAP
      last = now
      const y = lenis.targetScroll
      const vh = window.innerHeight
      const first = pins[0]!
      const end = pins[pins.length - 1]!
      const down = deltaY > 0
      // In the story, or about to run into it: chapters move one at a time.
      const inStory = y >= first - 2 && y <= end + 2
      const arriving = (down && y < first && y + deltaY * 2 > first - vh * 0.5) || (!down && y > end && y - Math.abs(deltaY) * 2 < end + vh * 0.5)
      if (!inStory && !arriving) return true
      // Each chapter is locked until a new scroll starts (a trackpad's coasting
      // after a move doesn't count); running into the story always moves.
      if (now < busyUntil || Math.abs(deltaY) < 2 || !(fresh || arriving)) return false
      let target: number
      if (arriving) target = down ? first : end
      else if (down) target = pins.find((p) => p > y + 2) ?? end + vh // after the last: on into the page
      else target = [...pins].reverse().find((p) => p < y - 2) ?? first - vh // before the first: back up the page
      busyUntil = now + MOVE * 1000
      lenis.scrollTo(target, { duration: MOVE, lock: true })
      return false
    },
  })
  place()
  new ResizeObserver(place).observe(document.body)

  // Never left between chapters: whenever scrolling settles inside the story
  // off a chapter (the scroll bar, keys, anything the above didn't catch),
  // glide to the nearest one.
  let settle: ReturnType<typeof setTimeout> | undefined
  lenis.on('scroll', () => {
    clearTimeout(settle)
    settle = setTimeout(() => {
      if (!pins.length || performance.now() < busyUntil) return
      const y = window.scrollY
      if (y < pins[0]! - 2 || y > pins[pins.length - 1]! + 2 || pins.some((p) => Math.abs(p - y) <= 2)) return
      const nearest = pins.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a))
      busyUntil = performance.now() + MOVE * 1000
      lenis.scrollTo(nearest, { duration: MOVE * 0.7, lock: true })
    }, 160)
  })
}
