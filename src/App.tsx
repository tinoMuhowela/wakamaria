import './App.css'
import PredictionCard from './components/PredictionCard'
import type { MatchSelection } from './components/PredictionDetails'

function App() {
  const johnMatches: MatchSelection[] = [
  {
    id: 1,
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    market: 'Over 1.5 Goals',
    odds: 1.45,
    kickoff: 'Today, 18:30',
  },
  {
    id: 2,
    homeTeam: 'Real Madrid',
    awayTeam: 'Sevilla',
    market: 'Real Madrid Win',
    odds: 1.60,
    kickoff: 'Today, 21:00',
  },
  {
    id: 3,
    homeTeam: 'Inter Milan',
    awayTeam: 'Napoli',
    market: 'Both Teams to Score',
    odds: 1.80,
    kickoff: 'Today, 20:45',
  },
]

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-logo">W</div>
          <h2>WAKAMARIA</h2>
        </div>

        <nav>
          <a className="active" href="#">Home</a>
          <a href="#">Search</a>
          <a href="#">Discussions</a>
        </nav>

        <div className="nav-actions">
          <button className="login-btn">Log in</button>
          <button className="signup-btn">Join Wakamaria</button>
        </div>
      </header>

      <main className="main-content">
        <section className="welcome">
          <p className="eyebrow">THE SPORTS PREDICTION COMMUNITY</p>
          <h1>Share predictions. <span>Build your reputation.</span></h1>
          <p>
            Follow tipsters, discover predictions and track results
            together.
          </p>
        </section>

        <section className="content-grid">
          <div className="feed">
  <div className="section-heading">
    <h2>Today's Predictions</h2>
    <span>Explore what the community is backing</span>
  </div>

 <PredictionCard
  username="JohnM"
  handle="@johnm_tips"
  timeAgo="2 hours ago"
  odds={4.85}
  selections={3}
  matches={johnMatches}
/>
  <PredictionCard
  username="FootballKing"
  handle="@footballking"
  timeAgo="35 minutes ago"
  odds={8.20}
  selections={7}
   matches={johnMatches}
  
/>

  <div className="empty-card">
    <h3>More predictions coming soon</h3>
    <p>Be among the first to share your predictions.</p>
  </div>
</div>

          <aside className="sidebar">
            <div className="side-card">
              <h3>Most selected today</h3>
              <p>Popular choices from the community will appear here.</p>
            </div>

            <div className="side-card">
              <h3>Trending tipsters</h3>
              <p>Discover tipsters gaining attention.</p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  )
}

export default App