(() => {
  'use strict'

  let activeDemo = null
  const dialog = document.querySelector('.screenshot-dialog')
  const container = dialog?.querySelector('[data-screenshot]')
  const original = dialog?.querySelector('a')
  const screenshotLabel = dialog?.getAttribute('aria-label')
  let trigger

  function showMedia(image, source, label, href) {
    trigger = source
    dialog.setAttribute('aria-label', label)
    original.hidden = !href
    if (href) original.href = href
    container.replaceChildren(image)
    dialog.showModal()
    dialog.scrollTop = 0
  }

  function stopDemo(restoreFocus = true) {
    if (!activeDemo) return

    const { poster, animation, play, stop, enlarge } = activeDemo

    animation.remove()
    poster.hidden = false
    play.hidden = false
    stop.hidden = true
    enlarge.hidden = true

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
    const enlarge = card.querySelector('[data-demo-enlarge]')
    const status = card.querySelector('[data-demo-status]')

    if (!media || !poster || !play || !stop || !enlarge) continue

    const transcript = card.querySelector('details')
    if (transcript && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      card.append(transcript)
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
          const restoreFocus = [stop, enlarge].includes(document.activeElement)
          if (transcript) transcript.open = true
          if (status) status.textContent = status.dataset.errorMessage
          if (container?.contains(animation)) dialog.close()
          else stopDemo(restoreFocus)
        }
      }, { once: true })

      poster.hidden = true
      play.hidden = true
      stop.hidden = false
      enlarge.hidden = !dialog?.showModal

      activeDemo = {
        poster,
        animation,
        play,
        stop,
        enlarge,
      }

      media.append(animation)
      animation.src = play.href

      stop.focus()
    })

    enlarge.addEventListener('click', () => {
      if (activeDemo?.play !== play) return
      poster.hidden = false
      showMedia(activeDemo.animation, play, card.querySelector('h3').textContent.trim())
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
    if (dialog?.open) dialog.close()
    stopDemo(false)
  })

  if (!dialog?.showModal) return

  dialog.querySelector('button').addEventListener('click', () => dialog.close())
  dialog.addEventListener('close', () => {
    if (dialog.open) return
    // The browser may have restored focus and the user may already have moved on.
    const restoreFocus = document.activeElement === document.body ||
      document.activeElement === activeDemo?.enlarge
    if (activeDemo && container.contains(activeDemo.animation)) stopDemo(false)
    container.replaceChildren()
    original.removeAttribute('href')
    if (restoreFocus) trigger.focus()
  })

  for (const link of document.querySelectorAll('a[href^="/images/screenshots/"]')) {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      event.preventDefault()
      stopDemo(false)
      const image = new Image(1120, 742)
      image.alt = link.dataset.screenshotAlt ||
        link.closest('figure')?.querySelector('img')?.alt || link.textContent.trim()
      image.src = link.href
      showMedia(image, link, screenshotLabel, link.href)
    })
  }
})()
