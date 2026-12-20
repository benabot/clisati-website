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
    poster: '/images/screenshots/clisati-corrected-exercise.png',
    animation: '/images/demos/clisati-demo.gif',
    width: 1200,
    height: 799,
  },
  {
    id: 'shortcut',
    seconds: 20.37,
    bytes: 1394500,
    poster: '/images/screenshots/clisati-shortcut.png',
    animation: '/images/demos/clisati-keyboard-shortcuts.gif',
    width: 1200,
    height: 799,
  },
  {
    id: 'progress',
    seconds: 27.93,
    bytes: 3027085,
    poster: '/images/screenshots/clisati-progress.png',
    animation: '/images/demos/clisati-learning-progress-short.gif',
    width: 1200,
    height: 799,
  },
] as const satisfies readonly DemoMedia[]
