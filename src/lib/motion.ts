// Movement on the site: things slide in as they come into view, and the
// mockups play out once they're on screen. People who've asked their device
// for less motion see everything in place straight away.
import { onBeforeUnmount, onMounted, ref, type Directive, type Ref } from 'vue'

export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * v-reveal: slides in when it scrolls into view. Its value staggers it
 * (0, 1, 2…: a tenth of a second each). The page is complete without it.
 */
export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, { value }) {
    if (reducedMotion()) return
    const r = el.getBoundingClientRect()
    if (r.top < innerHeight && r.bottom > 0) return // already on screen
    el.dataset.reveal = 'hidden'
    if (value) el.style.transitionDelay = `${value * 100}ms`
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return
        el.dataset.reveal = 'shown'
        io.disconnect()
      },
      { threshold: 0.15 },
    )
    io.observe(el)
  },
}

/**
 * Whether it has come into view (once): for mockups that play out. Less
 * motion: true straight away, and `instant` says to skip the animation.
 */
export function useInView(target: Ref<HTMLElement | undefined>, threshold = 0.35) {
  const seen = ref(false)
  const instant = ref(false)
  let io: IntersectionObserver | undefined
  onMounted(() => {
    if (reducedMotion()) {
      instant.value = seen.value = true
      return
    }
    io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return
        seen.value = true
        io?.disconnect()
      },
      { threshold },
    )
    if (target.value) io.observe(target.value)
  })
  onBeforeUnmount(() => io?.disconnect())
  return { seen, instant }
}

/** Waits, unless there's less motion. */
export const wait = (ms: number, instant: boolean) => (instant ? Promise.resolve() : new Promise((r) => setTimeout(r, ms)))
