# INSS de obra

[![INSS de obra: see what the rules let you deduct](guia/assets/banner-en.jpg)](https://inematds.github.io/inss-de-obra/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

Anyone in Brazil who builds a house has to settle the INSS (Brazil's social security contribution, named after the National Social Security Institute) on the construction labor with the Receita Federal (Brazil's federal tax authority) before registering the building at the property registry office. The same rules that charge you also grant deductions. INSS de obra is a free calculator that shows the four deductions (social factor, ready-mix concrete, declared labor and statute of limitations), how much each one changes the bill and which documents to keep. All you need is a browser. It does not replace an accountant and is not a Receita Federal project.

## 📖 User guide

Full guide: **https://inematds.github.io/inss-de-obra/guia/en/** · Calculator: **https://inematds.github.io/inss-de-obra/calculadora/** · Sources: **[FATOS.md](FATOS.md)** · Build from scratch: **[PLAYBOOK.md](PLAYBOOK.en.md)**

## Ask your AI to work through it with you

```
Read the repository https://github.com/inematds/inss-de-obra (README and FATOS.md).
I want to understand the INSS (Brazilian social security contribution) on my construction project.
Ask me one question at a time: individual or company, state, type of property, total area,
start and end month, whether I used ready-mix concrete and have the invoices,
and whom I paid and declared under the CNO (National Registry of Construction Works).
Do not ask for my CPF (individual taxpayer number), passwords or any document number.
Then explain which of the 4 deductions may apply to me, citing the article listed in FATOS.md.
If a rule is missing from FATOS.md, say you don't know. Tell me which documents to gather and what to ask my accountant.
```

## The 4 deductions

| Deduction | When it applies | What it does | The mistake that loses it |
|---|---|---|---|
| Social factor | construction by an individual | counts only 20% to 90% of the base, depending on the area | getting the area wrong; reading the percentage as a discount |
| Ready-mix concrete | material delivered ready from the plant | takes a credit off the base | answering "No" in Sero (the Receita's online system for assessing construction contributions) or losing the invoice |
| Declared labor | payments declared under the project's CNO | takes wages off the base, and 20% of payments to self-employed workers and MEI (individual micro-entrepreneurs) off the contribution | paying against a plain receipt only |
| Statute of limitations | construction finished before the cutoff date | eliminates or reduces the months charged | counting five calendar years from completion; having no documents from the period |

**Watch out for the statute of limitations:** the five-year period starts on the first day of the following year. A project finished in June 2021 can still be charged until the end of 2026.

## What it costs

The guide and the calculator are free, with no usage fees. The calculator uses no AI or external service. You pay the contribution on your construction project to the Receita, and an accountant if you want one. If you ask your AI for help, it uses up the allowance of the plan you already have.

## What's in the kit

This kit is meant to help you find out what the rules let you deduct from the INSS on your construction project. For that, you get:

- **Calculator** (`calculadora/index.html`): estimates the amount with and without deductions, shows the math step by step and lists the documents to gather.
- **Calculation engine** (`calculadora/motor.js`): the rules in a single file, with no dependencies.
- **Source sheet** (`FATOS.md`): every number with the article of the regulation or the item of the manual.
- **Playbook** (`PLAYBOOK.md`): how to build a calculator like this from scratch.
- **17 tests** (`testes/`): reproduce the worked examples in the Manual do Sero (Sero Manual).

---

## Technical setup

There is nothing to install to use it: open `calculadora/index.html` in your browser, even without internet access. To run the tests, you need Node.js 20 or newer.

```bash
git clone https://github.com/inematds/inss-de-obra.git
cd inss-de-obra
node --test
```

The 17 tests cover: the limits of the five social factor brackets, individual × company, the concrete credit (Tocantins example), full and partial statute of limitations, cutoff by year, rates, the cap on the self-employed and MEI credit, adjustment factor, table by state, exemption and invalid input. Run on Linux on December 27, 2026.

**Limitations:** the value per square meter, or VAU (Valor Atualizado Unitário, the updated unit cost), is not included in the kit, because we could only find the figure inside Sero. Precast construction, parking garage buildings, construction in parts, condominiums, consortiums and companies with regular accounting are not covered. Sero handles the adjustment of credits by the Selic (Brazil's benchmark interest rate). We have not yet compared the results with a real assessment.

## The process, from start to finish

1. **Read the rules** 🧠 session with Nei: open the consolidated text of IN (Instrução Normativa, a normative instruction) 2.021/2021 and the Manual do Sero and record each rule in `FATOS.md`, with article and date.
2. **Write the rule** 🧠: change `calculadora/motor.js` and nothing else.
3. **Test** ⚙️ `node --test`: every new rule gets a test, preferably with an example from the manual.
4. **Check the screen** 🧠: open `calculadora/index.html` at 1366, 390 and 320 px.
5. **Update the guide** 🧠: `guia/index.html`, `guia/en/` and `guia/es/`, with the same rule in all three READMEs.
6. **Publish** ⚙️ `git push`: GitHub Pages publishes automatically.
7. **Review in January** 🧠: every year, check whether the regulation or the manual has changed and update the date in `FATOS.md`.

## Disclaimer

Educational material. The rules may change, and every construction project has details that a calculator cannot see. The amount that counts is the one given by Sero. Before finalizing the assessment, talk to an accountant. MIT License.
