# wishes-display

A page that shows every wish sent from the invitation form as floating, confetti-like notes.
Styled with `SITE-THEME.md` to match the invitation site.

## How it fits together

1. The invitation form (`aqsa-huzaifa`) POSTs `{name, message, website}` to the
   `wishes-api` worker. That worker saves the wish in the Cloudflare D1 `wishes` table
   and emails it with Resend.
2. This repo has a small read-only worker (`worker/`) that reads the same D1 table
   and returns `GET /wishes` as JSON.
3. `index.html` fetches `/wishes` every 20 seconds and shows each wish as a drifting
   paper note, with pastel confetti falling behind it. New wishes fly in at the top.

## Files

- `index.html` — the wishes display page.
- `linen.jpg` — cream linen paper texture (same as the invitation).
- `worker/src/index.js` — read-only API worker (`GET /wishes`).
- `worker/wrangler.jsonc` — binds the worker to the existing `wishes-db` D1 database.

## Setup

1. Deploy the read worker from the `worker` folder:

   ```bash
   cd worker
   npx wrangler deploy
   ```

   It uses the same D1 database (`wishes-db`) as `wishes-api`, so no new database is needed.

2. Check the worker URL that Wrangler prints. If it is not
   `https://wishes-display-api.huzaifaqsapartytime.workers.dev`, update `API_URL`
   at the top of the script in `index.html`.

3. Host `index.html` and `linen.jpg` with GitHub Pages (or any static host).

## Notes

- Wish text is inserted with `textContent`, so HTML from a wish is not run.
- `prefers-reduced-motion` turns off the confetti and the floating motion; cards stay still.
- If the API cannot be reached, the page shows a short message and keeps retrying.
