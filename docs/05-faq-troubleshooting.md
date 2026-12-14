# 5. Frequently Asked Questions and Troubleshooting

This chapter answers common questions and fixes common problems beginners hit
when running Ollama locally. If something is not working, start here.

## Q: Do I need to be good with computers?

No. If you can download a program, open a terminal, and copy and paste, you can
use Ollama. This guide avoids jargon where possible and explains each command
before you run it.

## Q: Does Ollama cost money?

No. Ollama is free to download and use. The models available through it are
free to run on your own hardware. There is no subscription, no paywall, and no
credit card required.

## Q: Will this make my computer slow?

While a model is running, it uses memory and processor time. Your computer may
feel a little slower, especially with larger models. Close your web browser and
other heavy apps while drafting, and choose a smaller model (Chapter 2) if your
computer has 8 gigabytes of RAM or less.

## Q: Can I use this on an old laptop?

Yes, but pick a small model like `llama3.2:1b` or `llama3.2:3b`. Old laptops
run small models fine; answers just take a few seconds longer to appear.

## Q: Do I need a graphics card?

No. Ollama runs on your regular processor without a graphics card. A graphics
card can make answers faster, but it is not required.

## Q: Is my data really private?

Yes, by default. Ollama runs locally and does not create accounts or upload
chats. You verified this yourself in Chapter 4 by turning off Wi-Fi and
confirming the model still answers. Your data only leaves your computer if you
choose to send it somewhere.

## Q: Can I use this at work?

Generally yes, since nothing is sent to a public cloud. Check your workplace's
IT policy first, especially in healthcare or finance, and never paste real
patient or client identifiers into any AI tool as a habit. This guide is
educational only and is not medical, legal, or compliance advice.

## Q: What if I uninstall Ollama?

Uninstalling removes the Ollama program. Model files may remain in Ollama's
data folder unless you delete them manually. Before giving away a computer,
delete Ollama's data folder and any text files containing your drafts.

## Troubleshooting

### `ollama: command not found`

Ollama is not in your terminal's PATH. On Windows, restart after installing and
re-run the installer if needed. On Mac and Linux, open a new terminal window
after installation, or re-run the install script:

```sh
curl -fsSL https://ollama.com/install.sh | sh
```

### `could not connect to the server`

Ollama is not running. On Windows and Mac, open the Ollama app. On Linux, run
`ollama serve` in one terminal, then use a second terminal for commands.

### The download never finishes

Model files are several gigabytes. Check your internet connection and available
disk space, then run `ollama pull <model>` again. Ollama can resume interrupted
downloads.

### Answers take a long time

The first answer loads the model into memory and can take 10 to 30 seconds.
Later answers are faster. Choose a smaller model if speed matters more than
capability.

### The model says strange or wrong things

Local models are helpful for drafting and rewriting, but they can make things
up. Always read the result carefully before sending or publishing anything.
This is especially important for work, health, or legal documents.

## Getting help

The Ollama community and documentation at ollama.com cover advanced topics like
GPU setup, custom models, and running Ollama as a background service. This
guide covers the basics well enough to start drafting privately today.
