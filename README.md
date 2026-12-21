# Studywell

A calm, activation-free learning platform for lessons, personal notes, practice questions, and timed mock tests. The website and mobile app consume the same content package so the question bank and lesson material have one source of truth.

## Project layout

- `apps/web` — responsive React website (Vite)
- `apps/mobile` — Expo / React Native mobile application
- `packages/content` — shared subjects, original sample lessons, questions, and content helpers

## Run locally

Requires Node.js 20+ and npm.

```sh
npm install
npm run dev:web
```

For the mobile app, run `npm run dev:mobile` and follow Expo's instructions to open it in a simulator or Expo Go.

Build the website with `npm run build:web`.

## Current scope

The starter includes original sample content for Mathematics, English, and Biology; lesson reading, multiple-choice practice with answer explanations, and personal notes. Website notes and lesson completion are stored in that browser. Mobile notes currently live in app memory. These are starter experiences, not account-backed cross-device sync; a backend and sign-in will be needed to make user notes, progress, and test results sync between devices. Replace or extend the sample content with material you have the right to use.
