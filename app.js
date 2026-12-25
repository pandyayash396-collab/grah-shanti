const song = new Audio('music.mp3')
song.loop = true
const player = document.createElement('button')
player.className = 'player'
player.onclick = () => (song.paused ? song.play() : song.pause())
song.onplay = () => (player.textContent = '♪ Pause')
song.onpause = () => (player.textContent = '♪ Play')

const cover = document.getElementById('cover')
document.getElementById('open').onclick = () => {
  cover.classList.add('gone')
  player.textContent = '♪ Play'
  document.body.appendChild(player)
  song.play().catch(() => {})
  setTimeout(() => cover.remove(), 1000)
}

const wedding = new Date('2027-02-28T12:36:00+05:30')
const count = document.getElementById('count')
function tick() {
  const s = Math.floor((wedding - Date.now()) / 1000)
  if (s <= 0) return (count.textContent = 'The celebrations have begun!')
  const parts = { Days: s / 86400, Hours: (s / 3600) % 24, Mins: (s / 60) % 60, Secs: s % 60 }
  count.innerHTML = Object.entries(parts).map(([k, v]) => `<div><b>${Math.floor(v)}</b>${k}</div>`).join('')
}
tick()
setInterval(tick, 1000)

const form = document.getElementById('rsvp')
if (form) {
const msg = document.getElementById('msg')
const guests = form.elements.guests
form.elements.attending.onchange = e => {
  const no = e.target.value === 'No'
  guests.hidden = guests.disabled = no
}
form.onsubmit = async e => {
  e.preventDefault()
  if (!RSVP_URL) return (msg.textContent = 'RSVP is not connected yet.')
  const button = form.querySelector('button')
  const data = new URLSearchParams(new FormData(form))
  button.disabled = true
  msg.textContent = 'Sending…'
  try {
    const result = await (await fetch(RSVP_URL, { method: 'POST', body: data })).json()
    if (!result.ok) throw new Error()
    msg.textContent = 'Thank you! Your reply has been saved.'
    form.reset()
    guests.hidden = guests.disabled = false
  } catch {
    msg.textContent = 'Could not send. Please try again.'
  }
  button.disabled = false
}
}
