import toast from 'react-hot-toast'
import copyIcon from '../assets/copy.svg'
import lightIcon from '../assets/lightmode.svg'
import darkIcon from '../assets/darkmode.svg'

export function RoomHeader({ roomId, roomData, copied, setCopied, setShowExitModal, toggleTheme, isDark }) {
  const count = roomData?.users?.length ?? 0

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(roomId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Could not copy the room code')
    }
  }

  return (
    <header className="watch-header">
      <div className="watch-layout watch-header-inner">
        <div>
          <p className="studio-kicker"><span /> Watch room</p>
          <h1>{roomId}</h1>
          <p className="watch-count">{count} watching</p>
        </div>
        <div className="watch-actions">
          <button type="button" className="watch-copy" onClick={handleCopy}>
            <img src={copyIcon} alt="" />
            {copied ? 'Copied!' : 'Copy code'}
          </button>
          <button type="button" className="watch-exit" onClick={() => setShowExitModal(true)}>Exit</button>
          <button type="button" className="studio-icon-button" onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
            <img src={isDark ? lightIcon : darkIcon} alt="" />
          </button>
        </div>
      </div>
    </header>
  )
}
