import type { Dictionary } from './locales/types'

export type DemoId = keyof Dictionary['demos']['items']

export interface DemoMedia {
  id: DemoId
  poster: string
  animation: string
  seconds: number
  bytes: number
  width: number
  height: number
}

export const demos = [
  {
    id: 'exercise',
    seconds: 25,
    bytes: 2066693,
    poster: '/images/screenshots/clisati-corrected-exercise.webp',
    animation: '/images/demos/clisati-demo.gif',
    width: 1120,
    height: 742,
  },
  {
    id: 'shortcut',
    seconds: 13.27,
    bytes: 846459,
    poster: '/images/screenshots/clisati-shortcut.webp',
    animation: '/images/demos/clisati-keyboard-shortcuts.gif',
    width: 1120,
    height: 742,
  },
  {
    id: 'progress',
    seconds: 16.67,
    bytes: 1891507,
    poster: '/images/screenshots/clisati-progress.webp',
    animation: '/images/demos/clisati-learning-progress-short.gif',
    width: 1120,
    height: 742,
  },
] as const satisfies readonly DemoMedia[]
