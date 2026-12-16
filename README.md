# Drocore website

Drocore is a small remote digital team serving businesses in the US, UK, Canada, Europe and Australia.

Instrument Serif, Inter Tight and JetBrains Mono are self-hosted in `assets/fonts/`. The frontend can be published on Netlify. The PHP assistant runs only on PHP-capable hosting such as Hostinger.

## Site data

Edit `data/site.json` for team details, services, client descriptions, project tags, filters, URLs and media. Keep the homepage metadata, direct link fallbacks, sitemap and robots file aligned with this data. Use international format for both phone numbers and digits only for the primary WhatsApp field.

The portfolio at `/work` pairs client projects with the matching company ID. Drocore AI is an in-house product. Both UK dental accounts are marketing only. Use approved screenshots or campaign artwork in `assets/work/`. To replace a decorative cover, set the project's image filename and descriptive alt text. The current shop screenshot has a regional caption hidden by the shop-shot style. Remove that style when replacing the screenshot.

## Assistant setup on PHP hosting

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

## Netlify deployment

Import this GitHub repository into Netlify, select `main` as the production branch, and leave the base directory at the repository root. Use the build command and `dist` publish directory from `netlify.toml`; do not publish the repository root. The build copies only public frontend files and includes clean routes for `/work` and `/drocore-ai`.

Netlify does not run the PHP chat endpoint in this setup. Chat uses its built-in WhatsApp fallback, and the contact form still opens WhatsApp or email. No API key is needed for the static deploy. Live AI replies require a separate backend.

After deploying, open the homepage, `/work`, `/drocore-ai`, and a missing route. Check that the portfolio loads, then confirm the contact and assistant links open WhatsApp without sending a message. The canonical URLs and sitemap use `drocore.in`; connect that domain for production.

## Hostinger deployment (alternative)

Keep dev-router.php out of production. Enable mod_rewrite and allow .htaccess overrides for /work and /drocore-ai. Upload the site into `public_html` and add `api/config.php` separately on the server. Preserve `.htaccess` files, which prevent public access to configuration and prompts. Use https://drocore.in only after confirming domain ownership and DNS. Read `AGENTS.md` before editing; use real project facts and never invent clients, testimonials or results.
