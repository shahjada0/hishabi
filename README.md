# Hishabi

<img src="assets/logo-mark.svg" width="96" alt="Hishabi logo"> <img src="assets/team-emblem.svg" width="96" alt="Team Hishabi emblem">

**Keep your paper khata. We turn it into collected money.**

Hishabi helps small credit-selling shops (mudi dokan) in Bangladesh. The shopkeeper keeps writing the khata and takes a photo or speaks an entry. Hishabi reads it, shows what it is unsure about, keeps one account per customer and says whom to remind today.

Built for the Aethermind 2026 National Innovation Challenge. Track: Fintech and Financial Inclusion. UN SDG target: **9.3**.

## Status: Round 1 front-end prototype

This repository currently contains only the static front-end mockup and documentation, as the Round 1 rules require.

- Plain HTML, CSS and JavaScript. No framework, no build step.
- All data is hard-coded sample data with fictional names.
- **There is no backend, database, AI model or SMS sending.** The "AI" results are hard-coded to demonstrate the intended screens.
- Backend, database and AI code will be added from 11 December 2026, during the build phase.

Live prototype: _add your deployed URL here_

## Deploy to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/YOUR-ACCOUNT/hishabi)

The button reads [`render.yaml`](render.yaml), builds the [`Dockerfile`](Dockerfile) and serves the prototype on Render's free plan. No environment variables are needed. The repository must be public, and `YOUR-ACCOUNT/hishabi` in the link above must be this repository's address.

## What the prototype shows

1. **Scan:** a sample khata page.
2. **Review:** uncertain amounts and names are highlighted, the page total is checked, "Karim bhai" can be merged with "Karim Mia", and nothing saves until the shopkeeper confirms.
3. **Customers:** balances, days since last payment, and the reasons behind the advice.
4. **Reminder:** the SMS text is shown for approval. Nothing is sent.
5. **Voice:** a scripted example of adding an entry by speaking.
6. **Language:** English and Bangla.

## Team Hishabi

| Member | Department | University |
|---|---|---|
| Suchana Jaman Esha (team leader) | CSE | Southeast University |
| Md Shahjada Alif | BBA | ZNRF University of Management Sciences |
| Rubiyat Ramim | IT | Washington University of Science and Technology |

## Run it

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then open http://localhost:8000. Or run the same container Render uses:

```
docker build -t hishabi .
docker run --rm -p 10000:10000 hishabi
```

Then open http://localhost:10000.

## Files

| File | Purpose |
|---|---|
| `index.html`, `styles.css`, `app.js` | The prototype |
| `Dockerfile`, `deploy/nginx.conf.template`, `render.yaml` | Static hosting on Render (nginx, no backend) |
| `assets/` | Product logo, team emblem, favicon |
| `docs/hishabi-idea-doc.pdf` | Round 1 project idea document |
| `docs/idea-doc.html` | Source of the PDF |
| `docs/img/` | Screenshots of the prototype |
| `docs/photos/` | Photos used in the PDF (see credits below) |

## AI and third-party tools

- The prototype code and documents were drafted with the help of Claude (Anthropic) and then reviewed by the team.
- The 3-minute film was made with AI: Claude wrote the code that draws it and the script, ElevenLabs (`eleven_multilingual_v2`) generated the narration, and the music and sound effects are synthesized in Python. The end card and the video description say so.
- Fonts: Inter and Noto Sans Bengali from Google Fonts; Bricolage Grotesque, Instrument Sans, Instrument Serif and Tiro Bangla in the idea document. All SIL Open Font License.
- Logos: drawn in code with AI assistance, from the Bangla letter হ (outline from Noto Sans Bengali).
- Planned for the build phase (not used yet): Google Gemini (`gemini-3.5-flash-lite`) to read khata pages and Bangla speech, and an SMS gateway. The API key will be a server environment variable, never in this repository.

## Photo credits

Photos are cropped and stay under their own licenses, separate from this repository's MIT license.

| Photo | Author | License | Used in |
|---|---|---|---|
| [Bangladeshi grocery shop in Zinjira, Keraniganj](https://commons.wikimedia.org/wiki/File:Bangladeshi_grocery_shop_in_Zinjira,_Keraniganj.jpg) | Marufish | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | PDF, film |
| [Shopping 3](https://commons.wikimedia.org/wiki/File:Shopping_3.jpg) | 5h4m6u | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | PDF, film |
| [Shopkeeper attending counter at Khulna market](https://commons.wikimedia.org/wiki/File:Shopkeeper_attending_counter_at_Khulna_market.jpg) | TanvirSdq | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Film |

## Privacy

The prototype stores nothing about real people. The only thing kept in the browser is the chosen language. In the real product, customer data will be collected with consent and kept to the minimum needed.

## License

MIT. See [LICENSE](LICENSE).
