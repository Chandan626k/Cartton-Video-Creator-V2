# Cartton Video Creator — Development Roadmap

## Phase 1 — Foundation
- [x] Fresh Next.js application structure
- [x] Responsive landing page and creator studio
- [x] Video brief inputs
- [x] Editable script output and copy action
- [x] Server-side Gemini API integration (Free Tier model pinned; API key configured by owner)
- [ ] Add Gemini API key in Vercel and verify a production script-generation request

## Phase 2 — Script workspace
- Scene editor with reorderable scenes
- Save drafts to an authenticated user workspace
- Export script as TXT and subtitle-ready format
- Prompt templates and brand voice settings

## Phase 3 — Voice and visual production
- Evaluate Hindi voice providers and their free quotas
- Scene image generation and asset management
- Captions and subtitle timing
- Audio/visual timeline

## Phase 4 — Rendering
- Background rendering jobs
- MP4 export and progress tracking
- Storage lifecycle and download controls

## Phase 5 — SaaS operations
- Authentication and user accounts
- Credit metering and abuse protection
- Subscription and billing integration only after explicit approval
- Usage analytics, privacy and support workflows

## Safety and cost controls
- No paid API fallback, billing activation, payments, or publishing is enabled.
- Keep provider keys in server-side environment variables.
- Google Gemini Free Tier quotas and model availability are subject to Google's policies and can change.
- Free Tier data may be used by Google to improve products; do not submit confidential or sensitive content.
- Add authentication, rate limiting, quotas and content safeguards before public launch.
