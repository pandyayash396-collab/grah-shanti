(function () {
  var box = document.querySelector('.invitation')
  var doors = document.querySelector('.doors')
  var main = document.querySelector('main')
  var seal = document.querySelector('.seal')
  var root = document.documentElement
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  main.inert = true
  root.style.overflow = 'hidden'

  seal.addEventListener('click', function () {
    if (box.dataset.phase !== 'closed') return
    box.dataset.phase = 'opening'
    main.inert = false
    root.style.overflow = ''
    window.scrollTo(0, 0)
    main.focus({ preventScroll: true })
    setTimeout(function () {
      box.dataset.phase = 'open'
      doors.remove()
    }, calm ? 500 : 2600)

    if (calm || !window.IntersectionObserver) return
    main.dataset.motion = 'on'
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return
        e.target.setAttribute('data-in', '')
        seen.unobserve(e.target)
      })
    }, { threshold: 0.15 })
    main.querySelectorAll('[data-reveal]').forEach(function (el) { seen.observe(el) })
  })
})()
