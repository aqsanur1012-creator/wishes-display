# Site Theme — huzaifaaqsapartytime.com

Reference for all pages (invitation and the future wishes page).
Source of truth: `index.html`.

## Mood

Hand-drawn wedding invitation on cream linen paper. Soft pastel colors, ink lines, sketchy borders, gentle animations. Mobile-first, single column, max width 480px.

## Colors

| Use | Color |
|---|---|
| Page background (cream) | `#FBF6EE` |
| Paper / card | `#FFFDF8` |
| Card border | `#E3D8C3` |
| Main text (dark navy) | `#2F3E5C` |
| Primary green (headings) | `#3E6B4A` |
| Green hover | `#2C4F36` |
| Soft greens | `#587F63`, `#5E8A68`, `#9DB59A`, `#EAF1E4`, `#DCE8D6` |
| Pink (accents, hearts, buttons) | `#E07A93` |
| Soft pinks | `#F2B6C3`, `#F6C9D2`, `#F6D7DC` |
| Blue (links, secondary text) | `#4A6FA5` |
| Deep blue (Arabic) | `#3B5FA0` |
| Gold / amber | `#E2A23C`, `#F0A030`, `#C86A12` |
| Peach / skin tones | `#E2A07E`, `#FBEBDF`, `#F8E6DA` |
| Shadow | `rgba(60,50,40,0.12)` / `0.08` |
| Link | `#3E6B4A`, hover `#2C4F36` |

## Fonts (Google Fonts, already loaded in `index.html`)

Link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500&family=Amiri:wght@400&family=Pinyon+Script&family=Shadows+Into+Light+Two&family=Kalam:wght@300;400&family=Patrick+Hand&family=Aref+Ruqaa:wght@400;700&family=Special+Elite&display=swap">
```

| Font | Use |
|---|---|
| `'Shadows Into Light Two', cursive` | Main body, labels, buttons |
| `'Patrick Hand', cursive` | Dates and small details |
| `'Kalam', cursive` | Form inputs |
| `'Special Elite', monospace` | Typewriter note text |
| `'Aref Ruqaa', 'Amiri', serif` | Arabic text (RTL) |
| `'Cormorant Garamond'`, `'Jost'`, `'Pinyon Script'` | Loaded, available for headings |

Base text: 22px, line-height 1.6, color `#2F3E5C`, `'Shadows Into Light Two'`.

## Background texture

```css
body { margin: 0; background: #FBF6EE; }
.tex {
  background-color: #FBF6EE;
  background-blend-mode: multiply;
  background-image: url(linen.jpg);
  background-size: 100% auto;
  background-repeat: repeat-y;
}
```
Wrapper: `width:100%; max-width:480px; margin:0 auto; overflow:hidden`.

## Reusable classes

- `.sk` — sketch border: `border: 1.6px solid currentColor; border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;`
- `.sbtn` — button/link: inline-flex, min-height 44px, padding 0 18px, transparent bg, `'Shadows Into Light Two'`, 21px, cursor pointer.
- `.pg` — min-height 100vh / 100svh section.
- `.sec` — section with scroll-driven draw-in animations.
- SVG ink look: `filter="url(#rough)"` (feTurbulence + feDisplacementMap, scale 2.6), `stroke-linecap="round" stroke-linejoin="round"`, stroke widths 1.2–2.4, no fill or soft fill.
- Draw-in animation: `pathLength="1"` + class `.d` or `.s` (`stroke-dasharray:1; stroke-dashoffset:1; animation:draw ...`).
- Floating motifs: `.tw2` sparkles, `.fh` floating hearts, `.rose` / `.leafG` SVG symbols, hearts in `#E07A93` / `#F2B6C3`.
- `@media (prefers-reduced-motion: reduce)` disables animations.

## Typography scale

- Hero names: clamp(46px, 13.5vw, 60px), green `#3E6B4A`.
- Section headings (Baraat, Walima, Wishes & Duas): 44–64px, bold, green.
- Sub text: 19–21px, blue `#4A6FA5` or navy.
- Body line: 20–26px.
- Form labels: 19px green. Inputs: 18px Kalam, navy text, transparent background.
- Submit button text: 21px `'Shadows Into Light Two'`, pink `#E07A93`.
- Closing names: 38px bold pink.

## Wish form + card (use on wishes page)

- Heading: `Wishes & Duas` (green, 48px).
- Intro: `leave us your kind wishes and good vibes ♡` (blue, 20px).
- Inputs and textarea: `.sk`, transparent bg, navy text, Kalam 18px, padding 10px 14px.
- Wish cards for the display page: paper `#FFFDF8`, border `1px solid #E3D8C3`, shadow `0 4px 12px rgba(60,50,40,0.08)`, padding ~16px, hand-drawn feel. Name in green `#3E6B4A` 22–24px, wish text in navy `#2F3E5C` in Kalam 18–19px, small pink heart `#E07A93`. Keep the same cream linen page background and 480px column.

## Worker

Form posts JSON `{name, message, website}` to `https://wishes-api.huzaifaqsapartytime.workers.dev`. Resend sends to `MY_EMAIL` (`aqsanur1012@gmail.com`) using the Resend API key secret. Wishes are stored in Cloudflare D1 table `wishes(id, name, message, created_at)`.
