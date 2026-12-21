// Smooth scrolling with a mouse wheel or trackpad (Lenis; touch scrolling
// stays the phone's own). Nothing for people who've asked their device for
// less motion.
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { reducedMotion } from './motion'

export function smoothScroll() {
  if (reducedMotion()) return
  new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 })
}
