# rexaisite — Official rex.ai Website

Official brand website for **rex.ai** (`#000000` black + `#B5FF36` neon green), launching **January 1, 2028 at 00:00 UTC**.

## Pages
- **Home**: 3D Three.js neural AI core, full-screen intro video experience, and core pillars.
- **Our Story**: Six-scene cinematic origin timeline.
- **Pricing**: BASIC ($29), PRO ($39), and ULTRA ($59) tiers with comparison table.
- **Launch**: Live UTC countdown timer, a one-time welcome-email form, direct contact to `business.rexuu@gmail.com`, and `.ics` calendar reminder.
- **Team** *(disabled via `src/config/features.ts`)*: Preserved in `src/pages/TeamPage.tsx` and `src/data/team.ts` for future activation.

## Deployment

The GitHub Pages workflow publishes the project from the `main` branch at `https://rexterai.github.io/rexaisite/`.
It also includes a 404 route handler so direct links to pages continue to work on GitHub Pages.

## Welcome email setup

The welcome-email form calls the server-side Cloudflare Worker in `worker/`; GitHub Pages never contains mail credentials. The current setup sends through the Gmail API as `business.rexuu@gmail.com` using only Google's `gmail.send` permission. This avoids needing a domain for the sender. Resend is also supported in the Worker, but Resend requires a verified sending domain and cannot send as a personal `@gmail.com` address.

To enable Gmail sending, create a Google OAuth client for a personal-use app, enable the Gmail API, and authorize only `https://www.googleapis.com/auth/gmail.send`. Add `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, and `GOOGLE_OAUTH_REFRESH_TOKEN` as repository secrets, then run **Deploy rex.ai welcome-email service**. Set the repository variable `SIGNUP_API_URL` to the resulting Worker URL and rerun the Pages workflow. The form sends one greeting with links to the home, story, pricing, and launch pages, limits each email address to one request per minute, and does not store addresses or subscribe visitors to a mailing list.

## Development
```bash
npm install
npm run dev
npm run build
```
