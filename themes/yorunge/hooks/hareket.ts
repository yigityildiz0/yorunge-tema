// Motion guard of the theme mod. A moving backdrop repaints the whole window every frame and SMIL has no frame-rate knob, so the guard is
// a still copy of the same scene: it is drawn while the person asks for reduced motion (Claude Code's own
// `prefersReducedMotion` setting) and after the session has been quiet for a while, and the live copy returns with
// the next prompt, turn or client. The swap is a redraw (`$.ui.invalidate`), never a new theme: nothing here sets
// or clears a theme, so it can not override another mod's theme nor bring back one the person switched off.
// Nothing here writes a file either; the mods keep two tiny `$.store` flags and nothing else.
//
// The hooks engine reads a module's source: `$` may only go to functions declared at the top of a file, so the
// state is module state and every step that takes `$` is a top-level function.
import type { EngineInterface, On, Timer } from 'claude-code'

/** Quiet time (no prompt, no turn) after which the scene is drawn still. */
export const SAKIN_MS = 15 * 60_000
/** One timer checks it; the work per check is two integer comparisons. */
export const KONTROL_MS = 60_000

/** Whether the person asked Claude Code for reduced motion; an unreadable setting counts as off. */
export async function azaltilmis($: EngineInterface): Promise<boolean> {
  try {
    return (await $.settings.read({ key: 'prefersReducedMotion' })) === true
  } catch {
    return false
  }
}

const quiet = { seen: 0, last: -1, count: 0, isIdle: false }
let tick: Timer | undefined

/** Whether the session has been quiet long enough for the still scene (read by the Backdrop hook). */
export const bosta = () => quiet.isIdle

function wake($: EngineInterface): void {
  quiet.seen++
  quiet.count = 0
  if (!quiet.isIdle) return
  quiet.isIdle = false
  $.ui.invalidate('ui.render')
}

function check($: EngineInterface): void {
  if (quiet.seen !== quiet.last) {
    quiet.last = quiet.seen
    quiet.count = 0

    return
  }
  quiet.count++
  if (quiet.isIdle || quiet.count * KONTROL_MS < SAKIN_MS) return
  quiet.isIdle = true
  $.ui.invalidate('ui.render')
}

/** Starts (or restarts) the idle check of this session; call it from the mod's own `session.start` hook. */
export function hareketBaslat($: EngineInterface): void {
  quiet.seen++
  quiet.isIdle = false
  tick?.cancel()
  tick = $.clock.every(KONTROL_MS, () => check($))
}

/**
 * Wakes the live scene on the next prompt, turn or client. Call once from `register`; the engine allows one hook
 * per event per module, so `session.start` stays the mod's own and calls `hareketBaslat`.
 */
export function hareketKur(on: On): void {
  on('prompt.submit', async ($, e, next) => {
    wake($)

    return next(e)
  })
  on('turn.start', async ($, e, next) => {
    wake($)

    return next(e)
  })
  on('session.attach', async ($, e, next) => {
    wake($)

    return next(e)
  })
}
