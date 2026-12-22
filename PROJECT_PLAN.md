# Dee & Noe Butchery Deli & Grill: Stage 1 Inspection and Project Plan

Prepared 22 December 2026. Status: **awaiting approval before Stage 2.**

## 1. Inspection

- No existing repository or code. This is a new build, so nothing gets overwritten.
- Received: the brief and one logo (447 x 447 JPG).
- Not yet available: photos, product list, prices, Supabase project, hosting account, domain.

## 2. Logo and colour direction

| Token | Value | Use | Contrast on white |
|---|---|---|---|
| `brand-blue` | `#2E318F` | Navigation, headings, primary buttons | 10.76:1 |
| `brand-red` | `#EE1D23` | Logo accents, large display elements | 4.34:1 (too low for small text) |
| `brand-red-strong` | `#C4141A` | Red text, links, buttons | 6.07:1 |
| Neutrals | White, warm off-white, near-black | Backgrounds and body text | Set in Stage 2 |

Colours were sampled from a JPG, so confirm them against the original artwork.

Logo points to raise with the client:
- A vector file (SVG, AI, EPS or PDF) or a large transparent PNG is needed.
- The logo says "Finest Farm Meat". The brief says "Nothing But The Best Farm Meat". Confirm which leads on the website.
- The logo does not mention "Deli & Grill". The site name will carry it in text, without altering the logo.

## 3. Architecture

| Area | Choice | Reason |
|---|---|---|
| Framework | React 19, TypeScript 6, Vite 8, Tailwind 4 | As briefed. TypeScript 6 because the usual lint tooling does not yet support 7 |
| Routing | React Router 8, framework mode, server rendering | Page titles, social previews and product pages are in the HTML that search engines and WhatsApp receive |
| Data, login, images | Supabase (Postgres, Auth, Storage) | As briefed |
| Hosting | Netlify (proposed) | Supports server rendering and server functions |
| Spam protection | Cloudflare Turnstile, honeypot, server rate limit | Proposed; needs a free Cloudflare account |

Routes: `/`, `/products`, `/products/:slug`, `/specials`, `/deli-grill`, `/branches`, `/about-contact`, `/admin/*` (not indexed).

The six principal pages are as briefed. Product detail pages are added for the sitemap and product structured data.

## 4. Data model

| Table | Holds | Public access |
|---|---|---|
| `product_categories` | Six categories, order, published flag | Read published |
| `products` | Name, slug, description, image, unit, cutting options, published flag | Read published |
| `product_prices` | `pricing_type`, `price_amount`, `currency`, `unit_of_measurement`, `show_public_price`, `price_label` | **No direct access** |
| `promotions` | Packs and specials (type field), dates, image, published flag, pricing fields | Read published and in date, without prices |
| `promotion_prices` | Same pricing fields as products | **No direct access** |
| `branches` | Address, phones, WhatsApp, hours, hours-confirmed flag, map link | Read published |
| `enquiries` | Customer details, category, items, branch, collection or delivery, status | **No direct access** |
| `site_settings` | Homepage content and business settings | Read public keys only |
| `admin_users` | The authorised administrator | None |
| `rate_limits` | Hashed request counters | None |

`promotions` carries no price columns itself; its prices live only in `promotion_prices`.

## 5. Security design

- **Hidden prices:** price tables are closed to the public. A database function returns an amount only when `show_public_price` is true and the type is not price on request. Otherwise the amount never leaves the database.
- **Enquiries:** the browser cannot insert rows. A server function validates input, checks Turnstile and the rate limit, then saves. The success message appears only after the save succeeds.
- **Admin:** public sign-up disabled. Row Level Security checks `admin_users`, so being logged in is not enough.
- **Secrets:** the service-role key exists only in server environment variables.
- **Also:** security headers including a content security policy, image upload type and size limits, and no rendering of user text as HTML.
- Every stage is checked for XSS, exposed secrets, weak access rules, client-trusted prices or login, and missing headers or rate limits.

## 6. Stages

Each stage ends with tests, a list of changed files, open blockers and a stop for approval.

| Stage | Delivers | Needs from you |
|---|---|---|
| 2. Brand and UI | Tokens, components, responsive design of key screens | Plan approval, better logo if available |
| 3. Frontend | All public pages with layouts and navigation. Clearly labelled placeholders until data is connected | Photos if ready |
| 4. Database | Migrations, access rules, security tests | Supabase project |
| 5. Admin | Login and all ten modules | Administrator email |
| 6. Enquiries | Forms and WhatsApp messages | Turnstile keys |
| 7. SEO and maps | Metadata, structured data, sitemap, maps, performance | Domain, confirmed map pins |
| 8. QA and handover | Full test report and guides | Netlify access |

The catalogue will be read from the database from the moment it is connected. No product data will be hardcoded.

## 7. Branch location findings

Source: Google Maps listings, searched 22 December 2026. **The client must confirm each pin before launch.**

| Branch | Listing found | Coordinates | Place ID |
|---|---|---|---|
| Town | "Dee & Noe Butchery/Tshisanyama", 125 Jason Moyo St | -20.1605033, 28.5819180 | `ChIJd4GenYFVtR4RvvVWBCZ0TKo` |
| Luveve | "Dee & Noe Deli and Grill", plus code VGQ7+4C9 | -20.1118006, 28.5140706 | `ChIJl02rdVdTtR4RHsXTiSNneJY` |
| Luveve (second listing) | "Dee Noe Butchery", plus code VGQ7+3JG | -20.1118633, 28.5141087 | `ChIJH7Ge1fNTtR4Rz8eCmhVE50E` |
| eMarket | **None found** | None | None |

The Luveve description matches a Google review placing it behind the Chigumira filling station. The brief says Puma Garage, so confirm the wording.

Until eMarket is confirmed, it will show its address and no map pin.

A Facebook page also appears to belong to the business: https://www.facebook.com/p/Dee-Noe-Butchery-Deli-Grill-61551626767443/ (not opened or verified).

## 8. Needed from the client

**Before launch**
- [ ] Original logo file
- [ ] Photos with permission to use: meat products, packs, deli meals, each branch
- [ ] Product list by category, with units, pricing type, prices and which prices to show
- [ ] Cutting options for each product
- [ ] Current packs and specials
- [ ] Confirmed hours for each branch, including holiday hours
- [ ] eMarket map pin or Google Maps link, and confirmation of the other pins
- [ ] eMarket telephone number, if it has one
- [ ] Which WhatsApp number each branch uses
- [ ] Facebook page link and Instagram link confirmed
- [ ] Brand story and deli meal highlights
- [ ] Collection and delivery wording
- [ ] Domain name and who owns the accounts (Supabase, Netlify, Cloudflare)
- [ ] Privacy notice approval, since enquiry forms collect names and phone numbers

## 9. Risks

- **Photos and product data** are the likeliest cause of delay. The site can be built without them but should not launch without them.
- **Free Supabase projects can pause** when inactive. Choose the plan before launch.
- **Admin recovery:** one administrator means one point of failure. The client should own the accounts and recovery email.
