import './App.css'

function App() {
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

            <article className="prediction-card">
              <div className="tipster">
                <div className="avatar">JM</div>
                <div>
                  <strong>JohnM</strong>
                  <small>@johnm_tips · 2 hours ago</small>
                </div>
              </div>

              <div className="prediction-details">
                <div>
                  <small>TOTAL ODDS</small>
                  <strong>4.85</strong>
                </div>
                <div>
                  <small>SELECTIONS</small>
                  <strong>5</strong>
                </div>
                <div>
                  <small>STATUS</small>
                  <strong className="live-status">Upcoming</strong>
                </div>
              </div>

              <button className="view-btn">View prediction</button>
            </article>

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