# 4. Data Safety and Printable Privacy Checklist

This chapter explains how Ollama handles your data, how to confirm everything
stays local, and a printable checklist to use before and after you draft with
AI.

## Where your data lives

When you run Ollama, two things live on your computer:

- The model files you downloaded with `ollama pull`, stored in Ollama's data
  folder on your disk.
- Your conversation while a model is running, held in your computer's memory
  only. It vanishes when you exit the model or shut down.

Ollama does not create an account, does not ask for an email, and does not
upload your chats by default. Your writing is not sent to Ollama's makers, to
the model's makers, or to any cloud AI service.

## Confirm it is offline

Turn off your Wi-Fi or unplug your Ethernet cable, then run:

```sh
ollama run llama3.2
```

Ask the model a question. It should answer normally because the model file is
already on your disk. If it works without internet, your setup is genuinely
local. Plug your internet back in when you want to download another model.

## Check what Ollama is doing

Ollama normally listens on port 11434 on your own machine only. You can see it
running:

- Mac and Linux:

  ```sh
  curl http://127.0.0.1:11434
  ```

  You should get a short reply like `Ollama is running`.

- Windows: open Task Manager and look for `ollama.exe` in the processes list.

If you see network activity to unfamiliar addresses, that is another program,
not Ollama. Ollama does not initiate connections to model providers.

## Deleting models and chats

To remove a model entirely:

```sh
ollama rm llama3.2
```

Chats are not saved in a history file by default. When you exit with `/bye`,
that session is gone from memory. If you want to preserve something, copy it
into a text file yourself (Chapter 3).

If you sell or give away your computer, wipe the drive or at least delete
Ollama's data folder and any text files with your drafts.

## Printable privacy checklist

Print this page and keep it by your computer.

```
PRIVATE LOCAL AI CHECKLIST — Asdale Dynamics, LLC
=================================================

BEFORE YOU DRAFT
[ ] Ollama is installed and running (ollama --version works)
[ ] You downloaded the model yourself (ollama list shows it)
[ ] You are not pasting into a website or public chatbot
[ ] You know which model you are using (ollama run <name>)
[ ] Sensitive details (names, addresses, health info) stay out of public AI

WHILE YOU DRAFT
[ ] You are using ollama run in a terminal, not a browser tab
[ ] Wi-Fi can be off and the model still works (tested once)
[ ] You are copying replies into local text files, not cloud documents
[ ] You close other apps if the computer slows down (low RAM)

AFTER YOU DRAFT
[ ] You saved anything you want to keep to a local file
[ ] You exited the model with /bye or Ctrl+D
[ ] You deleted drafts you no longer need
[ ] Before selling or disposing of this computer: wipe the drive or delete
    Ollama's data folder and your draft files

NEVER
[x] Paste client, patient, or personal identifiers into a public chatbot
[x] Share your screen during an AI chat if it shows private writing
[x] Assume "delete my chat" in a public tool truly erases it from servers

If you cannot check every box, stop and re-read Chapters 1 through 3. When in
doubt, keep the draft offline and on your own computer.

This guide is educational only and is not medical, legal, or financial advice.
```

## About this guide

Written by Dylan Asdale, registered nurse turned AI author and founder of
Asdale Dynamics, LLC (Indiana, formed October 2026). Asdale Dynamics, LLC
publishes beginner-friendly AI education, books, guides, and practical tools.
The tone is plain English, step by step, never condescending—like a friend
explaining it over coffee. Learn more at dylanasdale.github.io.

This guide is educational only. It is not medical advice.
