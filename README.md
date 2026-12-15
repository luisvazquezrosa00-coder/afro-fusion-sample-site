# Afro Fusion Restaurant: sample concept website (first draft)

A mobile-first, static sample website for **Afro Fusion Restaurant**, 548 South Main Street, Webster, MA 01570. Luis will use it as a pitch to the owners. Their current site, afrofusionresturant.com ("restaurant" is misspelled), is an unfinished GoDaddy template.

> **Sample concept site, not affiliated** with Afro Fusion Restaurant. The footer and a banner at the top of every page say so.

This is a first draft for review. It has **not** been pushed to GitHub, published, or shown to anyone.

## Stack

- Plain HTML, CSS and a little vanilla JavaScript. No frameworks, no build step, no backend, no dependencies.
- No external fonts, images, CDNs, trackers, analytics, iframes or forms.
- Works on GitHub Pages as-is (relative paths only).

## Preview locally

```bash
cd /workspace/afro-fusion-site
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The single-page site: hero, about, menu highlights, hours & location, reviews, contact, footer |
| `css/styles.css` | All styling (mobile-first, system fonts) |
| `js/main.js` | Mobile nav toggle, highlights today's hours (America/New_York) |
| `assets/favicon.svg` | Simple "AF" favicon made for this draft (not the restaurant's logo) |
| `_headers` | Security headers for Netlify / Cloudflare Pages (see Security) |
| `.gitignore` | Ignores env files, OS files, node_modules, editor folders |
| `screenshots-review/` | Mobile (390 px) and desktop (1440 px) screenshots of this draft |
| `README.md` | This file |

## Sources and verified facts

Research date: Dec 14, 2026.

| Fact | Value used | Source(s) |
| --- | --- | --- |
| Name | Afro Fusion Restaurant | All sources below |
| Address | 548 South Main Street, Webster, MA 01570 | [Restaurantji](https://www.restaurantji.com/ma/webster/afro-fusion-restaurant-/), [Yelp](https://www.yelp.com/biz/afro-fusion-restaurant-webster), [Checkle](https://www.checkle.com/biz/afro-fusion-restaurant-webster), [Yahoo Local](https://local.yahoo.com/info-231698399-afro-fusion-restaurant-webster/), [WDBA member directory](https://www.thewdba.org/our-members) (local copy in /workspace/leads/wdba.html), [current site](https://afrofusionresturant.com) |
| Hours | Mon closed; Tue–Thu 11:30 AM–9:30 PM; Fri–Sat 11:30 AM–10 PM; Sun 11:30 AM–9:30 PM | Restaurantji, Yelp, Checkle, Yahoo Local, [RestaurantJump](https://restaurantjump.com/afro-fusion-restaurant-01570/). All agree. |
| Cuisine | African & Caribbean (West African / Ghanaian dishes plus Caribbean items and tacos) | Current site's mission text: "authentic African and Caribbean cuisine". Restaurantji: "African, Tacos". Checkle: "African, American". Menu includes jollof, waakye, fufu, banku, kenkey, bofrot (Ghanaian) and Jamaican patties. |
| Phone (majority) | (508) 461-6329 | Header of current site; Restaurantji; Yelp; Checkle; Yahoo Local; WDBA; Facebook page (search snippet) |
| Phone (conflicting) | (774) 280-4798 | "Contact Us" section of [current site](https://afrofusionresturant.com) only |
| Rating | 4.6 stars, 164 ratings (82% 5-star, 7% 1-star; page updated Nov 11, 2026) | [Restaurantji](https://www.restaurantji.com/ma/webster/afro-fusion-restaurant-/) |
| Other ratings | DoorDash 4.7 (1k+ ratings); Yelp 4.6 (32 reviews); Checkle 4.6 (225+ reviews); RestaurantJump 4.6 (240 reviews); Yahoo Local shows Yelp data as 4.5 (32 reviews) | [DoorDash](https://www.doordash.com/store/24571523), Yelp, Checkle, RestaurantJump, Yahoo Local |
| Online ordering | DoorDash store page | [DoorDash](https://www.doordash.com/store/24571523) |
| Services | Dine-in, takeout, delivery, outdoor seating | RestaurantJump, Yelp, Facebook (search snippet) |
| Facebook | "Afro Fusion Resturant" (misspelled) page | [Facebook](https://www.facebook.com/p/Afro-Fusion-Resturant-100076543364680/) (details from search snippet; the page itself needs a login or blocks fetches) |
| Menu item names | See menu section | [Checkle menu](https://www.checkle.com/biz/afro-fusion-restaurant-webster/menu), [roostcafeandbistro listing](https://www.roostcafeandbistro.com/afro-fusion-restaurant-01570/) (Nov 2024), [res-menu.net](https://afro-fusion-restaurant.res-menu.net/menu) ("Full Menu Update 2026"), DoorDash |
| Current site issues | Shows "Signed in as: filler@godaddy.com", repeated "Experience Authentic Flavors" placeholder text, "culinary delights soon" | [afrofusionresturant.com](https://afrofusionresturant.com) (raw HTML checked) |

### Conflicts and gaps (not guessed, shown as placeholders on the page)

1. **Phone number.** (508) 461-6329 appears on the current site's header and on every directory checked. (774) 280-4798 appears only in the current site's Contact section. The page does not pick one. The "Call" buttons scroll to the contact section, and there are no `tel:` links.
2. **Menu prices.** Sources disagree. Checkle and the Nov 2024 roost listing: Jollof Rice $14.00, Birria Taco $12.00, Waakye $16.50. res-menu.net 2026: Jollof $15.00, Birria Taco $13.80, Waakye $17.00. DoorDash: Jollof $15.00, Birria Taco $15.99. Yelp shows other prices again (e.g. Birria Taco $15.00). So the menu shows dish names only, with a "[price]" tag on each.
3. **Email.** A search snippet of the Facebook page lists an email address. It could not be confirmed directly, so it is not published on the page.
4. **Domain.** Facebook lists afro-fusionrestaurant.com, which did not resolve on Dec 14, 2026 (DNS SERVFAIL). The live site is afrofusionresturant.com.
5. **Instagram.** The @afrofusionresto account found in search belongs to a different restaurant in Hamilton, Ontario, so it is not linked.
6. **Other ordering platforms.** Grubhub and Uber Eats listings were not found. Only DoorDash is linked.
7. **Photos.** None are used. The hero has decorative pattern blocks labeled "Image placeholder".
8. **Owner story, holiday hours, parking.** Not found or not confirmed.

## Placeholders on the page

Every item is a visible yellow dashed tag.

1. Hero: `[PLACEHOLDER: confirm phone with owner]`
2. Hero art: `[PLACEHOLDER: add owner-provided photos of dishes and the dining room, with permission]`
3. About: `[PLACEHOLDER: owner's story, founding year, and family background, in the owners' own words]`
4. Menu: `[PLACEHOLDER: confirm current menu and prices with owner]`, plus a `[price]` tag on each dish
5. Menu footer: `[PLACEHOLDER: full menu with current prices, and which items are weekend specials]`
6. Hours: `[PLACEHOLDER: confirm holiday hours with owner]`
7. Location: `[PLACEHOLDER: parking details. One public review mentions off-street parking; confirm with owner]`
8. Reviews: `[PLACEHOLDER: add review quotes only with permission, or embed a live reviews widget later if the owner wants one]`
9. Contact, phone: `[PLACEHOLDER: confirm phone with owner]`, with both numbers listed and where each appears
10. Contact, email: `[PLACEHOLDER: confirm email with owner]`
11. Contact, ordering: `[PLACEHOLDER: confirm other ordering platforms, e.g. Grubhub or Uber Eats]`
12. Contact, social: `[PLACEHOLDER: confirm Instagram or other social accounts]`
13. Website address: `[PLACEHOLDER: decide on the final domain. The Facebook page lists afro-fusionrestaurant.com, which did not resolve on Dec 14, 2026]`

No reviews, testimonials or photos are presented as the restaurant's. Ratings are shown as numbers with links to their sources.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, a skip link, and a viewport meta tag.
- The nav toggle is a real `button` with `aria-expanded` and `aria-controls`, and Escape closes it.
- Decorative blocks have `role="img"` and labels. Links that open new tabs say so for screen readers.
- Color contrast: body text is dark brown on cream. Buttons use dark text on gold or white text on deep terracotta.
- Visible focus outlines. Tables have a caption. `prefers-reduced-motion` is respected.

## Security

- **Content-Security-Policy (meta fallback)** in `index.html`:
  `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests`
  It leaves out `frame-ancestors` because a meta tag cannot enforce it.
- **`_headers`** (Netlify / Cloudflare Pages format), applied to all paths (`/*`):
  - The same strict CSP plus `frame-ancestors 'none'`. No `'unsafe-inline'` for scripts or styles. All CSS and JS are in external files, and there are no inline event handlers or `style=` attributes. No third-party origins are needed, so none are allowlisted.
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin` (also set as a meta tag)
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `X-Frame-Options: DENY` (extra legacy clickjacking protection)
  - **Note: GitHub Pages ignores `_headers`.** It is included so the site is ready if it moves to Netlify or Cloudflare Pages. On GitHub Pages, only the CSP meta tag and the referrer meta tag apply.
- **Self-hosted assets.** Fonts are system fonts. The only image is the local SVG favicon. There are no CDN or third-party assets, so no SRI is needed.
- **No forms.** There is no contact, mailing-list or ordering form. Ordering links out to the restaurant's existing DoorDash page. No phone number or email is wired into anything, and there are no `tel:` or `mailto:` links while those details are unconfirmed.
- **External links** use `target="_blank"` with `rel="noopener noreferrer"`.
- **No map embed.** Directions open Google Maps in a new tab.
- **`.gitignore`** covers `.env`, `.env.*`, `.DS_Store`, `Thumbs.db`, `node_modules/`, `.vscode/`, `.idea/`. There are no dependencies, keys or secrets in the project.
- `<meta name="robots" content="noindex, nofollow">` keeps search engines from indexing the sample if it is published before the owners approve it. Remove it before a real launch.

## Checks run

- Served with `python3 -m http.server`. index.html, CSS, JS and favicon all returned 200.
- HTML tag nesting checked with Python's parser: no errors. No duplicate IDs, no broken in-page anchors, one `h1`.
- `node --check js/main.js` passed.
- Headless Chrome (via DevTools Protocol): no console errors, CSP violations or uncaught exceptions. No horizontal overflow at 390 px. The mobile menu opens (`aria-expanded="true"`). Today's row is highlighted correctly. 0 forms.
