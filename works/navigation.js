// Keep the project links within reach when scrolling back through a long case study.
const bar = document.querySelector('.work-header')
let lastY = Math.max(0, scrollY)
window.addEventListener('scroll', () => {
  const y = Math.max(0, scrollY)
  if (y !== lastY) bar.classList.toggle('is-away', y > lastY && y > bar.offsetHeight)
  lastY = y
}, {passive: true})

// Anchor Clubhouse to the screen while the mobile cover scrolls past.
// With scripting or motion disabled the image simply fills its own box.
const artwork = document.querySelector('.clubhouse-art')
if (artwork) {
  const follow = matchMedia('screen and (prefers-reduced-motion: no-preference) and (max-width: 767px), screen and (prefers-reduced-motion: no-preference) and (hover: none)')
  const cover = artwork.parentElement
  function alignArt() {
    const {top, bottom} = cover.getBoundingClientRect()
    if (bottom <= 0 || top >= window.innerHeight) return
    artwork.style.setProperty('--cover-offset', -top + 'px')
  }
  function setCoverMotion() {
    if (follow.matches) {
      artwork.style.setProperty('--cover-height', CSS.supports('height: 100lvh') ? '100lvh' : '100vh')
      alignArt()
      window.addEventListener('scroll', alignArt, {passive: true})
      window.addEventListener('resize', alignArt)
      document.fonts.ready.then(() => { if (follow.matches) alignArt() })
    } else {
      window.removeEventListener('scroll', alignArt)
      window.removeEventListener('resize', alignArt)
      artwork.style.removeProperty('--cover-height')
      artwork.style.removeProperty('--cover-offset')
    }
  }
  follow.addEventListener('change', setCoverMotion)
  setCoverMotion()
}
