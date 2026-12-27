# INSS de obra

[![INSS de obra: see what the rules let you deduct](guia/assets/banner-en.jpg)](https://inematds.github.io/inss-de-obra/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

Anyone who builds a house in Brazil has to settle the INSS (Brazil's social security contribution, collected here on construction labor) with the Receita Federal (Brazil's federal tax authority) before registering the building at the property registry office. The same rules that charge it also allow deductions. INSS de obra ("obra" means construction work) is a free calculator that shows the four deductions (social factor, ready-mix concrete, declared labor and time-bar), how much each one changes the bill and which documents to keep. All you need is a browser. It doesn't replace your accountant and it isn't a Receita Federal project.

## 📖 User guide

Full guide: **https://inematds.github.io/inss-de-obra/guia/en/** · Calculator: **https://inematds.github.io/inss-de-obra/calculadora/** · Sources: **[FATOS.md](FATOS.md)** · Build from scratch: **[PLAYBOOK.md](PLAYBOOK.en.md)**

## Ask your AI to work through it with you

```
Read the repository https://github.com/inematds/inss-de-obra (README and FATOS.md).
I want to understand the INSS on my construction project. Ask me one question at a time: individual or company, state,
type of property, total area, start and end month, whether I used ready-mix concrete and have the invoices,
and who I paid and declared under the CNO (National Registry of Construction Works). Don't ask for my CPF (Brazilian individual taxpayer number), passwords or any document number.
Then explain which of the 4 deductions may apply to me, citing the article listed in FATOS.md.
If a rule is missing from FATOS.md, say you don't know. Tell me which documents to gather and what to ask my accountant.
```

## The 4 deductions

| Deduction | When it applies | What it does | The mistake that loses it |
|---|---|---|---|
| Social factor | construction by an individual | counts only 20% to 90% of the base, depending on the area | getting the area wrong; reading the percentage as a discount |
| Ready-mix concrete | material delivered ready from the plant | takes a credit off the base | answering "No" in Sero (the Receita Federal's online system for assessing construction works) or losing the invoice |
| Declared labor | payments declared under the project's CNO | takes the declared wages off the base; for self-employed workers and MEI (registered individual microentrepreneur), deducts from the contribution 20% of the declared amount, up to the limit of the employer's share | paying against a receipt only, without declaring |
| Time-bar (*decadência*) | construction finished before the cutoff | eliminates or reduces the months charged | counting five calendar years from completion; having no documents from that period |

**Watch out for the time-bar:** the five-year period starts on the first day of the following year. For construction finished in June 2021, the charge can still be assessed until the end of 2026.

## How much it costs

The guide and the calculator are free, with no usage fees. The calculator uses no AI and no external service. You pay the contribution on your construction project to the Receita Federal, and an accountant, if you want one. If you ask your AI for help, it uses up the allowance of the plan you already have.

## What's in the kit

This kit is here to help you find out what the rules let you deduct from the INSS on your construction project. For that, you get:

- **Calculator** (`calculadora/index.html`): estimates the amount with and without deductions, walks through the math step by step and lists the documents to gather.
- **Calculation engine** (`calculadora/motor.js`): the rules in a single file, with no dependencies.
- **Source sheet** (`FATOS.md`): every number with the article of the regulation or the item in the manual.
- **Playbook** (`PLAYBOOK.md`): how to build a calculator like this from scratch.
- **21 tests** (`testes/`): reproduce the worked examples from the Manual do Sero (the official Sero handbook).

---

## Technical setup

There's nothing to install to use it: open `calculadora/index.html` in your browser, even without internet access. To run the tests, you need Node.js 20 or newer.

```bash
git clone https://github.com/inematds/inss-de-obra.git
cd inss-de-obra
node --test
```

The 21 tests cover: the limits of the five social factor brackets, individual × company, the concrete credit (Tocantins example), full and partial time-bar, the cutoff by year, rates, the cap on the self-employed and MEI credit, adjustment factor, state-by-state table, exemption, amounts below R$ 10 and invalid input. Run on Linux on December 27, 2026.

**Limitations:** the value per square meter, or VAU (Unit Appropriation Value), isn't included in the kit, because we only found the figure inside Sero. Precast construction, parking garage buildings, construction assessed in parts, condominiums, consortiums and companies with formal bookkeeping are not covered. The Selic (Brazil's benchmark interest rate) adjustment of credits is done by Sero. We haven't yet compared the results with a real assessment.

## The process, from start to finish

1. **Read the rules** 🧠 session with Nei: open the consolidated text of IN (Normative Instruction) 2.021/2021 and the Manual do Sero and note each rule in `FATOS.md`, with article and date.
2. **Write the rule** 🧠: change `calculadora/motor.js` and nothing else.
3. **Test** ⚙️ `node --test`: each new rule gets a test, preferably using an example from the manual.
4. **Check the screen** 🧠: open `calculadora/index.html` at 1366, 390 and 320 px.
5. **Update the guide** 🧠: `guia/index.html`, `guia/en/` and `guia/es/`, with the same rule in all three READMEs.
6. **Publish** ⚙️ `git push`: GitHub Pages publishes automatically.
7. **Review in January** 🧠: every year, check whether the regulation or the manual has changed and update the date in `FATOS.md`.

## Disclaimer

Educational material. The rules may change, and every construction project has details a calculator can't see. The amount that counts is the one from Sero. Before finalizing the assessment, talk to an accountant. MIT License.
