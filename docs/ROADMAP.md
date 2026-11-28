# Cartton Video Creator — Development Roadmap

## Phase 1 — Foundation
- [x] Fresh Next.js application structure
- [x] Responsive landing page and creator studio
- [x] Video brief inputs
- [x] Script-generation API route with server-only configuration
- [x] Editable output and copy action
- [ ] Connect GitHub repository to Vercel and verify a clean production build
- [ ] Select and approve an AI provider/model; configure server environment variables

## Phase 2 — Script workspace
- Scene editor with reorderable scenes
- Save drafts to an authenticated user workspace
- Export script as TXT and subtitle-ready format
- Prompt templates and brand voice settings

## Phase 3 — Voice and visual production
- Provider evaluation for Hindi voice generation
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
- Subscription and billing integration (only after explicit approval)
- Usage analytics, privacy and support workflows

## Safety and cost controls
- No live payments, paid API activation, or publishing is enabled.
- Keep provider keys in server-side environment variables.
- Add authentication, rate limiting, quotas and content safeguards before public launch.
