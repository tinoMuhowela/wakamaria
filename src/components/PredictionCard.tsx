
import { useState } from 'react'
import PredictionDetails from './PredictionDetails'
import type { MatchSelection } from './PredictionDetails'

type PredictionCardProps = {
  username: string
  handle: string
  timeAgo: string
  odds: number
  selections: number
  matches: MatchSelection[]
}

function PredictionCard({
  username,
  handle,
  timeAgo,
  odds,
  selections,
  matches,
}: PredictionCardProps) {
  const [showDetails, setShowDetails] = useState(false)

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
          <strong>{odds.toFixed(2)}</strong>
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

      <button
        className="view-btn"
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? 'Hide prediction' : 'View prediction'}
      </button>

      {showDetails && <PredictionDetails matches={matches} />}
    </article>
  )
}

export default PredictionCard
