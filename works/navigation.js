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
