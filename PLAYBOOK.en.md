# Playbook: build a regulation calculator from scratch

From an empty folder to a live page. The example is INSS de obra (INSS is Brazil's National Social Security Institute; the project name refers to the social security contributions due on construction work), but the same path works for any public rule with a number in it: a fee, a tax, a fine, a benefit.

**🇧🇷 [Português](PLAYBOOK.en.md) · 🇺🇸 [English](PLAYBOOK.en.md) · 🇪🇸 [Español](PLAYBOOK.es.md)**

## What you will end up with

```
minha-calculadora/
├── FATOS.md                 every number with its source and date
├── calculadora/
│   ├── motor.js             just the rules, no screen
│   └── index.html           just the screen, no rules
└── testes/
    └── motor.test.js        the official examples as proof
```

The order matters: first the source, then the rule, then the test, and the screen last.

## Step 1. Gather the official source

Download the consolidated text of the regulation and the agency's manual. Blogs and videos are good for finding the subject, not for getting numbers.

Ask your AI:

```
Read these two official documents. Build a table in FATOS.md with: rule, value, article or item, and date read.
Do not fill in anything from memory. Whatever is not in the text goes under "What was left out".
```

**Check:** open the article for three randomly picked rows. Do they match? Carry on.

## Step 2. Be suspicious of what everyone repeats

Compare the table with what people say out there. With INSS de obra, two common mistakes showed up like this:

- A "20% social factor" sounds like a 20% discount. In the regulation, 20% is what stays in the calculation.
- "Once five years have passed, it's over" sounds simple. In the regulation, the period is counted from the first day of the following year.

Each difference becomes a warning on the screen and a test.

## Step 3. Write the engine

Ask your AI:

```
Write calculadora/motor.js with only the rules in FATOS.md. No screen, no network, no dependencies.
Each constant has its article in a comment. Invalid input raises an error with a clear message.
Whatever is not in FATOS.md does not go in.
```

## Step 4. Prove it with the examples from the manual

Manuals from public agencies usually include worked calculations. They are the best test there is.

```
Write testes/motor.test.js with the worked examples from the manual, to the cent, citing the item.
Add the limits of each bracket (100 and 100.01 m²) and invalid inputs.
```

```bash
node --test
```

**Check:** the last line must show `fail 0`. A red test is solved by reading the regulation, never by changing the expected number.

## Step 5. Build the screen

```
Create calculadora/index.html using motor.js. One page, no libraries, with questions in everyday language.
Show the result, each rule that changed the calculation and a "see step by step".
Nothing the person types may leave the browser. Say what the calculation does not cover.
```

**Check:** open it at 1366, 390 and 320 px. Type a letter into a number field. Clear a required field.

## Step 6. Publish

```bash
git init -b main
git add -A && git commit -m "primeira versão"
gh repo create minha-calculadora --public --source=. --push
```

On GitHub, turn on Pages under Settings → Pages.

## Step 7. Keep it alive

Set a yearly reminder: has the regulation changed? Is there a new version of the manual? If something changed, the order is the same: `FATOS.md`, engine, test, screen. Update the date read even when nothing has changed.

## How the calculation flows

```mermaid
flowchart LR
  A[Area] --> B[Construction cost]
  V["VAU (official cost per unit of area) from Sero (the federal revenue service's system for assessing construction work)"] --> B
  B --> C[Estimated labor]
  C --> D[Category and social factor]
  D --> E[Only the months not time-barred]
  E --> F[Minus concrete and declared wages]
  F --> G[36.8% in contributions]
  G --> H["Minus self-employed workers and MEI (individual micro-entrepreneur)"]
  H --> I[Amount due]
```
