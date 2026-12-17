/**
 * Theme values the main process needs (tray icons are drawn in the main
 * process, which cannot read the CSS variables of the windows).
 * Source of truth: docs/design-theme.md Section 4 (activity colors). The
 * windows use the same values as CSS variables in src/renderer/src/styles/globals.css.
 * Only Zain changes this file.
 */

export interface RgbColor {
  readonly red: number
  readonly green: number
  readonly blue: number
}

/** Tray icon colors (User Stories): gray stopped, green active, yellow idle, red paused. */
export const TRAY_STATE_COLORS = {
  STOPPED: { red: 0x9a, green: 0xa6, blue: 0xa9 }, // --activity-idle #9AA6A9
  ACTIVE: { red: 0x2e, green: 0x7d, blue: 0x4f }, // --activity-active #2E7D4F
  IDLE: { red: 0xc0, green: 0x8a, blue: 0x1e }, // --activity-neutral #C08A1E
  PAUSED: { red: 0xb4, green: 0x41, blue: 0x3a }, // --activity-unproductive #B4413A
} as const satisfies Record<string, RgbColor>
