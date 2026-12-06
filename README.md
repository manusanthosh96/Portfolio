# Cybersecurity Analyst Portfolio

Terminal-style dark portfolio with a TryHackMe live badge, HTB and KC7 banners and a CTF badge wall.
Plain HTML, CSS and a little JavaScript: no build step, works on GitHub Pages.

## Structure

```
.
├── index.html        all content: edit text and links here
├── style.css         theme (colors are variables in :root)
├── script.js         typed role, nav highlight, image placeholders, footer year
├── 404.html          custom "page not found" page
├── favicon.svg       browser tab icon
├── resume.pdf        add your own (the "Download resume" button links to it)
├── reports/          optional: sanitized sample reports (PDF)
└── images/
    ├── htb-banner.png
    ├── kc7-banner.png
    └── badges/       ctf-1.png ... htb-badge.png, kc7-badge.png
```

See `images/README.txt` for image sizes and names.

## Deploy on GitHub Pages

1. Create a public repository named `your-username.github.io`.
2. Upload everything in this folder to the `main` branch (keep the folder structure).
3. Go to **Settings, then Pages**. Set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. Open `https://your-username.github.io` after a minute or two.

If you use a different repo name, the site lives at `your-username.github.io/repo-name`; in `404.html` change `/style.css` and `/favicon.svg` to include `/repo-name`.

## Customize checklist

- [x] Name, experience, skills, projects, certifications, education and contact are filled in from the resume
- [ ] Replace `your-id` / `your-handle` in the Hack The Box and KC7 links, and add `images/htb-banner.png` and `images/kc7-banner.png`
- [ ] Add your CTF badges and edit each caption (event, year, placement)
- [ ] Check dates and wording in `index.html` once more (CEH is shown as Jul 2022 – Jul 2025: update it if renewed)
- [ ] Optional: add GitHub and TryHackMe profile links in the Contact section, and write-ups once you have them
- [ ] Add `resume.pdf` (or remove the button). The resume PDF contains a phone number and photo, so use a public version without them if you do not want them online
- [ ] Optional: add `<meta property="og:image">` with a 1200x630 image for nicer link previews

## About the TryHackMe badge

It is TryHackMe's official embed (a script loaded from tryhackme.com), so it updates automatically.
The badge URL belongs to your account; keep it as TryHackMe gave it to you. If their site is down, that box is simply blank and the rest of the page is unaffected.

## Keep it safe

- Never publish real company data, client names, internal IPs, credentials or API keys.
- Sanitize screenshots and reports (blur hostnames, usernames and IP addresses).
- Only write about labs, CTFs and systems you are authorized to test, and follow each platform's rules on sharing flags and solutions.
- Consider a dedicated public email address instead of your main one.
