# openflow-site

Marketing + docs site for [Openflow](https://github.com/skaag/openflow), served at
[openflow.ing](https://openflow.ing).

Static HTML/CSS/JS. No framework, no build step.

## Structure

```
.
├── index.html               landing
├── docs/
│   ├── index.html           overview
│   ├── install.html         install (compose, curl, helm)
│   ├── configuration.html   .env reference
│   ├── projects.html        access model
│   ├── instances.html       lifecycle, templates, aliases, duplicate
│   ├── backups.html         snapshots vs backups
│   ├── authentication.html  sign-in methods, magic-token, passkeys, TOTP
│   ├── mqtt.html            EMQX, mountpoints, external clients
│   ├── ai-assistant.html    Claude integration
│   ├── architecture.html    request flow, magic-token, MQTT, snapshots
│   └── troubleshooting.html foot-guns, symptom → cause → fix
├── css/
│   ├── tokens.css           OKLCH design tokens
│   ├── site.css             shared site styles
│   └── docs.css             docs-only styles
├── js/
│   └── site.js              copy-button helper, ~1KB
├── assets/
│   └── favicon.svg
├── PRODUCT.md               design context — who/why/tone/anti-refs
├── DESIGN.md                design context — color, type, layout, bans
├── LICENSE                  Apache-2.0
└── README.md                this file
```

## Local preview

Any static file server works:

```sh
python3 -m http.server 8080
# or
npx serve .
```

Open <http://localhost:8080>.

## Deploy

The whole directory is the site. Two reasonable shapes:

### Static host (Cloudflare Pages, Netlify, GitHub Pages)

Point the host at this repository. No build command, no output directory other
than `.`. URLs include `.html` extensions because the docs use file-based
routing with no rewrites; if you want extension-less URLs, configure the host
to rewrite `/docs/<name>` → `/docs/<name>.html`.

### Plain rsync to a host you run

```sh
rsync -az --delete \
  --exclude PRODUCT.md --exclude DESIGN.md --exclude README.md --exclude .git \
  ./ user@host:/var/www/openflow.ing/
```

Front it with nginx + a wildcard cert and you're done. For pretty URLs add to
the server block:

```nginx
location /docs/ {
  try_files $uri $uri.html $uri/ =404;
}
```

## Design

See [DESIGN.md](DESIGN.md). The palette is OKLCH; the type is IBM Plex Mono +
IBM Plex Sans; the only chromatic value besides the warm-iron neutrals is
copper, used sparingly. No gradients (one subtle radial vignette aside), no
glassmorphism, no card shadows. Borders, not shadows.

The site uses the [impeccable](https://github.com/anthropics/skills) design
discipline. If you change anything substantive, re-run the audit before
shipping.

## Companion repos

- **[skaag/openflow](https://github.com/skaag/openflow)** — the actual
  Openflow platform: manager, Docker images, EMQX wiring, the works. The site
  exists to point people there.

## License

Apache-2.0. See [LICENSE](LICENSE).
