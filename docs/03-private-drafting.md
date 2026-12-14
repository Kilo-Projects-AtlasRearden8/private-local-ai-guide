# 3. Private Drafting, Offline

This chapter shows how to use Ollama for real writing—emails, letters, journal
entries, blog posts—without pasting your words into a public chatbot. Everything
happens on your computer. No accounts, no cloud, no one reviewing your drafts.

## Why private drafting matters

When you paste writing into a public AI chatbot, that text typically travels to
a company's servers. It may be stored, read by human reviewers for quality or
safety checks, and used to train future versions of the model. If your writing
contains names, addresses, client details, health information, or anything you
would not post on a bulletin board, a public chatbot is the wrong place for it.

Ollama keeps the model and your conversation on your machine. The model does
not phone home. Your drafts never leave your computer unless you choose to send
them somewhere yourself.

## The drafting workflow

Here is a simple, repeatable process:

1. Start Ollama (make sure its icon is visible in your tray or menu bar).
2. Open a terminal and run your model:

   ```sh
   ollama run llama3.2
   ```

3. Paste or type the writing you want help with.
4. Ask for exactly what you need. Be specific.
5. Copy the model's reply out of the terminal into your document.
6. Exit with `/bye` when you are done.

## Example: polishing an email

You have written a rough email to a landlord and want it to sound clearer.
Start the model, then paste:

```
Rewrite this email to be polite and concise. Keep my name and address out of it.

Hi, I'm writing about the leak under the kitchen sink. It started Tuesday
night and is dripping into the cabinet. Can someone come look at it this week?
Thanks.
```

The model might reply:

```
Subject: Kitchen sink leak

Hi,

I'm writing to report a leak under the kitchen sink that started Tuesday
night and is dripping into the cabinet. Could someone come take a look this
week?

Thank you,
```

Copy that into your email app, add your name, and send. Your original draft
and the rewrite stayed on your computer.

## Example: shortening a journal entry

You wrote three pages in your journal and want a one-paragraph summary for
your own records:

```
Summarize this journal entry into one paragraph, keeping the tone personal:

[ paste your entry here ]
```

Because the model runs locally, you can paste personal reflections without
worrying about them appearing in anyone's training data.

## Tips for better results

- Be specific about the tone. "Friendly but professional," "short and kind,"
  or "like explaining it to a friend" all give different results.
- Ask for one change at a time. "Make it shorter" works better than "Fix
  everything about this."
- If the reply is too formal or too casual, say so: "That is too formal.
  Rewrite it warmer."
- You can paste several paragraphs at once. Local models handle a few thousand
  words easily.

## Copying in and out safely

Terminal windows can be tricky with copy and paste:

- On Windows PowerShell, right-click to paste, or use Ctrl+Shift+V in Windows
  Terminal.
- On Mac Terminal, use Command + V to paste and Command + C to copy.
- On Linux, use Ctrl+Shift+C and Ctrl+Shift+V in most terminals.

If pasting a long document mangles the formatting, save your draft to a text
file first, then paste smaller chunks. The model does not care about formatting;
it only cares about the words.

## Saving drafts locally

The terminal conversation disappears when you exit with `/bye`. If you want to
keep a draft, copy the model's reply into a text file on your computer right
away:

- Windows: Notepad, or `notepad draft.txt` from the terminal.
- Mac: TextEdit (choose Make Plain Text from the Format menu), or TextEdit
  from the terminal with `open -e draft.txt`.
- Linux: any text editor, or `nano draft.txt`.

Name files clearly (`letter-to-landlord.txt`, `blog-draft-monday.txt`) and
store them in a folder you back up like any other personal file.

## What comes next

You now know how to draft privately. Chapter 4 explains how to confirm your
data stays local and includes a printable privacy checklist you can hang by
your computer.
