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
    seconds: 19.18,
    bytes: 961702,
    poster: '/images/screenshots/clisati-corrected-exercise.webp',
    animation: '/images/demos/clisati-demo.gif',
    width: 1120,
    height: 742,
  },
  {
    id: 'shortcut',
    seconds: 20.37,
    bytes: 1394500,
    poster: '/images/screenshots/clisati-shortcut.webp',
    animation: '/images/demos/clisati-keyboard-shortcuts.gif',
    width: 1120,
    height: 742,
  },
  {
    id: 'progress',
    seconds: 27.93,
    bytes: 3027085,
    poster: '/images/screenshots/clisati-progress.webp',
    animation: '/images/demos/clisati-learning-progress-short.gif',
    width: 1120,
    height: 742,
  },
] as const satisfies readonly DemoMedia[]
