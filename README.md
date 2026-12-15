# Drocore website

Drocore is a small remote digital team serving businesses in the US, UK, Canada, Europe and Australia.

Instrument Serif, Inter Tight and JetBrains Mono are self-hosted in `assets/fonts/`. Production uses Apache and PHP 8 on Hostinger.

## Site data

Edit `data/site.json` for team details, services, client descriptions, project tags, filters, URLs and media. Keep the homepage metadata, direct link fallbacks, sitemap and robots file aligned with this data. Use international format for both phone numbers and digits only for the primary WhatsApp field.

The portfolio at `/work` pairs client projects with the matching company ID. Drocore AI is an in-house product. Both UK dental accounts are marketing only. Use approved screenshots or campaign artwork in `assets/work/`. To replace a decorative cover, set the project's image filename and descriptive alt text. The current shop screenshot has a regional caption hidden by the shop-shot style. Remove that style when replacing the screenshot.

## Assistant setup

1. Get a Gemini key from Google AI Studio.
2. Copy `api/config.example.php` to `api/config.php` on the server and add the key.
3. Set `GEMINI_MODEL` to a current supported model.

`api/config.php` is git-ignored. Never commit the key or include it in browser code. Without a configured key, the assistant provides a friendly WhatsApp fallback.

There is one Drocore assistant. `api/prompts/company.txt` covers services, companies, process and contact details. The PHP server fills its placeholders from site data. The browser sends POST JSON `{ "messages": [{ "role": "user", "text": "Hello" }] }`; it cannot choose another prompt. History is limited to 12 messages and 500 characters per message, with same-origin checking and per-IP rate limiting.

## Run locally

```sh
php -S localhost:8000 dev-router.php
```

Open http://localhost:8000. Direct `file://` browsing cannot fetch the JSON data. Check every HTML page at 390px and 1366px, menu links, company links, contact form and assistant fallback. The PHP development server is for trusted local testing; Apache enforces the committed `.htaccess` restrictions in production.

## Hostinger deployment

Keep dev-router.php out of production. Enable mod_rewrite and allow .htaccess overrides for /work and /drocore-ai. Upload the site into `public_html` and add `api/config.php` separately on the server. Preserve `.htaccess` files, which prevent public access to configuration and prompts. Use https://drocore.in only after confirming domain ownership and DNS. Read `AGENTS.md` before editing; use real project facts and never invent clients, testimonials or results.
