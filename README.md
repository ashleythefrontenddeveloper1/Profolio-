# Developer Portfolio

A responsive, feminine-premium developer portfolio built with **HTML, CSS, and vanilla JavaScript**. It includes the portfolio owner's portrait, four project showcases, responsive navigation, project filters, saved theme preference, and a validated contact form.

## Run the portfolio

1. Extract the ZIP file.
2. Open the `dev-portfolio` folder in your code editor.
3. Open `index.html` in your browser, or use your editor's local preview / Live Server feature.

The profile image is already included at `images/profile-photo.jpg`. Keep the `images` folder beside `index.html`, `styles.css`, and `app.js` so the photo continues to load.

## Personalise before publishing

Open `app.js` and update the `PROFILE` object:

- `PROFILE.name` — replace `Your Name` with your display name.
- `PROFILE.email` — replace `hello@yourdomain.com` with the email address where you want to receive enquiries.
- `PROFILE.socialLinks.github` — add your GitHub profile URL.
- `PROFILE.socialLinks.linkedin` — add your LinkedIn profile URL.

Then update `PROJECT_LINKS` with the actual deployed website URL and GitHub repository URL for each project:

- `aurel` — AUREL e-commerce store.
- `evergreen` — Evergreen landscaping website.
- `daypetal` — Daypetal task management app.
- `dashboard` — Admin Dashboard.

Leave a URL empty until the project is actually published. An unconfigured project link will show a small note explaining which URL needs to be added rather than opening a broken destination.

## Included features

- Small square portrait in the top-left navigation and footer.
- Feminine premium visual style with ivory, rose, espresso, and soft-gold accents.
- Four project showcases with custom CSS previews.
- Project category filters.
- Responsive mobile navigation.
- Light/dark theme toggle with preference saved in browser storage.
- Contact form validation and pre-filled email draft.
- Copy-email button, scroll progress indicator, section highlighting, and reveal-on-scroll animation.
- Reduced-motion support and keyboard focus styles.

## Contact form note

This is a static front-end website. The form validates the fields and opens the visitor's email application with a pre-filled message. It does not send or store submissions on a server. To receive form submissions directly, connect a form service or your own backend.

## Publish

You can deploy the folder as a static website using GitHub Pages, Netlify, or Vercel. After deployment, paste each real project URL into `PROJECT_LINKS` in `app.js`.
