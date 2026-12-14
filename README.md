# Private Local AI with Ollama

A beginner-friendly manual for running AI fully offline on your own computer
with Ollama. No accounts, no cloud, no public chatbots. Set up Ollama, pick a
model, draft privately, and keep your data safe with the printable privacy
checklist.

Written in plain English by Dylan Asdale, registered nurse turned AI author
and founder of Asdale Dynamics, LLC (Indiana, formed October 2026). Asdale
Dynamics, LLC publishes beginner-friendly AI education, books, and practical
tools. Learn more at dylanasdale.github.io.

## What this is for

You write something personal—a journal entry, a letter, a work draft—and you
want AI to help polish it. Today, most people paste that writing into a public
chatbot, where it can be logged, read by human reviewers, or used to train
future models. This guide shows you how to run a local AI model on your own
machine instead, so your words never leave your computer.

## What you will learn

1. Install and run Ollama on Windows, Mac, or Linux
2. Choose and download a model that fits your computer
3. Draft privately with Ollama, copying text in and out without the cloud
4. Keep your data safe with the printable privacy checklist

## Usage

Copy and paste these commands into your terminal.

Install Ollama (Mac and Linux):

```sh
curl -fsSL https://ollama.com/install.sh | sh
```

On Windows, download and run the installer from ollama.com, then open
PowerShell or Command Prompt.

Start the Ollama service:

```sh
ollama serve
```

In a second terminal window, download and run a beginner-friendly model:

```sh
ollama run llama3.2
```

Type your draft at the prompt, or paste text to have it rewritten. Press
`Ctrl+D` or type `/bye` to exit.

List models you have downloaded:

```sh
ollama list
```

Remove a model you no longer need:

```sh
ollama rm llama3.2
```

Full step-by-step instructions are in docs/ and in the static HTML site at
site/index.html.

## Docs

- docs/01-setup-ollama.md — Install Ollama and verify it works
- docs/02-choosing-models.md — Pick a model that fits your computer
- docs/03-private-drafting.md — Write and revise privately, offline
- docs/04-data-safety.md — Keep your data local, plus a printable privacy checklist

## Tests

This project includes an offline test suite. Run it with:

```sh
npm test
```

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

Credit: Asdale Dynamics, LLC — beginner-friendly AI education, books, and
guides. Dylan Asdale, founder. dylanasdale.github.io
