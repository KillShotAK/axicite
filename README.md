# Axicite

Axicite finds what you read weeks ago, answers questions from your own papers, and puts the citation into Overleaf. It works with the PDFs and notes you already have in Obsidian, and it never changes them.

![Select a sentence, press Ctrl+Shift+K, insert a citation, then check a claim](docs/images/overleaf.gif)

*Recorded with the real extension and engine on a test page that looks like Overleaf. The claim check shows an answer the judges gave earlier, and says so.*

## Start here

You need Windows and [Obsidian](https://obsidian.md) 1.8.7 or later, both on your own computer. Axicite is free.

1. **The program.** Install Axicite from the Microsoft Store. The link will stand here as soon as the Store has accepted it. An icon appears beside the clock.
2. **The plugin.** In Obsidian open Settings, then Community plugins, and turn them on. Press the folder icon next to "Installed plugins". Unpack [axicite-plugin.zip](https://github.com/KillShotAK/axicite/releases/latest/download/axicite-plugin.zip) and move the folder `axicite` from it into the folder that opened. Press the round arrow, then the switch at Axicite.
3. **Follow the panel on the right.** It helps you choose folders and an AI model: Gemini (free to start), Claude, or one on your own computer with Ollama. When you press `Use this vault`, a window of Axicite names the folder and asks once. You can go on without a model: finding and citing still work.
4. **Try the six first steps on Home**, with a paper of your own or with the small sample. A step is ticked when it has really happened.
5. **Only for Overleaf:** add the extension "Axicite for Overleaf" to Edge or Chrome. The link will stand here too. It opens a page that says what it handles. Press `Agree and connect`, compare the number with the one in the window of Axicite, and press `Connect` there too.

`Guide` at the top of the panel says what each part is for, lists all commands and helps when something goes wrong. On the next day, press `Start Axicite` in the panel, or let Axicite start with Windows. While it runs, its icon is beside the clock, with a menu to change the vault or to quit.

**Your files stay yours.** Axicite writes in one folder of your vault, `Axicite/`. It can make two empty folders, `Papers` and `Notes`, when you ask for them. It never moves, renames or changes a file of yours.

**If a night went wrong.** Before every run Axicite saves its folder as a zip in `Axicite/.axicite/backups` in your vault, the last 14 of them. `Undo this update` on Home takes the last run back, and one more click brings it again. For an older state, quit Axicite, open the zip you want and copy what is in it over the `Axicite` folder.

**A copy in another place.** `Save a copy` in the settings gives one zip with the wiki, your settings, questions and citations. Your own notes and PDFs are not in it, so they need a backup of their own.

**Before you uninstall.** Click the icon beside the clock and choose `Delete the keys`, or use the same button in the settings. Windows doesn't tell Axicite that it is being removed, so it can't do this by itself.

**What leaves your computer.** Searching and citing send nothing. Each of the rest has a question of its own first:

| Who | Gets | For |
|---|---|---|
| The AI model you chose (Google's Gemini or Anthropic's Claude) | your question or sentence, and the passages that fit it. At night up to 14 passages of each new paper and note | answers, claim checks, the wiki |
| The same model | the sentences you cited | comparing them with what you read later |
| [OpenAlex](https://openalex.org) | names and words you follow or look up, and titles in your Scholar alerts, never text from your files | new papers |
| [Crossref](https://www.crossref.org) | the DOIs of papers you cite, once a week | news of retractions |

With a model on your own computer (Ollama), the first two rows stay there too. You can leave out folders. On Gemini's free tier Google may use the text to improve its products, and people there may read it. Google's terms allow programs like this one in the EEA, Switzerland and the UK only with a paid plan. Axicite has no account and no tracking. The whole list is in the [privacy policy](docs/privacy.html).

**An AI writes the answers, the verdicts and the wiki, and it can be wrong.** The quotes below them are word for word from your sources. `Report this text` beside such a text opens a public page where you can say what is wrong. Nothing of yours is sent with it.

Two words you will meet:
- **The wiki** is the pages Axicite writes about your papers and notes, linked to each other. It adds to them at night.
- **The council** is three AI models that each compare a sentence of yours with your sources, and then vote.

## What it looks like

| | |
|---|---|
| ![The start page: what the night brought, and the brain next to it](docs/images/home.png) The start page: what Axicite read last night and what it found | ![A brain made of passages and wiki pages](docs/images/brain.png) The website: green is what you read, brown is what Axicite wrote |
| ![A question answered in Obsidian next to the paper it comes from](docs/images/panel.png) In Obsidian: a question, answered from your own papers | ![A question answered on the website](docs/images/ask.png) The same on the website, with its passages lit in the brain |
| ![Quotes for and against a sentence](docs/images/sides.png) Both sides of a sentence, from your own sources | ![A list of citations with what was found](docs/images/check.png) Citation check: quotes and numbers compared with the source |

The papers in the pictures are under the licence CC BY 4.0 and are [listed here](NOTICES.md#papers-in-the-pictures). The notes and the draft are made up.

## What each part does

**Home** is the first thing you see, in Obsidian and on the website. Every night at 03:00 Axicite reads what is new and writes a short digest: what it read, a few insights with their sources, and the numbers. If your computer is off then, it does so at the next start. With nothing new, it looks again at a part of your reading. `Update now` starts one at once.

A click on a source opens it in Obsidian, with the quoted sentence marked. Nothing is written into the file.

**Ask** answers questions in plain words from your papers and notes only. The answer leads to its passages, follow-up questions work, and when your sources don't say, it tells you.

The small neuron is Axi. It reads when Axicite reads, sleeps when the engine is off, and plays when there is nothing to do. If your system asks for less motion, it stands still.

**New papers** stand on Home below the insights, if you want them. Pick authors and fields once, under `Choose authors and fields`. Every night Axicite asks [OpenAlex](https://openalex.org), a free catalogue of research, what came out, and shows first the papers by people you follow, then the ones closest to what you have read, each with the passage it is close to. This sorting happens on your computer. `Save for later` keeps a paper, and saved ones can go into a Zotero collection or a file. Axicite can also read Google Scholar's alerts, from a separate Gmail account that you make only for them, or one that you paste. In Chrome, a right-click on an author's page in Scholar has `Follow in Axicite`.

**Your citations** remember what they rest on. When Axicite puts a citation into your text, it keeps that sentence and the quote behind it in your vault, on your computer. Click the citation in Overleaf later: you see the quote, what the judges said, and whether you changed the sentence since. You decide: keep it, change it, or look again later. Home lists them all, and `Save as a file` makes a page for your supervisor that Word and every browser open. Only the sentences you cite are kept, never the rest of your text. `Stop keeping them` in Overleaf or the settings switch it off, and `Delete all` empties the list.

**Axicite can keep an eye on them**, if you say yes on Home. Once a week it asks [Crossref](https://www.crossref.org), the register of papers, whether a paper you cite was retracted. At night three judges compare your cited sentences with sources that are new, and two of them have to agree that one says the opposite. Then a warning stands on Home and at the citation in Overleaf, with the notice or the quote. `Dismiss` is for good. About a paper without a DOI nothing is known, and Axicite tells you how many those are.

"Open the brain" at the top of the panel opens the website. `Brain` shows every passage and wiki page as a neuron, in your browser. Scroll to go in, click a neuron to read it, drag one to feel what it is wired to, or search. `Hold still` stops all motion.

"New to me" lays one of your sources next to all the others: passages you have something close to turn grey and show it, the rest stay black, and a disagreement between the two is named. No model is asked.

"Both sides" takes one sentence and sorts quotes from your sources into for it, against it and related. Disagreements your wiki already knows are there at once, the rest comes from the three judges of `@check`. The reports in Overleaf and Obsidian are sorted the same way.

"Citation check" takes a chapter as plain text or LaTeX. It compares every quote and number with the source you cite, says when that source only passes on what somebody else found, and names citekeys it doesn't know. No model reads your draft for this and nothing of it is saved. `Check the meaning` then sends only the sentences you tick to the judges, one after the other, and you can stop at any time. In Overleaf, `@check` shows the same comparison before the judges answer.

Ask the same thing twice and the judges aren't asked again. The report then says "Saved answer from" with the date.

To change the model or the key, press `Guide` in the panel, then `Go through the setup again`. All keys are saved in Windows' own password store and nowhere else.

## Which models it uses

Search runs on your computer and sends nothing anywhere. The wiki, the digest, claim checks and answers need a model, and you choose it: Gemini, Claude, or one on your own computer with [Ollama](https://ollama.com). New papers need none. Only Gemini has been tried with real answers so far. Claude and Ollama go through the same code and pass the same tests, but with made-up answers.

## How it works

```
 Obsidian plugin            Chrome extension
 panel, write guard         Overleaf command box
        │                          │
        └──────► local engine ◄────┘   127.0.0.1 only
                      │
         ┌────────────┴────────────┐
 Your notes and PDFs         Axicite/
 read only                   the AI's wiki
```

Axicite reads any Markdown note and any PDF in an Obsidian vault, and the Zotero collections you pick, with your highlights and comments. The same paper in several places counts once. It writes only inside `Axicite/`.

## Limitations

- An AI can be wrong. We tried it on 18 papers it had never seen: 61 of 66 questions were right at the first try, and 21 of 24 claims were judged rightly. One wrong claim was called supported. Every quote it showed was in its paper.
- A scanned PDF without text can't be read.
- The judges make mistakes. Read the quotes before you change a sentence.
- Two papers with nearly the same title and year may count as one, or one paper as two.
- It's built and tested on Windows with Chrome.

## Licence and code

Axicite is free to use. **It is closed source:** the code of the program, of the plugin for Obsidian and of the extension is not public. All rights reserved, see [LICENSE](LICENSE). The program keeps its log and the list of your vaults in its own data folder, outside of your vault. It is built on open-source parts, listed in [NOTICES.md](NOTICES.md). Questions and faults go to the [issues](https://github.com/KillShotAK/axicite/issues).
