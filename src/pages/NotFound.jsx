import { Link, useParams } from 'react-router-dom'

export default function NotFound() {
  const { roomId } = useParams()

  return (
    <main className="studio room-missing">
      <div className="studio-surface room-missing-card">
        <p className="studio-kicker"><span /> StreamSync</p>
        <h1>Room unavailable</h1>
        <p>We couldn’t open room <code>{roomId}</code>. Double-check the code or ask your host for a new one.</p>
        <Link className="studio-primary" to="/">Back to home <span aria-hidden="true">→</span></Link>
      </div>
    </main>
  )
}
