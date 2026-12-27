# Playbook: monte uma calculadora de norma do zero

Da pasta vazia à página no ar. O exemplo é o INSS de obra, mas o caminho serve para qualquer regra pública com número: taxa, imposto, multa, benefício.

**🇧🇷 [Português](PLAYBOOK.md) · 🇺🇸 [English](PLAYBOOK.en.md) · 🇪🇸 [Español](PLAYBOOK.es.md)**

## O que você vai ter

```
minha-calculadora/
├── FATOS.md                 cada número com a fonte e a data
├── calculadora/
│   ├── motor.js             só as regras, sem tela
│   └── index.html           só a tela, sem regra
└── testes/
    └── motor.test.js        os exemplos oficiais como prova
```

A ordem importa: primeiro a fonte, depois a regra, depois o teste, e a tela por último.

## Passo 1. Junte a fonte oficial

Baixe o texto compilado da norma e o manual do órgão. Blog e vídeo servem para achar o assunto, não para tirar número.

Peça à sua IA:

```
Leia estes dois documentos oficiais. Monte uma tabela FATOS.md com: regra, valor, artigo ou item, e data da leitura.
Não complete nada de memória. O que não estiver no texto entra em "O que ficou de fora".
```

**Confira:** abra o artigo de três linhas sorteadas. Bateu? Siga.

## Passo 2. Desconfie do que todo mundo repete

Compare a tabela com o que se diz por aí. No INSS de obra, dois erros comuns apareceram assim:

- "Fator social de 20%" parece desconto de 20%. Na norma, 20% é o que fica na conta.
- "Passou de cinco anos, acabou" parece simples. Na norma, o prazo conta do primeiro dia do ano seguinte.

Cada diferença vira um aviso na tela e um teste.

## Passo 3. Escreva o motor

Peça à sua IA:

```
Escreva calculadora/motor.js só com as regras do FATOS.md. Sem tela, sem rede, sem dependência.
Cada constante leva o artigo no comentário. Entrada inválida gera erro com mensagem clara.
O que não estiver no FATOS.md não entra.
```

## Passo 4. Prove com os exemplos do manual

Manual de órgão público costuma trazer contas resolvidas. Elas são o melhor teste que existe.

```
Escreva testes/motor.test.js com os exemplos resolvidos do manual, ao centavo, citando o item.
Acrescente os limites de cada faixa (100 e 100,01 m²) e entradas inválidas.
```

```bash
node --test
```

**Confira:** a última linha tem de mostrar `fail 0`. Teste vermelho se resolve lendo a norma, nunca mudando o número esperado.

## Passo 5. Faça a tela

```
Crie calculadora/index.html usando o motor.js. Uma página, sem biblioteca, com perguntas em linguagem de gente.
Mostre o resultado, cada regra que mudou a conta e um "ver passo a passo".
Nada do que a pessoa digita pode sair do navegador. Diga o que a conta não cobre.
```

**Confira:** abra em 1366, 390 e 320 px. Digite letra no campo de número. Apague um campo obrigatório.

## Passo 6. Publique

```bash
git init -b main
git add -A && git commit -m "primeira versão"
gh repo create minha-calculadora --public --source=. --push
```

No GitHub, ligue o Pages em Settings → Pages.

## Passo 7. Mantenha viva

Marque um lembrete anual: a norma mudou? O manual tem versão nova? Se mudou, a ordem é a mesma: `FATOS.md`, motor, teste, tela. Troque a data da leitura mesmo quando nada mudou.

## Como a conta anda

```mermaid
flowchart LR
  A[Área] --> B[Custo da obra]
  V[VAU do Sero] --> B
  B --> C[Mão de obra estimada]
  C --> D[Categoria e fator social]
  D --> E[Só os meses fora da decadência]
  E --> F[Menos concreto e salários declarados]
  F --> G[36,8% de contribuições]
  G --> H[Menos autônomo e MEI]
  H --> I[Valor a pagar]
```
