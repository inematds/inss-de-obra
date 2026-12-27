# INSS de obra

[![INSS de obra: veja o que a norma abate](guia/assets/banner.jpg)](https://inematds.github.io/inss-de-obra/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

Quem constrói uma casa precisa acertar com a Receita o INSS da mão de obra antes de registrar a construção no cartório. A mesma norma que cobra também abate. O INSS de obra é uma calculadora gratuita que mostra os quatro abatimentos (fator social, concreto usinado, mão de obra declarada e decadência), quanto cada um muda na conta e quais papéis guardar. Precisa só de um navegador. Não substitui o contador e não é um projeto da Receita Federal.

## 📖 Guia de uso

Guia completo: **https://inematds.github.io/inss-de-obra/guia/** · Calculadora: **https://inematds.github.io/inss-de-obra/calculadora/** · Fontes: **[FATOS.md](FATOS.md)** · Construir do zero: **[PLAYBOOK.md](PLAYBOOK.md)**

## Peça para a sua IA fazer com você

```
Leia o repositório https://github.com/inematds/inss-de-obra (README e FATOS.md).
Quero entender o INSS da minha obra. Me faça uma pergunta por vez: pessoa física ou empresa, estado,
tipo de imóvel, área total, mês de início e de fim, se usei concreto usinado e tenho as notas,
e quem eu paguei e declarei com o CNO. Não peça CPF, senha nem número de documento.
Depois explique quais dos 4 abatimentos podem valer para mim, com o artigo que está no FATOS.md.
Se faltar regra no FATOS.md, diga que não sabe. Me diga quais papéis separar e o que perguntar ao contador.
```

## Os 4 abatimentos

| Abatimento | Quando vale | O que faz | O erro que faz perder |
|---|---|---|---|
| Fator social | obra de pessoa física | deixa só 20% a 90% da base na conta, conforme a área | errar a área; ler o percentual como desconto |
| Concreto usinado | material pronto da usina | tira um crédito da base | responder "Não" no Sero ou perder a nota |
| Mão de obra declarada | pagamento declarado com o CNO da obra | tira da base os salários declarados; de autônomo e MEI, abate da contribuição 20% do que foi declarado, até o limite da parte patronal | pagar só com recibo, sem declarar |
| Decadência | obra acabada antes do corte | zera ou reduz os meses cobrados | contar cinco anos corridos; não ter papel da época |

**Atenção à decadência:** o prazo de cinco anos conta do primeiro dia do ano seguinte. Uma obra acabada em junho de 2021 ainda pode ter a cobrança lançada até o fim de 2026.

## Quanto custa

O guia e a calculadora são grátis, sem cobrança por uso. A calculadora não usa IA nem serviço externo. Você paga a contribuição da sua obra, à Receita, e o contador, se quiser um. Se pedir ajuda à sua IA, ela gasta o limite do plano que você já tem.

## O que vem no kit

Este kit serve para você descobrir o que a norma abate do INSS da sua obra. Para isso, você recebe:

- **Calculadora** (`calculadora/index.html`): estima o valor com e sem abatimentos, abre a conta passo a passo e lista os papéis para separar.
- **Motor de cálculo** (`calculadora/motor.js`): as regras em um arquivo só, sem dependência.
- **Ficha de fontes** (`FATOS.md`): cada número com o artigo da norma ou o item do manual.
- **Playbook** (`PLAYBOOK.md`): como montar uma calculadora destas do zero.
- **21 testes** (`testes/`): repetem os exemplos resolvidos do Manual do Sero.

---

## Instalação técnica

Não há o que instalar para usar: abra `calculadora/index.html` no navegador, até sem internet. Para rodar os testes, é preciso ter o Node.js 20 ou mais novo.

```bash
git clone https://github.com/inematds/inss-de-obra.git
cd inss-de-obra
node --test
```

Os 21 testes cobrem: limites das cinco faixas do fator social, pessoa física × empresa, crédito do concreto (exemplo do Tocantins), decadência total e parcial, corte por ano, alíquotas, teto do crédito de autônomo e MEI, fator de ajuste, tabela por estado, isenção, valor abaixo de R$ 10 e entrada inválida. Rodados em Linux em 27/12/2026.

**Limites:** o valor do metro quadrado (VAU) não vem no kit, porque só achamos o número dentro do Sero. Ficam fora pré-moldado, edifício de garagens, obra em partes, condomínio, consórcio e empresa com contabilidade regular. A correção dos créditos pela Selic é feita pelo Sero. Ainda não comparamos com uma aferição real.

## O processo, do início ao fim

1. **Ler a norma** 🧠 sessão com o Nei: abrir a IN 2.021/2021 compilada e o Manual do Sero e anotar cada regra em `FATOS.md`, com artigo e data.
2. **Escrever a regra** 🧠: mudar `calculadora/motor.js` e só ele.
3. **Testar** ⚙️ `node --test`: cada regra nova ganha um teste, de preferência com um exemplo do manual.
4. **Conferir a tela** 🧠: abrir `calculadora/index.html` em 1366, 390 e 320 px.
5. **Atualizar o guia** 🧠: `guia/index.html`, `guia/en/` e `guia/es/`, com a mesma regra nos três READMEs.
6. **Publicar** ⚙️ `git push`: o GitHub Pages publica sozinho.
7. **Revisar em janeiro** 🧠: a cada ano, ver se a norma ou o manual mudou e trocar a data em `FATOS.md`.

## Aviso

Material educativo. A norma pode mudar e cada obra tem detalhes que uma calculadora não vê. O valor que vale é o do Sero. Antes de concluir a aferição, fale com um contador. Licença MIT.
