# Varnana Creative Agency

Multi-page web application for **Varnana Creative Agency** — on-demand Reel Makers, shoot packages, monthly creative retainers, WhatsApp booking flow, and a private studio admin workspace.

**Live site:** https://varnana.pages.dev

## Structure

- `index.html` — Landing page & filterable Reel Showcase (`Weddings`, `Birthdays`, `Brands`, `Creators`) with reel preview modal.
- `packages.html` — Single-day `Shoot Packages` and `Monthly Retainers` pricing switcher, FAQs, and deep links into booking.
- `book.html` — Interactive 3-step shoot configurator with add-ons, live total calculation, and direct WhatsApp summary launch.
- `admin.html` — Hidden password-protected operations dashboard for live bookings queue, plan pricing editor, and reel showcase management.
- `assets/` — Shared Tailwind CDN theme tokens (`tailwind-config.js`), styles (`styles.css`), client-side `localStorage` sync (`store.js`), brand logo, and reel photography.

## Configuration

- **WhatsApp number:** Update `WHATSAPP_NUMBER` in `assets/store.js`.
- **Admin passcode:** Configured in `admin.html` (`PASSCODE`). Note that `admin.html` persists edits in browser `localStorage` for static hosting.
