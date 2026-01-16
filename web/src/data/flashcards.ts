export type Category = 'animals' | 'food' | 'verbs'

export type QuizType = 'multiple-choice' | 'fill-in-the-blank'

export interface Flashcard {
  id: string
  category: Category
  spanish: string
  english: string
  quiz: {
    type: QuizType
    options?: string[]
  }
}

export const categories: { id: Category; label: string }[] = [
  { id: 'animals', label: 'Animals' },
  { id: 'food', label: 'Food' },
  { id: 'verbs', label: 'Verbs' },
]

export const flashcards: Flashcard[] = [
  // Animals
  {
    id: 'animals-1',
    category: 'animals',
    spanish: 'el gato',
    english: 'the cat',
    quiz: {
      type: 'multiple-choice',
      options: ['the dog', 'the house', 'the cat', 'the bird'],
    },
  },
  {
    id: 'animals-2',
    category: 'animals',
    spanish: 'el perro',
    english: 'the dog',
    quiz: {
      type: 'multiple-choice',
      options: ['the dog', 'the bird', 'the fish', 'the cat'],
    },
  },
  {
    id: 'animals-3',
    category: 'animals',
    spanish: 'el pájaro',
    english: 'the bird',
    quiz: {
      type: 'fill-in-the-blank',
    },
  },

  // Food
  {
    id: 'food-1',
    category: 'food',
    spanish: 'la manzana',
    english: 'the apple',
    quiz: {
      type: 'multiple-choice',
      options: ['the banana', 'the apple', 'the bread', 'the cheese'],
    },
  },
  {
    id: 'food-2',
    category: 'food',
    spanish: 'el pan',
    english: 'the bread',
    quiz: {
      type: 'multiple-choice',
      options: ['the water', 'the cheese', 'the bread', 'the soup'],
    },
  },
  {
    id: 'food-3',
    category: 'food',
    spanish: 'el queso',
    english: 'the cheese',
    quiz: {
      type: 'fill-in-the-blank',
    },
  },

  // Verbs
  {
    id: 'verbs-1',
    category: 'verbs',
    spanish: 'hablar',
    english: 'to speak',
    quiz: {
      type: 'multiple-choice',
      options: ['to eat', 'to speak', 'to run', 'to drink'],
    },
  },
  {
    id: 'verbs-2',
    category: 'verbs',
    spanish: 'comer',
    english: 'to eat',
    quiz: {
      type: 'multiple-choice',
      options: ['to sleep', 'to write', 'to eat', 'to read'],
    },
  },
  {
    id: 'verbs-3',
    category: 'verbs',
    spanish: 'vivir',
    english: 'to live',
    quiz: {
      type: 'fill-in-the-blank',
    },
  },
]

