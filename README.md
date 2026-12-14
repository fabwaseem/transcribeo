# Transcribeo

Get clean transcripts for YouTube videos, playlists and channels, then download them as plain text, SRT, WebVTT or JSON.

This repository is the web app. The transcript API it talks to is [transcribeo-be](https://github.com/fabwaseem/transcribeo-be).

## Features

- Paste a YouTube video, playlist or channel and fetch transcripts through the Transcribeo API
- Searchable transcript view next to an embedded video player
- Download as TXT, SRT, WebVTT or JSON
- Sign in with Google, GitHub or email and password (NextAuth v5, bcrypt)
- Landing page with features, how-it-works, pricing and FAQ sections, plus privacy and terms pages
- Prisma schema for users, API keys, usage tracking, videos and cached transcripts

## Tech stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, NextAuth v5, Prisma, PostgreSQL.

## Quick start

```bash
git clone https://github.com/fabwaseem/transcribeo.git
cd transcribeo
npm install
cp .env.example .env     # fill in the values
npx prisma migrate deploy
npm run dev
```

Open http://localhost:3000. Run [transcribeo-be](https://github.com/fabwaseem/transcribeo-be) locally, create an API key row for it, and put its URL and key in `API_URL` and `API_KEY`.

## Environment variables

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string used by Prisma |
| `AUTH_SECRET` | NextAuth secret |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Google OAuth credentials |
| `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET` | GitHub OAuth credentials |
| `API_URL` | Base URL of the Transcribeo API, including the `/api` prefix |
| `API_KEY` | API key sent to the Transcribeo API in the `X-API-KEY` header |
| `NEXT_PUBLIC_APP_URL` | Public URL of this app |

## Status

Saving transcript history for signed-in users is not implemented yet (it is a TODO in `app/api/transcript/route.ts`).

## License

[MIT](LICENSE)

Built by [Waseem Anjum](https://fabwaseem.com).
