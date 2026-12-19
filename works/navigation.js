// Reproduce the original scroll and mobile menu interactions without Webflow's runtime.
const bar = document.querySelector('.navbar')
const trigger = bar.querySelector('.navhamburger')
const menu = bar.querySelector('nav')
const mobile = matchMedia('(max-width: 991px)')
let lastY = Math.max(0, scrollY)

function setOpen(open) {
  bar.classList.toggle('is-open', open)
  trigger.classList.toggle('w--open', open)
  trigger.setAttribute('aria-expanded', String(open))
  if (open) bar.classList.remove('is-away')
}

trigger.addEventListener('click', () => setOpen(!bar.classList.contains('is-open')))
trigger.addEventListener('keydown', event => {
  if (['Enter', ' ', 'ArrowDown'].includes(event.key)) {
    event.preventDefault()
    setOpen(event.key === 'ArrowDown' || !bar.classList.contains('is-open'))
    if (bar.classList.contains('is-open')) menu.querySelector('a').focus()
  }
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && bar.classList.contains('is-open')) {
    setOpen(false)
    trigger.focus()
  }
})
document.addEventListener('click', event => {
  if (!bar.contains(event.target) || event.target.closest('a')) setOpen(false)
})
bar.addEventListener('focusout', event => {
  if (event.relatedTarget && !bar.contains(event.relatedTarget)) setOpen(false)
})
mobile.addEventListener('change', () => setOpen(false))
window.addEventListener('scroll', () => {
  const y = Math.max(0, scrollY)
  if (y !== lastY && !bar.classList.contains('is-open')) {
    bar.classList.toggle('is-away', y > lastY && y > bar.offsetHeight)
  }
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
