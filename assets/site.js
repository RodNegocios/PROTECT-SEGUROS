const menu = document.querySelector('header button')
const nav = document.querySelector('nav')
const mobile = matchMedia('(max-width:920px)')
function setMenu(open = false) {
  menu.hidden = !mobile.matches
  nav.hidden = mobile.matches && !open
  nav.classList.toggle('open', mobile.matches && open)
  menu.setAttribute('aria-expanded', String(open))
}
setMenu()
mobile.onchange = () => setMenu()
menu.onclick = () => setMenu(nav.hidden)
nav.onclick = () => setMenu()
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu()
    menu.focus()
  }
})
const controls = document.querySelector('.controls')
const scene = document.querySelector('.scene')
const cards = document.querySelectorAll('article')
const names = ['Seguro de Vida','Seguro Residencial','Seguro Caminhão','Acidentes pessoais']
let index = 0
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
controls.hidden = false
function changeSlide(step) {
  index = (index + step + cards.length) % cards.length
  const card = cards[index]
  const photo = card.querySelector('img')
  scene.srcset = photo.srcset
  scene.src = photo.src
  scene.dataset.slide = index
  document.querySelector('.actions b').textContent = names[index]
  document.querySelector('.actions a').href = card.querySelector('a').href
  if (!reduced.matches && scene.animate)
    scene.animate([{opacity:.65,transform:'scale(1.025)'},{opacity:1,transform:'scale(1)'}],500)
}
controls.querySelectorAll('button').forEach((button,i) => {
  button.onclick = () => changeSlide(i ? 1 : -1)
})
let start
scene.ontouchstart = e => { start = e.touches[0] }
scene.ontouchend = e => {
  const end = e.changedTouches[0]
  const dx = end.clientX - start.clientX
  if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY-start.clientY)*1.5))
    changeSlide(dx < 0 ? 1 : -1)
}
if ('IntersectionObserver' in window && Element.prototype.animate) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      reveal.unobserve(entry.target)
      if (!reduced.matches)
        entry.target.animate([{opacity:.35,transform:'translateY(18px)'},{opacity:1,transform:'none'}],
          {duration:650,easing:'cubic-bezier(.22,.61,.36,1)'})
    }
  }, {threshold:.12})
  document.querySelectorAll('article,#sobre img,h2').forEach(el => reveal.observe(el))
}
