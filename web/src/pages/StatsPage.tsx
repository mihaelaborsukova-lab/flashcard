import { Link } from 'react-router-dom'

import './StatsPage.css'

export function StatsPage() {
  return (
    <main className="stats">
      <section className="stats__content">
        <h1 className="stats__title">Study Statistics</h1>
        <p className="stats__subtitle">
          Statistics tracking will be implemented in a later phase. For now, this page is a
          placeholder to verify navigation.
        </p>

        <div className="stats__card">
          <p className="stats__placeholder">No statistics yet. Complete some study sessions!</p>
        </div>

        <div className="stats__footer">
          <Link to="/" className="stats__link">
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  )
}

