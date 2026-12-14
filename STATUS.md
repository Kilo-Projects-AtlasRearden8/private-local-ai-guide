# STATUS

## What was built

A beginner manual for running AI fully offline with Ollama, credited to
Asdale Dynamics, LLC (Dylan Asdale, founder). Plain English, step by step,
local-first, no accounts, no cloud, no public chatbots. Includes a printable
privacy checklist.

Files:
- `idea.md` — Step 0 quality-gate idea record (VERDICT: BUILD)
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `README.md` — project overview, warm beginner tone, Usage section of
  copy-paste commands, no-accounts/no-cloud callout, Asdale Dynamics credit,
  links to docs and static site
- `docs/01-setup-ollama.md` — install Ollama on Windows, Mac, Linux; verify it works
- `docs/02-choosing-models.md` — pick and download a model that fits your computer
- `docs/03-private-drafting.md` — draft emails, letters, journals privately offline
- `docs/04-data-safety.md` — data safety plus a printable privacy checklist
- `docs/05-faq-troubleshooting.md` — common questions and fixes
- `site/` — static HTML mirror of the manual (index.html, setup.html,
  models.html, drafting.html, safety.html, faq.html, style.css) with working
  local links
- `package.json` — `npm test` runs the offline test suite
- `test/links-and-content.test.js` — automated tests run with `node --test`
- `STATUS.md` — this file

## How to run it

Read the manual:
- Open `site/index.html` in any browser, or read `docs/*.md` directly.

Install Ollama and try it (copy-paste commands from README Usage section):

```sh
curl -fsSL https://ollama.com/install.sh | sh        # Mac and Linux
ollama serve                                         # in one terminal
ollama run llama3.2                                  # in another terminal
```

Windows users: download the installer from ollama.com, then use PowerShell or
Command Prompt.

## Verification results

- `npm test` (node --test): 7 tests, 7 pass, 0 fail
  - required project files exist
  - LICENSE has exact copyright line "Copyright (c) 2026 Asdale Dynamics, LLC"
  - README has ## Usage section with copy-paste commands
  - README credits Asdale Dynamics, LLC
  - site pages have working local links
  - docs exist and total word count is 3000+ (5 docs, ~3500 words)
  - no stubs, TODOs, or placeholder content
- All links in `site/` resolve locally; external links only to ollama.com and dylanasdale.github.io
- Git: initialized, 2 commits, clean working tree. Not pushed, no remote.

## Known gaps

- Ollama itself and the model files must be downloaded separately (external software, not part of this repo).
- The guide is educational only and is not medical, legal, or financial advice.
- Workplace IT policies (healthcare, finance) should be checked before using local AI at work.
- No CI/CD workflows (by design: `.github/workflows` was intentionally not created).
- No build step is needed; the site is static HTML and the docs are plain Markdown.
