# Playbook: build a regulation calculator from scratch

From an empty folder to a live page. The example is INSS de obra (INSS is Brazil's National Social Security Institute; here, the social security contribution owed on construction work), but the same path works for any public rule with numbers in it: a fee, a tax, a fine, a benefit.

**🇧🇷 [Português](PLAYBOOK.en.md) · 🇺🇸 [English](PLAYBOOK.en.md) · 🇪🇸 [Español](PLAYBOOK.es.md)**

## What you'll end up with

```
minha-calculadora/
├── FATOS.md                 every number with its source and date
├── calculadora/
│   ├── motor.js             just the rules, no interface
│   └── index.html           just the interface, no rules
└── testes/
    └── motor.test.js        the official examples as proof
```

Order matters: first the source, then the rule, then the test, and the interface last.

## Step 1. Gather the official source

Download the consolidated text of the regulation and the agency's manual. Blogs and videos are good for finding the topic, not for pulling numbers.

Ask your AI:

```
Read these two official documents. Build a table in FATOS.md with: rule, value, article or item, and date read.
Don't fill in anything from memory. Whatever isn't in the text goes under "What was left out".
```

**Check:** open the article for three randomly picked rows. Do they match? Move on.

## Step 2. Be suspicious of what everyone repeats

Compare the table with what people say out there. With INSS de obra, two common mistakes showed up like this:

- A "20% social factor" sounds like a 20% discount. In the regulation, 20% is what stays in the calculation.
- "After five years, it's over" sounds simple. In the regulation, the period is counted from the first day of the following year.

Each difference becomes a warning on screen and a test.

## Step 3. Write the engine

Ask your AI:

```
Write calculadora/motor.js with only the rules in FATOS.md. No interface, no network, no dependencies.
Each constant gets its article in a comment. Invalid input throws an error with a clear message.
Whatever isn't in FATOS.md doesn't go in.
```

## Step 4. Prove it with the manual's examples

Government agency manuals usually include worked calculations. They're the best test there is.

```
Write testes/motor.test.js with the manual's worked examples, to the cent, citing the item.
Add the boundaries of each bracket (100 and 100.01 m²) and invalid inputs.
```

```bash
node --test
```

**Check:** the output must show `fail 0` on its last lines. You fix a failing test by reading the regulation, never by changing the expected number.

## Step 5. Build the interface

```
Create calculadora/index.html using motor.js. One page, no libraries, with questions in everyday language.
Show the result, each rule that changed the calculation, and a "see step by step".
Nothing the person types may leave the browser. State what the calculation doesn't cover.
```

**Check:** open it at 1366, 390, and 320 px. Type a letter into the number field. Clear a required field.

## Step 6. Publish

```bash
git init -b main
git add -A && git commit -m "primeira versão"
gh repo create minha-calculadora --public --source=. --push
```

On GitHub, turn on Pages under Settings → Pages.

## Step 7. Keep it alive

Set a yearly reminder: has the regulation changed? Is there a new version of the manual? If something changed, the order is the same: `FATOS.md`, engine, test, interface. Update the date read even when nothing has changed.

## How the calculation flows

```mermaid
flowchart LR
  A[Area] --> B[Construction cost]
  V["VAU (official cost per m²) from Sero (the Federal Revenue's online construction assessment service)"] --> B
  B --> C[Estimated labor]
  C --> D[Category and social factor]
  D --> E["Only the months not yet time-barred"]
  E --> F[Minus concrete and declared wages]
  F --> G[36.8% in contributions]
  G --> H["Minus self-employed workers and MEI (individual micro-entrepreneurs)"]
  H --> I[Amount due]
```
