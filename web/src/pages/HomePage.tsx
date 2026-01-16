import { useNavigate } from 'react-router-dom'

import './HomePage.css'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <main className="home">
      <section className="home__content">
        <h1 className="home__title">Spanish Flashcards</h1>
        <p className="home__subtitle">Practice vocabulary with study and quiz modes.</p>

        <div className="home__buttons">
          <button
            type="button"
            className="home__button home__button--primary"
            onClick={() => navigate('/study/categories')}
          >
            Study Mode
          </button>
          <button
            type="button"
            className="home__button home__button--secondary"
            onClick={() => navigate('/quiz/categories')}
          >
            Quiz Mode
          </button>
          <button
            type="button"
            className="home__button home__button--ghost"
            onClick={() => navigate('/stats')}
          >
            Stats Page
          </button>
        </div>
      </section>
    </main>
  )
}

