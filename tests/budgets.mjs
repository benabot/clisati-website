const KiB = 1024
const MiB = 1024 * KiB

export const budgets = Object.freeze({
  initialTransfer: 240 * KiB,
  html: 28 * KiB,
  css: 20 * KiB,
  javascript: 8 * KiB,
  images: 180 * KiB,
  fonts: 0,
  thirdPartyRequests: 0,
  initialGifRequests: 0,
  initialRequests: 10,
  domElements: 550,
  individualGif: 3 * MiB,
})
