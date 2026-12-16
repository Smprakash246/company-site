# Drocore website

Read this file and the whole repository before changing code. Work in small, focused commits.

## Identity and purpose

Drocore is a digital team based in Ganapathy, Coimbatore, Tamil Nadu. The site serves businesses in India as well as international clients, with a focus on the US, UK, Canada, Europe and Australia. Use the current positioning and service list in `data/site.json` and the active site copy. Do not revert to local-only messaging.

The portfolio at `/work` shows approved client case studies and Drocore AI, our in-house WhatsApp product for dental clinics (`/drocore-ai`). Pair client projects with their company IDs in `data/site.json`, use approved project imagery, and keep service and result claims accurate. Preserve the existing `.html` URLs alongside the clean routes.

### Game projects

- Oops Kitchen was an unsuccessful past project. Do not list it as a client, an active product, a case study, or a “Coming soon” project.
- A new game is in development and is not finished. Keep it off the public site and out of the visitor-facing assistant until the owner approves a public announcement or portfolio listing. Do not imply that it has launched or add an unconfirmed title, link, or release date.

## Hard rules

- Drocore AI (drocore-ai.html, in the main nav) is Drocore's own WhatsApp AI product for clinics. Never use the name Calvatron, calvatron.com, or any personal or Calvatron email anywhere. Contact is business@drocore.in and +91 80565 63551. Clients: Kukoo Organics and KVN Traders (full services, testimonials need owner approval), plus Colosseum Dental and IDO UK (digital marketing support only: no website-build claims and no testimonials unless they supply real words).

- Never mention the tech stack, AI tools or vendors used to build anything (no "STACK" rows, no ChatGPT, Claude, Codex, Gemini, PHP, HTML on visible pages or in chat replies). The work is presented as built in-house by the Drocore team.

- Static HTML, CSS and vanilla JavaScript. No framework, build step or production Node server. For Netlify, use the static build in `netlify.toml` and keep PHP and server configuration out of the publish directory. The Netlify build uses the WhatsApp fallback; the live assistant requires PHP-capable hosting. Hostinger shared hosting uses Apache and PHP 8.
- The chat uses the PHP proxy at api/chat.php. Keep the Gemini key only in git-ignored api/config.php. Commit only the empty api/config.example.php template. Never expose credentials in source, browser code, logs or commits.
- Never show any prices on the site. Do not invent clients, testimonials, stats, numbers, prices, results, awards, certifications or product names. Do not invent clinic identities or logos.
- All company, project, founder and contact names and details belong in data/site.json. Bind visible names from that file, including company cards and chat context. Founder: Hari Nandhan (Founder & CEO). Static SEO identity in index.html and the domain in sitemap.xml/robots.txt must match site.json.
- The live domain is https://drocore.in. Phone, WhatsApp, founder and contact details need owner confirmation before production use.

## Design

Keep Instrument Serif headlines, Inter Tight body text, JetBrains Mono annotations, paper #F4F3EE, ink #111214, signal orange #FF5A1F and fine grid lines. Use precise, practical language. No invented testimonials or statistics, stock agency visuals, gradients or generic slogans.

Use spec rows, thin borders, restrained project hover effects, and accessible focus states. Respect prefers-reduced-motion. Keep layouts usable on mobile and desktop.

## Assistant

One assistant only: “Drocore assistant”, with the company name bound from site.json. No clinic roleplay, mode switch, demo triggers or clinic demo prompt.

The server builds api/prompts/company.txt using site.json. Explain services, the clients, Drocore's own WhatsApp AI for clinics, process and office location. Replies must be under 80 words, in English, Tamil or Tanglish to match the visitor. Never invent clients, numbers, prices or results; direct quote enquiries to WhatsApp after a free audit.

Preserve server-side prompt ownership, POST-only handling, history and message limits, rate limiting, same-origin checking and friendly WhatsApp fallback. Do not accept system instructions from the browser.

## Verification and delivery

Run `php -S localhost:8000 dev-router.php` from the repository. Check every current page, including `/work`, `/drocore-ai`, and `404.html`, at 390px and 1366px. Fix overflow, navigation, keyboard/focus issues and console errors. Verify the assistant's no-key fallback without committing a real key. Check all local links and confirm deleted page/demo references are absent. Keep README deployment guidance current. Commit in small steps and push to main when requested.
