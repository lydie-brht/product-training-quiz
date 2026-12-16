# Product Training Quiz — Pulsecraft (portfolio demo)

### 🔗 [**Try the live demo →**](https://lydie-brht.github.io/product-training-quiz/)

A self-serve product training quiz built to showcase product marketing / enablement content design: feature positioning, knowledge-check question design, and completion tracking.

**Pulsecraft** is a fictional B2B SaaS product (customer feedback & engagement analytics) invented purely for this demo. All features, copy and quiz content are original and not tied to any real company's product or internal materials.

## What it demonstrates
- Translating feature value props into clear, testable enablement content
- Persona-based content framing (Sales vs. Customer Success track, same modules reframed per audience)
- Structuring a multi-module training flow (6 feature modules, 3 questions each) with per-answer explanations and a review screen
- Completion badges per module + an overall "certified" state
- An admin-style activity view (`admin.html`) with fictional sample data, showing reporting/tracking UX design
- Lightweight static-site build, auto-deployed via GitHub Actions to GitHub Pages

All names, emails and activity in `admin.html` are invented sample data — not a real tracking backend.

## Stack
Plain HTML / CSS / JS, no build step. Progress is stored in `localStorage`.

## Local preview
Open `index.html` directly in a browser, or serve the folder with any static file server.
