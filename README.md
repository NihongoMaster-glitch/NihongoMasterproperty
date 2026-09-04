# Nihongo Master

A web app for learning Japanese — hiragana/katakana drills, N5 vocabulary
flashcards, and short grammar lessons, all with spaced repetition.

## Modules

- **Kana Trainer** — type the romaji reading for hiragana/katakana characters
  (basic, voiced, semi-voiced, and combo sounds). Correct answers are spaced
  further apart using a Leitner-box system.
- **Vocabulary Flashcards** — flip cards for ~70 core N5 words grouped by
  category, and grade yourself to control review scheduling.
- **Grammar Lessons** — short explanations of core particles, verb forms,
  and adjective types with example sentences.

Progress is saved locally in the browser (`localStorage`) — no account or
backend required.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run lint     # run oxlint
npm run preview  # preview the production build
```

## Stack

React + TypeScript + Vite, React Router, Tailwind CSS v4.
