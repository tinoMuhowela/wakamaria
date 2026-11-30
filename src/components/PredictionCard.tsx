

type PredictionCardProps = {
  username: string
  handle: string
  timeAgo: string
  odds: number
  selections: number
}

function PredictionCard({
  username,
  handle,
  timeAgo,
  odds,
  selections,
}: PredictionCardProps) {
  return (
    <article className="prediction-card">
      <div className="tipster">
        <div className="avatar">
          {username.charAt(0).toUpperCase()}
        </div>

        <div>
          <strong>{username}</strong>
          <small>{handle} · {timeAgo}</small>
        </div>
      </div>

      <div className="prediction-details">
        <div>
          <small>TOTAL ODDS</small>
          <strong>{odds}</strong>
        </div>

        <div>
          <small>SELECTIONS</small>
          <strong>{selections}</strong>
        </div>

        <div>
          <small>STATUS</small>
          <strong className="live-status">Upcoming</strong>
        </div>
      </div>

      <button className="view-btn">View prediction</button>
    </article>
  )
}

export default PredictionCard
