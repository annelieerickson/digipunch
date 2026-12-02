# digiPunch × Discover Ames — prototype

Interactive prototype: the digiPunch pass in a faux Apple Wallet, the Discover
Ames info page, and a gallery of marketing pieces.

## Run locally

    npm install
    npm run dev

## Editing content

- **Businesses / challenges / rewards:** `src/data/challenges.js`
- **Seasons (colors, dates, band textures):** `src/data/seasons.js`
- **Seasonal textures:** `public/backgrounds/<season>-front.png` (front band) and `<season>-back.png` (back panel)

## Using the punch card

- Double-click the phone's side button (right edge) to "tap to pay" and earn the next punch.
- Tap the card to flip it.
- Card state is saved in the browser (localStorage); use **Clear punches** / **New random card** to reset.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repo on the `main` branch.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` builds and publishes via `.github/workflows/deploy.yml`.
