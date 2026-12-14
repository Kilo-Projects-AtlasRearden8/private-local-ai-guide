# 1. Install Ollama and Verify It Works

Ollama is free software that runs AI language models on your own computer.
Nothing you type gets sent to a cloud service, and you never need to create an
account. This chapter walks you through installing Ollama on Windows, Mac, and
Linux, starting it, and confirming everything is working.

## What Ollama does

Think of Ollama as a player for AI models. Ollama itself does not "know"
things; it runs a model file that you download once, after which the model
lives entirely on your computer. You can turn off your Wi-Fi and keep chatting.
The model cannot phone home because Ollama does not make outgoing requests to
model providers by default. Your drafts, notes, and writing stay on your
machine.

## Step 0: check what kind of computer you have

You do not need a fancy gaming PC. A modest laptop from the last few years is
enough for small models. Two things matter most:

- Memory (RAM). A small model needs about 4 to 8 gigabytes of free RAM while
  it runs. If your computer has 8 gigabytes total, pick the smallest model in
  Chapter 2. If it has 16 or more, you have more choices.
- Disk space. Each model file is between roughly 2 and 5 gigabytes. Make sure
  you have at least 20 gigabytes free so you can try a couple of models.

You do not need a graphics card. Ollama works with your regular processor, and
it will just run a bit more slowly without one. That is fine for writing help.

## Windows

1. Go to ollama.com in your web browser and click Download for Windows.
2. Open the downloaded installer file and follow the prompts. Accept the default
   choices unless you have a reason to change them.
3. When installation finishes, Ollama starts automatically and puts an icon in
   your system tray (near the clock).
4. Open PowerShell: press the Windows key, type PowerShell, and press Enter.
5. Type `ollama --version` and press Enter. You should see a version number like
   `ollama version is 0.6.0` (the exact number may be newer).

If PowerShell says `ollama: The term 'ollama' is not recognized`, restart your
computer and try again. If it still does not work, reinstall Ollama and make
sure you checked the box to add Ollama to your PATH during setup.

## Mac

1. Go to ollama.com and click Download for Mac.
2. Open the downloaded `.dmg` file and drag Ollama into your Applications
   folder.
3. Open Ollama from Launchpad or Spotlight. An icon appears in the menu bar.
4. Open Terminal: press Command + Space, type Terminal, and press Enter.
5. Type `ollama --version` and press Enter. You should see a version number.

On Mac, Ollama can use your computer's chips (Apple silicon or Intel) without
any extra setup.

## Linux

1. Open a terminal.
2. Run the official install script:

   ```sh
   curl -fsSL https://ollama.com/install.sh | sh
   ```

   This downloads and installs Ollama. You may be asked for your password.
3. Start the service:

   ```sh
   ollama serve
   ```

   Leave this terminal running in the background. If you close it, Ollama stops.
4. Open a second terminal window and type:

   ```sh
   ollama --version
   ```

   You should see a version number.

Some Linux distributions need `curl` installed first. If the command above
fails, install curl with your package manager (for example, `sudo apt install
curl` on Ubuntu) and run the install script again.

## Start Ollama every time

On Windows and Mac, the Ollama app starts with your computer and runs in the
background. On Linux, you can start `ollama serve` when you need it, or set it
to start automatically with your system. For day-to-day use, just make sure the
Ollama icon is visible in your tray or menu bar before you start a chat.

## Verify the installation

Run this command:

```sh
ollama list
```

If you have not downloaded any models yet, you will see an empty list with
column headers. That is normal—it means Ollama is installed and ready. If you
instead see an error like `could not connect to the server`, Ollama is not
running. Start it (`ollama serve` on Linux; open the app on Windows or Mac) and
try again.

## Common hiccups

- Port already in use. Ollama normally listens on port 11434. If another
  program uses that port, Ollama will fail to start. Close the other program or
  restart your computer.
- Slow first response. The first time you ask a model a question, it loads into
  memory. That can take ten to thirty seconds. Later answers are faster.
- Not enough memory. If your computer gets very sluggish while a model runs,
  quit other applications and choose a smaller model from Chapter 2.

## What comes next

Once `ollama list` works, you are ready to download a model. Continue to
Chapter 2 to pick one that fits your computer and your writing.
