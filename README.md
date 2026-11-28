# Cartton Video Creator V2

A creator-focused SaaS foundation built with Next.js App Router, React and TypeScript.

## Current features
- Responsive landing page and Creator Studio
- Video brief controls for style, language and duration
- Editable script output and copy action
- Server-side Google Gemini script generation endpoint
- Gemini model is pinned to `gemini-3.8-flash`; there is no paid-model fallback
- Gemini interaction requests use `store: false`

## Configure Gemini (Free Tier)
1. Create or copy an API key in [Google AI Studio](https://aistudio.google.com/app/apikey).
2. In Vercel, open this project's **Settings → Environment Variables**.
3. Add `GEMINI_API_KEY` with the key as its value. Do not use a `NEXT_PUBLIC_` prefix.
4. Apply it to Production (and Preview if you want preview deployments to work), save, then redeploy.

No API key is stored in this repository. No billing account, paid plan, payment integration, or paid fallback is enabled by this code. Keep the Google AI Studio project on its Free Tier and do not attach/enable billing if you want to avoid paid usage. Free Tier quotas and model availability are controlled by Google and can change; requests are not guaranteed to be unlimited.

**Free-tier data note:** Google's Gemini API pricing page currently states that Free Tier content may be used to improve Google's products. Do not send confidential, personal, or sensitive information through this test integration.

## Run locally
```bash
npm install
npm run dev
```
Set `GEMINI_API_KEY` in `.env.local` for local generation.

## Safety and cost controls
- The Gemini model is hard-coded to `gemini-3.8-flash` to avoid accidental paid-model selection.
- The API key is read only on the server and is never sent to the browser.
- No automatic paid fallback, billing activation, or payment flow is present.
- Google controls Free Tier quotas, eligibility and model access.
