# CalmaAI

> An emotional journal and wellness companion built with Angular.

## Overview

CalmaAI is an Angular web application that helps users put words on their emotions and observe how their mood evolves. It combines a journal, a dashboard, a virtual coach and mood-based music.

Emotion analysis runs in the browser with local text rules. No external artificial intelligence service is called, and the application is not a medical or therapeutic tool.

## Project Objectives

- Encourage regular emotional expression.
- Make mood patterns easier to understand.
- Suggest calming activities and positive affirmations.
- Keep personal journal entries on the user’s device.

## Features

### Journal

- Dated journal entries
- Detected emotions, sentiment, score, keywords and advice
- Entry review and deletion

### Dashboard

- Total and weekly entries
- Average mood and streaks
- Interactive emotion charts

### Companion

- Virtual coach conversation
- Daily affirmations and suggested activities
- Music selected according to the detected emotion

### Exploration

- Chat search interface
- Resource library with categories and favourites
- Individual and business pricing page

## Technologies Used

| Technology | Usage |
|---|---|
| Angular 17.3 | Front-end application framework |
| TypeScript 5.4 | Programming language |
| RxJS 7.8 | Reactive data streams |
| NgRx Store and Effects | Predictable state management |
| Tailwind CSS 3 and Bootstrap 5 | Styling and layout |
| Chart.js and ng2-charts | Data visualisation |
| Angular SSR and Express | Server-side rendering |

## UI/UX Design

The interface uses soft slate tones and a violet accent `#9333EA` to create a quiet, reassuring atmosphere. Floating particles, gentle line animations and generous cards support the experience, with Inter as the preferred typeface.

## Project Architecture

Feature components communicate with an NgRx store divided into journal, user and music state. Effects connect journal actions to the storage service. Dedicated services handle emotion analysis, music playback and local persistence, with browser checks for server-side rendering.

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) 18.13 or later, or 20.9 or later
- npm (installed with Node.js)
- Git

### Setup

```bash
git clone https://github.com/dhiasaied/CalmaAi.git
cd CalmaAi/CalmaAi
npm install
```

## Getting Started

Start the development server:

```bash
npm start
```

Open `http://localhost:4200/`. The page reloads when a source file changes.

Create a production build in `dist/`:

```bash
npm run build
```

Serve the server-side rendered build:

```bash
npm run serve:ssr:calmaai
```

Run the unit tests with Karma and Jasmine:

```bash
npm test
```

## Project Structure

```text
CalmaAi/
├── src/app/components/  # Journal, dashboard, coach, library and other features
├── src/app/models/      # Data models
├── src/app/services/    # Analysis, music and storage
├── src/app/store/       # NgRx actions, effects, reducers and selectors
├── src/app/constants/   # Shared constants
├── src/styles.scss      # Global styles
├── server.ts            # Express server for SSR
├── tailwind.config.js   # Tailwind configuration
└── IMPROVEMENTS.md      # Improvement notes
```

## Configuration

No API key or environment file is required. Tailwind is configured in `tailwind.config.js`, the build in `angular.json` and shared values in `src/app/constants/app.constants.ts`. The sample music is streamed from SoundHelix and needs an internet connection.

## Screenshots & Preview

Screenshots have not been added to this repository yet. To preview the project, run it locally as described in [Getting Started](#getting-started).

## Video Presentation

No video presentation is currently available for this project.

## Performance & Optimization

- Server-side rendering provides the initial page content.
- NgRx selectors expose focused slices of state.
- Journal analysis runs locally without a network request.
- Component clean-up is handled through Angular lifecycle hooks.

## Responsive Design

Mobile-first and desktop media queries adapt the interface at 480, 640, 768 and 1024 pixels.

## Security

Journal entries and preferences are kept in the browser’s `localStorage` and are not sent to a server. This storage is not encrypted, so shared devices should be used with care. Pricing plans are presentational and process no payment.

## Future Improvements

- Add secure accounts and optional encrypted synchronisation.
- Integrate a dedicated language model with clear user consent.
- Allow journal export.
- Connect the library and chat search to real content.

## Author

**Dhia Eddine Saied** - Full Stack Developer and UI/UX Designer

- GitHub: [@dhiasaied](https://github.com/dhiasaied)
- LinkedIn: [saied-dhia](https://www.linkedin.com/in/saied-dhia/)
- TikTok: [@devdhia](https://www.tiktok.com/@devdhia)

## License

© Dhia Eddine Saied — All Rights Reserved.
