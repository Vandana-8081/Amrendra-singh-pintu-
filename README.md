# Amarendra Singh 'Pintu' – Next.js site (App Router)

    npm install
    npm run dev        # http://localhost:3000   (Hindi at /, English at /en)
    npm run build && npm start

- All content (text, gallery order + captions, news, timeline, contact details, SITE_URL) is in `lib/site.js`.
- Hindi is served at the root (`/`, `/about` …) via a rewrite in `next.config.mjs`; English at `/en/...`. Both come from `app/[lang]`.
- Photos are in `public/assets/img` (`g/` full size, `t/` thumbnails). Gallery order = order of `G` in `lib/site.js`.
- Forms open WhatsApp with a prefilled message. To send them to APIForge instead, set `NEXT_PUBLIC_API_URL` in `.env.local`.
- Animations are plain CSS/JS (`components/Behaviors.jsx`, `app/globals.css`). GSAP/Swiper can replace them later.
- SITE_URL (`https://amrendrasingh.in`) is taken from his Facebook page – confirm before launch.
- NOTE: this project was written without network access, so `npm run build` has not been run yet.

- AI assistant setup: copy `.env.example` to `.env.local`, set `GROQ_API_KEY`, and restart the app. The key stays server-side.
- Contact email setup: set `GMAIL_USER` and `GMAIL_APP_PASSWORD` in `.env.local`; messages are sent to `CONTACT_EMAIL` (defaults to the site's office email). Restart the app after changing environment values.
