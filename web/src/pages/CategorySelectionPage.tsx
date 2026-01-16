import { Link, useNavigate } from 'react-router-dom'
import { categories } from '../data/flashcards'
import type { Category } from '../data/flashcards'

import './CategorySelectionPage.css'

type Mode = 'study' | 'quiz'

interface CategorySelectionPageProps {
  mode: Mode
}

export function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const navigate = useNavigate()
  const title = mode === 'study' ? 'Choose a category to study' : 'Choose a category to quiz'

  const handleCategoryClick = (categoryId: Category) => {
    if (mode === 'study') {
      navigate(`/study/${categoryId}`)
    } else {
      // Quiz mode will be implemented in Phase 4
      // For now, navigate to study as placeholder
      navigate(`/study/${categoryId}`)
    }
  }

  return (
    <main className="category">
      <section className="category__content">
        <h1 className="category__title">{title}</h1>
        <p className="category__subtitle">Animals, Food, and Verbs are available.</p>

        <ul className="category__list">
          {categories.map((category) => (
            <li key={category.id} className="category__item">
              <button
                type="button"
                className="category__button"
                onClick={() => handleCategoryClick(category.id)}
              >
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

