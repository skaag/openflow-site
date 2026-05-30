# Openflow — PRODUCT.md

## Register

Brand. This is the marketing surface for an open-source project at `openflow.ing`. Design IS the product first impression — the goal is to convert a curious visitor into a `git clone`, a star, or a `curl … | sh`.

## Product purpose

Openflow is a self-hosted, multi-tenant Node-RED platform. It exists because the only realistic Node-RED-at-scale option today (FlowFuse) is commercial / per-seat-licensed, and the people running Node-RED platforms internally for their teams keep rebuilding the same wheel: nginx + Docker + Postgres + an EMQX broker + a UI to glue it together.

Openflow ships that glue, open-source, with the parts you'd otherwise rebuild already wired up:

- One isolated Docker container per Node-RED instance, on a wildcard subdomain.
- Magic-token SSO into each editor; no per-instance passwords.
- A shared EMQX broker auto-provisioned per instance, with per-project topic mountpoints for tenant isolation.
- A Claude-backed AI assistant in the editor toolbar that can add, rewire, and delete nodes through a single tool call, drawn live as the model commits.
- Snapshots (flow-only), backups (full `/data` tar.gz), audit log with LLM-summarized prose, templates, palette modules, env vars per instance.
- Project-based access control: instances belong to projects, members get access by membership.
- Move an instance between projects, duplicate an instance, give an instance additional URL slugs for backward compat after a rename.

The platform is Apache-2.0, single binary deploy (or Docker compose, or Kubernetes), Postgres for state.

## Users

**Primary** — engineers running internal Node-RED platforms at small/mid companies. They've outgrown a single FlowFuse cloud instance, considered self-hosting FlowFuse and balked at the licensing, and are about to write their own. Openflow is what they want to find before they start writing.

**Secondary** — OSS homelabbers self-hosting for personal projects, IoT, home automation. They care less about RBAC and more about "does it work on a single Docker host, is the install one command, can I read the source."

**Tertiary** — current Node-RED users curious whether there's a better hosting story than `node-red` on a server with `pm2`.

The marketing voice has to satisfy all three — OSS-forward, but with the platform-team reassurance hiding inside the page.

## Tone

Confident, technical, low-marketing. The site should read like the project lead writing for engineers, not like a sales page. No "transform your workflow", no "powerful and intuitive", no exclamation marks, no em dashes (style choice — see DESIGN.md). The code blocks and the `openflow list` panel do more conversion work than any tagline.

Specifically:

- Lead with what Openflow IS, structurally, before what it does for you.
- Quote real numbers and real commands where possible. No invented benchmarks.
- The phrase "you can actually run" is the spine of the pitch — open-source, self-hosted, yours to keep.

## Anti-references

What Openflow's landing page should never look like:

- **Vercel / Linear / Stripe SaaS-cream gradient hero.** The pastel mesh gradient with the floating chat-bubble screenshot. Every modern devtool reaches for this; it's a reflex.
- **Neon-on-near-black "developer tool" gradient.** Crypto, AI tools, observability landings all default to this. Distinctive only if everyone else were doing something else.
- **Identical card grids.** Three-or-four identical cards, each with an icon at the top and a heading and two lines of text. Cards everywhere is a tell.
- **The hero-metric template.** "10x faster · 99.99% uptime · 50+ integrations". Unearned.
- **FlowFuse's enterprise marketing voice.** The category that Openflow is differentiating against — formal, corporate, abstract.

## Strategic principles

1. **The architecture is the visual.** What Openflow does is route external traffic to isolated containers. That model is the most distinctive thing about it. Show it, instead of generic stock imagery.

2. **The status panel is the screenshot.** A list of running instances with their state — `openflow list` output styled — is more honest and more interesting than a faked dashboard screenshot.

3. **The install command is the call-to-action.** A copyable curl one-liner does more conversion work than any button label.

4. **Credit upstream, loudly.** Openflow stands on Node-RED, EMQX, Fastify, Postgres, dockerode. A "built on" section that names them is correct, signals taste, and is rare on commercial landing pages.

5. **Docs are part of the brand.** The minimal docs section uses the same typography, palette, and rhythm as the landing. Switching from marketing to docs should feel like turning a page, not loading a different product.

## Scope of the site

Single landing page + minimal docs section.

```
/                            landing
/docs/                        docs index
/docs/install                 single-host docker compose, k8s
/docs/architecture            request flow, container model, MQTT
```

Out of scope (for now): blog, changelog, sponsor page, comparison tables. Add when there's real content for them.

## Deployment

Static HTML/CSS/JS, no build step. Served from `openflow.ing` (an existing Route53 zone, or a new one). Deploys are `rsync` of the project directory to a static host. Nothing exotic.
