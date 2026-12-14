# ShortsPilot AI

A responsive starter workspace for creators making Hindi, Telugu and English YouTube Shorts.

## Features
- Generate a content pack from a topic, language, style and duration.
- Includes narration script, timed scene plan, voice direction, title, description and hashtags.
- Copy or download the generated pack.
- Uses a Netlify serverless function so the API key stays on the server.
- Includes a no-key template fallback.

## Deploy to Netlify
1. In Netlify, choose **Add new project / Import an existing project**.
2. Connect GitHub and select `shanmukh999/shortspilot-ai`.
3. Keep the publish directory as `.`; `netlify.toml` configures the functions directory.
4. Deploy the site.
5. For AI-generated content, add `OPENAI_API_KEY` in Netlify environment variables and trigger a new deploy.

Never put API keys in `index.html`, commit them to GitHub, or send them in chat. API usage may incur charges. Without a key, the app uses a built-in sample template.

## Run locally
Requires Node.js:
```bash
npm install
npm run dev
```

## Current scope and limitations
This is an MVP starter, not a finished commercial SaaS. It does not yet include user accounts, saved projects, payment/subscription handling, real voice generation, video rendering, usage limits, analytics, or production security review. The SQL file is an optional starting schema only; it is not wired into the app.

## Suggested next milestones
1. Validate demand with creators and get first paying users.
2. Add authentication and project storage.
3. Add payment processing and server-side subscription checks.
4. Add voice/video integrations, cost controls and monitoring.
5. Complete privacy, terms, security and reliability work before public paid launch.
