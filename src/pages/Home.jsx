import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast'
import API from '../api.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import playIcon from '../assets/play.svg'
import chatIcon from '../assets/chat.svg'
import flashIcon from '../assets/flash.svg'
import lightIcon from '../assets/lightmode.svg'
import darkIcon from '../assets/darkmode.svg'

const features = [
  { icon: flashIcon, title: 'Synchronized playback', text: 'Play and pause YouTube videos together.' },
  { icon: chatIcon, title: 'Live room chat', text: 'Share your reactions as you watch.' },
]

export default function Home() {
  const navigate = useNavigate()
  const { isDark, toggleTheme } = useTheme()
  const [mode, setMode] = useState('create')
  const [names, setNames] = useState({ create: '', join: '' })
  const [roomCode, setRoomCode] = useState('')
  const [busy, setBusy] = useState(false)
  const creating = mode === 'create'

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return

    const name = names[mode].trim()
    const code = creating ? Math.random().toString(36).slice(2, 8).toUpperCase() : roomCode.trim()
    if (!name || !code) {
      toast.error(!name ? 'Enter your display name' : 'Enter a room code')
      return
    }

    setBusy(true)
    const notification = toast.loading(creating ? 'Creating room…' : 'Joining room…')
    try {
      if (creating) {
        await API.post('/rooms', { roomId: code, host: name })
      } else {
        await API.post('/rooms/join', { roomId: code, name })
      }
      sessionStorage.setItem('username', name)
      sessionStorage.setItem('isHost', creating)
      sessionStorage.setItem('roomCode', code)
      toast.dismiss(notification)
      navigate('/room/' + code)
    } catch (error) {
      const message = error.response?.data?.message || error.response?.data?.error
      toast.error(message || (creating ? 'Could not create room' : 'Could not join room'), { id: notification })
      if (!creating && error.response?.status === 404) navigate('/notfound/' + code)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="studio lobby">
      <Toaster position="top-right" toastOptions={{ className: 'studio-toast' }} />
      <header className="lobby-header studio-width">
        <a className="studio-brand" href="/">
          <span className="brand-mark"><img src={playIcon} alt="" /></span>
          StreamSync
        </a>
        <button type="button" className="studio-icon-button" onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
          <img src={isDark ? lightIcon : darkIcon} alt="" />
        </button>
      </header>

      <main className="studio-width">
        <section className="lobby-hero" aria-labelledby="lobby-title">
          <div className="hero-copy">
            <div className="hero-art" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <p className="studio-kicker"><span /> YouTube watch parties</p>
            <h1 id="lobby-title">Watch together.<br /><em>Stay in sync.</em></h1>
            <p className="hero-description">Bring your friends into one room to watch YouTube in sync and chat as it plays.</p>
          </div>

          <div className="lobby-card studio-surface">
            <div className="room-switch" role="group" aria-label="Room action">
              <button type="button" aria-pressed={creating} disabled={busy} onClick={() => setMode('create')}>Create room</button>
              <button type="button" aria-pressed={!creating} disabled={busy} onClick={() => setMode('join')}>Join room</button>
            </div>
            <h2>{creating ? 'Start a watch party' : 'Join a watch party'}</h2>
            <p>{creating ? 'Create a room and share its code with friends.' : 'Enter the code your host shared with you.'}</p>
            <form onSubmit={handleSubmit}>
              <label htmlFor="display-name">Display name</label>
              <input id="display-name" autoComplete="nickname" placeholder="Your nickname" required
                value={names[mode]} disabled={busy} onChange={(event) => setNames({ ...names, [mode]: event.target.value })} />
              {!creating && <>
                <label htmlFor="room-code">Room code</label>
                <input id="room-code" autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="e.g. A7K9Q2"
                  required value={roomCode} disabled={busy} onChange={(event) => setRoomCode(event.target.value.toUpperCase())} />
              </>}
              <button className="studio-primary" type="submit" disabled={busy}>
                {busy ? (creating ? 'Creating room…' : 'Joining room…') : (creating ? 'Create room' : 'Join room')}
                <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
        </section>

        <ul className="lobby-features" aria-label="Features">
          {features.map(({ icon, title, text }) => (
            <li key={title}>
              <span className="feature-icon"><img src={icon} alt="" /></span>
              <div><h2>{title}</h2><p>{text}</p></div>
            </li>
          ))}
          <li>
            <span className="feature-icon"><img src={playIcon} alt="" /></span>
            <div><h2>No account needed</h2><p>Pick a nickname and you’re ready to watch.</p></div>
          </li>
        </ul>
      </main>
    </div>
  )
}
