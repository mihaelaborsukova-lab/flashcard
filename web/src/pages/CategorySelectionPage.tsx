import { Link } from 'react-router-dom'
import { categories } from '../data/flashcards'

import './CategorySelectionPage.css'

type Mode = 'study' | 'quiz'

interface CategorySelectionPageProps {
  mode: Mode
}

export function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const title = mode === 'study' ? 'Choose a category to study' : 'Choose a category to quiz'

  return (
    <main className="category">
      <section className="category__content">
        <h1 className="category__title">{title}</h1>
        <p className="category__subtitle">Animals, Food, and Verbs are available.</p>

        <ul className="category__list">
          {categories.map((category) => (
            <li key={category.id} className="category__item">
              {/* In later phases these links can lead to study/quiz flows */}
              <button type="button" className="category__button" disabled>
                {category.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="category__footer">
          <Link to="/" className="category__link">
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  )
}

