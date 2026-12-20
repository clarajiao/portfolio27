// Track distance from the last change of direction, ignoring trackpad jitter.
;(() => {
  const bar = document.querySelector('.site-header')
  if (!bar) return
  let turningPoint = Math.max(0, window.scrollY)
  function reveal() {
    bar.classList.remove('is-away')
    turningPoint = Math.max(0, window.scrollY)
  }
  function scroll() {
    // Clamp elastic overscroll so the rebound isn't read as a direction change.
    const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight))
    if (bar.classList.contains('is-away')) {
      turningPoint = Math.max(turningPoint, y)
      if (y <= 8 || turningPoint - y >= 7) reveal()
    } else {
      turningPoint = Math.min(turningPoint, y)
      if (y > 112 && y - turningPoint >= 56) {
        bar.classList.add('is-away')
        turningPoint = y
      }
    }
  }
  bar.addEventListener('focusin', reveal)
  window.addEventListener('scroll', scroll, {passive:true})
  window.addEventListener('pageshow', reveal)
})()
