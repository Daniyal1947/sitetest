# Vantoro Technologies — Agency Website

A static, single-page website for Vantoro Technologies: Meta Ads management, web
development, Google Business Profile management, and social media management for
local businesses. Built with plain HTML/CSS/JS — no build step, no framework — so
it's easy to edit and free to host on GitHub Pages.

## What's included

```
index.html              → the whole site (one page)
assets/css/style.css     → all styling / design system
assets/js/script.js      → nav menu, scroll animations, contact form logic
assets/img/vantoro-logo.png   → your logo (used in navbar + footer)
assets/img/favicon.* etc      → favicons generated from your logo mark
```

## 1. Preview it locally

You don't need Node or any build tools. From this folder, run:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. (Or just double-click
`index.html` — most things will work, but the contact form needs a real server,
see below.)

## 2. Connect the contact form (required before it can send you leads)

The form is wired up for **[Formspree](https://formspree.io)** (free tier: 50
submissions/month), since GitHub Pages can't run server-side code.

1. Go to https://formspree.io and create a free account.
2. Create a new form and copy the endpoint it gives you, e.g.
   `https://formspree.io/f/abc12345`.
3. Open `index.html`, find this line (in the Contact section):

   ```html
   <form id="leadForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

   Replace `YOUR_FORM_ID` with your real Formspree ID.
4. Save, commit, and push. Submissions will now land in your Formspree inbox
   (and can be forwarded to your email automatically from their dashboard).

**Alternative:** any form backend that accepts a standard `POST` with
`Accept: application/json` works the same way (e.g. Getform, Basin, or your
own serverless function) — just swap the `action` URL.

## 3. Personalize the content

Everything is plain text/HTML in `index.html` — search for these and update:

- **Email / phone** — currently `hello@vantorotech.com` and a placeholder
  phone number (search for `vantorotech.com` and `+10000000000`).
- **Testimonial** — the quote in the "Results" section is a placeholder.
  Replace it with a real client review before publishing (or remove the
  section if you don't have one yet).
- **Social links** — the `#` links in the footer for Instagram/Facebook/
  LinkedIn — point them at your real profiles.
- **Colors** — all colors are CSS variables at the top of
  `assets/css/style.css` under `:root`, pulled from your logo (navy `#0E2A4A`
  + teal `#3FB6C9`). Change them there and the whole site updates.

## 4. Deploy on GitHub Pages (free hosting)

1. Create a new GitHub repository (e.g. `vantoro-site`).
2. Push this folder's contents to the repository root:

   ```bash
   git init
   git add .
   git commit -m "Vantoro Technologies site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. On GitHub, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`. Save.
5. GitHub will publish your site at:
   `https://<your-username>.github.io/<your-repo>/`
   (takes a minute or two the first time.)

**Using a custom domain?** Add a `CNAME` file in this folder containing just
your domain (e.g. `vantorotech.com`), then point your domain's DNS at GitHub
Pages per [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## 5. Optional next steps

- Add real photos of your work/team in `assets/img/` and swap them into the
  hero or a new "Our Work" section.
- Add Google Analytics or Meta Pixel by pasting the snippet before `</head>`
  in `index.html`.
- Add more testimonials by duplicating the `.testimonial` block.

---
Built as a custom design inspired by the Vantoro Technologies brand mark —
the circuit-trace motif in the logo is echoed throughout the site (dotted
"signal" lines, angled card corners, node icons).
