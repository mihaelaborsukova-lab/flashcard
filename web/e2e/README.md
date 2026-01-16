# E2E Tests with Playwright

This directory contains end-to-end tests for the Spanish Flashcards application.

## Running Tests

### Run all tests
```bash
npm run test:e2e
```

### Run tests in UI mode (interactive)
```bash
npm run test:e2e:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:e2e:headed
```

### Run specific test file
```bash
npx playwright test e2e/home-page.spec.ts
```

## Test Coverage

The E2E tests cover:

1. **Home Page** (`home-page.spec.ts`)
   - Navigation buttons display
   - Navigation to study/quiz/stats pages

2. **Category Selection** (`category-selection.spec.ts`)
   - Category listing for study and quiz modes
   - Category selection navigation
   - Back navigation

3. **Flashcard Study Flow** (`flashcard-study.spec.ts`)
   - Flashcard display (Spanish word initially)
   - Card flip interaction (click and keyboard)
   - Answer buttons (Right/Wrong)
   - Progress tracking
   - Wrong answer tracking
   - Completion screen
   - Multiple categories

4. **Stats Page** (`stats-page.spec.ts`)
   - Placeholder content display
   - Navigation

## Configuration

Tests are configured in `playwright.config.ts`. The configuration:
- Automatically starts the dev server before tests
- Uses Chromium browser
- Generates HTML reports
- Reuses existing dev server if running

## Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```
