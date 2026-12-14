# 2. Choosing a Model That Fits Your Computer

A model is the file that does the actual thinking. Ollama is the player; the
model is the recording. You download a model once, and then it lives on your
computer forever until you delete it. This chapter explains how to choose,
download, list, and remove models, with plain-language guidance for beginners.

## What the names mean

Models on Ollama have names like `llama3.2`, `phi3.5`, or `qwen2.5`. The first
part is the family (who made it), and the number is the version. You may also
see a size after a colon, like `llama3.2:3b` or `llama3.2:1b`. The `b` stands
for billion parameters—roughly, the size of the model's "brain."

- `1b` to `3b`: small, fast, runs on almost anything. Good for rewriting,
  summarizing, and light drafting.
- `7b` to `8b`: medium, smarter, needs about 8 to 16 gigabytes of RAM. Good
  for longer writing and editing.
- `70b` and up: large, very capable, needs serious hardware. Not recommended
  for beginners or everyday laptops.

For private drafting on a normal laptop, start with `llama3.2:3b` or
`phi3.5:3.8b`. Both are small, quick, and excellent for cleaning up writing.

## Download your first model

Open a terminal (PowerShell or Command Prompt on Windows, Terminal on Mac or
Linux) and run:

```sh
ollama pull llama3.2
```

This downloads the default `llama3.2` model. The download is a few gigabytes,
so it may take several minutes depending on your internet speed. You only need
to download it once. After that, the model works completely offline.

To get the explicitly small, fast version, run:

```sh
ollama pull llama3.2:3b
```

## Run the model

Once the download finishes, start a chat:

```sh
ollama run llama3.2
```

You will see a prompt like `>>>`. Type something and press Enter:

```
>>> Rewrite this email to sound friendly but professional: I need the report by Friday or the project is late.
```

The model replies right there in the terminal. When you are done, press
`Ctrl+D` or type `/bye` and press Enter to exit.

## See what you have downloaded

```sh
ollama list
```

You will see a table with each model's name, size, and when you last modified
it. This is useful when you have tried a few models and forget what is taking
up space.

## Remove a model

Models occupy several gigabytes each. If you download one you do not like,
remove it:

```sh
ollama rm llama3.2
```

The space is freed immediately. You can always download it again later.

## Try a second model

Having more than one model is handy. A small model for quick edits and a
slightly larger one for bigger rewrites, for example:

```sh
ollama pull phi3.5
ollama run phi3.5
```

Switch between models by exiting one (`/bye`) and running the other.

## How much memory does each model need?

As a rule of thumb, multiply the `b` number by roughly two gigabytes of RAM:

| Model | Approximate RAM needed | Best for |
|-------|------------------------|----------|
| `llama3.2:1b` | about 2–3 GB | Old laptops, quick fixes |
| `llama3.2:3b` | about 4–6 GB | Everyday drafting, email |
| `phi3.5:3.8b` | about 5–7 GB | Clear writing, summaries |
| `llama3.2` (8b) | about 8–12 GB | Longer documents, editing |

If your computer has 8 gigabytes of RAM total, stick with 3b models and close
other apps while you write. If it has 16 gigabytes or more, an 8b model will
run comfortably.

## Do I need the biggest model?

No. Bigger models sound more polished, but for fixing an email, tidying a
journal entry, or shortening a paragraph, a 3b model is more than enough. The
bigger models also download slower, use more battery, and take longer to
answer. Start small. You can always upgrade later.

## Keep your models private

Models you download with `ollama pull` are saved in a folder on your computer,
not in an Ollama cloud account. There is no account to create, no login, and no
subscription. If you move to a new computer, you download the models again
there; nothing transfers automatically, and nothing is left behind on the old
machine except the files you choose to move.

## What comes next

You have a model installed. Chapter 3 shows how to use it for private drafting
without ever pasting your writing into a public chatbot.
