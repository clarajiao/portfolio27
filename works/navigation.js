// Keep the project links within reach when scrolling back through a long case study.
const bar = document.querySelector('.work-header')
let lastY = Math.max(0, scrollY)
window.addEventListener('scroll', () => {
  const y = Math.max(0, scrollY)
  if (y !== lastY) bar.classList.toggle('is-away', y > lastY && y > bar.offsetHeight)
  lastY = y
}, {passive: true})
