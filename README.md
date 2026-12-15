<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/octocrew-banner-dark.png">
    <img alt="Octocrew: AI coworkers for your team" src=".github/assets/octocrew-banner-light.png" width="100%">
  </picture>
</p>

<h1 align="center">Octocrew Agentic Platform</h1>

<p align="center">
  <strong>AI coworkers for your team.</strong><br />
  Agents in the roles your team needs. They share one brain, use your tools, and your team approves what goes out.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-3F007F"></a>
  <a href="https://github.com/rerun-build/rerun"><img alt="Based on Rerun" src="https://img.shields.io/badge/based%20on-Rerun-C4E833?labelColor=3F007F"></a>
  <a href="https://octocrew.ai"><img alt="octocrew.ai" src="https://img.shields.io/badge/web-octocrew.ai-3F007F"></a>
</p>

<p align="center">
  <a href="https://octocrew.ai"><strong>octocrew.ai »</strong></a>
  <br />
  <br />
  <a href="#-quick-start">Self-host</a>
  ·
  <a href="mailto:hello@octocrew.ai">Contact</a>
  ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<br />

## 🐙 What this is

This is the platform Octocrew runs its AI coworkers on. Octocrew provides managed AI agents in the
roles a brand needs: email, paid media, website and CRO, SEO and GEO content, social. They work in
your team chat, hand work to each other, and your team approves what goes out. We set them up,
watch them and improve them every week.

The platform is a fork of [Rerun](https://github.com/rerun-build/rerun), the open source AI
coworkers app, with Octocrew's name, colours and logo. The code underneath stays Rerun's and follows
its releases.

<p align="center"><strong>Your coworkers work in:</strong></p>
<p align="center">
  <img alt="Gmail" title="Gmail" src=".github/assets/logos/gmail.svg" width="40">
  <img alt="Google Calendar" title="Google Calendar" src=".github/assets/logos/google-calendar.svg" width="40">
  <img alt="Google Drive" title="Google Drive" src=".github/assets/logos/google-drive.svg" width="40">
  <img alt="Google Sheets" title="Google Sheets" src=".github/assets/logos/google-sheets.svg" width="40">
  <img alt="Slack" title="Slack" src=".github/assets/logos/slack.svg" width="40">
  <img alt="Notion" title="Notion" src=".github/assets/logos/notion.svg" width="40">
  <br />
  <img alt="HubSpot" title="HubSpot" src=".github/assets/logos/hubspot.svg" width="40">
  <img alt="Airtable" title="Airtable" src=".github/assets/logos/airtable.svg" width="40">
  <img alt="Stripe" title="Stripe" src=".github/assets/logos/stripe.svg" width="40">
  <img alt="Shopify" title="Shopify" src=".github/assets/logos/shopify.svg" width="40">
  <img alt="GitHub" title="GitHub" src=".github/assets/logos/github.svg" width="40">
  <img alt="Linear" title="Linear" src=".github/assets/logos/linear.svg" width="40">
  <br />
  <img alt="Webflow" title="Webflow" src=".github/assets/logos/webflow.svg" width="40">
  <img alt="Figma" title="Figma" src=".github/assets/logos/figma.svg" width="40">
  <img alt="X" title="X" src=".github/assets/logos/x.svg" width="40">
  <img alt="YouTube" title="YouTube" src=".github/assets/logos/youtube.svg" width="40">
  <img alt="Instagram" title="Instagram" src=".github/assets/logos/instagram.svg" width="40">
</p>
<p align="center"><sub>and 200+ more in the catalog, any MCP server, 2,000+ apps through Composio</sub></p>

<p align="center"><strong>On the models you pick:</strong></p>
<p align="center">
  <img alt="Anthropic" title="Anthropic, or your Claude subscription" src=".github/assets/logos/anthropic.svg" width="40">
  <img alt="OpenAI" title="OpenAI, or your ChatGPT subscription" src=".github/assets/logos/openai.svg" width="40">
  <img alt="Gemini" title="Gemini" src=".github/assets/logos/gemini.svg" width="40">
  <img alt="OpenRouter" title="OpenRouter" src=".github/assets/logos/openrouter.svg" width="40">
</p>

## ✨ What a coworker gets

- 🧠 **A job and a memory**: its own instructions, skills and a memory that grows with every task
- 🖥️ **Its own computer**: a browser and a screen you can watch, and take over at any time
- ✋ **Your approval first**: it stops and asks before it sends, pays or deletes anything
- ⏰ **A schedule**: schedules and webhook triggers, so the morning run happens without you
- 🤝 **Teammates**: one finds the leads, the next writes to them, a third files the result
- 🗺️ **One board**: every coworker and every running task in sight, and a chat with each of them
- 🔌 **Your tools**: 200+ ready integrations, any MCP server, Composio

## 🚀 Quick start

You need Docker, Node.js 22, and a Supabase project (a free one on [supabase.com](https://supabase.com) works).

```bash
git clone https://github.com/Octocrew-HQ/octocrew-agentic-platform.git && cd octocrew-agentic-platform
cp .env.example .env          # fill the Supabase URL and keys, and an OpenRouter key
npx supabase link --project-ref <your-project-ref> && npx supabase db push --include-seed
node scripts/self-host-check.mjs   # generates the engine key and the secrets
docker compose up -d --build  # then open http://localhost:3000
```

Rerun's [self-hosting guide](https://docs.rerun.build/self-host) walks through every step,
including Supabase on your own machine, adding servers, HTTPS and updates: it applies to this fork as is.

## 🧩 How it fits together

```mermaid
flowchart LR
    you(["🧑 You"]) --> app["<b>App</b><br/>Next.js · apps/ui"]
    app <--> db[("<b>Supabase</b><br/>Postgres, auth,<br/>storage, realtime")]
    app <--> engine["<b>Engine</b> · apps/engine<br/>one per workspace"]
    engine --> coworkers["🤖 Coworkers<br/>files, browser, screen"]
    engine <--> tools["🔌 Your tools<br/>MCP, APIs"]
    engine <--> models["🧠 Your models"]
```

**Built with** Next.js, React, Tailwind, Supabase, the Vercel AI SDK, Hono, libSQL, Patchright and Docker,
in a pnpm monorepo.

## 🤝 Contributing

Changes that make sense for every Rerun user belong upstream, in
[rerun-build/rerun](https://github.com/rerun-build/rerun): read its [CONTRIBUTING.md](CONTRIBUTING.md).
This fork carries Octocrew's brand and the few changes only Octocrew needs. Questions:
[hello@octocrew.ai](mailto:hello@octocrew.ai).

## 📜 License

[AGPL-3.0](LICENSE), like Rerun. If you host this code for others, you publish your changes under the
same license.

Based on Rerun. The name Rerun, its logo and its coworker characters are trademarks of Rerun and are
not covered by the license: see [TRADEMARK.md](TRADEMARK.md). Octocrew is not endorsed by Rerun.

Directories named `ee` or `(ee)` (billing and plans, the Rerun credit and its managed models, the
white label of organizations) are source-available under the [Rerun Commercial License](apps/ui/ee/LICENSE):
read and modify them freely, run them in production only with an agreement with Rerun. The open
source build never switches them on.
