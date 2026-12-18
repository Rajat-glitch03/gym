# GYM NAME website
Vanilla HTML/CSS/JS (same code as the approved design), bundled with Vite.

    npm install
    npm run dev       # local preview
    npm run build     # outputs dist/ — upload to Netlify, Vercel, Cloudflare Pages or any host

Customize in `src/config.js`: name, contact details, programs, trainers, timetable, gallery, reviews, social links, maps link, images.
Photos: drop files in `public/images/` and set e.g. `images.hero: "/images/hero.jpg"`.
Enquiry form: set `endpoint` (e.g. a Formspree URL) for real delivery; otherwise it falls back to WhatsApp/email.
Styles: `src/styles/main.css`. Page structure: `index.html`. Behaviour: `src/main.js`.
