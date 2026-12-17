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

The welcome-email form calls the server-side Cloudflare Worker in `worker/`. GitHub Pages cannot safely store a Resend API key.
To enable sending, verify `rex.ai` in Resend, then add the repository secrets under **Settings → Secrets and variables → Actions**: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (for example, `hello@rex.ai`), and `RESEND_REPLY_TO` (`business.rexuu@gmail.com`). The sender must use the verified domain; replies can go to the Gmail address. Run the **Deploy rex.ai welcome-email service** workflow, set the repository variable `SIGNUP_API_URL` to its Worker URL, and rerun the Pages workflow. The form sends one greeting with links to the home, story, pricing, and launch pages, limits each email address to one request per minute, and does not store addresses or subscribe visitors to a mailing list.

## Development
```bash
npm install
npm run dev
npm run build
```
