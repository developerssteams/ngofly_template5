# NGO donation website – Mitti (React + Vite)

Template 6 of the NGO donation website set, converted to React.
Pages: Home, About, Campaigns, Gallery, Documents, Contact, Login, Dashboard, Membership.

## Run on your computer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in /dist
npm run preview    # test the production build
```

Needs Node.js 18 or newer.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import that repository.
3. Framework Preset = **Vite**, Build Command = `npm run build`, Output Directory = `dist` (Vercel fills these by itself).
4. Click **Deploy**.

`vercel.json` is already included so that page links such as /about and /dashboard also open after a refresh.

## Folder guide

- `src/pages` – one file per page (Home, About, Campaigns ...)
- `src/components` – top bar, header (menu), footer, WhatsApp button, layout
- `src/lib/behaviors.js` – login code steps, tabs, filters, membership form, photo viewer
- `src/lib/auth.js` – donor session (kept in sessionStorage)
- `src/lib/fx.js` – scroll and hover animations
- `src/styles.css` – all colours and styling (colours are the CSS variables at the top of the theme block)
- `public/images` – photos

## Demo parts to connect to a real backend

- Login: any valid email or 10-digit mobile and any 6-digit code works. Replace the code in `initLogin` (`src/lib/behaviors.js`) with your OTP API.
- Membership form, contact form and profile form only show a success message. Add your API call inside their submit handlers in the same file.
