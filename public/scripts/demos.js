(() => {
  'use strict'

  let activeDemo = null

  function stopDemo(restoreFocus = true) {
    if (!activeDemo) return

    const { poster, animation, play, stop } = activeDemo

    animation.remove()
    poster.hidden = false
    play.hidden = false
    stop.hidden = true

    activeDemo = null

    if (restoreFocus) {
      play.focus()
    }
  }

  for (const card of document.querySelectorAll('[data-demo]')) {
    const media = card.querySelector('[data-demo-media]')
    const poster = media?.querySelector('img')
    const play = card.querySelector('[data-demo-play]')
    const stop = card.querySelector('[data-demo-stop]')
    const status = card.querySelector('[data-demo-status]')

    if (!media || !poster || !play || !stop) continue

    const transcript = card.querySelector('details')
    if (transcript && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      play.parentElement.before(transcript)
    }

    play.addEventListener('click', (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      event.preventDefault()

      stopDemo(false)
      if (status) status.textContent = ''

      const animation = document.createElement('img')

      animation.className = 'demo-card__animation'
      animation.alt = poster.alt
      animation.width = poster.width
      animation.height = poster.height
      animation.decoding = 'async'

      animation.addEventListener('error', () => {
        if (activeDemo?.animation === animation) {
          stopDemo()
          if (status) status.textContent = status.dataset.errorMessage
          if (transcript) transcript.open = true
        }
      }, { once: true })

      poster.hidden = true
      play.hidden = true
      stop.hidden = false

      activeDemo = {
        poster,
        animation,
        play,
        stop,
      }

      media.append(animation)
      animation.src = play.href

      stop.focus()
    })

    stop.addEventListener('click', () => {
      if (activeDemo?.stop === stop) {
        stopDemo()
      }
    })

    play.textContent = play.dataset.playLabel
    play.setAttribute('aria-label', play.dataset.playAriaLabel)
  }

  window.addEventListener('pagehide', () => {
    stopDemo(false)
  })
})()
