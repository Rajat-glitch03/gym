# GYM — Responsive Gym Website Demo

A polished, responsive, single-page gym website built with plain HTML, CSS and JavaScript. The brand is intentionally generic (`GYM`) so it can be customised for different gym owners.

## Preview locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. Keep an internet connection enabled for Google Fonts and remotely hosted Unsplash photos.

For a local development server, run from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Included sections and interactions

- Responsive navigation with a dedicated mobile menu
- Large motivational hero section and calls to action
- About / gym philosophy section
- Animated highlight counters
- Training programs and coach profiles
- Motivational quote banner
- Membership pricing cards that preselect the enquiry form
- Weekly class schedule
- Numbered testimonial selector
- Responsive photo gallery with lightbox
- FAQ accordion
- Contact information and trial-enquiry form
- Scroll reveal animations and subtle hover effects
- SEO title, description and social preview metadata

## Customise before publishing

This is a sales/demo template. Replace sample content with information confirmed by the gym owner.

### 1. Gym identity and content

Edit `index.html` to update:

- Gym name (currently the generic word `GYM`)
- About text, programs and class descriptions
- Coach names, titles and photos
- Membership prices, features, taxes and terms
- Class timetable and opening hours
- Address, phone number, email and social accounts
- Sample statistics and testimonials

All names, prices, statistics, coach profiles, schedule entries and testimonials are illustrative placeholders, not verified business claims.

### 2. Contact and enquiry setup

Open `script.js` and update the `SITE_CONFIG` object near the top:

```js
const SITE_CONFIG = {
  gymName: "Your Gym Name",
  whatsappNumber: "919876543210", // International format, digits only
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

- `whatsappNumber`: real international-format number without `+`, spaces or punctuation. It activates the WhatsApp link in the contact section.
- `phoneDisplay` / `phoneLink`: set the gym phone label and its `tel:` link.
- `email`: set the real enquiry email; it becomes a clickable `mailto:` link.
- `address` / `mapUrl`: set the full address and Google Maps share URL.
- `formEndpoint`: set a real form service or backend endpoint that accepts JSON POST requests. The endpoint must support the site's deployment origin (CORS) and return a successful HTTP response.
- Until a form endpoint is configured, the enquiry form works in **demo mode**: it validates input and stores a copy in that browser's local storage only. It does not send a lead to the gym.

### 3. Photos and fonts

Photos are loaded from Unsplash and Google Fonts. An internet connection is required for the photographic version of the design. Replace them with the gym's approved, licensed photos before launch and review the applicable image terms for your use.

### 4. Deployment

The folder can be deployed as a static site on Vercel, Netlify or GitHub Pages. Upload the folder contents as the site root. No package installation or build command is required.

## File structure

```text
gym-website-demo/
├── index.html
├── styles.css
├── script.js
└── README.md
```
