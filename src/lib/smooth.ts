// Smooth scrolling with a mouse wheel or trackpad (Lenis; touch scrolling
// stays the phone's own), and the story chapters lining themselves up: stop
// scrolling near one and the page glides to it, pinned and in full view.
// Nothing for people who've asked their device for less motion.
import Lenis from 'lenis'
import Snap from 'lenis/snap'
import 'lenis/dist/lenis.css'
import { reducedMotion } from './motion'

const HEADER = 48 // the sticky header, which a pinned chapter sits under

export function smoothScroll() {
  if (reducedMotion()) return
  const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 })
  const snap = new Snap(lenis, { type: 'proximity', distanceThreshold: '55%', duration: 0.9, debounce: 180 })

  // Where each chapter is pinned: its track's top, under the header.
  let points: (() => void)[] = []
  const place = () => {
    points.forEach((remove) => remove())
    points = [...document.querySelectorAll<HTMLElement>('.chapter')].map((c) =>
      snap.add(Math.round(c.getBoundingClientRect().top + window.scrollY - HEADER)),
    )
  }
  place()
  new ResizeObserver(place).observe(document.body)
}
