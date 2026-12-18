# FORGE ATHLETICS — Gym Website Demo

A responsive, single-page gym website built with plain HTML, CSS and JavaScript. No framework, package manager or build step is required.

## Preview locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. Keep an internet connection enabled for the Google Fonts and remotely hosted Unsplash photos.

For a local development server, run one of these commands from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Included sections and interactions

- Sticky responsive navigation and mobile slide-in menu
- Hero section with motivational headline and calls to action
- About / gym philosophy section
- Animated highlight counters
- Training programs
- Motivational quote banner
- Trainer profiles
- Membership pricing cards that preselect the enquiry form
- Weekly class schedule
- Testimonial carousel
- Click-to-expand photo gallery
- FAQ accordion
- Contact and trial-enquiry form
- Floating contact control, back-to-top button and scroll reveal animations
- SEO title, description and social preview metadata

## Important: configure before publishing

This is a sales/demo template. Replace sample content with facts supplied by the actual gym owner.

### 1. Gym identity and business content

Edit `index.html` to update:

- Gym name and logo (`FORGE ATHLETICS`)
- About text, programs and class descriptions
- Coach names, titles and photos
- Membership prices, features, taxes and terms
- Class timetable and opening hours
- Address, phone number, email and social accounts
- Sample statistics and testimonials

All names, prices, statistics, coach profiles, schedule entries and testimonials in this demo are illustrative placeholders, not verified business claims.

### 2. Contact and enquiry setup

Open `script.js` and update the `SITE_CONFIG` object near the top:

```js
const SITE_CONFIG = {
  gymName: "Your Gym Name",
  whatsappNumber: "919876543210", // Replace with the actual number, digits only
  phoneDisplay: "+91 98765 43210",
  phoneLink: "+919876543210",
  email: "hello@yourgym.com",
  address: "Your area, Your city",
  mapUrl: "https://maps.google.com/?q=your-gym",
  formEndpoint: "https://your-form-endpoint.example/submit",
  socialLinks: {
    instagram: "https://instagram.com/your-gym",
    facebook: "https://facebook.com/your-gym",
    youtube: "https://youtube.com/@your-gym"
  }
};
```

- `whatsappNumber`: use the real international-format number without `+`, spaces or punctuation.
- `phoneDisplay` / `phoneLink`: set the gym phone label and its `tel:` link.
- `email`: set the real enquiry email; it becomes a clickable `mailto:` link.
- `address` / `mapUrl`: set the full address and Google Maps share URL.
- `formEndpoint`: set this to a real form service or backend endpoint that accepts JSON POST requests. The endpoint must support the site's deployment origin (CORS) and return a successful HTTP response.
- Until a form endpoint is configured, the enquiry form works in **demo mode**: it validates input and stores a copy in that browser's local storage only. It does not send a lead to the gym.
- Until a WhatsApp number is configured, the floating contact control displays a setup message instead of opening a chat.

### 3. Photos and fonts

Photos are loaded from Unsplash image URLs in `styles.css` and `index.html`; Google Fonts are loaded from Google Fonts. These are remote assets, so an internet connection is required for the photographic version of the design. Replace them with the gym's approved, licensed photos before launch and review the applicable image terms for your use. The bundled SVG logo mark is original demo artwork.

### 4. Deployment

The folder can be deployed as a static site on services such as Vercel, Netlify or GitHub Pages. Upload the folder contents as the site root. No `npm install` or build command is required.

## File structure

```text
forge-athletics-demo/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── forge-mark.svg
```
