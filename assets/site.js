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
controls.hidden = false
document.querySelector(".actions a").href = cards[0].querySelector("a").href
controls.querySelectorAll('button').forEach((button,i) => {
  button.onclick = () => {
    index = (index + (i ? 1 : -1) + cards.length) % cards.length
    scene.src = cards[index].querySelector('img').src
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && scene.animate)
      scene.animate([{opacity:.4,transform:'scale(1.025)'},{opacity:1,transform:'scale(1)'}],600)
    controls.querySelector('output').value = '0' + (index + 1)
    controls.querySelector('b').textContent = names[index]
    controls.style.setProperty('--progress', (index + 1)*25 + '%')
    document.querySelector('.actions a').href = cards[index].querySelector('a').href
  }
})
