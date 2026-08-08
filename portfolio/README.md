# christopher@homelab

A resume homepage that doubles as the front door to your self-hosted NAS
widget dashboard. Dark, gradient, terminal-flavored — inspired by
[hypr.land](https://hypr.land/).

## Structure

```
index.html      → public resume / portfolio page
dashboard.html  → widget shell, shown after "logging in"
content.js      → ALL your text lives here (name, bio, stack, projects, socials)
style.css       → shared design system (colors, type, layout)
dashboard.css   → dashboard-only layout
script.js       → renders content.js into index.html, runs the login modal
dashboard.js    → auth guard + widget add/remove stub
```

## 1. Edit your content

Open `content.js` and replace every placeholder value — name, role, bio,
stack groups, projects, and social links. That one file drives both the
hero "fetch" card and the rest of the page, so you don't need to touch
the HTML for normal edits.

## 2. Deploy to GitHub Pages

1. Push this folder to a repo (e.g. `yourusername/yourusername.github.io`
   for a root domain, or any repo name + enable Pages for a project page).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`,
   pick `main` and `/ (root)`, then save.
4. Your site will be live at `https://yourusername.github.io/` (or
   `.../reponame/` for a project page) within a minute or two.

No build step, no dependencies — it's plain HTML/CSS/JS.

## 3. About the login — read this before relying on it

GitHub Pages only serves static files; there's no server to check a
password against. The login modal on `index.html` checks the username
and password **in the browser**, against the plaintext values in
`content.js` (`demoAuth`). That means:

- Anyone who views source can read the password.
- This is fine as a UI gate — it hides the dashboard route from casual
  visitors and gives you the "login" moment you asked for.
- It is **not** real security. Don't put anything sensitive behind it
  as-is.

To make it real, you have two solid options once you're ready:

- **Put real auth in front of the whole site or the NAS itself** — e.g.
  [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/policies/access/),
  [Authelia](https://www.authelia.com/), or your reverse proxy's own
  basic-auth/OIDC — and let `dashboard.html` just be the UI, with the
  real gatekeeping happening at the network layer in front of your NAS.
- **Add a tiny backend** (a small API on your NAS, a Cloudflare Worker,
  etc.) that issues a signed session token on login, and have
  `dashboard.js` check that token instead of `sessionStorage`.

Either way, keep the widget data (disk usage, container status, service
health) coming from an endpoint on your own network — never bake real
credentials or tokens into files that ship to GitHub Pages.

## 4. Adding real widgets later

`dashboard.js` currently stores placeholder widgets
(`{ title, note }`) in `localStorage` so the empty-state flow works out
of the box. When you're ready to add real ones:

1. Build each widget as its own small render function (or component,
   if you move to a framework later).
2. Have it fetch data from your NAS/API instead of using the
   placeholder object.
3. Register it in the `add-widget` flow in `dashboard.js`, or just add
   it directly to the grid in `dashboard.html`.

The grid, spacing, and card styling in `dashboard.css` are already set
up to hold real widgets — drop them in as you build them.
