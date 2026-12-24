# Frederique Bruell Golf — design preview

A Next.js (App Router) scaffold of the Quiet Editorial design, for showing Frederique the direction. Content is placeholder or draft where noted.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home (launch) |
| `/about` | About Frederique (launch) |
| `/contact` | Contact and lesson inquiries (launch) |
| `/home-a`, `/home-b`, `/home-c` | The three full home page designs |
| `/womens-clinics`, `/students` | Pages for later (`/insights` is saved but not linked) |

Everything outside the launch pages is in the header's "Future pages" menu and hidden from search engines. Set `SHOW_FUTURE_PAGES` to `false` in `lib/content.ts` to remove the menu on launch day.

## Deploying

Pushes to `main` deploy on Vercel (framework preset: Next.js).

## Where things live

- `lib/content.ts` — programs, clinics, stories, insights (edit copy here)
- `app/globals.css` — colors, type and layout classes
- `lib/photos.ts` — photo files and alt text
- `components/Figures.tsx` — the swing diagram (home design B) and the swing photo banner
- `components/` — Header, Footer, Reveal (scroll fade-in), RotatingWord, Placeholder

## Before launch

- Replace the remaining `Placeholder` blocks with real photos/video
- Confirm credentials, quotes, and clinic details with Frederique (drafts are labelled)
- Set `NEXT_PUBLIC_FORM_ENDPOINT` to a form service address (e.g. Formspree) so the contact form sends. Until then it tells visitors nothing was sent
