# wishes-display

A full-screen page that shows every wish sent from the invitation form as a paper note
drifting down like a snowflake, with the sender's name on it.

Styled with `SITE-THEME.md` to match the invitation site.

## How it fits together

1. The invitation form (`aqsa-huzaifa`) POSTs `{name, message, website}` to the
   `wishes-api` worker. That worker saves the wish in the Cloudflare D1 `wishes` table
   and emails it with Resend.
2. This repo has a small read-only worker (`worker/`) that reads the same D1 table
   and returns `GET /wishes` as JSON.
3. `index.html` fetches `/wishes` every 15 seconds. It shuffles the wishes into a
   cycle and drops each one down the screen one by one. The cycle starts again only
   after every wish has been shown and its note has left the screen. New wishes join
   the current cycle. The page is mobile-first and fills the whole screen on wider
   screens. `prefers-reduced-motion` shows all wishes as a plain static list.

## Live URLs

- Page: https://wishes-display.huzaifaqsapartytime.workers.dev
- API: https://wishes-display-api.huzaifaqsapartytime.workers.dev/wishes

## Files

- `index.html` — the wishes display page.
- `linen.jpg` — cream linen paper texture (same as the invitation).
- `wrangler.jsonc`, `.assetsignore` — Cloudflare static site config for the page.
- `worker/src/index.js` — read-only API worker (`GET /wishes`).
- `worker/wrangler.jsonc` — binds the worker to the existing `wishes-db` D1 database.

## Deploy

```bash
# API worker (only needed when worker/ changes)
cd worker && npx wrangler deploy

# Page (run in the repo root)
npx wrangler deploy
```

If your worker URL is not `https://wishes-display-api.huzaifaqsapartytime.workers.dev`,
update `API_URL` at the top of the script in `index.html`.

## Notes

- Wish text is inserted with `textContent`, so HTML from a wish is not run.
- Very long wishes are cut to 260 characters on the note.
