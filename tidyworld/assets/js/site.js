const menu = document.querySelector('.menu')
function toggleMenu(open) { menu.setAttribute('aria-expanded', String(open)) }
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false)
    menu.focus()
  }
})
const gallery = document.querySelector('.shots')
if (gallery) {
  const links = [...gallery.querySelectorAll('a')]
  const controls = [...document.querySelectorAll('[data-device]')]
  const dialog = document.querySelector('dialog')
  const large = dialog.querySelector('img')
  let current = 0
  controls.forEach(button => {
    button.onclick = () => {
      const device = button.dataset.device
      controls.forEach(item => item.setAttribute('aria-pressed', item === button))
      gallery.dataset.ratio = device
      links.forEach((link, i) => {
        const base = 'assets/img/' + device + '-0' + (i+1)
        link.href = base + '-large.webp'
        link.firstElementChild.src = base + '.webp'
        link.firstElementChild.height = {iphone:1300, ipad:800, android:1067}[device]
      })
      gallery.scrollLeft = 0
    }
  })
  function show(index) {
    current = (index + links.length) % links.length
    const item = links[current]
    large.src = item.href
    large.alt = item.firstElementChild.alt
    dialog.querySelector('span').textContent = (current+1) + ' / ' + links.length
  }
  links.forEach((link, i) => {
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || !dialog.showModal) return
      event.preventDefault()
      show(i)
      dialog.showModal()
    }
  })
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.querySelector('.prev').onclick = () => show(current-1)
  dialog.querySelector('.next').onclick = () => show(current+1)
  dialog.onclick = event => { if (event.target === dialog) dialog.close() }
  dialog.onkeydown = event => {
    if (event.key === 'ArrowRight') show(current+1)
    if (event.key === 'ArrowLeft') show(current-1)
  }
  let start
  large.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0].clientX : null }
  large.ontouchend = e => {
    if (start === null) return
    const dx = start - e.changedTouches[0].clientX
    if (Math.abs(dx)>48) show(current+Math.sign(dx))
    start = null
  }
}

// Also allow a preview by opening index.html directly from the exported folder.
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href$="/"]').forEach(link => {
    if (link.protocol === 'file:') link.href += 'index.html'
  })
}
