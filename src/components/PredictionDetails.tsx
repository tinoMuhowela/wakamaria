
export type MatchSelection = {
  id: number
  homeTeam: string
  awayTeam: string
  market: string
  odds: number
  kickoff: string
}

type PredictionDetailsProps = {
  matches: MatchSelection[]
}

function PredictionDetails({ matches }: PredictionDetailsProps) {
  return (
    <div className="prediction-details-list">
      {matches.map((match) => (
        <div className="match-selection" key={match.id}>
          <div className="match-info">
            <strong>{match.homeTeam} vs {match.awayTeam}</strong>
            <small>{match.kickoff}</small>
          </div>

          <div className="market-info">
            <span>{match.market}</span>
            <strong>{match.odds.toFixed(2)}</strong>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PredictionDetails
